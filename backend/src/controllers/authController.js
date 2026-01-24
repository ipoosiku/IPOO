const User = require('../models/User');
const OTPCode = require('../models/OTPCode');
const { generateOTP } = require('../utils/helpers');
const { hashPassword, comparePassword } = require('../utils/encryption');
const { generateToken, generateRefreshToken } = require('../utils/jwt');
const { sendOTP } = require('../services/smsService');
const sequelize = require('../config/database');

// 1. Send OTP
exports.sendOTP = async (req, res, next) => {
    try {
        const { phone_number } = req.body;

        // Generate 6-digit OTP
        const otp_code = generateOTP(6);
        const expires_at = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

        // Save to database
        await OTPCode.create({
            phone_number,
            otp_code,
            purpose: 'login',
            expires_at,
            ip_address: req.ip,
            user_agent: req.get('user-agent')
        });

        // Send SMS
        await sendOTP(phone_number, otp_code);

        res.json({
            success: true,
            message: `OTP sent to ${phone_number}`,
            data: {
                phone_number,
                expires_in: 300
            }
        });
    } catch (error) {
        next(error);
    }
};

// 2. Verify OTP
exports.verifyOTP = async (req, res, next) => {
    try {
        const { phone_number, otp_code } = req.body;

        // Find valid OTP
        const otp = await OTPCode.findOne({
            where: {
                phone_number,
                otp_code,
                verified: false,
                expires_at: { [sequelize.Sequelize.Op.gt]: new Date() }
            }
        });

        if (!otp) {
            return res.status(400).json({
                success: false,
                error: 'Invalid or expired OTP'
            });
        }

        // Mark as verified
        await otp.update({ verified: true, verified_at: new Date() });

        res.json({
            success: true,
            message: 'OTP verified successfully',
            data: { phone_number }
        });
    } catch (error) {
        next(error);
    }
};

// 3. Register New User
exports.register = async (req, res, next) => {
    try {
        const { phone_number, pin, shop_name, latitude, longitude, address, area, landmark } = req.body;

        // Check if OTP was verified
        const otp = await OTPCode.findOne({
            where: { phone_number, verified: true }
        });

        if (!otp) {
            return res.status(400).json({
                success: false,
                error: 'Please verify OTP first'
            });
        }

        // Check if user exists
        const existingUser = await User.findOne({ where: { phone_number } });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'User already exists'
            });
        }

        // Hash PIN
        const pin_hash = await hashPassword(pin);

        // Create user
        const user = await User.create({
            phone_number,
            pin_hash,
            shop_name,
            latitude,
            longitude,
            address,
            area,
            landmark,
            is_verified: true
        });

        // Generate tokens
        const token = generateToken({ user_id: user.user_id, phone_number });
        const refreshToken = generateRefreshToken({ user_id: user.user_id });

        // Mark OTP as used
        await otp.destroy();

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: {
                user: {
                    user_id: user.user_id,
                    phone_number: user.phone_number,
                    shop_name: user.shop_name,
                    latitude: user.latitude,
                    longitude: user.longitude
                },
                token,
                refreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// 4. Set PIN (after OTP verification)
exports.setPIN = async (req, res, next) => {
    try {
        const { phone_number, pin_code } = req.body;

        // Check if OTP was verified
        const otp = await OTPCode.findOne({
            where: { phone_number, verified: true }
        });

        if (!otp) {
            return res.status(400).json({
                success: false,
                error: 'Please verify OTP first'
            });
        }

        // Check if user already has a PIN (prevent re-registration)
        const existingUser = await User.findOne({ where: { phone_number } });
        if (existingUser && existingUser.pin_hash) {
            return res.status(400).json({
                success: false,
                error: 'User already registered with this phone number'
            });
        }

        // Hash PIN
        const pin_hash = await hashPassword(pin_code);

        // Create or update user with PIN
        let user;
        if (existingUser) {
            user = await existingUser.update({
                pin_hash,
                is_verified: true
            });
        } else {
            user = await User.create({
                phone_number,
                pin_hash,
                is_verified: true
            });
        }

        res.json({
            success: true,
            message: 'PIN set successfully',
            data: {
                user_id: user.user_id,
                phone_number: user.phone_number,
                message: 'Please complete your shop setup'
            }
        });
    } catch (error) {
        next(error);
    }
};

// 5. Complete Setup (shop details)
exports.completeSetup = async (req, res, next) => {
    try {
        const { phone_number, shopName, location, desc, latitude, longitude, address, area, landmark } = req.body;

        // Find user by phone
        let user = await User.findOne({ where: { phone_number } });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found. Please register first'
            });
        }

        if (!user.pin_hash) {
            return res.status(400).json({
                success: false,
                error: 'Please set PIN first'
            });
        }

        // Update user with shop details
        user = await user.update({
            shop_name: shopName || user.shop_name,
            shop_description: desc || user.shop_description,
            latitude: latitude || user.latitude,
            longitude: longitude || user.longitude,
            address: address || user.address,
            area: area || user.area,
            landmark: landmark || user.landmark,
            status: 'active'
        });

        // Generate tokens
        const token = generateToken({ user_id: user.user_id, phone_number });
        const refreshToken = generateRefreshToken({ user_id: user.user_id });

        res.status(201).json({
            success: true,
            message: 'Setup completed successfully',
            data: {
                user: {
                    user_id: user.user_id,
                    phone_number: user.phone_number,
                    shop_name: user.shop_name,
                    status: user.status
                },
                token,
                refreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// 6. Login
exports.login = async (req, res, next) => {
    try {
        const { phone_number, pin_code } = req.body;

        // Find user
        const user = await User.findOne({ where: { phone_number } });
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            });
        }

        // Check PIN
        const isValidPIN = await comparePassword(pin_code, user.pin_hash);
        if (!isValidPIN) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            });
        }

        // Check if user is active
        if (user.status !== 'active') {
            return res.status(403).json({
                success: false,
                error: 'Account is ' + user.status
            });
        }

        // Generate tokens
        const token = generateToken({ user_id: user.user_id, phone_number });
        const refreshToken = generateRefreshToken({ user_id: user.user_id });

        // Update last login
        await user.update({ last_login: new Date() });

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    user_id: user.user_id,
                    phone_number: user.phone_number,
                    shop_name: user.shop_name,
                    area: user.area,
                    profile_image: user.profile_image
                },
                token,
                refreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// 5. Refresh Token
exports.refreshToken = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;

        // Verify refresh token
        const decoded = require('../utils/jwt').verifyRefreshToken(refreshToken);

        // Generate new tokens
        const newToken = generateToken({ user_id: decoded.user_id });
        const newRefreshToken = generateRefreshToken({ user_id: decoded.user_id });

        res.json({
            success: true,
            data: {
                token: newToken,
                refreshToken: newRefreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// 6. Get Current User
exports.getCurrentUser = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.user.user_id, {
            attributes: { exclude: ['pin_hash'] }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// 7. Logout
exports.logout = async (req, res, next) => {
    try {
        // In production, blacklist token in Redis
        res.json({
            success: true,
            message: 'Logged out successfully'
        });
    } catch (error) {
        next(error);
    }
};
