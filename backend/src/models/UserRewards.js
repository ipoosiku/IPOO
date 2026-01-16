const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const UserRewards = sequelize.define('UserRewards', {
        user_rewards_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true,
            references: { model: 'Users', key: 'user_id' }
        },
        total_points: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            comment: 'Total lifetime points'
        },
        current_points: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            comment: 'Available points for redemption'
        },
        tier: {
            type: DataTypes.ENUM('Bronze', 'Silver', 'Gold', 'Platinum'),
            defaultValue: 'Bronze',
            comment: 'Customer loyalty tier'
        },
        tier_points_threshold: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            comment: 'Points earned at current tier level'
        },
        instant_discount_percentage: {
            type: DataTypes.DECIMAL(5, 2),
            defaultValue: 0.5,
            comment: 'Instant discount percentage based on tier'
        },
        free_delivery_monthly: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            comment: 'Free deliveries remaining this month'
        },
        last_tier_upgrade_date: {
            type: DataTypes.DATE,
            comment: 'Date of last tier upgrade'
        },
        points_last_activity_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            comment: 'Last activity date for expiry tracking'
        },
        referral_count: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            comment: 'Number of successful referrals'
        },
        account_created_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        birthday: {
            type: DataTypes.DATE,
            comment: 'Customer birthday for bonus points'
        },
        tier_upgrade_bonus_received: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            comment: 'One-time tier upgrade bonus tracking'
        },
        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        updated_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            onUpdate: DataTypes.NOW
        }
    }, {
        tableName: 'user_rewards',
        timestamps: false,
        indexes: [
            { fields: ['user_id'] },
            { fields: ['tier'] },
            { fields: ['current_points'] }
        ]
    });

    return UserRewards;
};
