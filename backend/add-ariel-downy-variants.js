// Add Ariel Downy variants in additional sizes
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const arielDownyVariants = [
  { name: 'Ariel Washing Powder Downy', size: '200g', cost: 50, selling: 70, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/43527/ariel-downy-200g.jpg' },
  { name: 'Ariel Washing Powder Downy', size: '3.5Kg', cost: 980, selling: 1346, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/23440/ariel-downy-3.5kg.jpg' },
];

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');
    await sequelize.sync();
    console.log('✅ Database synced');

    // Find Household category
    const category = await Category.findOne({
      where: { category_name: 'Household' }
    });

    if (!category) {
      console.log('❌ Household category not found');
      process.exit(1);
    }

    console.log('✅ Category found: ' + category.category_name);

    let addedCount = 0;

    for (const product of arielDownyVariants) {
      const productName = `${product.name} ${product.size}`;
      const slug = productName.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      
      const [newProduct, created] = await Product.findOrCreate({
        where: { slug: slug },
        defaults: {
          product_name: productName,
          slug: slug,
          brand: 'Ariel',
          category_id: category.category_id,
          cost_price: product.cost,
          selling_price: product.selling,
          primary_image: product.image,
          weight_grams: parseFloat(product.size),
          stock_status: 'in_stock',
          is_active: true
        }
      });

      if (created) {
        const markup = ((product.selling - product.cost) / product.cost * 100).toFixed(1);
        console.log(`✅ Added: ${productName} (KES ${product.selling}) - Markup: ${markup}%`);
        addedCount++;
      } else {
        console.log(`ℹ️  Already exists: ${productName}`);
      }
    }

    console.log(`\n✅ Complete! Added ${addedCount} Ariel Downy variants`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
