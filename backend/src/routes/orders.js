const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { idempotencyMiddleware } = require('../middleware/idempotency');
const { validateCreateOrder, validate } = require('../utils/validators');
const { requireRole } = require('../middleware/rbac');
const orderController = require('../controllers/orderController');

const router = express.Router();

// Protected routes
router.use(authMiddleware);

// User routes
router.get('/', orderController.getUserOrders);
router.post('/', idempotencyMiddleware, validateCreateOrder, validate, orderController.createOrder);
router.get('/:order_id', orderController.getOrderDetails);
router.post('/:order_id/cancel', orderController.cancelOrder);

// Admin routes (only admins can update order status)
router.put('/:order_id/status', requireRole('admin'), orderController.updateOrderStatus);

module.exports = router;
