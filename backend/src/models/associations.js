const Product = require('./Product');
const Category = require('./Category');
const User = require('./User');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const CartItem = require('./CartItem');
const OTPCode = require('./OTPCode');

// Setup all associations
const setupAssociations = () => {
    // Category to Product
    Category.hasMany(Product, {
        foreignKey: 'category_id',
        as: 'products'
    });

    Product.belongsTo(Category, {
        foreignKey: 'category_id',
        as: 'category'
    });

    // User to Order
    User.hasMany(Order, {
        foreignKey: 'user_id',
        as: 'orders'
    });

    Order.belongsTo(User, {
        foreignKey: 'user_id',
        as: 'user'
    });

    // Order to OrderItem
    Order.hasMany(OrderItem, {
        foreignKey: 'order_id',
        as: 'items'
    });

    OrderItem.belongsTo(Order, {
        foreignKey: 'order_id'
    });

    // Product to OrderItem
    Product.hasMany(OrderItem, {
        foreignKey: 'product_id'
    });

    OrderItem.belongsTo(Product, {
        foreignKey: 'product_id',
        as: 'product'
    });

    // User to CartItem
    User.hasMany(CartItem, {
        foreignKey: 'user_id',
        as: 'cart_items'
    });

    CartItem.belongsTo(User, {
        foreignKey: 'user_id'
    });

    // Product to CartItem
    Product.hasMany(CartItem, {
        foreignKey: 'product_id'
    });

    CartItem.belongsTo(Product, {
        foreignKey: 'product_id',
        as: 'product'
    });

    // User to OTPCode (loose relationship - only for reference, not enforced)
    // We don't enforce foreign keys here because OTPCode is created before User exists
    // User.hasMany(OTPCode, {
    //     foreignKey: 'phone_number',
    //     sourceKey: 'phone_number'
    // });

    console.log('✅ Model associations configured');
};

module.exports = setupAssociations;
