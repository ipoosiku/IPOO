const { body, validationResult } = require('express-validator');

// Auth Validators
const validateSendOTP = [
    body('phone_number')
        .matches(/^(\+254|0)(7|1)\d{8}$/)
        .withMessage('Invalid Kenyan phone number format')
];

const validateVerifyOTP = [
    body('phone_number')
        .matches(/^(\+254|0)(7|1)\d{8}$/)
        .withMessage('Invalid phone number'),
    body('otp_code')
        .isLength({ min: 4, max: 6 })
        .withMessage('Invalid OTP format')
];

const validateRegister = [
    body('phone_number')
        .matches(/^(\+254|0)(7|1)\d{8}$/)
        .withMessage('Invalid phone number'),
    body('pin')
        .isLength({ min: 4, max: 4 })
        .withMessage('PIN must be 4 digits'),
    body('shop_name')
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage('Shop name must be 3-100 characters'),
    body('latitude')
        .isDecimal()
        .withMessage('Invalid latitude'),
    body('longitude')
        .isDecimal()
        .withMessage('Invalid longitude')
];

// Product Validators
const validateCreateProduct = [
    body('product_name')
        .trim()
        .isLength({ min: 3, max: 200 })
        .withMessage('Product name must be 3-200 characters'),
    body('category_id')
        .isInt()
        .withMessage('Category must be valid'),
    body('selling_price')
        .isDecimal({ min: 0.01 })
        .withMessage('Price must be greater than 0'),
    body('cost_price')
        .isDecimal({ min: 0 })
        .withMessage('Cost price must be valid')
];

// Order Validators
const validateCreateOrder = [
    body('delivery_address')
        .trim()
        .isLength({ min: 5 })
        .withMessage('Delivery address required'),
    body('delivery_phone')
        .matches(/^(\+254|0)(7|1)\d{8}$/)
        .withMessage('Invalid phone number'),
    body('payment_method')
        .isIn(['cash', 'mpesa', 'credit', 'bank_transfer', 'stripe'])
        .withMessage('Invalid payment method'),
    body('items')
        .isArray({ min: 1 })
        .withMessage('Order must have at least 1 item')
];

// Validation middleware
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }
    next();
};

module.exports = {
    validateSendOTP,
    validateVerifyOTP,
    validateRegister,
    validateCreateProduct,
    validateCreateOrder,
    validate
};
