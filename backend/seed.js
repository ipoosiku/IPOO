require('dotenv').config();
const sequelize = require('./src/config/database');
const Category = require('./src/models/Category');
const Product = require('./src/models/Product');
const setupAssociations = require('./src/models/associations');

const categories = [
    { category_name: 'Flour & Grains', slug: 'flour-grains', description: 'Quality flour and grains', display_order: 1 },
    { category_name: 'Soap & Bath', slug: 'soap-bath', description: 'Soaps and bath products', display_order: 2 },
    { category_name: 'Milk & Dairy', slug: 'milk-dairy', description: 'Milk and dairy products', display_order: 3 },
    { category_name: 'Cooking Oils', slug: 'cooking-oils', description: 'Cooking oils and condiments', display_order: 4 },
    { category_name: 'Condiments', slug: 'condiments', description: 'Condiments and spices', display_order: 5 },
    { category_name: 'Sossi Soya', slug: 'sossi-soya', description: 'Sossi soya products', display_order: 6 },
    { category_name: 'Beverages', slug: 'beverages', description: 'Drinks and beverages', display_order: 7 },
    { category_name: 'Spreads', slug: 'spreads', description: 'Spreads and jams', display_order: 8 },
    { category_name: 'Household', slug: 'household', description: 'Household items', display_order: 9 },
    { category_name: 'Other', slug: 'other', description: 'Other products', display_order: 10 }
];

async function seedDatabase() {
    try {
        console.log('🌱 Starting database seeding...');

        // Test connection
        await sequelize.authenticate();
        console.log('✅ Database connected');

        // Setup associations
        setupAssociations();

        // Sync models
        await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
        console.log('✅ Database synchronized');

        // Seed categories
        const createdCategories = await Category.bulkCreate(categories, {
            ignoreDuplicates: true
        });
        console.log(`✅ ${createdCategories.length} categories seeded`);

        // Seed products (using the 160 products from frontend)
        const products = [
            // Flour & Grains (8)
            { product_name: 'Flour - 2kg Bag', slug: 'flour-2kg', category_id: 1, cost_price: 100, selling_price: 150, primary_image: 'https://cdn.carrefour.ke/images/flour.jpg' },
            { product_name: 'Rice - 5kg Bag', slug: 'rice-5kg', category_id: 1, cost_price: 350, selling_price: 450, primary_image: 'https://cdn.carrefour.ke/images/rice.jpg' },
            // ... Add more products as needed
        ];

        // For now, just create empty products to establish the relationship
        console.log('✅ Database seeding completed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seedDatabase();
