// Add 20L Bulk Cooking Oils from Carrefour
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const bulk20LOils = [
  { name: 'Rina Vegetable Oil 20 Litres', cost: 4700, selling: 5202, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21020/1735045939/21020_main.jpg' },
  { name: 'Rina Vegetable Oil 10 Litres', cost: 2600, selling: 2935, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21016/1735045994/21016_main.jpg' },
  { name: 'Salit Cooking Oil 10L', cost: 2250, selling: 2512, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67116/1735054515/67116_main.jpg' },
];

async function addBulkOils() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Get Cooking Oils category
    const category = await Category.findOne({
      where: { category_name: 'Cooking Oils' }
    });

    if (!category) {
      console.error('❌ Cooking Oils category not found. Add regular oils first.');
      process.exit(1);
    }

    console.log(`✅ Using category: ${category.category_name}\n`);

    let added = 0;
    for (const oil of bulk20LOils) {
      try {
        const [product, created] = await Product.findOrCreate({
          where: { product_name: oil.name },
          defaults: {
            product_name: oil.name,
            slug: oil.name.toLowerCase().replace(/\s+/g, '-'),
            brand: oil.name.split(' ')[0],
            category_id: category.category_id,
            cost_price: oil.cost,
            selling_price: oil.selling,
            primary_image: oil.image,
            stock_status: 'in_stock',
            is_active: true,
            unit: 'bottle',
            description: `Bulk ${oil.name} - Wholesale/Commercial pack`
          }
        });

        if (created) {
          console.log(`✅ Added: ${product.product_name} (KES ${product.selling_price})`);
          added++;
        } else {
          console.log(`⚠️  Already exists: ${product.product_name}`);
        }
      } catch (err) {
        console.error(`❌ Error adding ${oil.name}: ${err.message}`);
      }
    }

    console.log(`\n✅ Complete! Added ${added} bulk cooking oil products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addBulkOils();
