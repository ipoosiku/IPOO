// Add Feminine Care Products Script
// Adds sanitary pads and related products from Green Spoon Kenya

require('dotenv').config();
const sequelize = require('../src/config/database');
const Product = require('../src/models/Product');
const Category = require('../src/models/Category');

// Feminine care products data
const feminineProducts = [
  {
    product_name: 'Always Maxi Thick Long Roxanne Lite 7 Pads',
    brand: 'Always',
    category: 'Personal Care',
    unit: 'pack',
    cost_price: 65,
    selling_price: 98,
    sku: 'ALWAYS-MAXI-LITE-7',
    description: 'Always Maxi Thick Long Roxanne Lite pads provide dependable protection with a comfortable, thick design. These pads are longer for extra coverage and security, making them ideal for moderate to heavy flow days. The soft, cushiony surface offers gentle comfort, while the strong adhesive ensures the pad stays securely in place throughout the day.',
    search_keywords: 'Always maxi pads sanitary pads feminine care protection',
    primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-always-sensitive-7-pads-2-of-1.jpg',
  },
  {
    product_name: 'Always Maxi Thick Extra Long Day & Night Pads',
    brand: 'Always',
    category: 'Personal Care',
    unit: 'pack',
    cost_price: 85,
    selling_price: 129,
    sku: 'ALWAYS-MAXI-XL-DN',
    description: 'Always Maxi Thick Extra Long Day & Night provides ultimate protection and comfort throughout the day and night. Designed with a thicker absorbent core, these pads offer maximum coverage and leak protection. The extra length ensures a secure fit, while the soft top layer keeps you feeling fresh and dry. Ideal for heavy flow days and nights, this product is perfect for those who need reliable, all-day comfort and confidence.',
    search_keywords: 'Always maxi extra long day night pads sanitary pads feminine care',
    primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-always-XL-maxi-thick-no-scent-7-pads-2-of-1-1.jpg',
  },
  {
    product_name: 'Always Ultra Extra Long Herbal Pads',
    brand: 'Always',
    category: 'Personal Care',
    unit: 'pack',
    cost_price: 105,
    selling_price: 159,
    sku: 'ALWAYS-ULTRA-HERBAL',
    description: 'Always Ultra Extra Long Herbal Pads offer superior protection and comfort with a touch of herbal freshness. Designed for extended wear, these pads provide extra-long coverage to prevent leaks, even on heavy flow days. Infused with a subtle herbal scent, they help you feel fresh throughout the day. The ultra-thin design ensures a comfortable fit, while the secure adhesive keeps the pad in place. Ideal for those seeking reliable protection with added freshness.',
    search_keywords: 'Always ultra herbal pads extra long sanitary pads feminine care',
    primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-always-xl-extra-long-2-of-1.jpg',
  },
  {
    product_name: 'Kotex Ultra Extra Long Pads 7 Pack',
    brand: 'Kotex',
    category: 'Personal Care',
    unit: 'pack',
    cost_price: 95,
    selling_price: 145,
    sku: 'KOTEX-ULTRA-7',
    description: 'Kotex Ultra Extra Long pads provide superior absorbency and leak protection for heavy flow days. With innovative cushioning technology and extended length, these pads deliver maximum comfort and confidence throughout the day.',
    search_keywords: 'Kotex ultra pads sanitary pads feminine care extra long',
    primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-kotex-ultra-7-2-of-1.jpg',
  },
];

async function addFeminineProducts() {
  try {
    // Sync database
    await sequelize.sync();
    console.log('✅ Database synced');

    // Find or create Personal Care category
    const [category] = await Category.findOrCreate({
      where: { category_name: 'Personal Care' },
      defaults: {
        slug: 'personal-care',
        description: 'Personal care and feminine hygiene products',
        display_order: 8,
      }
    });
    console.log('✅ Category found/created:', category.category_name);

    // Add each product
    let addedCount = 0;
    for (const productData of feminineProducts) {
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
          console.log(`✅ Added: ${product.product_name} - KES ${product.selling_price}`);
          addedCount++;
        } else {
          console.log(`⚠️  Already exists: ${product.product_name}`);
        }
      } catch (error) {
        console.error(`❌ Error adding ${productData.product_name}:`, error.message);
      }
    }

    console.log(`\n✅ Process complete! Added ${addedCount} new feminine care products (Always & Kotex sanitary pads)`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

addFeminineProducts();
