/**
 * Hot Deals Controller - Handle deals API endpoints
 */

const HotDealsService = require('../services/hotDealsService');
const RewardsService = require('../services/rewardsService');
const db = require('../config/database');

class HotDealsController {
    /**
     * Get active deals
     */
    static async getActiveDeals(req, res) {
        try {
            const { userTier = 'Bronze', limit = 20, offset = 0 } = req.query;

            const now = new Date();
            
            const deals = await db.HotDeal.findAndCountAll({
                where: {
                    status: 'active',
                    start_time: { [db.Sequelize.Op.lte]: now },
                    end_time: { [db.Sequelize.Op.gte]: now }
                },
                order: [['end_time', 'ASC']],
                limit: parseInt(limit),
                offset: parseInt(offset)
            });

            // Format deals for display
            const formattedDeals = deals.rows
                .map(deal => HotDealsService.formatDealForDisplay(deal, userTier))
                .sort((a, b) => {
                    // Sort flash deals first (ending soon)
                    if (a.deal_type === 'flash' && b.deal_type !== 'flash') return -1;
                    if (a.deal_type !== 'flash' && b.deal_type === 'flash') return 1;
                    // Then by time remaining
                    return a.time_remaining_ms - b.time_remaining_ms;
                });

            res.json({
                total: deals.count,
                deals: formattedDeals
            });
        } catch (error) {
            console.error('Get active deals error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Get deal by ID
     */
    static async getDealById(req, res) {
        try {
            const { dealId } = req.params;
            const { userTier = 'Bronze' } = req.query;

            const deal = await db.HotDeal.findByPk(dealId);

            if (!deal) {
                return res.status(404).json({ error: 'Deal not found' });
            }

            const formattedDeal = HotDealsService.formatDealForDisplay(deal, userTier);
            
            res.json(formattedDeal);
        } catch (error) {
            console.error('Get deal error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Get deals by type
     */
    static async getDealsByType(req, res) {
        try {
            const { type } = req.params;
            const { userTier = 'Bronze', limit = 10, offset = 0 } = req.query;

            const now = new Date();

            const deals = await db.HotDeal.findAndCountAll({
                where: {
                    deal_type: type,
                    status: 'active',
                    start_time: { [db.Sequelize.Op.lte]: now },
                    end_time: { [db.Sequelize.Op.gte]: now }
                },
                order: [['end_time', 'ASC']],
                limit: parseInt(limit),
                offset: parseInt(offset)
            });

            const formattedDeals = deals.rows.map(d => 
                HotDealsService.formatDealForDisplay(d, userTier)
            );

            res.json({
                type,
                total: deals.count,
                deals: formattedDeals
            });
        } catch (error) {
            console.error('Get deals by type error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Purchase from deal
     */
    static async purchaseFromDeal(req, res) {
        try {
            const { dealId, userId, quantity } = req.body;

            // Get deal
            const deal = await db.HotDeal.findByPk(dealId);
            if (!deal) {
                return res.status(404).json({ error: 'Deal not found' });
            }

            // Validate quantity
            if (quantity < deal.minimum_quantity) {
                return res.status(400).json({ 
                    error: `Minimum quantity is ${deal.minimum_quantity} units`
                });
            }

            if (quantity > deal.remaining_stock) {
                return res.status(400).json({ 
                    error: `Only ${deal.remaining_stock} units available`
                });
            }

            // Get user rewards for points calculation
            const userRewards = await db.UserRewards.findOne({
                where: { user_id: userId }
            });

            const userTier = userRewards?.tier || 'Bronze';
            const totalAmount = deal.deal_price * quantity;

            // Calculate points earned
            const pointsEarned = deal.points_eligible 
                ? RewardsService.calculatePointsForPurchase(totalAmount, userTier, true)
                : 0;

            // Deduct stock
            deal.remaining_stock -= quantity;
            await deal.save();

            // Record purchase
            const purchase = await db.DealPurchase.create({
                deal_id: dealId,
                user_id: userId,
                quantity_purchased: quantity,
                deal_price_at_purchase: deal.deal_price,
                total_amount: totalAmount,
                tier_at_purchase: userTier,
                points_earned: pointsEarned
            });

            // Add points to user if applicable
            if (pointsEarned > 0 && userRewards) {
                userRewards.current_points += pointsEarned;
                userRewards.total_points += pointsEarned;
                await userRewards.save();

                await db.RewardsTransaction.create({
                    user_id: userId,
                    transaction_type: 'order_purchase',
                    points_amount: pointsEarned,
                    related_order_id: null,
                    description: `Deal purchase: ${deal.product_name}`,
                    points_balance_after: userRewards.current_points,
                    tier_after: userRewards.tier
                });
            }

            res.json({
                success: true,
                purchase_id: purchase.purchase_id,
                deal_name: deal.product_name,
                quantity: quantity,
                deal_price: deal.deal_price,
                total_amount: totalAmount,
                savings: (deal.regular_price - deal.deal_price) * quantity,
                points_earned: pointsEarned,
                remaining_stock: deal.remaining_stock
            });
        } catch (error) {
            console.error('Purchase from deal error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Create new deal (admin)
     */
    static async createDeal(req, res) {
        try {
            const { 
                productId, 
                dealType, 
                regularPrice, 
                dealPrice, 
                minimumQuantity, 
                startTime, 
                endTime,
                initialStock,
                supplierId,
                fundingType
            } = req.body;

            // Calculate discount
            const discount = HotDealsService.calculateDiscount(regularPrice, dealPrice);

            const deal = await db.HotDeal.create({
                product_id: productId,
                deal_type: dealType,
                regular_price: regularPrice,
                deal_price: dealPrice,
                discount_percentage: discount.percentage,
                minimum_quantity: minimumQuantity,
                start_time: startTime,
                end_time: endTime,
                initial_stock: initialStock,
                remaining_stock: initialStock,
                status: 'pending',
                supplier_id: supplierId,
                funding_type: fundingType
            });

            res.json({
                success: true,
                deal_id: deal.deal_id,
                message: 'Deal created successfully'
            });
        } catch (error) {
            console.error('Create deal error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Get trending deals
     */
    static async getTrendingDeals(req, res) {
        try {
            const { userTier = 'Bronze', limit = 8 } = req.query;

            const now = new Date();

            const deals = await db.HotDeal.findAll({
                where: {
                    status: 'active',
                    start_time: { [db.Sequelize.Op.lte]: now },
                    end_time: { [db.Sequelize.Op.gte]: now }
                },
                include: [{
                    model: db.DealPurchase,
                    as: 'purchases',
                    attributes: ['purchase_id']
                }],
                raw: false,
                subQuery: false
            });

            // Score and sort
            const sortedDeals = HotDealsService.sortDealsForUser(deals, userTier);
            const trendingDeals = sortedDeals
                .slice(0, limit)
                .map(d => HotDealsService.formatDealForDisplay(d, userTier));

            res.json(trendingDeals);
        } catch (error) {
            console.error('Get trending deals error:', error);
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = HotDealsController;
