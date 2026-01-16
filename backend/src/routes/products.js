const express = require('express');
const { optionalAuth } = require('../middleware/auth');
const { validateCreateProduct, validate } = require('../utils/validators');
const productController = require('../controllers/productController');

const router = express.Router();

// Public routes
router.get('/', optionalAuth, productController.getProducts);
router.get('/categories', productController.getCategories);
router.get('/:id', productController.getProduct);

// Admin routes (protected)
const { authMiddleware } = require('../middleware/auth');
router.post('/', authMiddleware, validateCreateProduct, validate, productController.createProduct);
router.put('/:id', authMiddleware, productController.updateProduct);
router.delete('/:id', authMiddleware, productController.deleteProduct);

module.exports = router;
