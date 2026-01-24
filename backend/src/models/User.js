const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    phone_number: {
        type: DataTypes.STRING(15),
        allowNull: false,
        unique: true,
        validate: { isDecimal: true }
    },
    pin_hash: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    shop_name: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    shop_description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    latitude: DataTypes.DECIMAL(10, 8),
    longitude: DataTypes.DECIMAL(11, 8),
    address: DataTypes.STRING(255),
    area: DataTypes.STRING(100),
    landmark: DataTypes.STRING(255),
    email: DataTypes.STRING(100),
    profile_image: DataTypes.STRING(500),
    fcm_token: DataTypes.STRING(500),
    is_verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    credit_limit: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    outstanding_balance: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    total_orders: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    lifetime_value: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    last_order_date: DataTypes.DATE,
    last_login: DataTypes.DATE,
    status: {
        type: DataTypes.STRING(20),
        defaultValue: 'active',
        validate: {
            isIn: [['active', 'blocked', 'suspended']]
        }
    }
}, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = User;
