// Update products with missing images
// This script adds default images or fetches from product data

require('dotenv').config();
const sequelize = require('../src/config/database');
const Product = require('../src/models/Product');

// Product images mapping for cooking oils and other products
const productImageMap = {
  'Rina Vegetable Cooking Oil 500ml': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%20vegetable%20cooking%20oil%202%20L.png?alt=media&token=524b03ea-20c4-444f-9b69-24b0f65a683b',
  'Rina Vegetable Cooking Oil 1 Litre': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%20vegetable%20cooking%20oil%202%20L.png?alt=media&token=524b03ea-20c4-444f-9b69-24b0f65a683b',
  'Rina Vegetable Cooking Oil 2 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%20vegetable%20cooking%20oil%202%20L.png?alt=media&token=524b03ea-20c4-444f-9b69-24b0f65a683b',
  'Rina Vegetable Cooking Oil 3 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740215904383-rina-vegetable-cooking-oil-3l.jpg?alt=media&token=84791ab1-89a1-4d1e-b230-feceed31e2a1',
  'Rina Vegetable Cooking Oil 5 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%205Litres.jpg?alt=media&token=6037229e-2307-445b-894d-9a87296263ac',
  'Fresh Fri Vegetable Cooking Oil 1 Litre': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FFreshFri.jpg',
  'Fresh Fri Vegetable Cooking Oil 2 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FFreshFri.jpg',
  'Fresh Fri Vegetable Cooking Oil 3 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FFreshFri.jpg',
  'Fresh Fri Vegetable Cooking Oil 10 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FFreshFri.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 1 Litre': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSalit.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 2 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSalit.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 3 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSalit.jpg',
  'Salit Vegetable Cooking Oil Triple Refined 5 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSalit.jpg',
  'Somo Top Fly Vegetable Cooking Oil 1 Litre': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSomo.jpg',
  'Somo Top Fly Vegetable Cooking Oil 2 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSomo.jpg',
  'Somo Top Fly Vegetable Cooking Oil 3 Litres': 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSomo.jpg',
};

async function updateProductImages() {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // Find products without images
    const productsWithoutImages = await Product.findAll({
      where: {
        primary_image: null
      },
      raw: true
    });

    console.log(`\n📊 Found ${productsWithoutImages.length} products without images`);

    let updated = 0;
    let skipped = 0;

    for (const product of productsWithoutImages) {
      const imageUrl = productImageMap[product.product_name];
      
      if (imageUrl) {
        await Product.update(
          { primary_image: imageUrl },
          { where: { product_id: product.product_id } }
        );
        console.log(`✅ Updated: ${product.product_name}`);
        updated++;
      } else {
        console.log(`⚠️  No image found for: ${product.product_name}`);
        skipped++;
      }
    }

    console.log(`\n✅ Process complete!`);
    console.log(`   - Updated: ${updated} products`);
    console.log(`   - Skipped: ${skipped} products (no image mapping)`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

updateProductImages();
