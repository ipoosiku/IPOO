                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    const { Sequelize } = require('sequelize');
require('dotenv').config();

// Use SQLite for local development (no PostgreSQL required)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './ipoo.db', // Local SQLite database file
    logging: false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    define: {
        timestamps: true,
        underscored: true,
        freezeTableName: true
    }
});

// Test connection
sequelize.authenticate()
    .then(() => console.log('✅ Database connected'))
    .catch(err => console.error('❌ Database connection error:', err));

// Setup associations after models are loaded
sequelize.afterConnect = async () => {
    // This will be called after all models are synced
};

module.exports = sequelize;
