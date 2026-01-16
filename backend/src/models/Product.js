const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
    product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    product_name: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(200),
        allowNull: false,
        unique: true
    },
    description: DataTypes.TEXT,
    category_id: DataTypes.INTEGER,
    brand: DataTypes.STRING(100),
    sku: {
        type: DataTypes.STRING(50),
        unique: true
    },
    barcode: DataTypes.STRING(100),
    cost_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    selling_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    markup_percent: DataTypes.DECIMAL(5, 2),
    primary_image: DataTypes.STRING(500),
    image_gallery: DataTypes.JSON,
    stock_status: {
        type: DataTypes.STRING(20),
        defaultValue: 'in_stock',
        validate: {
            isIn: [['in_stock', 'out_of_stock', 'discontinued']]
        }
    },
    unit: DataTypes.STRING(50),
    weight_grams: DataTypes.INTEGER,
    dimensions: DataTypes.JSON,
    tags: DataTypes.JSON,
    search_keywords: DataTypes.TEXT,
    views_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    orders_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    rating_avg: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 0
    },
    rating_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    is_featured: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    deleted_at: DataTypes.DATE
}, {
    tableName: 'products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Product;
