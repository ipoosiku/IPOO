/**
 * Rewards Controller - Handle rewards API endpoints
 */

const RewardsService = require('../services/rewardsService');
const db = require('../config/database');
const { BONUS_POINTS } = require('../config/rewardsConfig');

class RewardsController {
    /**
     * Get user rewards information
     */
    static async getUserRewards(req, res) {
        try {
            const { userId } = req.params;

            const userRewards = await db.UserRewards.findOne({
                where: { user_id: userId }
            });

            if (!userRewards) {
                return res.status(404).json({ error: 'User rewards not found' });
            }

            // Get next tier info
            const nextTier = RewardsService.getPointsToNextTier(userRewards.tier_points_threshold);

            res.json({
                user_id: userId,
                total_points: userRewards.total_points,
                current_points: userRewards.current_points,
                tier: userRewards.tier,
                instant_discount: userRewards.instant_discount_percentage,
                next_tier: nextTier,
                tier_benefits: RewardsService.getTierBenefits(userRewards.tier),
                free_delivery_remaining: userRewards.free_delivery_monthly
            });
        } catch (error) {
            console.error('Get user rewards error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Add points to user account
     */
    static async addPoints(req, res) {
        try {
            const { userId, points, type, description, orderId } = req.body;

            const userRewards = await db.UserRewards.findOne({
                where: { user_id: userId }
            });

            if (!userRewards) {
                return res.status(404).json({ error: 'User not found' });
            }

            // Update points
            const previousPoints = userRewards.current_points;
            userRewards.current_points += points;
            userRewards.total_points += points;
            userRewards.points_last_activity_date = new Date();

            // Check for tier upgrade
            const previousTier = userRewards.tier;
            userRewards.tier = RewardsService.getTierByPoints(userRewards.current_points);
            
            // Add tier upgrade bonus if applicable
            let bonusPoints = 0;
            if (previousTier !== userRewards.tier && !userRewards.tier_upgrade_bonus_received) {
                bonusPoints = BONUS_POINTS.MILESTONE.tierUpgrade;
                userRewards.current_points += bonusPoints;
                userRewards.total_points += bonusPoints;
                userRewards.tier_upgrade_bonus_received = true;
            }

            await userRewards.save();

            // Log transaction
            await db.RewardsTransaction.create({
                user_id: userId,
                transaction_type: type,
                points_amount: points,
                related_order_id: orderId,
                description: description,
                points_balance_after: userRewards.current_points,
                tier_after: userRewards.tier
            });

            res.json({
                success: true,
                previous_points: previousPoints,
                points_added: points,
                bonus_points: bonusPoints,
                current_points: userRewards.current_points,
                tier_before: previousTier,
                tier_after: userRewards.tier,
                tier_upgraded: previousTier !== userRewards.tier
            });
        } catch (error) {
            console.error('Add points error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Redeem points
     */
    static async redeemPoints(req, res) {
        try {
            const { userId, points } = req.body;

            const userRewards = await db.UserRewards.findOne({
                where: { user_id: userId }
            });

            if (!userRewards) {
                return res.status(404).json({ error: 'User not found' });
            }

            if (userRewards.current_points < points) {
                return res.status(400).json({ error: 'Insufficient points' });
            }

            const redemptionValue = RewardsService.getRedemptionValue(points);
            if (!redemptionValue.canRedeem) {
                return res.status(400).json({ error: 'Invalid redemption amount' });
            }

            userRewards.current_points -= points;
            await userRewards.save();

            // Log transaction
            const transaction = await db.RewardsTransaction.create({
                user_id: userId,
                transaction_type: 'redemption',
                points_amount: -points,
                description: `Redeemed ${points} points for KSh ${redemptionValue.kshValue} voucher`,
                points_balance_after: userRewards.current_points,
                tier_after: userRewards.tier
            });

            res.json({
                success: true,
                points_redeemed: points,
                ksh_value: redemptionValue.kshValue,
                voucher_code: `VOUCHER-${transaction.transaction_id}`,
                valid_until: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days
                points_remaining: userRewards.current_points
            });
        } catch (error) {
            console.error('Redeem points error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Get rewards history
     */
    static async getRewardsHistory(req, res) {
        try {
            const { userId } = req.params;
            const { limit = 10, offset = 0 } = req.query;

            const transactions = await db.RewardsTransaction.findAndCountAll({
                where: { user_id: userId },
                order: [['created_at', 'DESC']],
                limit: parseInt(limit),
                offset: parseInt(offset)
            });

            res.json({
                total: transactions.count,
                transactions: transactions.rows.map(t => ({
                    transaction_id: t.transaction_id,
                    type: t.transaction_type,
                    points: t.points_amount,
                    description: t.description,
                    balance_after: t.points_balance_after,
                    created_at: t.created_at
                }))
            });
        } catch (error) {
            console.error('Get history error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Get tier comparison
     */
    static async getTierComparison(req, res) {
        try {
            const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum'];
            const comparison = tiers.map(tier => ({
                tier,
                benefits: RewardsService.getTierBenefits(tier)
            }));

            res.json(comparison);
        } catch (error) {
            console.error('Get tier comparison error:', error);
            res.status(500).json({ error: error.message });
        }
    }

    /**
     * Get all redemption options
     */
    static async getRedemptionOptions(req, res) {
        try {
            const options = RewardsService.getAllRedemptionOptions();
            res.json(options);
        } catch (error) {
            console.error('Get redemption options error:', error);
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = RewardsController;
