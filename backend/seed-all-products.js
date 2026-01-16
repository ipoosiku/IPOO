require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');
const productsData = require('./data/products.json');

async function seedDatabase() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Sync database
    await sequelize.sync();
    console.log('✅ Database synced\n');

    // Create categories
    console.log('📂 Creating categories...');
    const categoryMap = {};
    
    for (const cat of productsData.categories) {
      const [category] = await Category.findOrCreate({
        where: { category_name: cat.name },
        defaults: {
          category_name: cat.name,
          slug: cat.slug,
          description: cat.name,
          display_order: cat.id,
        }
      });
      categoryMap[cat.id] = category.category_id;
      console.log(`   ✓ ${cat.name}`);
    }
    console.log(`✅ ${Object.keys(categoryMap).length} categories created\n`);

    // Create products
    console.log('🛍️  Adding products...');
    let addedCount = 0;
    let skippedCount = 0;

    for (const productData of productsData.products) {
      try {
        const categoryId = categoryMap[productData.category_id];
        
        const [product, created] = await Product.findOrCreate({
          where: { sku: productData.sku },
          defaults: {
            product_name: productData.name,
            brand: productData.brand,
            category_id: categoryId,
            cost_price: productData.cost,
            selling_price: productData.price,
            weight_grams: productData.weight,
            unit: 'piece',
            slug: productData.name.toLowerCase().replace(/\s+/g, '-'),
            sku: productData.sku,
            primary_image: productData.image,
            description: `${productData.brand} ${productData.name}`,
            search_keywords: `${productData.brand} ${productData.name} ${productData.category}`,
            stock_status: 'in_stock',
            stock_quantity: 100,
            is_active: true,
          }
        });

        if (created) {
          addedCount++;
          if (addedCount % 20 === 0) {
            console.log(`   ✓ Added ${addedCount} products...`);
          }
        } else {
          skippedCount++;
        }
      } catch (error) {
        console.error(`   ❌ Error adding ${productData.name}:`, error.message);
      }
    }

    console.log(`\n✅ Seeding complete!`);
    console.log(`   📊 Added: ${addedCount} new products`);
    console.log(`   ⏭️  Skipped: ${skippedCount} existing products`);
    console.log(`   🎉 Total products in database: ${addedCount + skippedCount}\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
