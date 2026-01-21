const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('express-async-errors');
require('dotenv').config();

const sequelize = require('./src/config/database');
const setupAssociations = require('./src/models/associations');
const errorHandler = require('./src/middleware/errorHandler');
const customRateLimit = require('./src/middleware/rateLimit');
const { sanitizeInput } = require('./src/middleware/validation');
const { requireAuth } = require('./src/middleware/rbac');

// Setup model associations
setupAssociations();

// Import routes
const authRoutes = require('./src/routes/auth');
const productRoutes = require('./src/routes/products');
const orderRoutes = require('./src/routes/orders');

const app = express();

// ============================================
// 1. MIDDLEWARE
// ============================================

// Security
app.use(helmet());
app.use(compression());

// CORS
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    credentials: true
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Input sanitization
app.use(sanitizeInput);

// Logging
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Too many requests from this IP, please try again later.'
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    skipSuccessfulRequests: true
});

app.use(limiter);

// ============================================
// 2. ROUTES
// ============================================

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// API routes
app.use(`/api/v1/auth`, authLimiter, authRoutes);
app.use(`/api/v1/products`, productRoutes);
app.use(`/api/v1/orders`, orderRoutes);

// ============================================
// 3. ERROR HANDLING
// ============================================

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl
    });
});

// Global error handler
app.use(errorHandler);

// ============================================
// 4. SERVER STARTUP
// ============================================

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Test DB connection
        await sequelize.authenticate();
        console.log('✅ Database connected');

        // Disable foreign key constraints for sync (SQLite compatibility)
        await sequelize.query('PRAGMA foreign_keys = OFF');
        
        // Sync models
        await sequelize.sync({ alter: process.env.NODE_ENV === 'development', force: false });
        
        // Re-enable foreign key constraints
        await sequelize.query('PRAGMA foreign_keys = ON');
        
        console.log('✅ Database synchronized');

        app.listen(PORT, () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
            console.log(`📡 API Base URL: http://localhost:${PORT}/api/v1`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
