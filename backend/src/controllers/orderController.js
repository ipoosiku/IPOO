const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const User = require('../models/User');
const { generateOrderNumber, paginate } = require('../utils/helpers');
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

        const order = await Order.findByPk(order_id);
        if (!order) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        await order.update({ status, updated_at: new Date() });

        res.json({
            success: true,
            message: 'Order status updated',
            data: order
        });
    } catch (error) {
        next(error);
    }
};
