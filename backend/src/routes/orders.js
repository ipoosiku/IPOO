const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { idempotencyMiddleware } = require('../middleware/idempotency');
const { validateCreateOrder, validate } = require('../utils/validators');
const orderController = require('../controllers/orderController');

const router = express.Router();

// Protected routes
router.use(authMiddleware);

// User routes
router.get('/', orderController.getUserOrders);
router.post('/', idempotencyMiddleware, validateCreateOrder, validate, orderController.createOrder);
router.get('/:order_id', orderController.getOrderDetails);
router.post('/:order_id/cancel', orderController.cancelOrder);

// Admin routes
router.put('/:order_id/status', orderController.updateOrderStatus);

module.exports = router;
