const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const DealPurchase = sequelize.define('DealPurchase', {
        purchase_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        deal_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'HotDeals', key: 'deal_id' }
        },
        order_id: {
            type: DataTypes.INTEGER,
            references: { model: 'Orders', key: 'order_id' },
            comment: 'Associated order'
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'Users', key: 'user_id' }
        },
        quantity_purchased: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Units purchased in this deal'
        },
        deal_price_at_purchase: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            comment: 'Deal price at time of purchase'
        },
        total_amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            comment: 'Total amount paid for this deal'
        },
        tier_at_purchase: {
            type: DataTypes.ENUM('Bronze', 'Silver', 'Gold', 'Platinum'),
            comment: 'Tier when purchase made'
        },
        points_earned: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            comment: 'Points earned on this purchase'
        },
        purchased_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'deal_purchases',
        timestamps: false,
        indexes: [
            { fields: ['deal_id'] },
            { fields: ['user_id'] },
            { fields: ['order_id'] },
            { fields: ['purchased_at'] }
        ]
    });

    return DealPurchase;
};
