const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { validateSendOTP, validateVerifyOTP, validateRegister, validate } = require('../utils/validators');
const authController = require('../controllers/authController');

const router = express.Router();

// Public routes
router.post('/send-otp', validateSendOTP, validate, authController.sendOTP);
router.post('/verify-otp', validateVerifyOTP, validate, authController.verifyOTP);
router.post('/register', validateRegister, validate, authController.register);
router.post('/login', authController.login);
router.post('/refresh-token', authController.refreshToken);

// Protected routes
router.get('/me', authMiddleware, authController.getCurrentUser);
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;
