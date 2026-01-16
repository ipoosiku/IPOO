12# IPOO API - Complete Endpoint Reference

## Base URL
```
Development: http://localhost:3000/api/v1
Production:  https://api.ipoo.co.ke/v1
```

## Authentication

All protected endpoints require the `Authorization` header:
```
Authorization: Bearer {JWT_TOKEN}
```

---

## 🔐 AUTH ENDPOINTS

### 1. Send OTP
**POST** `/auth/send-otp`

Send one-time password to user's phone number.

**Request:**
```json
{
  "phone_number": "0712345678"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "data": {
    "phone_number": "0712345678",
    "expires_in": 300
  }
}
```

**Errors:**
- `400` - Invalid phone number format
- `429` - Too many requests (rate limited)

---

### 2. Verify OTP
**POST** `/auth/verify-otp`

Verify the OTP sent to user's phone.

**Request:**
```json
{
  "phone_number": "0712345678",
  "otp_code": "123456"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "OTP verified successfully",
  "data": {
    "phone_number": "0712345678"
  }
}
```

**Errors:**
- `400` - Invalid or expired OTP

---

### 3. Register
**POST** `/auth/register`

Register new user with shop details.

**Request:**
```json
{
  "phone_number": "0712345678",
  "pin": "1234",
  "shop_name": "Mama Njeri Shop",
  "latitude": "-1.2865",
  "longitude": "36.8172",
  "address": "Nairobi CBD"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "user_id": 1,
      "phone_number": "0712345678",
      "shop_name": "Mama Njeri Shop",
      "latitude": "-1.2865",
      "longitude": "36.8172"
    },
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

**Errors:**
- `400` - OTP not verified / User already exists

---

### 4. Login
**POST** `/auth/login`

Login with phone number and PIN.

**Request:**
```json
{
  "phone_number": "0712345678",
  "pin": "1234"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "user_id": 1,
      "phone_number": "0712345678",
      "shop_name": "Mama Njeri Shop",
      "area": "Nairobi"
    },
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

**Errors:**
- `401` - Invalid credentials
- `403` - Account blocked/suspended

---

### 5. Get Current User
**GET** `/auth/me`

Get authenticated user's profile.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "phone_number": "0712345678",
    "shop_name": "Mama Njeri Shop",
    "email": "shop@example.com",
    "total_orders": 5,
    "lifetime_value": 45000,
    "created_at": "2024-01-01T10:00:00Z"
  }
}
```

---

### 6. Refresh Token
**POST** `/auth/refresh-token`

Get new JWT token using refresh token.

**Request:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

---

### 7. Logout
**POST** `/auth/logout`

Logout user (optional - JWT expires naturally).

**Headers:**
```
Authorization: Bearer TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 🛍️ PRODUCTS ENDPOINTS

### 8. Get Products
**GET** `/products`

Get all products with filtering, sorting, and pagination.

**Query Parameters:**
```
category_id   (number)  - Filter by category
search        (string)  - Search by name/keywords
sort          (string)  - 'price_low', 'price_high', 'popular', 'rating'
page          (number)  - Page number (default: 1)
limit         (number)  - Items per page (default: 20)
```

**Example:**
```
GET /products?category_id=2&search=flour&sort=price_low&page=1&limit=20
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "product_id": 1,
      "product_name": "Premium Flour 2kg",
      "slug": "premium-flour-2kg",
      "selling_price": 250,
      "cost_price": 150,
      "markup_percent": 66.67,
      "primary_image": "https://...",
      "stock_status": "in_stock",
      "rating_avg": 4.5,
      "rating_count": 12,
      "orders_count": 45
    }
  ],
  "pagination": {
    "total": 156,
    "page": 1,
    "limit": 20,
    "pages": 8
  }
}
```

---

### 9. Get Product Details
**GET** `/products/{product_id}`

Get detailed information about a single product.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "product_id": 1,
    "product_name": "Premium Flour 2kg",
    "description": "High quality wheat flour...",
    "category_id": 2,
    "brand": "Best Flour",
    "selling_price": 250,
    "cost_price": 150,
    "primary_image": "https://...",
    "image_gallery": ["https://...", "https://..."],
    "stock_status": "in_stock",
    "unit": "2kg",
    "weight_grams": 2000,
    "tags": ["flour", "baking", "wholesale"],
    "rating_avg": 4.5,
    "rating_count": 12,
    "orders_count": 45,
    "views_count": 234
  }
}
```

---

### 10. Get Categories
**GET** `/products/categories`

Get all product categories.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "category_id": 1,
      "category_name": "Cooking Oil",
      "slug": "cooking-oil",
      "icon_url": "https://..."
    },
    {
      "category_id": 2,
      "category_name": "Flour & Rice",
      "slug": "flour-rice",
      "icon_url": "https://..."
    }
  ]
}
```

---

