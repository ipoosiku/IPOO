// Direct SQL update for cooking oil images from Carrefour
require('dotenv').config();
const sequelize = require('../src/config/database');

const updates = [
  ["Rina Vegetable Cooking Oil 500ml", "Rina Vegetable Oil 500Ml", "https://cdn.mafrservices.com/pim-content/KEN/media/product/21017/1735045611/21017_main.jpg"],
  ["Rina Vegetable Cooking Oil 1 Litre", "Rina Vegetable Cooking Oil 1L", "https://cdn.mafrservices.com/pim-content/KEN/media/product/21018/1735045681/21018_main.jpg"],
  ["Rina Vegetable Cooking Oil 2 Litres", "Rina Vegetable Cooking Oil 2 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/21019/1735045736/21019_main.jpg"],
  ["Rina Vegetable Cooking Oil 3 Litres", "Rina Vegetable Cooking Oil 3 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/21021/1735045828/21021_main.jpg"],
  ["Rina Vegetable Cooking Oil 5 Litres", "Rina Vegetable Cooking Oil 5 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/21022/1735045884/21022_main.jpg"],
  ["Fresh Fri Vegetable Cooking Oil 1 Litre", "Fresh Fri Vegetable Cooking Oil 1 Litre", "https://cdn.mafrservices.com/pim-content/KEN/media/product/41661/1735053816/41661_main.jpg"],
  ["Fresh Fri Vegetable Cooking Oil 2 Litres", "Fresh Fri Vegetable Cooking Oil 2 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/41662/1735053872/41662_main.jpg"],
  ["Fresh Fri Vegetable Cooking Oil 3 Litres", "Fresh Fri Vegetable Cooking Oil 3 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/41663/1735053927/41663_main.jpg"],
  ["Fresh Fri Vegetable Cooking Oil 10 Litres", "Fresh Fri Vegetable Cooking Oil 10 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/67118/1735054198/67118_main.jpg"],
  ["Salit Vegetable Cooking Oil Triple Refined 1 Litre", "Salit Vegetable Cooking Oil Triple Refined 1 Litre", "https://cdn.mafrservices.com/pim-content/KEN/media/product/67120/1735054258/67120_main.jpg"],
  ["Salit Vegetable Cooking Oil Triple Refined 2 Litres", "Salit Vegetable Cooking Oil Triple Refined 2 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/67121/1735054313/67121_main.jpg"],
  ["Salit Vegetable Cooking Oil Triple Refined 3 Litres", "Salit Vegetable Cooking Oil Triple Refined 3 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/67122/1735054368/67122_main.jpg"],
  ["Salit Vegetable Cooking Oil Triple Refined 5 Litres", "Salit Vegetable Cooking Oil Triple Refined 5 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/67123/1735054423/67123_main.jpg"],
  ["Somo Top Fly Vegetable Cooking Oil 1 Litre", "Somo Top Fly Vegetable Cooking Oil 1 Litre", "https://cdn.mafrservices.com/pim-content/KEN/media/product/100549/1735054568/100549_main.jpg"],
  ["Somo Top Fly Vegetable Cooking Oil 2 Litres", "Somo Top Fly Vegetable Cooking Oil 2 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/100550/1735054623/100550_main.jpg"],
  ["Somo Top Fly Vegetable Cooking Oil 3 Litres", "Somo Top Fly Vegetable Cooking Oil 3 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/100551/1735054678/100551_main.jpg"],
  ["Somo Top Fly Vegetable Cooking Oil 5 Litres", "Somo Top Fly Vegetable Cooking Oil 5 Litres", "https://cdn.mafrservices.com/pim-content/KEN/media/product/100552/1735054733/100552_main.jpg"],
];

async function updateImages() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    let count = 0;
    for (const [ignored, productName, imageUrl] of updates) {
      const result = await sequelize.query(
        `UPDATE products SET primary_image = :image WHERE product_name = :name`,
        {
          replacements: { image: imageUrl, name: productName },
          type: sequelize.QueryTypes.UPDATE
        }
      );
      
      if (result[1] > 0) {
        console.log(`✅ ${productName}`);
        count++;
      }
    }

    console.log(`\n✅ Updated ${count} products with Carrefour images`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

updateImages();
