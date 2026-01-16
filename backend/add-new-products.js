// Add Jamaa Soap and Sumo Candles from external sources
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

const newProducts = [
  { 
    product_name: 'Jamaa Laundry Bar Soap Cream 1kg', 
    cost: 186, 
    selling: 239, 
    image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21042/1723107604/21042_main.jpg',
    description: 'Jamaa brand laundry bar soap in cream color, 1kg pack - Great for laundry and general cleaning'
  },
  { 
    product_name: 'Sumo Candles 1kg', 
    cost: 117, 
    selling: 150, 
    image: 'https://kamukunji.co.ke/wp-content/uploads/2024/01/K1-1.jpg',
    description: 'Sumo brand candles - 1kg pack, reliable lighting solution for homes and emergencies'
  },
  {
    product_name: 'Kifaru Kubwa Match Boxes 60 Sticks x Pack of 10',
    cost: 31,
    selling: 40,
    image: 'https://cdn.mafrservices.com/sys-master-root/hef/h9f/17328257040414/16543_main.jpg',
    description: 'Kifaru Kubwa brand match boxes - 60 sticks per box, pack of 10 boxes - reliable fire starting solution'
  },
  {
    product_name: 'Kifaru Match Boxes 45 Sticks x Pack of 10',
    cost: 23,
    selling: 30,
    image: 'https://cdn.mafrservices.com/sys-master-root/he5/h8d/17328323887134/16544_main.jpg',
    description: 'Kifaru brand match boxes - 45 sticks per box, pack of 10 boxes - convenient fire starting solution'
  },
  {
    product_name: 'Royco Pilau Masala Spice 50g',
    cost: 125,
    selling: 160,
    image: 'https://cdn.mafrservices.com/sys-master-root/ha4/hdb/51203854860318/210948_main.jpg',
    description: 'Royco brand pilau masala spice blend - 50g pack, adds authentic flavor to pilau rice dishes'
  }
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
      },
    });

    // Add products
    let addedCount = 0;
    for (const product of newProducts) {
      // Create slug from product name
      const slug = product.product_name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]/g, '');

      const [newProduct, created] = await Product.findOrCreate({
        where: { slug: slug },
        defaults: {
          product_name: product.product_name,
          slug: slug,
          category_id: category.id,
          cost_price: product.cost,
          selling_price: product.selling,
          primary_image: product.image,
          description: product.description,
          stock_status: 'in_stock',
          is_active: true,
        },
      });

      if (created) {
        console.log(`✅ Added: ${product.product_name} - KES ${product.selling}`);
        addedCount++;
      } else {
        console.log(`⏭️  Already exists: ${product.product_name}`);
      }
    }

    console.log(`\n✅ Total new products added: ${addedCount}`);
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
