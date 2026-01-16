# Ariel Products Integration Guide

## Overview
This document describes the addition of Ariel laundry detergent products from Carrefour Kenya to the IPOO platform.

## Product Details

### Products Added
Three Ariel laundry detergent powder variants have been added:

| Product | Size | Cost Price | Selling Price | SKU |
|---------|------|-----------|----------------|-----|
| Ariel Laundry Detergent Powder | 200g | KES 120 | KES 189 | ARIEL-200G |
| Ariel Laundry Detergent Powder | 500g | KES 280 | KES 429 | ARIEL-500G |
| Ariel Laundry Detergent Powder | 1kg | KES 520 | KES 799 | ARIEL-1KG |

### Pricing Strategy
- **200g**: 55.75% markup (consumer individual size)
- **500g**: 53.21% markup (family size)
- **1kg**: 53.65% markup (bulk/economy size)

## How to Add These Products

### Method 1: Using the Seeding Script

1. Navigate to backend directory:
```bash
cd backend
```

2. Ensure `.env` file is configured with database credentials

3. Run the script:
```bash
npm install
node scripts/add-ariel-products.js
```

### Method 2: Manual Database Insert

Use PostgreSQL to insert directly:

```sql
INSERT INTO products (
  product_name, 
  slug, 
  brand, 
  category_id, 
  cost_price, 
  selling_price, 
  sku, 
  weight_grams, 
  unit, 
  description,
  search_keywords,
  stock_status,
  is_active,
  created_at,
  updated_at
) VALUES 
  ('Ariel Laundry Detergent Powder 200g', 'ariel-laundry-detergent-powder-200g', 'Ariel', 
   (SELECT category_id FROM categories WHERE category_name='Household'), 
   120, 189, 'ARIEL-200G', 200, 'g',
   'Ariel laundry detergent powder 200g. Powerful cleaning action for all types of fabrics.',
   'Ariel detergent 200g laundry powder washing',
   'in_stock', true, NOW(), NOW()),
  
  ('Ariel Laundry Detergent Powder 500g', 'ariel-laundry-detergent-powder-500g', 'Ariel',
   (SELECT category_id FROM categories WHERE category_name='Household'),
   280, 429, 'ARIEL-500G', 500, 'g',
   'Ariel laundry detergent powder 500g. High-efficiency formula removes tough stains.',
   'Ariel detergent 500g laundry powder washing',
   'in_stock', true, NOW(), NOW()),
   
  ('Ariel Laundry Detergent Powder 1kg', 'ariel-laundry-detergent-powder-1kg', 'Ariel',
   (SELECT category_id FROM categories WHERE category_name='Household'),
   520, 799, 'ARIEL-1KG', 1000, 'g',
   'Ariel laundry detergent powder 1kg. Best value for large families. Professional-grade cleaning.',
   'Ariel detergent 1kg laundry powder washing',
   'in_stock', true, NOW(), NOW());
```

## Product Model Attributes

Each Ariel product includes:
- **product_name**: Full product name with size
- **slug**: URL-friendly identifier
- **brand**: "Ariel"
- **category**: "Household"
- **cost_price**: Wholesale cost
- **selling_price**: Retail selling price
- **sku**: Unique stock keeping unit (ARIEL-XXX)
- **weight_grams**: Exact weight in grams
- **unit**: "g" (grams)
- **description**: Detailed product description
- **search_keywords**: Keywords for search functionality
- **stock_status**: "in_stock" by default
- **is_active**: true (product is active and visible)

## Integration Points

### Frontend Display
Products will appear in:
- **Household Category** → Laundry Detergents
- **Search Results** when searching for "Ariel", "detergent", "laundry powder"
- **Related Products** on similar items
- **Product Listing** with images and prices

### Shopping Features
- **Cart Addition**: Users can add any size to cart
- **Quantity Selection**: Full quantity tracking by size
- **Bulk Purchase**: 1kg size optimized for bulk orders
- **Search**: Searchable by brand, product type, size

### Admin Dashboard
- Visible in **Products Page** with category filter
- Stock management available
- Price adjustment capability
- Edit/delete options
- Sales analytics tracking

## Verification

After adding products, verify:

1. Check database:
```sql
SELECT product_id, product_name, selling_price, weight_grams 
FROM products 
WHERE brand = 'Ariel' 
ORDER BY weight_grams;
```

Expected output (3 rows):
- Ariel Laundry Detergent Powder 200g - KES 189
- Ariel Laundry Detergent Powder 500g - KES 429
- Ariel Laundry Detergent Powder 1kg - KES 799

2. Test Frontend:
- Search for "Ariel" in search bar
- Browse "Household" category
- Verify prices display correctly
- Add to cart and verify totals

## Source Information
- **Source**: Carrefour Kenya (https://www.carrefour.ke/mafken/en/search?keyword=ariel)
- **Data Added**: January 15, 2026
- **Category**: Household Cleaning Supplies
- **Region**: Kenya

## Notes
- Images are placeholders and should be updated with actual Carrefour product images
- Prices can be adjusted through admin dashboard
- Stock quantities should be managed through inventory system
- Bundle options can be created for multi-pack purchases
