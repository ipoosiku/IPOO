// Add More 20L Bulk Cooking Oils from Carrefour
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const additional20LOils = [
  { name: 'Top Fry Vegetable Cooking Oil 20L', cost: 4500, selling: 5841, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/6205/1735054780/6205_main.jpg' },
  { name: 'Captain Cook Corn Oil 20L', cost: 4900, selling: 6346, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/20991/1735054924/20991_main.jpg' },
  { name: 'Top Fry Vegetable Cooking Oil 5L', cost: 920, selling: 1498, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/6203/1735054715/6203_main.jpg' },
  { name: 'Captain Cook Corn Oil 10L', cost: 3250, selling: 3799, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/20988/1735054868/20988_main.jpg' },
  { name: 'Captain Cook Corn Oil 5L', cost: 1630, selling: 1910, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/82559/1735054869/82559_main.jpg' },
];

async function addMoreBulkOils() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Get or create Cooking Oils category
    const [category] = await Category.findOrCreate({
      where: { category_name: 'Cooking Oils' },
      defaults: {
        slug: 'cooking-oils',
        description: 'Premium cooking oils and vegetable oils',
        display_order: 4
      }
    });

    console.log(`✅ Using category: ${category.category_name}\n`);

    let added = 0;
    for (const oil of additional20LOils) {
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
            description: `${oil.name} - Premium cooking oil`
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

    console.log(`\n✅ Complete! Added ${added} additional cooking oil products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addMoreBulkOils();
