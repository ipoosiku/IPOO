const fs = require('fs');
const path = require('path');

// Read the products.js file
const productsPath = path.join(__dirname, 'frontend/src/data/products.js');
const adminPath = path.join(__dirname, 'admin-dashboard/src/pages/ProductsPage.jsx');

let productsContent = fs.readFileSync(productsPath, 'utf8');
let adminContent = fs.readFileSync(adminPath, 'utf8');

// Define replacement mappings
const replacements = [
  { old: /category: 'flour-grains'/g, new: "category: 'ngano-and-ugali'" },
  { old: /category: 'milk-dairy'/g, new: "category: 'milk'" },
  { old: /category: 'soap-bath'/g, new: "category: 'personal-care'" },
  { old: /category: 'cooking-oils'/g, new: "category: 'salad-and-fats'" },
  { old: /category: 'spreads'/g, new: "category: 'spread'" },
  { old: /category: 'household'/g, new: "category: 'cleaning'" },
  { old: /category: 'other'/g, new: "category: 'indomie-and-spaghetti'" },
  { old: /category: 'grains-legumes'/g, new: "category: 'rice'" },
  { old: /category: 'breakfast-cereals'/g, new: "category: 'snacks'" },
  { old: /category: 'baby-care'/g, new: "category: 'stationery'" },
  { old: /category: 'sugars'/g, new: "category: 'sugar'" },
  { old: /category: 'salts'/g, new: "category: 'salad-and-fats'" },
  { old: /category: 'condiments'/g, new: "category: 'salad-and-fats'" },
  { old: /category: 'seasonings'/g, new: "category: 'salad-and-fats'" }
];

// Apply replacements to both files
replacements.forEach(({ old, new: newVal }) => {
  productsContent = productsContent.replace(old, newVal);
  adminContent = adminContent.replace(old, newVal);
});

// Write updated content back
fs.writeFileSync(productsPath, productsContent);
fs.writeFileSync(adminPath, adminContent);

console.log('✓ Categories updated in both files');
console.log('✓ frontend/src/data/products.js');
console.log('✓ admin-dashboard/src/pages/ProductsPage.jsx');
