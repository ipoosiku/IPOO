/**
 * Hot Deals Service - Core business logic for deals management
 */

const { DEAL_TYPES } = require('../config/rewardsConfig');

class HotDealsService {
    /**
     * Calculate discount percentage
     */
    static calculateDiscount(regularPrice, dealPrice) {
        const discount = regularPrice - dealPrice;
        const percentage = (discount / regularPrice) * 100;
        return {
            amount: Math.round(discount * 100) / 100,
            percentage: Math.round(percentage * 100) / 100
        };
    }

    /**
     * Check if deal is active now
     */
    static isDealActive(startTime, endTime, status) {
        const now = new Date();
        return status === 'active' && now >= new Date(startTime) && now <= new Date(endTime);
    }

    /**
     * Get time remaining in deal (in milliseconds)
     */
    static getTimeRemaining(endTime) {
        const now = new Date();
        const end = new Date(endTime);
        return Math.max(0, end - now);
    }

    /**
     * Format time remaining for display
     */
    static formatTimeRemaining(endTime) {
        const msRemaining = this.getTimeRemaining(endTime);
        
        if (msRemaining === 0) return 'Ended';

        const secondsRemaining = Math.floor(msRemaining / 1000);
        const minutesRemaining = Math.floor(secondsRemaining / 60);
        const hoursRemaining = Math.floor(minutesRemaining / 60);
        const daysRemaining = Math.floor(hoursRemaining / 24);

        if (daysRemaining > 0) {
            return daysRemaining === 1 ? 'Ends tomorrow' : `${daysRemaining}d remaining`;
        }
        if (hoursRemaining > 0) {
            return `${hoursRemaining}h ${minutesRemaining % 60}m`;
        }
        if (minutesRemaining > 0) {
            return `${minutesRemaining}m`;
        }
        return `${secondsRemaining}s`;
    }

    /**
     * Get stock status for display
     */
    static getStockStatus(remainingStock, initialStock) {
        const percentageRemaining = (remainingStock / initialStock) * 100;

        if (remainingStock === 0) {
            return { status: 'sold_out', text: '⚠️ Sold Out', color: '#DC2626' };
        }
        if (remainingStock <= 10) {
            return { status: 'critical', text: `🔥 Last ${remainingStock} units!`, color: '#DC2626' };
        }
        if (percentageRemaining <= 30) {
            return { status: 'low', text: `⚠️ Only ${remainingStock} left!`, color: '#FF6B00' };
        }
        if (percentageRemaining <= 50) {
            return { status: 'moderate', text: `📦 ${remainingStock} units available`, color: '#6B7280' };
        }

        return { status: 'plenty', text: `📦 ${remainingStock} units available`, color: '#6B7280' };
    }

    /**
     * Check if user can access deal based on tier and timing
     */
    static canUserAccessDeal(userTier, dealStartTime, currentTime = new Date()) {
        const tierConfig = {
            'Bronze': 0,
            'Silver': 2,
            'Gold': 4,
            'Platinum': 6
        };

        const hoursEarly = tierConfig[userTier] || 0;
        const dealStart = new Date(dealStartTime);
        const userAccessTime = new Date(dealStart);
        userAccessTime.setHours(userAccessTime.getHours() - hoursEarly);

        return currentTime >= userAccessTime;
    }

    /**
     * Get bulk pricing for a deal if available
     */
    static getBulkPricing(bulkPricingTiers, quantity) {
        if (!bulkPricingTiers || bulkPricingTiers.length === 0) {
            return null;
        }

        // Find applicable tier
        let applicableTier = bulkPricingTiers[0];
        for (const tier of bulkPricingTiers) {
            if (quantity >= tier.minQuantity) {
                applicableTier = tier;
            } else {
                break;
            }
        }

        return applicableTier;
    }

