/**
 * Rewards Service - Core business logic for points and tier management
 */

const { TIER_CONFIG, BONUS_POINTS, REDEMPTION_TIERS, POINTS_EXPIRY_MONTHS } = require('../config/rewardsConfig');

class RewardsService {
    /**
     * Calculate points to be earned based on purchase amount
     */
    static calculatePointsForPurchase(amount, tier = 'Bronze', isDealPurchase = false) {
        const tierConfig = TIER_CONFIG[tier];
        if (!tierConfig) throw new Error(`Invalid tier: ${tier}`);

        // Base points = amount / pointsPerKsh
        const basePoints = Math.floor(amount / tierConfig.pointsPerKsh);
        
        // If purchase is from a deal, apply different multiplier
        if (isDealPurchase) {
            // Still earn points on discounted price, but slightly reduced multiplier
            return basePoints;
        }

        return basePoints;
    }

    /**
     * Get tier based on current points
     */
    static getTierByPoints(points) {
        for (const [tierName, config] of Object.entries(TIER_CONFIG)) {
            if (points >= config.minPoints && points <= config.maxPoints) {
                return tierName;
            }
        }
        return 'Bronze';
    }

    /**
     * Get points needed to reach next tier
     */
    static getPointsToNextTier(currentPoints) {
        const currentTier = this.getTierByPoints(currentPoints);
        const tierConfig = TIER_CONFIG[currentTier];
        
        // If Platinum, no next tier
        if (currentTier === 'Platinum') {
            return { nextTier: 'Platinum', pointsNeeded: 0 };
        }

        // Find next tier
        const tierOrder = ['Bronze', 'Silver', 'Gold', 'Platinum'];
        const currentTierIndex = tierOrder.indexOf(currentTier);
        const nextTier = tierOrder[currentTierIndex + 1];
        const nextTierConfig = TIER_CONFIG[nextTier];

        const pointsNeeded = Math.max(0, nextTierConfig.minPoints - currentPoints);
        
        return {
            nextTier,
            pointsNeeded,
            progressPercentage: ((currentPoints - tierConfig.minPoints) / (nextTierConfig.minPoints - tierConfig.minPoints)) * 100
        };
    }

    /**
     * Get tier benefits
     */
    static getTierBenefits(tier) {
        const config = TIER_CONFIG[tier];
        if (!config) throw new Error(`Invalid tier: ${tier}`);

        return {
            tier,
            earningRate: `${config.earningMultiplier}x points per KSh 100`,
            instantDiscount: `${config.instantDiscount}% on all orders`,
            freeDelivery: config.freeDeliveryMonthly === Infinity 
                ? 'Unlimited free delivery'
                : config.freeDeliveryMonthly > 0 
                    ? `${config.freeDeliveryMonthly} free delivery(ies) per month`
                    : 'No free delivery',
            dealEarlyAccess: config.dealEarlyAccessHours > 0 
                ? `${config.dealEarlyAccessHours} hours early access to deals`
                : 'No early access',
            birthdayBonus: `${config.birthdayBonus} points`,
            quarterlyBonus: config.quarterlyBonus > 0 ? `${config.quarterlyBonus} points` : 'None',
            paymentTerms: config.paymentTermsDays > 0 ? `${config.paymentTermsDays} days` : 'Cash on delivery'
        };
    }

    /**
     * Calculate redemption voucher value
     */
    static getRedemptionValue(points) {
        // Find the closest redemption tier
        const validTiers = Object.keys(REDEMPTION_TIERS)
            .map(p => parseInt(p))
            .sort((a, b) => a - b);

        for (const tier of validTiers) {
            if (points >= tier) {
                const value = REDEMPTION_TIERS[tier];
                return {
                    points: tier,
                    kshValue: value.kshValue,
                    bonusPercentage: value.bonusPercentage,
                    canRedeem: points >= tier,
                    pointsRemaining: points - tier
                };
            }
        }

        return {
            points: 0,
            kshValue: 0,
            bonusPercentage: 0,
            canRedeem: false,
            pointsNeeded: validTiers[0] - points
        };
    }

    /**
     * Check if points are expired (inactive for 12 months)
     */
    static arePointsExpired(lastActivityDate) {
        const monthsInactive = (new Date() - new Date(lastActivityDate)) / (1000 * 60 * 60 * 24 * 30);
        return monthsInactive > POINTS_EXPIRY_MONTHS;
    }

    /**
     * Calculate instant discount amount
     */
    static calculateInstantDiscount(amount, tier = 'Bronze') {
        const tierConfig = TIER_CONFIG[tier];
        if (!tierConfig) throw new Error(`Invalid tier: ${tier}`);

        const discount = (amount * tierConfig.instantDiscount) / 100;
        return Math.round(discount * 100) / 100; // Round to 2 decimals
    }

    /**
     * Get all available redemption options
     */
    static getAllRedemptionOptions() {
        return Object.entries(REDEMPTION_TIERS).map(([points, value]) => ({
            points: parseInt(points),
            kshValue: value.kshValue,
            bonusPercentage: value.bonusPercentage,
            savings: value.kshValue - Math.floor(parseInt(points) / 10)
        }));
    }

    /**
     * Validate tier upgrade and return bonus
     */
    static validateTierUpgrade(previousTier, newTier) {
        const tierOrder = ['Bronze', 'Silver', 'Gold', 'Platinum'];
        const prevIndex = tierOrder.indexOf(previousTier);
        const newIndex = tierOrder.indexOf(newTier);

        if (newIndex <= prevIndex) {
            return { upgraded: false, bonus: 0 };
        }

        return {
            upgraded: true,
            bonus: BONUS_POINTS.MILESTONE.tierUpgrade,
            message: `Congratulations! You've reached ${newTier} tier!`
        };
    }

    /**
     * Calculate early access window for a deal based on tier
     */
    static getEarlyAccessTime(dealStartTime, tier = 'Bronze') {
        const tierConfig = TIER_CONFIG[tier];
        if (!tierConfig) throw new Error(`Invalid tier: ${tier}`);

        const hoursEarly = tierConfig.dealEarlyAccessHours;
        const earlyAccessTime = new Date(dealStartTime);
        earlyAccessTime.setHours(earlyAccessTime.getHours() - hoursEarly);

        return earlyAccessTime;
    }
}

module.exports = RewardsService;
