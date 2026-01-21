const express = require('express');
const { optionalAuth } = require('../middleware/auth');
const { validateCreateProduct, validate } = require('../utils/validators');
const { requireRole } = require('../middleware/rbac');
const productController = require('../controllers/productController');

const router = express.Router();

// Public routes
router.get('/', optionalAuth, productController.getProducts);
router.get('/categories', productController.getCategories);
router.get('/:id', productController.getProduct);

// Admin routes (protected with RBAC)
const { authMiddleware } = require('../middleware/auth');
router.post('/', authMiddleware, requireRole('admin', 'seller'), validateCreateProduct, validate, productController.createProduct);
router.put('/:id', authMiddleware, requireRole('admin', 'seller'), productController.updateProduct);
router.delete('/:id', authMiddleware, requireRole('admin'), productController.deleteProduct);

module.exports = router;
