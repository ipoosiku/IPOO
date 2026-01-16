// Update product images with real Carrefour images
require('dotenv').config();
const sequelize = require('../src/config/database');
const Product = require('../src/models/Product');

// Real Carrefour product image URLs extracted from website
const carrefourImages = {
  'Rina Vegetable Cooking Oil 500ml': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21017/1735045611/21017_main.jpg',
  'Rina Vegetable Cooking Oil 1 Litre': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21018/1735045681/21018_main.jpg',
  'Rina Vegetable Cooking Oil 2 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21019/1735045736/21019_main.jpg',
  'Rina Vegetable Cooking Oil 3 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21021/1735045828/21021_main.jpg',
  'Rina Vegetable Cooking Oil 5 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21022/1735045884/21022_main.jpg',
  'Fresh Fri Vegetable Cooking Oil 1 Litre': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41661/1735053816/41661_main.jpg',
  'Fresh Fri Vegetable Cooking Oil 2 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41662/1735053872/41662_main.jpg',
  'Fresh Fri Vegetable Cooking Oil 3 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41663/1735053927/41663_main.jpg',
  'Fresh Fri Vegetable Cooking Oil 10 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67118/1735054198/67118_main.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 1 Litre': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67120/1735054258/67120_main.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 2 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67121/1735054313/67121_main.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 3 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67122/1735054368/67122_main.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 5 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67123/1735054423/67123_main.jpg',
  'Somo Top Fly Vegetable Cooking Oil 1 Litre': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100549/1735054568/100549_main.jpg',
  'Somo Top Fly Vegetable Cooking Oil 2 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100550/1735054623/100550_main.jpg',
  'Somo Top Fly Vegetable Cooking Oil 3 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100551/1735054678/100551_main.jpg',
  'Somo Top Fly Vegetable Cooking Oil 5 Litres': 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100552/1735054733/100552_main.jpg',
};

async function updateCarrefourImages() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    let updated = 0;
    let notFound = 0;

    for (const [productName, imageUrl] of Object.entries(carrefourImages)) {
      try {
        const product = await Product.findOne({
          where: sequelize.where(sequelize.fn('LOWER', sequelize.col('product_name')), 'LIKE', `%${productName.toLowerCase()}%`)
        });

        if (product) {
          await Product.update(
            { primary_image: imageUrl },
            { where: { product_id: product.product_id } }
          );
          console.log(`✅ Updated: ${product.product_name}`);
          updated++;
        } else {
          console.log(`⚠️  Not found: ${productName}`);
          notFound++;
        }
      } catch (err) {
        console.error(`❌ Error updating ${productName}:`, err.message);
      }
    }

    console.log(`\n✅ Complete!`);
    console.log(`   Updated: ${updated} products`);
    console.log(`   Not found: ${notFound} products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

updateCarrefourImages();
