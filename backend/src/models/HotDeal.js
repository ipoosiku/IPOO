const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const HotDeal = sequelize.define('HotDeal', {
        deal_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        product_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'Products', key: 'product_id' }
        },
        product_name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            comment: 'Product name snapshot'
        },
        deal_type: {
            type: DataTypes.ENUM('flash', 'bulk_saver', 'clearance', 'new_product', 'category_weekly'),
            allowNull: false,
            comment: 'Type of deal'
        },
        regular_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            comment: 'Regular selling price'
        },
        deal_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            comment: 'Special deal price'
        },
        discount_percentage: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: false,
            comment: 'Discount percentage'
        },
        minimum_quantity: {
            type: DataTypes.INTEGER,
            defaultValue: 1,
            comment: 'Minimum units to purchase'
        },
        start_time: {
            type: DataTypes.DATE,
            allowNull: false,
            comment: 'Deal start time'
        },
        end_time: {
            type: DataTypes.DATE,
            allowNull: false,
            comment: 'Deal end time'
        },
        initial_stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Total units available'
        },
        remaining_stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Units still available'
        },
        status: {
            type: DataTypes.ENUM('pending', 'active', 'ended', 'paused', 'cancelled'),
            defaultValue: 'pending',
            comment: 'Deal status'
        },
        tier_early_access: {
            type: DataTypes.JSON,
            defaultValue: {
                platinum: -6,
                gold: -4,
                silver: -2,
                bronze: 0
            },
            comment: 'Hours of early access per tier (negative = hours before)'
        },
        points_eligible: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
            comment: 'Can customers earn points on this deal'
        },
        supplier_id: {
            type: DataTypes.INTEGER,
            references: { model: 'Suppliers', key: 'supplier_id' },
            comment: 'Supplier funding this deal'
        },
        funding_type: {
            type: DataTypes.ENUM('supplier_funded', 'iprocure_funded', 'split_funded'),
            defaultValue: 'supplier_funded',
            comment: 'Who is funding the discount'
        },
        margin_after_discount: {
            type: DataTypes.DECIMAL(5, 2),
            comment: 'Margin percentage after discount'
        },
        bulk_pricing_tiers: {
            type: DataTypes.JSON,
            comment: 'Optional tiered pricing for bulk purchases'
        },
        expiry_date: {
            type: DataTypes.DATE,
            comment: 'Product expiry date (for clearance deals)'
        },
        badge_text: {
            type: DataTypes.STRING(50),
            comment: 'Badge to display (FLASH, BULK SAVER, etc.)'
        },
        created_by: {
            type: DataTypes.INTEGER,
            comment: 'Admin user who created deal'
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
        tableName: 'hot_deals',
        timestamps: false,
        indexes: [
            { fields: ['product_id'] },
            { fields: ['status'] },
            { fields: ['deal_type'] },
            { fields: ['start_time', 'end_time'] },
            { fields: ['supplier_id'] }
        ]
    });

    return HotDeal;
};
