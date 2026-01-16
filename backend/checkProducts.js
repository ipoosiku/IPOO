const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');

async function checkProductCount() {
    try {
        // Test database connection
        await sequelize.authenticate();
        console.log('✅ Database connected successfully');

        // Count all products
        const totalProducts = await Product.count();
        console.log(`\n📊 Total Products in Database: ${totalProducts}`);

        // Count active products
        const activeProducts = await Product.count({ 
            where: { is_active: true, deleted_at: null } 
        });
        console.log(`📊 Active Products: ${activeProducts}`);

        // Count by stock status
        const inStock = await Product.count({ 
            where: { stock_status: 'in_stock', is_active: true } 
        });
        console.log(`📊 In Stock: ${inStock}`);

        const outOfStock = await Product.count({ 
            where: { stock_status: 'out_of_stock', is_active: true } 
        });
        console.log(`📊 Out of Stock: ${outOfStock}`);

        // Get some sample products
        const samples = await Product.findAll({
            limit: 5,
            order: [['created_at', 'DESC']]
        });

        if (samples.length > 0) {
            console.log('\n📦 Sample Products:');
            samples.forEach((product, index) => {
                console.log(`${index + 1}. ${product.product_name} - Price: ${product.selling_price}`);
            });
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.log('\n⚠️  Note: Make sure PostgreSQL is running and the database is created.');
        console.log('Database Connection Details:');
        console.log(`  Host: ${process.env.DB_HOST}`);
        console.log(`  Port: ${process.env.DB_PORT}`);
        console.log(`  Database: ${process.env.DB_NAME}`);
        console.log(`  User: ${process.env.DB_USER}`);
        process.exit(1);
    }
}

checkProductCount();
