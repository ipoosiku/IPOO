const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const sequelize = require('./src/config/database');
const setupAssociations = require('./src/models/associations');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// MIDDLEWARE
// ============================================
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// CORS - Allow Firebase frontend and local development
app.use(cors({
  origin: [
    'https://ipoo-6e52f.web.app',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'idempotency-key']
}));

app.use(morgan('dev'));

// ============================================
// MODELS & ROUTES
// ============================================
setupAssociations();

const authRoutes = require('./src/routes/auth');
const productRoutes = require('./src/routes/products');
const orderRoutes = require('./src/routes/orders');

// ============================================
// API ENDPOINTS
// ============================================
app.get('/', (req, res) => {
    res.json({ 
        success: true, 
        message: 'IPOO Backend API - Running Strong',
        version: '1.0.0',
        status: 'online'
    });
});

app.get('/favicon.ico', (req, res) => res.status(204).send());

app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK',
        database: sequelize.connectionManager ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', orderRoutes);

// ============================================
// ERROR HANDLING
// ============================================
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        error: 'Route not found',
        path: req.originalUrl
    });
});

app.use((err, req, res, next) => {
    console.error('❌ Error:', err.message);
    res.status(err.status || 500).json({
        success: false,
        error: err.message || 'Internal Server Error'
    });
});

// ============================================
// DATABASE & SERVER
// ============================================
async function startServer() {
    try {
        // Test database connection
        await sequelize.authenticate();
        console.log('✅ Database connected');
        
        // Sync database
        await sequelize.sync({ alter: false });
        console.log('✅ Database synchronized');
        
        // Start server
        app.listen(PORT, () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
            console.log(`📍 API: http://localhost:${PORT}/api/v1`);
            console.log(`📍 Products: http://localhost:${PORT}/api/v1/products`);
            console.log(`\n🚀 Backend is STRONG and READY`);
        });
        
    } catch (error) {
        console.error('❌ Startup failed:', error.message);
        process.exit(1);
    }
}

// Handle uncaught errors
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason) => {
    console.error('❌ Unhandled Rejection:', reason);
    process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('\n⏹️ Shutting down gracefully...');
    await sequelize.close();
    process.exit(0);
});

// Start the server
startServer();
