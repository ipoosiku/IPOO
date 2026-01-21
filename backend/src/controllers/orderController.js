const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const User = require('../models/User');
const { generateOrderNumber, paginate } = require('../utils/helpers');
const SMSService = require('../services/smsNotificationService');
const sequelize = require('../config/database');

// Create order
exports.createOrder = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    try {
        const { items, delivery_address, delivery_phone, payment_method, delivery_notes } = req.body;
        const user_id = req.user.user_id;

        // Validate items
        if (!items || items.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Order must have at least 1 item'
            });
        }

        // Calculate totals
        let items_total = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findByPk(item.product_id, { transaction });
            if (!product) {
                throw new Error(`Product ${item.product_id} not found`);
            }

            const subtotal = product.selling_price * item.quantity;
            items_total += subtotal;

            orderItems.push({
                product_id: item.product_id,
                product_name: product.product_name,
                product_image: product.primary_image,
                cost_price: product.cost_price,
                unit_price: product.selling_price,
                quantity: item.quantity,
                subtotal,
                item_cost: product.cost_price * item.quantity,
                item_profit: (product.selling_price - product.cost_price) * item.quantity
            });
        }

        // Create order
        const order_number = generateOrderNumber();
        const total_amount = items_total; // Can add delivery fee later

        const order = await Order.create({
            order_number,
            user_id,
            items_total,
            total_amount,
            delivery_address,
            delivery_phone,
            payment_method,
            delivery_notes,
            status: 'pending'
        }, { transaction });

        // Create order items
        await Promise.all(
            orderItems.map(item => 
                OrderItem.create({ ...item, order_id: order.order_id }, { transaction })
            )
        );

        // Update product order counts
        for (const item of items) {
            await Product.increment('orders_count', {
                where: { product_id: item.product_id },
                transaction
            });
        }

        await transaction.commit();

        // Send SMS notification asynchronously (don't wait)
        const userPhone = delivery_phone || req.user.phone;
        if (userPhone) {
            SMSService.sendOrderConfirmation(
                userPhone, 
                order.order_number, 
                order.total_amount, 
                items.length
            ).catch(err => console.error('SMS send error:', err));
        }

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: {
                order_id: order.order_id,
                order_number: order.order_number,
                total_amount: order.total_amount,
                status: order.status
            }
        });
    } catch (error) {
        await transaction.rollback();
        next(error);
    }
};

// Get user's orders
exports.getUserOrders = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        const { offset } = paginate(page, limit);
        const user_id = req.user.user_id;

        let where = { user_id };
        if (status) {
            where.status = status;
        }

        const { count, rows } = await Order.findAndCountAll({
            where,
            offset,
            limit,
            order: [['created_at', 'DESC']],
            include: [{ model: OrderItem, as: 'items' }]
        });

        res.json({
            success: true,
            data: rows,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(count / limit)
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get order details
exports.getOrderDetails = async (req, res, next) => {
    try {
        const { order_id } = req.params;
        const user_id = req.user.user_id;

        const order = await Order.findOne({
            where: { order_id, user_id },
            include: [{ model: OrderItem, as: 'items' }]
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        next(error);
    }
};

// Cancel order
exports.cancelOrder = async (req, res, next) => {
    try {
        const { order_id } = req.params;
        const { reason } = req.body;
        const user_id = req.user.user_id;

        const order = await Order.findOne({
            where: { order_id, user_id }
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        if (!['pending', 'confirmed'].includes(order.status)) {
            return res.status(400).json({
                success: false,
                error: 'Can only cancel pending or confirmed orders'
            });
        }

        await order.update({
            status: 'cancelled',
            cancellation_reason: reason,
            cancelled_by: 'user',
            cancelled_at: new Date()
        });

        // Send SMS cancellation notification
        if (order.delivery_phone) {
            SMSService.sendOrderCancelled(order.delivery_phone, order.order_number, reason)
                .catch(err => console.error('SMS send error:', err));
        }

        res.json({
            success: true,
            message: 'Order cancelled successfully',
            data: order
        });
    } catch (error) {
        next(error);
    }
};

// Update order status (Admin only)
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { order_id } = req.params;
        const { status } = req.body;

        const order = await Order.findByPk(order_id, {
            include: [{ model: User, as: 'user', attributes: ['phone'] }]
        });
        
        if (!order) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        const oldStatus = order.status;
        await order.update({ status, updated_at: new Date() });

        // Send SMS based on status change
        const phone = order.delivery_phone || order.user?.phone;
        if (phone) {
            if (status === 'confirmed') {
                SMSService.sendPaymentReceived(phone, order.order_number, order.total_amount)
                    .catch(err => console.error('SMS send error:', err));
            } else if (status === 'shipped') {
                SMSService.sendOrderShipped(phone, order.order_number)
                    .catch(err => console.error('SMS send error:', err));
            } else if (status === 'delivered') {
                SMSService.sendOrderDelivered(phone, order.order_number)
                    .catch(err => console.error('SMS send error:', err));
            }
        }

        res.json({
            success: true,
            message: 'Order status updated',
            data: order
        });
    } catch (error) {
        next(error);
    }
};
