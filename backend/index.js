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

// Root endpoint
app.get('/', (req, res) => {
    res.json({ 
        success: true,
        message: 'IPOO Backend API',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            api: '/api/v1',
            products: '/api/v1/products',
            auth: '/api/v1/auth',
            orders: '/api/v1/orders'
        }
    });
});

// Favicon
app.get('/favicon.ico', (req, res) => {
    res.status(204).send();
});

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

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
