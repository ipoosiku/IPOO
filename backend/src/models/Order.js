const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
    order_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    order_number: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },
    user_id: DataTypes.INTEGER,
    items_total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    delivery_fee: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    discount_amount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    delivery_address: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    delivery_latitude: DataTypes.DECIMAL(10, 8),
    delivery_longitude: DataTypes.DECIMAL(11, 8),
    delivery_phone: {
        type: DataTypes.STRING(15),
        allowNull: false
    },
    delivery_notes: DataTypes.TEXT,
    payment_method: {
        type: DataTypes.STRING(20),
        defaultValue: 'cash',
        validate: {
            isIn: [['cash', 'mpesa', 'credit', 'bank_transfer', 'stripe']]
        }
    },
    payment_status: {
        type: DataTypes.STRING(20),
        defaultValue: 'pending',
        validate: {
            isIn: [['pending', 'paid', 'failed', 'refunded']]
        }
    },
    payment_reference: DataTypes.STRING(100),
    paid_at: DataTypes.DATE,
    status: {
        type: DataTypes.STRING(30),
        defaultValue: 'pending',
        validate: {
            isIn: [['pending', 'confirmed', 'processing', 'out_for_delivery', 'delivered', 'cancelled', 'rejected']]
        }
    },
    confirmed_at: DataTypes.DATE,
    processing_at: DataTypes.DATE,
    out_for_delivery_at: DataTypes.DATE,
    delivered_at: DataTypes.DATE,
    cancelled_at: DataTypes.DATE,
    rejected_at: DataTypes.DATE,
    cancellation_reason: DataTypes.TEXT,
    cancelled_by: DataTypes.STRING(20),
    source: {
        type: DataTypes.STRING(20),
        defaultValue: 'app'
    },
    supplier_notes: DataTypes.TEXT,
    delivery_person: DataTypes.STRING(100),
    delivery_cost: DataTypes.DECIMAL(10, 2),
    your_cost: DataTypes.DECIMAL(10, 2),
    your_profit: DataTypes.DECIMAL(10, 2)
}, {
    tableName: 'orders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Order;
