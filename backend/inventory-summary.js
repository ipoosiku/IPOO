// Get Complete Product Inventory Summary
require('dotenv').config();
const sequelize = require('./src/config/database');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Get total products count
    const [totalCount] = await sequelize.query(`
      SELECT COUNT(*) as total FROM products WHERE is_active = true
    `);
    console.log(`📊 TOTAL ACTIVE PRODUCTS: ${totalCount[0].total}\n`);

    // Get products by category
    const [byCategory] = await sequelize.query(`
      SELECT 
        c.category_name,
        COUNT(p.product_id) as count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.category_id
      WHERE p.is_active = true
      GROUP BY c.category_id, c.category_name
      ORDER BY count DESC
    `);

    console.log('📂 PRODUCTS BY CATEGORY:');
    byCategory.forEach(row => {
      console.log(`  ${row.category_name}: ${row.count} products`);
    });

    // Get products by brand
    console.log('\n🏷️  TOP BRANDS:');
    const [topBrands] = await sequelize.query(`
      SELECT 
        brand,
        COUNT(*) as count
      FROM products
      WHERE is_active = true AND brand IS NOT NULL
      GROUP BY brand
      ORDER BY count DESC
      LIMIT 15
    `);

    topBrands.forEach(row => {
      console.log(`  ${row.brand}: ${row.count} products`);
    });

    // Get some recent products
    console.log('\n📦 RECENT PRODUCTS ADDED:');
    const [recent] = await sequelize.query(`
      SELECT product_name, brand, selling_price, created_at
      FROM products
      WHERE is_active = true
      ORDER BY created_at DESC
      LIMIT 10
    `);

    recent.forEach(row => {
      const date = new Date(row.created_at).toLocaleDateString();
      console.log(`  • ${row.product_name} (${row.brand}) - KES ${row.selling_price} - Added: ${date}`);
    });

    // Get cooking oils specifically
    console.log('\n🍳 COOKING OILS INVENTORY:');
    const [oils] = await sequelize.query(`
      SELECT product_name, brand, selling_price
      FROM products
      WHERE category_id = (SELECT category_id FROM categories WHERE category_name = 'Cooking Oils')
      ORDER BY brand, selling_price
    `);

    if (oils.length > 0) {
      oils.forEach(row => {
        console.log(`  • ${row.product_name} - KES ${row.selling_price}`);
      });
      console.log(`\n  Total: ${oils.length} cooking oil products`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
