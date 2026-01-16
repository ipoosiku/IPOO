// Remove Downy 880ml-900ml variants
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');

const productsToRemove = [
  'Downy Lavender Calm Fabric Softener 900ml',
  'Downy Sunrise Fresh Fabric Softener 900ml',
  'Downy Feel Luxurious Fabric Softener 880ml',
  'Downy Lavender Fabric Softener 900ml',
  'Downy Sunrise Fabric Softener 900ml',
  'Downy Sweet Fabric Softener 900ml',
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

    console.log(`\n✅ Complete! Removed ${deletedCount} Downy products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
