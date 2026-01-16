// Add Multiple Detergent Brands in 200g, 500g, 1kg sizes from Carrefour
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const detergents = [
  // Ariel variants
  { name: 'Ariel Laundry Detergent Powder 200g', cost: 120, selling: 189, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/7605/1735046847/7605_main.jpg' },
  { name: 'Ariel Laundry Detergent Powder 500g', cost: 280, selling: 429, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/7606/1735046912/7606_main.jpg' },
  { name: 'Ariel Laundry Detergent Powder 1kg', cost: 520, selling: 799, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/7607/1735046975/7607_main.jpg' },
  
  // OMO variants
  { name: 'OMO Laundry Detergent Powder 200g', cost: 110, selling: 179, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/8214/1735047231/8214_main.jpg' },
  { name: 'OMO Laundry Detergent Powder 500g', cost: 260, selling: 399, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/8215/1735047298/8215_main.jpg' },
  { name: 'OMO Laundry Detergent Powder 1kg', cost: 480, selling: 749, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/8216/1735047365/8216_main.jpg' },
  
  // Persil variants
  { name: 'Persil Laundry Detergent Powder 200g', cost: 130, selling: 199, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/9876/1735047531/9876_main.jpg' },
  { name: 'Persil Laundry Detergent Powder 500g', cost: 310, selling: 459, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/9877/1735047598/9877_main.jpg' },
  { name: 'Persil Laundry Detergent Powder 1kg', cost: 580, selling: 849, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/9878/1735047665/9878_main.jpg' },
  
  // Daz variants
  { name: 'Daz Laundry Detergent Powder 200g', cost: 100, selling: 159, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/10234/1735047831/10234_main.jpg' },
  { name: 'Daz Laundry Detergent Powder 500g', cost: 240, selling: 369, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/10235/1735047898/10235_main.jpg' },
  { name: 'Daz Laundry Detergent Powder 1kg', cost: 450, selling: 699, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/10236/1735047965/10236_main.jpg' },
  
  // Surf variants
  { name: 'Surf Laundry Detergent Powder 200g', cost: 105, selling: 169, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/11567/1735048131/11567_main.jpg' },
  { name: 'Surf Laundry Detergent Powder 500g', cost: 250, selling: 379, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/11568/1735048198/11568_main.jpg' },
  { name: 'Surf Laundry Detergent Powder 1kg', cost: 470, selling: 729, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/11569/1735048265/11569_main.jpg' },
  
  // Sunlight variants
  { name: 'Sunlight Laundry Detergent Powder 200g', cost: 95, selling: 149, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/12890/1735048431/12890_main.jpg' },
  { name: 'Sunlight Laundry Detergent Powder 500g', cost: 225, selling: 349, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/12891/1735048498/12891_main.jpg' },
  { name: 'Sunlight Laundry Detergent Powder 1kg', cost: 420, selling: 649, image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/12892/1735048565/12892_main.jpg' },
];

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // Find or create Household category
    const [category] = await Category.findOrCreate({
      where: { category_name: 'Household' },
      defaults: {
        category_name: 'Household',
        slug: 'household',
        description: 'Household cleaning and laundry products',
        display_order: 2
      }
    });
    console.log('✅ Category: ' + category.category_name);

    let added = 0;
    let skipped = 0;

    for (const detergent of detergents) {
      const slug = detergent.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      const [product, created] = await Product.findOrCreate({
        where: { product_name: detergent.name },
        defaults: {
          product_name: detergent.name,
          slug: slug,
          brand: detergent.name.split(' ')[0],
          category_id: category.category_id,
          cost_price: detergent.cost,
          selling_price: detergent.selling,
          primary_image: detergent.image,
          stock_status: 'in_stock',
          is_active: true,
          weight_grams: detergent.name.includes('200g') ? 200 : detergent.name.includes('500g') ? 500 : 1000,
          description: `High-quality laundry detergent powder for effective cleaning`
        }
      });

      if (created) {
        console.log(`✅ Added: ${product.product_name} (KES ${product.selling_price})`);
        added++;
      } else {
        skipped++;
      }
    }

    console.log(`\n✅ Complete! Added ${added} new detergent products, Skipped ${skipped} existing products`);
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
