// Add Carrefour Cooking Oils to Database with Real Images
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const cookingOils = [
  { name: 'Rina Vegetable Cooking Oil 500ml', cost: 140, selling: 188, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21017/1735045611/21017_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 1 Litre', cost: 240, selling: 326, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21018/1735045681/21018_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 2 Litres', cost: 580, selling: 769, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21019/1735045736/21019_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 3 Litres', cost: 720, selling: 959, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21021/1735045828/21021_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 5 Litres', cost: 1200, selling: 1599, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21022/1735045884/21022_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 1 Litre', cost: 260, selling: 349, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41661/1735053816/41661_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 2 Litres', cost: 510, selling: 679, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41662/1735053872/41662_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 3 Litres', cost: 750, selling: 1007, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41663/1735053927/41663_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 10 Litres', cost: 1950, selling: 2603, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67118/1735054198/67118_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 1 Litre', cost: 240, selling: 320, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67120/1735054258/67120_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 2 Litres', cost: 500, selling: 665, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67121/1735054313/67121_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 3 Litres', cost: 780, selling: 1038, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67122/1735054368/67122_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 5 Litres', cost: 1175, selling: 1567, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67123/1735054423/67123_main.jpg' },
  { name: 'Somo Top Fly Vegetable Cooking Oil 1 Litre', cost: 220, selling: 294, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100549/1735054558/100549_main.jpg' },
  { name: 'Somo Top Fly Vegetable Cooking Oil 2 Litres', cost: 415, selling: 554, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100550/1735054614/100550_main.jpg' },
  { name: 'Somo Top Fly Vegetable Cooking Oil 3 Litres', cost: 620, selling: 824, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100551/1735054669/100551_main.jpg' },
];

async function addCookingOils() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Find or create Cooking Oils category
    const [category] = await Category.findOrCreate({
      where: { category_name: 'Cooking Oils' },
      defaults: {
        slug: 'cooking-oils',
        description: 'Premium cooking oils and vegetable oils',
        display_order: 4
      }
    });

    console.log(`✅ Category: ${category.category_name}\n`);

    let added = 0;
    for (const oil of cookingOils) {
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
            unit: 'bottle'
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

    console.log(`\n✅ Complete! Added ${added} cooking oil products with images from Carrefour`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addCookingOils();
