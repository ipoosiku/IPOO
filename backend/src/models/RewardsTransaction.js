const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RewardsTransaction = sequelize.define('RewardsTransaction', {
        transaction_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'Users', key: 'user_id' }
        },
        transaction_type: {
            type: DataTypes.ENUM(
                'order_purchase',
                'referral_bonus',
                'tier_upgrade',
                'ordering_streak',
                'early_morning_bonus',
                'large_order_bonus',
                'review_bonus',
                'social_share_bonus',
                'milestone_bonus',
                'birthday_bonus',
                'onboarding_bonus',
                'profile_complete_bonus',
                'anniversary_bonus',
                'survey_bonus',
                'redemption',
                'expiry',
                'admin_adjustment'
            ),
            allowNull: false,
            comment: 'Type of transaction'
        },
        points_amount: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Points earned (+) or redeemed (-)'
        },
        related_order_id: {
            type: DataTypes.INTEGER,
            references: { model: 'Orders', key: 'order_id' },
            comment: 'Order ID if transaction related to purchase'
        },
        related_deal_id: {
            type: DataTypes.INTEGER,
            comment: 'Deal ID if transaction related to deal'
        },
        description: {
            type: DataTypes.STRING(255),
            comment: 'Human-readable description'
        },
        points_balance_after: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Points balance after this transaction'
        },
        tier_after: {
            type: DataTypes.ENUM('Bronze', 'Silver', 'Gold', 'Platinum'),
            comment: 'Tier after this transaction'
        },
        metadata: {
            type: DataTypes.JSON,
            comment: 'Additional transaction details (e.g., streak count, multiplier)'
        },
        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'rewards_transactions',
        timestamps: false,
        indexes: [
            { fields: ['user_id'] },
            { fields: ['transaction_type'] },
            { fields: ['related_order_id'] },
            { fields: ['created_at'] }
        ]
    });

    return RewardsTransaction;
};