### 11. Create Product (Admin)
**POST** `/products`

Create new product.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Request:**
```json
{
  "product_name": "Premium Flour 2kg",
  "category_id": 2,
  "description": "High quality wheat flour",
  "cost_price": 150,
  "selling_price": 250,
  "sku": "FLOUR-2KG-001",
  "unit": "2kg"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "product_id": 1,
    "product_name": "Premium Flour 2kg",
    "slug": "premium-flour-2kg-1234567890"
  }
}
```

---

## 📦 ORDERS ENDPOINTS

### 12. Create Order
**POST** `/orders`

Create new order.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Request:**
```json
{
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 3,
      "quantity": 1
    }
  ],
  "delivery_address": "Nairobi CBD, Next to Java House",
  "delivery_phone": "0712345678",
  "payment_method": "cash",
  "delivery_notes": "Leave with attendant"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "order_id": 1,
    "order_number": "IPOO000001",
    "total_amount": 5250,
    "status": "pending"
  }
}
```

---

### 13. Get User Orders
**GET** `/orders`

Get authenticated user's orders.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Query Parameters:**
```
page    (number) - Page number (default: 1)
limit   (number) - Items per page (default: 10)
status  (string) - Filter by status: pending, confirmed, delivered, cancelled
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "order_id": 1,
      "order_number": "IPOO000001",
      "user_id": 1,
      "items_total": 5000,
      "delivery_fee": 0,
      "total_amount": 5000,
      "status": "delivered",
      "payment_method": "cash",
      "payment_status": "pending",
      "delivery_address": "Nairobi CBD",
      "created_at": "2024-01-01T10:00:00Z",
      "delivered_at": "2024-01-01T15:30:00Z",
      "items": [
        {
          "product_id": 1,
          "product_name": "Premium Flour",
          "quantity": 2,
          "unit_price": 250,
          "subtotal": 500
        }
      ]
    }
  ],
  "pagination": {
    "total": 15,
    "page": 1,
    "limit": 10,
    "pages": 2
  }
}
```

---

### 14. Get Order Details
**GET** `/orders/{order_id}`

Get specific order details.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "order_id": 1,
    "order_number": "IPOO000001",
    "total_amount": 5000,
    "status": "out_for_delivery",
    "items": [
      {
        "product_id": 1,
        "product_name": "Premium Flour 2kg",
        "quantity": 2,
        "unit_price": 250,
        "subtotal": 500
      }
    ],
    "delivery_address": "Nairobi CBD",
    "delivery_phone": "0712345678",
    "payment_method": "cash",
    "payment_status": "pending",
    "created_at": "2024-01-01T10:00:00Z",
    "processing_at": "2024-01-01T10:30:00Z",
    "out_for_delivery_at": "2024-01-01T14:00:00Z"
  }
}
```

---

### 15. Cancel Order
**POST** `/orders/{order_id}/cancel`

Cancel a pending or confirmed order.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Request:**
```json
{
  "reason": "Changed my mind"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": {
    "order_id": 1,
    "status": "cancelled",
    "cancelled_at": "2024-01-01T10:15:00Z"
  }
}
```

---

### 16. Update Order Status (Admin)
**PUT** `/orders/{order_id}/status`

Update order status.

**Headers:**
```
Authorization: Bearer TOKEN
```

**Request:**
```json
{
  "status": "out_for_delivery"
}
```

**Valid Statuses:**
- `pending` - Initial state
- `confirmed` - Merchant confirmed
- `processing` - Getting items ready
- `out_for_delivery` - On the way
- `delivered` - Completed
- `cancelled` - Cancelled by user
- `rejected` - Rejected by merchant

**Response (200):**
```json
{
  "success": true,
  "message": "Order status updated",
  "data": {
    "order_id": 1,
    "status": "out_for_delivery",
    "out_for_delivery_at": "2024-01-01T14:00:00Z"
  }
}
```

---

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* actual data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message here",
  "details": { /* optional additional info */ }
}
```

---

## 🔒 Error Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

## 📝 Pagination

Paginated endpoints include:
```json
{
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  }
}
```

---

## 🔑 Rate Limits

- **General API**: 100 requests per 15 minutes
- **Auth endpoints**: 5 requests per 15 minutes
- **SMS (OTP)**: 3 requests per hour per phone

---

## 📱 Testing with cURL

```bash
# Send OTP
curl -X POST http://localhost:3000/api/v1/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "0712345678"}'

# Get products
curl http://localhost:3000/api/v1/products?category_id=2

# Create order
curl -X POST http://localhost:3000/api/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "items": [{"product_id": 1, "quantity": 2}],
    "delivery_address": "Nairobi",
    "delivery_phone": "0712345678",
    "payment_method": "cash"
  }'
```

---

**Last Updated:** January 5, 2026  
**API Version:** v1  
**Status:** Production Ready
