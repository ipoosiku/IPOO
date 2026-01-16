require('dotenv').config();
const sequelize = require('./src/config/database');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Get all products with categories
    const [products] = await sequelize.query(`
      SELECT 
        c.category_name,
        p.product_name,
        p.brand,
        p.cost_price,
        p.selling_price,
        p.created_at
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.category_id
      WHERE p.is_active = true
      ORDER BY c.category_name ASC, p.product_name ASC
    `);

    if (products.length === 0) {
      console.log('❌ No products found in database\n');
      await sequelize.close();
      return;
    }

    let currentCategory = '';
    let categoryCount = 0;
    let totalProducts = 0;

    for (const product of products) {
      if (product.category_name !== currentCategory) {
        if (currentCategory !== '') {
          console.log('');
        }
        currentCategory = product.category_name;
        categoryCount = products.filter(p => p.category_name === currentCategory).length;
        console.log(`\n📂 ${currentCategory.toUpperCase()} (${categoryCount} products)`);
        console.log('─'.repeat(80));
      }

      totalProducts++;
      const markup = ((product.selling_price - product.cost_price) / product.cost_price * 100).toFixed(1);
      console.log(`\n${totalProducts}. ${product.product_name}`);
      console.log(`   Brand: ${product.brand}`);
      console.log(`   Cost: KES ${product.cost_price} | Selling: KES ${product.selling_price} | Markup: ${markup}%`);
      console.log(`   Added: ${new Date(product.created_at).toLocaleDateString()}`);
    }

    console.log('\n' + '='.repeat(80));
    console.log(`\n📊 TOTAL PRODUCTS: ${totalProducts}`);
    console.log('='.repeat(80) + '\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await sequelize.close();
  }
})();
