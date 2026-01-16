// Add All Ariel Detergent Variants from Carrefour Kenya
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const arielProducts = [
  // Washing Powder - Regular
  { name: 'Ariel Washing Powder', size: '500G', cost: 150, selling: 208, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/23436/ariel-washing-powder-500g.jpg' },
  { name: 'Ariel Washing Powder', size: '1Kg', cost: 260, selling: 357, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/23437/ariel-washing-powder-1kg.jpg' },
  { name: 'Ariel Washing Powder', size: '3.5Kg', cost: 980, selling: 1346, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/23438/ariel-washing-powder-3.5kg.jpg' },

  // Washing Powder - Touch of Downy
  { name: 'Ariel Touch of Downy Washing Powder', size: '200g', cost: 50, selling: 70, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/43527/ariel-touch-of-downy-200g.jpg' },
  { name: 'Ariel Detergent Touch Of Downy', size: '3.5Kg', cost: 980, selling: 1347, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/119982/ariel-touch-of-downy-3.5kg.jpg' },

  // Washing Powder - Downy
  { name: 'Ariel Washing Powder Downy', size: '500G', cost: 150, selling: 208, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/23440/ariel-washing-powder-downy-500g.jpg' },
  { name: 'Ariel Washing Powder Downy', size: '1Kg', cost: 260, selling: 357, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/23441/ariel-washing-powder-downy-1kg.jpg' },

  // Hand Wash - Original
  { name: 'Ariel Spring Clean Detergent Powder', size: '200g', cost: 50, selling: 70, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/180881/ariel-handwash-original-200g.jpg' },

  // Hand Wash - Lavender
  { name: 'Ariel Lavender H/W Detergent', size: '500g', cost: 150, selling: 208, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/156790/ariel-detergent-h-w-lavender-500g.jpg' },
  { name: 'Ariel Lavender Detergent For Hand Washing', size: '1Kg', cost: 260, selling: 359, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/156791/ariel-detergent-h-w-lavender-1kg.jpg' },
  { name: 'ARIEL DETERGENT H/W LAVENDER', size: '3.5KG', cost: 980, selling: 1347, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/156792/ariel-detergent-h-w-lavender-3.5kg.jpg' },

  // Hand Wash - Lavender (Another variant)
  { name: 'ARIEL HANDWASH LAVENDER', size: '200G', cost: 50, selling: 70, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/180882/ariel-handwash-lavender-200g.jpg' },

  // Liquid - Automatic Power Gel Lavender
  { name: 'Ariel Automatic Lavender Laundry Liquid Detergent', size: '2L', cost: 1120, selling: 1549, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/180880/ariel-auto-power-gel-lavender-2l.jpg' },
  { name: 'Ariel Automatic Lavender Laundry Liquid Detergent', size: '3L', cost: 1600, selling: 2199, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/202599/ariel-auto-power-gel-lavender-3l.jpg' },

  // Liquid - Machine Wash
  { name: 'ARIEL LIQUID AUTO WASH ORG', size: '2L', cost: 1120, selling: 1549, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/148833/ariel-liquid-auto-wash-2l-tod.jpg' },
  { name: 'ARIEL LIQUID AUTO WASH ORG', size: '3L', cost: 1600, selling: 2199, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/148834/ariel-liquid-auto-wash-3l-org.jpg' },

  // Liquid - Machine Wash Floral
  { name: 'Ariel Liquid Machine Wash Floral', size: '3L', cost: 1600, selling: 2199, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/241912/ariel-liquid-machine-wash-floral-3l.jpg' },

  // Machine Wash Powder
  { name: 'Ariel Powder Machine Wash Original', size: '1.5kg', cost: 730, selling: 999, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/241911/ariel-powder-machine-wash-orig1-5kg.jpg' },
  { name: 'Ariel Machine Wash Powder', size: '3Kg', cost: 1450, selling: 1996, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/32953/ariel-machine-wash-powder-3kg.jpg' },
  { name: 'Ariel Powder Machine Wash Downy', size: '3Kg', cost: 1450, selling: 1999, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/241909/ariel-powder-machine-wash-downy-3kg.jpg' },
];

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');
    await sequelize.sync();
    console.log('✅ Database synced');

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

    console.log('✅ Category found/created: ' + category.category_name);

    let addedCount = 0;
    let skippedCount = 0;

    for (const product of arielProducts) {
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
        skippedCount++;
      }
    }

    console.log(`\n✅ Complete! Added ${addedCount} Ariel products`);
    console.log(`📊 Skipped: ${skippedCount} (already exist)`);
    console.log(`✅ Total Ariel variants: ${arielProducts.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