    /**
     * Calculate savings for bulk purchases
     */
    static calculateBulkSavings(dealPrice, quantity, bulkPricingTiers = null) {
        let finalPrice = dealPrice;

        if (bulkPricingTiers) {
            const applicable = this.getBulkPricing(bulkPricingTiers, quantity);
            if (applicable && applicable.pricePerUnit) {
                finalPrice = applicable.pricePerUnit;
            }
        }

        const totalCost = finalPrice * quantity;
        const regularTotalCost = dealPrice * quantity;
        const savings = regularTotalCost - totalCost;

        return {
            pricePerUnit: finalPrice,
            totalCost: Math.round(totalCost * 100) / 100,
            savings: Math.round(savings * 100) / 100,
            savingsPercentage: Math.round((savings / regularTotalCost) * 10000) / 100
        };
    }

    /**
     * Format deal for display (frontend consumption)
     */
    static formatDealForDisplay(deal, userTier = 'Bronze') {
        const discount = this.calculateDiscount(deal.regular_price, deal.deal_price);
        const timeRemaining = this.formatTimeRemaining(deal.end_time);
        const stockStatus = this.getStockStatus(deal.remaining_stock, deal.initial_stock);
        const canAccess = this.canUserAccessDeal(userTier, deal.start_time);

        return {
            deal_id: deal.deal_id,
            product_id: deal.product_id,
            product_name: deal.product_name,
            deal_type: deal.deal_type,
            badge: deal.badge_text,
            regular_price: deal.regular_price,
            deal_price: deal.deal_price,
            savings: discount.amount,
            discount_percentage: discount.percentage,
            minimum_quantity: deal.minimum_quantity,
            time_remaining: timeRemaining,
            time_remaining_ms: this.getTimeRemaining(deal.end_time),
            status: deal.status,
            stock_status: stockStatus,
            remaining_stock: deal.remaining_stock,
            points_eligible: deal.points_eligible,
            bulk_pricing_tiers: deal.bulk_pricing_tiers,
            expiry_date: deal.expiry_date,
            user_can_access: canAccess,
            user_tier: userTier
        };
    }

    /**
     * Check if deal is worth displaying (has not ended completely)
     */
    static shouldDisplayDeal(deal) {
        const now = new Date();
        return deal.status !== 'cancelled' && new Date(deal.end_time) > now;
    }

    /**
     * Get deals sorted by relevance for user
     */
    static sortDealsForUser(deals, userTier = 'Bronze', userLocationPriority = null) {
        // Score each deal based on relevance
        const scoredDeals = deals.map(deal => ({
            ...deal,
            relevanceScore: this.calculateDealRelevanceScore(deal, userTier)
        }));

        // Sort by relevance score descending
        return scoredDeals.sort((a, b) => b.relevanceScore - a.relevanceScore);
    }

    /**
     * Calculate relevance score for a deal
     */
    static calculateDealRelevanceScore(deal, userTier = 'Bronze') {
        let score = 0;

        // Deal type popularity
        const typeScores = {
            'flash': 100,
            'bulk_saver': 80,
            'new_product': 90,
            'clearance': 70,
            'category_weekly': 60
        };
        score += typeScores[deal.deal_type] || 50;

        // Stock availability (low stock = higher urgency)
        const stockPercentage = (deal.remaining_stock / deal.initial_stock) * 100;
        if (stockPercentage < 20) score += 50;
        else if (stockPercentage < 50) score += 30;

        // Time remaining (deals ending soon = higher priority)
        const timeRemaining = this.getTimeRemaining(deal.end_time);
        const hours = timeRemaining / (1000 * 60 * 60);
        if (hours < 1) score += 100;
        else if (hours < 6) score += 50;
        else if (hours < 24) score += 25;

        // User can access early (tier benefit)
        if (this.canUserAccessDeal(userTier, deal.start_time)) {
            score += 20;
        }

        // Discount percentage
        const discount = this.calculateDiscount(deal.regular_price, deal.deal_price);
        score += discount.percentage; // Higher discount = higher score

        return score;
    }
}

module.exports = HotDealsService;
