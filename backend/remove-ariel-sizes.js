// Remove specific Ariel product sizes
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');

const productsToRemove = [
  // 3.5kg variants
  'ARIEL DETERGENT H/W LAVENDER 3.5KG',
  'Ariel Detergent Touch Of Downy 3.5Kg',
  'Ariel Washing Powder 3.5Kg',
  
  // 3kg variants
  'Ariel Machine Wash Powder 3Kg',
  'Ariel Powder Machine Wash Downy 3Kg',
  
  // 1.5kg variant
  'Ariel Powder Machine Wash Original 1.5kg',
  
  // 2L variants
  'Ariel Automatic Lavender Laundry Liquid Detergent 2L',
  'ARIEL LIQUID AUTO WASH ORG 2L',
  
  // 3L variants
  'Ariel Automatic Lavender Laundry Liquid Detergent 3L',
  'ARIEL LIQUID AUTO WASH ORG 3L',
  'Ariel Liquid Machine Wash Floral 3L',
];

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    let deletedCount = 0;

    for (const productName of productsToRemove) {
      const deleted = await Product.destroy({
        where: { product_name: productName }
      });

      if (deleted > 0) {
        console.log(`✅ Removed: ${productName}`);
        deletedCount++;
      }
    }

    console.log(`\n✅ Complete! Removed ${deletedCount} products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
