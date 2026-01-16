// Add/Update all Cooking Oil Product Images from Carrefour CDN
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');

const cookingOilImages = [
  { name: 'Captain Cook Corn Oil 10L', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/202854/1735405680/202854_main.jpg' },
  { name: 'Captain Cook Corn Oil 20L', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/202855/1735405746/202855_main.jpg' },
  { name: 'Captain Cook Corn Oil 5L', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/202853/1735405614/202853_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 1 Litre', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41661/1735053816/41661_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 10 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41664/1735053982/41664_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 2 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41662/1735053872/41662_main.jpg' },
  { name: 'Fresh Fri Vegetable Cooking Oil 3 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41663/1735053927/41663_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 1 Litre', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21018/1735045681/21018_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 2 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21019/1735045736/21019_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 3 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21021/1735045828/21021_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 5 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21022/1735045884/21022_main.jpg' },
  { name: 'Rina Vegetable Cooking Oil 500ml', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21017/1735045611/21017_main.jpg' },
  { name: 'Rina Vegetable Oil 10 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21023/1735045934/21023_main.jpg' },
  { name: 'Rina Vegetable Oil 20 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21024/1735046004/21024_main.jpg' },
  { name: 'Salit Cooking Oil 10L', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21031/1735046278/21031_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 1 Litre', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21028/1735046122/21028_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 2 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21029/1735046182/21029_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 3 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21030/1735046226/21030_main.jpg' },
  { name: 'Salit Vegetable Cooking Oil Triple Refined 5 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21032/1735046337/21032_main.jpg' },
  { name: 'Somo Top Fly Vegetable Cooking Oil 1 Litre', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21011/1735045416/21011_main.jpg' },
  { name: 'Somo Top Fly Vegetable Cooking Oil 2 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21012/1735045468/21012_main.jpg' },
  { name: 'Somo Top Fly Vegetable Cooking Oil 3 Litres', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21013/1735045520/21013_main.jpg' },
  { name: 'Top Fry Vegetable Cooking Oil 20L', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/202852/1735405548/202852_main.jpg' },
  { name: 'Top Fry Vegetable Cooking Oil 5L', image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/202851/1735405477/202851_main.jpg' },
];

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    let updatedCount = 0;
    let notFoundCount = 0;

    for (const oil of cookingOilImages) {
      const product = await Product.findOne({
        where: { product_name: oil.name }
      });

      if (product) {
        await product.update({ primary_image: oil.image });
        console.log(`✅ Updated: ${oil.name}`);
        console.log(`   Image: ${oil.image}`);
        updatedCount++;
      } else {
        console.log(`❌ Not found: ${oil.name}`);
        notFoundCount++;
      }
    }

    console.log(`\n✅ Complete! Updated ${updatedCount} cooking oil product images`);
    console.log(`⚠️  Not found: ${notFoundCount} products`);
    console.log(`\n📊 Summary:`);
    console.log(`   ✓ Updated: ${updatedCount}/${cookingOilImages.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
