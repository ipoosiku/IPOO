const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OTPCode = sequelize.define('OTPCode', {
    otp_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    phone_number: {
        type: DataTypes.STRING(15),
        allowNull: false
    },
    otp_code: {
        type: DataTypes.STRING(6),
        allowNull: false
    },
    purpose: {
        type: DataTypes.STRING(20),
        defaultValue: 'login',
        validate: { isIn: [['login', 'register', 'password_reset']] }
    },
    expires_at: {
        type: DataTypes.DATE,
        allowNull: false
    },
    verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    verified_at: DataTypes.DATE,
    attempts: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    ip_address: DataTypes.STRING(45),
    user_agent: DataTypes.TEXT
}, {
    tableName: 'otp_codes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
});

module.exports = OTPCode;
