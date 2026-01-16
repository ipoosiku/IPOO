# Always Maxi Sanitary Pads - Green Spoon Integration

## Product Details

| Attribute | Value |
|-----------|-------|
| **Product Name** | Always Maxi Thick Long Roxanne Lite 7 Pads |
| **Brand** | Always |
| **Category** | Personal Care → Feminine Care |
| **Cost Price** | KES 65 |
| **Selling Price** | KES 98 |
| **Markup** | 50.77% |
| **SKU** | ALWAYS-MAXI-LITE-7 |
| **Unit** | Pack (7 pads) |
| **Source** | Green Spoon Kenya |
| **URL** | https://greenspoon.co.ke/product/always-maxi-thick-long-roxanne-lite-7-pads/ |

## Product Description
Always Maxi Thick Long Roxanne Lite pads provide dependable protection with a comfortable, thick design. These pads are longer for extra coverage and security, making them ideal for moderate to heavy flow days. The soft, cushiony surface offers gentle comfort, while the strong adhesive ensures the pad stays securely in place throughout the day.

## Key Features
- ✅ Thick, comfortable design
- ✅ Long length for extra coverage
- ✅ Strong adhesive for security
- ✅ Moderate to heavy flow protection
- ✅ Soft, cushiony surface
- ✅ Roxanne Lite variant

## How to Add

**Option 1: Using Seeding Script**
```bash
cd backend
npm install
node scripts/add-feminine-care-products.js
```

**Option 2: Manual SQL Insert**
```sql
INSERT INTO products (
  product_name, slug, brand, category_id, cost_price, selling_price, 
  sku, unit, description, search_keywords, stock_status, is_active, created_at, updated_at
) VALUES (
  'Always Maxi Thick Long Roxanne Lite 7 Pads',
  'always-maxi-thick-long-roxanne-lite-7-pads',
  'Always',
  (SELECT category_id FROM categories WHERE category_name='Personal Care'),
  65, 98, 'ALWAYS-MAXI-LITE-7', 'pack',
  'Always Maxi Thick Long Roxanne Lite pads provide dependable protection with a comfortable, thick design. These pads are longer for extra coverage and security, making them ideal for moderate to heavy flow days. The soft, cushiony surface offers gentle comfort, while the strong adhesive ensures the pad stays securely in place throughout the day.',
  'Always maxi pads sanitary pads feminine care protection',
  'in_stock', true, NOW(), NOW()
);
```

## Search Keywords
- Always
- Maxi pads
- Sanitary pads
- Feminine care
- Period protection
- Roxanne Lite
- 7 pads pack

## Stock Management
- Default stock status: **in_stock**
- Default visibility: **active** (visible to customers)
- Quantity: Managed through inventory system
- Shelf life: No expiration tracking (consumable)

## Integration Points
- **Category**: Personal Care → Feminine Care section
- **Search**: Findable by "Always", "maxi pads", "sanitary pads"
- **Related Products**: Similar feminine hygiene items
- **Analytics**: Tracked in sales and popular products
- **Admin Dashboard**: Visible in Products page with full management

## Verification
After adding, verify with:
```sql
SELECT product_id, product_name, selling_price, sku 
FROM products 
WHERE sku = 'ALWAYS-MAXI-LITE-7';
```

Expected result:
- Product name: Always Maxi Thick Long Roxanne Lite 7 Pads
- Price: KES 98
- SKU: ALWAYS-MAXI-LITE-7

## Date Added
January 15, 2026
