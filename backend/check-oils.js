require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Get all cooking oils
    const oils = await sequelize.query(`
      SELECT product_id, product_name, brand 
      FROM products 
      WHERE product_name LIKE '%Rina%' 
         OR product_name LIKE '%Fresh Fri%'
         OR product_name LIKE '%Salit%'
         OR product_name LIKE '%Somo%'
      LIMIT 30
    `);

    console.log('Found cooking oil products:');
    oils[0].forEach(p => {
      console.log(`  ${p.product_id}: ${p.product_name}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
})();
