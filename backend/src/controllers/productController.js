const Product = require('../models/Product');
const Category = require('../models/Category');
const { paginate } = require('../utils/helpers');
const sequelize = require('../config/database');

// Get all products with filtering
exports.getProducts = async (req, res, next) => {
    try {
        const { category_id, search, sort, page = 1, limit = 20 } = req.query;
        const { offset } = paginate(page, limit);

        let where = { is_active: true, deleted_at: null };
        if (category_id && category_id !== 'all-products') {
            where.category_id = category_id;
        }

        if (search) {
            where[sequelize.Sequelize.Op.or] = [
                sequelize.where(sequelize.fn('LOWER', sequelize.col('product_name')), 
                    sequelize.Op.like, `%${search.toLowerCase()}%`),
                sequelize.where(sequelize.fn('LOWER', sequelize.col('search_keywords')), 
                    sequelize.Op.like, `%${search.toLowerCase()}%`)
            ];
        }

        let order = [['created_at', 'DESC']];
        if (sort === 'price_low') order = [['selling_price', 'ASC']];
        if (sort === 'price_high') order = [['selling_price', 'DESC']];
        if (sort === 'popular') order = [['orders_count', 'DESC']];
        if (sort === 'rating') order = [['rating_avg', 'DESC']];

        const { count, rows } = await Product.findAndCountAll({
            where,
            offset,
            limit,
            order,
            include: [{ 
                model: Category, 
                as: 'category',
                attributes: ['category_name', 'slug'] 
            }]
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

// Get product by ID
exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ 
                model: Category, 
                as: 'category',
                attributes: ['category_name', 'slug'] 
            }]
        });

        if (!product || product.deleted_at) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        // Increment views
        await product.increment('views_count');

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Get categories
exports.getCategories = async (req, res, next) => {
    try {
        const categories = await Category.findAll({
            where: { is_active: true },
            order: [['display_order', 'ASC']],
            attributes: ['category_id', 'category_name', 'slug', 'icon_url']
        });

        res.json({
            success: true,
            data: categories
        });
    } catch (error) {
        next(error);
    }
};

// Create product (Admin only)
exports.createProduct = async (req, res, next) => {
    try {
        const { product_name, category_id, description, cost_price, selling_price, sku, unit } = req.body;

        // Generate slug
        const slug = product_name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();

        const product = await Product.create({
            product_name,
            slug,
            category_id,
            description,
            cost_price,
            selling_price,
            sku,
            unit,
            markup_percent: ((selling_price - cost_price) / cost_price * 100).toFixed(2)
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Update product (Admin only)
exports.updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        await product.update(req.body);

        res.json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Delete product (Admin only)
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        await product.update({ deleted_at: new Date() });

        res.json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
