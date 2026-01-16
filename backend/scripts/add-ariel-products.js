// Add Ariel Laundry Detergent Products Script
// Adds 3 sizes of Ariel products (200g, 500g, 1kg) from Carrefour.ke

require('dotenv').config();
const sequelize = require('../src/config/database');
const Product = require('../src/models/Product');
const Category = require('../src/models/Category');

// Ariel products data - 3 sizes
const arielProducts = [
  {
    product_name: 'Ariel Laundry Detergent Powder 200g',
    brand: 'Ariel',
    category: 'Household',
    weight_grams: 200,
    unit: 'g',
    cost_price: 120,
    selling_price: 189,
    sku: 'ARIEL-200G',
    description: 'Ariel laundry detergent powder 200g. Powerful cleaning action for all types of fabrics.',
    search_keywords: 'Ariel detergent 200g laundry powder washing',
    primary_image: 'https://images.carrefour.ke/ariel-200g.jpg',
  },
  {
    product_name: 'Ariel Laundry Detergent Powder 500g',
    brand: 'Ariel',
    category: 'Household',
    weight_grams: 500,
    unit: 'g',
    cost_price: 280,
    selling_price: 429,
    sku: 'ARIEL-500G',
    description: 'Ariel laundry detergent powder 500g. High-efficiency formula removes tough stains.',
    search_keywords: 'Ariel detergent 500g laundry powder washing',
    primary_image: 'https://images.carrefour.ke/ariel-500g.jpg',
  },
  {
    product_name: 'Ariel Laundry Detergent Powder 1kg',
    brand: 'Ariel',
    category: 'Household',
    weight_grams: 1000,
    unit: 'g',
    cost_price: 520,
    selling_price: 799,
    sku: 'ARIEL-1KG',
    description: 'Ariel laundry detergent powder 1kg. Best value for large families. Professional-grade cleaning.',
    search_keywords: 'Ariel detergent 1kg laundry powder washing',
    primary_image: 'https://images.carrefour.ke/ariel-1kg.jpg',
  },
];

async function addArielProducts() {
  try {
    // Sync database
    await sequelize.sync();
    console.log('✅ Database synced');

    // Find or create Household category
    const [category] = await Category.findOrCreate({
      where: { category_name: 'Household' },
      defaults: {
        slug: 'household',
        description: 'Household cleaning and laundry products',
        display_order: 5,
      }
    });
    console.log('✅ Category found/created:', category.category_name);

    // Add each product
    let addedCount = 0;
    for (const productData of arielProducts) {
      try {
        const [product, created] = await Product.findOrCreate({
          where: { sku: productData.sku },
          defaults: {
            ...productData,
            category_id: category.category_id,
            slug: productData.product_name.toLowerCase().replace(/\s+/g, '-'),
            stock_status: 'in_stock',
            is_active: true,
          }
        });

        if (created) {
          console.log(`✅ Added: ${product.product_name} (${product.weight_grams}g) - KES ${product.selling_price}`);
          addedCount++;
        } else {
          console.log(`⚠️  Already exists: ${product.product_name}`);
        }
      } catch (error) {
        console.error(`❌ Error adding ${productData.product_name}:`, error.message);
      }
    }

    console.log(`\n✅ Process complete! Added ${addedCount} new Ariel products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

addArielProducts();
