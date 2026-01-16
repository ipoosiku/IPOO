// Add All Downy Fabric Softener Variants from Carrefour Kenya
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const downyProducts = [
  // 20ml variants
  { name: 'Downy Lavender Fabric Softener', size: '20ml', cost: 15, selling: 20, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/221953/downy-lavender-20ml.jpg' },
  { name: 'Downy Sunrise Fabric Softener', size: '20ml', cost: 15, selling: 20, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/221951/downy-sunrise-20ml.jpg' },
  { name: 'Downy Sweet Fabric Softener', size: '20ml', cost: 15, selling: 20, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/221955/downy-sweet-20ml.jpg' },

  // 280ml/300ml variants
  { name: 'Downy Feel Relaxed Fabric Softener', size: '280ml', cost: 145, selling: 198, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/91963/downy-feel-relaxed-280ml.jpg' },
  { name: 'Downy Sunrise Fresh Fabric Softener Refill', size: '360ml', cost: 145, selling: 198, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/154267/downy-sunrise-fresh-360ml.jpg' },
  { name: 'Downy Sweet Elegance Fabric Softener', size: '300ml', cost: 145, selling: 198, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/154268/downy-sweet-elegance-300ml.jpg' },

  // 900ml variants
  { name: 'Downy Lavender Calm Fabric Softener', size: '900ml', cost: 580, selling: 798, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/91964/downy-lavender-calm-900ml.jpg' },
  { name: 'Downy Sunrise Fresh Fabric Softener', size: '900ml', cost: 580, selling: 795, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/91959/downy-sunrise-fresh-900ml.jpg' },
  { name: 'Downy Sweet Fabric Softener', size: '900ml', cost: 510, selling: 698, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/221956/downy-sweet-900ml.jpg' },
  { name: 'Downy Lavender Fabric Softener', size: '900ml', cost: 510, selling: 698, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/221954/downy-lavender-900ml.jpg' },
  { name: 'Downy Sunrise Fabric Softener', size: '900ml', cost: 510, selling: 698, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/221952/downy-sunrise-900ml.jpg' },
  { name: 'Downy Feel Luxurious Fabric Softener', size: '880ml', cost: 580, selling: 798, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/91962/downy-feel-luxurious-880ml.jpg' },
];

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');
    await sequelize.sync();
    console.log('✅ Database synced\n');

    // Find or create Household category
    const [category] = await Category.findOrCreate({
      where: { category_name: 'Household' },
      defaults: {
        category_name: 'Household',
        slug: 'household',
        description: 'Household and cleaning products',
        icon_url: 'https://cdn-icons-png.flaticon.com/512/1995/1995467.png',
        display_order: 1
      }
    });

    console.log('✅ Category found/created: ' + category.category_name + '\n');

    let addedCount = 0;
    let skippedCount = 0;

    for (const product of downyProducts) {
      const productName = `${product.name} ${product.size}`;
      const slug = productName.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      
      const [newProduct, created] = await Product.findOrCreate({
        where: { slug: slug },
        defaults: {
          product_name: productName,
          slug: slug,
          brand: 'Downy',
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
        skippedCount++;
      }
    }

    console.log(`\n✅ Complete! Added ${addedCount} Downy products`);
    console.log(`📊 Skipped: ${skippedCount} (already exist)`);
    console.log(`✅ Total Downy variants: ${downyProducts.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
