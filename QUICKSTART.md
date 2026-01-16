# IPOO Complete System - Quick Start Guide

## 📋 Prerequisites
- Node.js v18+
- PostgreSQL 14+
- Redis 7+ (optional, for caching)
- npm v9+
- Expo CLI (for React Native development)

## 🚀 Quick Start (5 minutes)

### Backend Setup

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Edit .env with your PostgreSQL credentials
# DB_HOST=localhost
# DB_USER=ipoo_user
# DB_PASSWORD=your_password
# DB_NAME=ipoo_db

# 5. Create PostgreSQL database
createdb -U postgres ipoo_db
psql -U postgres ipoo_db < database/schema.sql

# 6. Start server
npm run dev
# ✅ Server running on http://localhost:3000
```

### Frontend Setup

```bash
# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Create .env file (if needed)
echo "REACT_APP_API_URL=http://localhost:3000/api/v1" > .env

# 4. Start Expo
npm start
# Then press 'a' for Android or 'i' for iOS
```

## 📱 Complete API Endpoints

### Authentication
```
POST   /api/v1/auth/send-otp          → Send OTP to phone
POST   /api/v1/auth/verify-otp        → Verify OTP code
POST   /api/v1/auth/register          → Register new user
POST   /api/v1/auth/login             → Login with PIN
GET    /api/v1/auth/me                → Get current user (requires token)
POST   /api/v1/auth/logout            → Logout user
```

### Products
```
GET    /api/v1/products               → Get all products (with filtering)
GET    /api/v1/products/:id           → Get product details
GET    /api/v1/products/categories    → Get all categories
POST   /api/v1/products               → Create product (admin)
PUT    /api/v1/products/:id           → Update product (admin)
DELETE /api/v1/products/:id           → Delete product (admin)
```

### Orders
```
GET    /api/v1/orders                 → Get user's orders
POST   /api/v1/orders                 → Create new order
GET    /api/v1/orders/:id             → Get order details
POST   /api/v1/orders/:id/cancel      → Cancel order
PUT    /api/v1/orders/:id/status      → Update order status (admin)
```

## 🔑 Complete Flow Examples

### 1. User Registration Flow
```bash
# Step 1: Send OTP
curl -X POST http://localhost:3000/api/v1/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "0712345678"}'

# Step 2: Verify OTP (check server logs for OTP in dev)
curl -X POST http://localhost:3000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "0712345678", "otp_code": "123456"}'

# Step 3: Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "0712345678",
    "pin": "1234",
    "shop_name": "Mama Njeri Shop",
    "latitude": "-1.2865",
    "longitude": "36.8172",
    "address": "Nairobi CBD"
  }'

# Response includes: token, refreshToken, user details
```

### 2. Product Browsing Flow
```bash
# Get categories
curl http://localhost:3000/api/v1/products/categories

# Get products by category
curl "http://localhost:3000/api/v1/products?category_id=2&page=1&limit=20"

# Search products
curl "http://localhost:3000/api/v1/products?search=flour"

# Get product details
curl http://localhost:3000/api/v1/products/1
```

### 3. Order Creation Flow
```bash
# Create order (requires token)
curl -X POST http://localhost:3000/api/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "items": [
      {"product_id": 1, "quantity": 2},
      {"product_id": 3, "quantity": 1}
    ],
    "delivery_address": "Nairobi CBD, Next to Java House",
    "delivery_phone": "0712345678",
    "payment_method": "cash",
    "delivery_notes": "Leave with shop attendant"
  }'

# Get my orders
curl http://localhost:3000/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get order details
curl http://localhost:3000/api/v1/orders/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🔐 Environment Variables

### Backend (.env)
```
# Server
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ipoo_db
DB_USER=ipoo_user
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your-secret-key-here-min-32-chars
JWT_EXPIRES_IN=30d

# SMS (Africa's Talking)
AT_API_KEY=your-africas-talking-key
AT_USERNAME=ipoo

# CORS
CORS_ORIGIN=http://localhost:19006,http://localhost:8081

# Frontend
FRONTEND_URL=http://localhost:19006
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:3000/api/v1
```

## 📊 Database Schema Overview

### Users Table
- user_id (PK)
- phone_number (unique)
- pin_hash
- shop_name
- latitude, longitude (for delivery zones)
- area, address, landmark
- total_orders, lifetime_value (analytics)

### Products Table
- product_id (PK)
- product_name, slug
- category_id (FK)
- cost_price, selling_price
- primary_image, image_gallery
- stock_status
- rating_avg, orders_count

### Orders Table
- order_id (PK)
- order_number (unique, generated as IPOO000001)
- user_id (FK)
- items_total, delivery_fee, discount_amount
- total_amount
- delivery_address, delivery_phone
- payment_method, payment_status
- status (pending → confirmed → processing → out_for_delivery → delivered)
- created_at, delivered_at (timestamps)

### OrderItems Table
- order_item_id (PK)
- order_id (FK)
- product_id (FK)
- product_name, product_image (snapshot)
- unit_price, quantity, subtotal
- item_cost, item_profit (margin calculation)

## 🧪 Testing

### Test Auth Flow
1. Open mobile app
2. Enter phone: 0712345678
3. Send OTP
4. Check console logs for OTP code
5. Enter OTP
6. Create PIN: 1234
7. Enter shop name & location
8. Register successfully

### Test Product/Order Flow
1. Login with 0712345678 / 1234
2. Browse products (HomeScreen)
3. Add items to cart
4. Go to Cart
5. Proceed to checkout
6. Review order
7. Create order
8. See order confirmation
9. Go to MyOrders to view history

## 📦 Project Structure

```
IPOO_Complete/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js     ✅ OTP, register, login
│   │   │   ├── productController.js  ✅ Products CRUD
│   │   │   └── orderController.js    ✅ Orders management
│   │   ├── models/
│   │   │   ├── User.js              ✅
│   │   │   ├── Product.js           ✅
│   │   │   ├── Order.js             ✅
│   │   │   ├── OrderItem.js         ✅
│   │   │   └── OTPCode.js           ✅
│   │   ├── routes/
│   │   │   ├── auth.js              ✅
│   │   │   ├── products.js          ✅
│   │   │   └── orders.js            ✅
│   │   ├── middleware/
│   │   │   ├── auth.js              ✅
│   │   │   └── errorHandler.js      ✅
│   │   ├── services/
│   │   │   ├── smsService.js        ✅
│   │   │   └── uploadService.js     ✅
│   │   └── utils/
│   │       ├── jwt.js               ✅
│   │       ├── encryption.js        ✅
│   │       ├── validators.js        ✅
│   │       └── helpers.js           ✅
│   ├── database/
│   │   └── schema.sql               ✅ Complete PostgreSQL schema
│   ├── server.js                    ✅ Express server setup
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── screens/
│   │   │   ├── SplashScreen.js      ✅ 2-sec splash
│   │   │   ├── auth/
│   │   │   │   └── LoginScreen.js   ✅ Multi-step registration
│   │   │   └── main/
│   │   │       ├── HomeScreen.js    ✅ Products grid
│   │   │       ├── CartScreen.js    ⏳ TODO
│   │   │       ├── CheckoutScreen.js ⏳ TODO
│   │   │       ├── MyOrdersScreen.js ⏳ TODO
│   │   │       ├── OrderDetailsScreen.js ⏳ TODO
│   │   │       ├── ProductDetailsScreen.js ⏳ TODO
│   │   │       └── ProfileScreen.js ⏳ TODO
│   │   ├── components/
│   │   │   └── ui/
│   │   │       ├── Button.js        ✅
│   │   │       ├── ProductCard.js   ⏳ TODO
│   │   │       └── SearchBar.js     ⏳ TODO
│   │   ├── context/
│   │   │   ├── AuthContext.js       ✅ Full auth state
│   │   │   └── CartContext.js       ✅ Cart management
│   │   ├── services/
│   │   │   └── api.js               ✅ Axios + interceptors
│   │   └── theme/
│   │       ├── colors.js            ✅ Design system
│   │       └── theme.js             ✅ Global styles
│   ├── App.js                       ✅ Root component
│   ├── app.json                     ✅ Expo config
│   └── package.json
│
└── admin-dashboard/                 ⏳ TODO (React web)
```

## ✅ Completed Features

- [x] Backend project structure
- [x] PostgreSQL database with full schema
- [x] User authentication (OTP → PIN → Register)
- [x] Product management
- [x] Order management
- [x] JWT & token handling
- [x] Error handling middleware
- [x] Input validation
- [x] SMS service (Africa's Talking)
- [x] React Native frontend setup
- [x] Auth context & persistence
- [x] Cart context
- [x] API client with interceptors
- [x] Theme/design system
- [x] Core screens (SplashScreen, LoginScreen, HomeScreen)
- [x] Navigation setup (Stack + Tabs)
- [x] Button component

## ⏳ Next Steps

1. **Complete remaining screens:**
   - CartScreen
   - CheckoutScreen
   - OrderConfirmationScreen
   - MyOrdersScreen
   - OrderDetailsScreen
   - ProductDetailsScreen
   - ProfileScreen
   - PaymentMethodsScreen
   - DeliveryAddressesScreen

2. **Add advanced features:**
   - Real-time order tracking (Socket.io)
   - Push notifications (Firebase Cloud Messaging)
   - Payment integration (M-Pesa)
   - Admin dashboard

3. **Add tracing & monitoring:**
   - Request logging
   - Error tracking (Sentry)
   - Performance monitoring
   - Analytics

4. **Production deployment:**
   - Heroku backend
   - Expo managed release
   - GitHub CI/CD pipeline

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check port 3000 is free
lsof -i :3000

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Frontend can't connect to backend
```bash
# Check backend is running
curl http://localhost:3000/health

# Update API_BASE_URL in src/services/api.js
# Make sure to use your machine's IP if testing on device
```

### OTP not sending
```bash
# Check SMS credentials in .env
# In development, OTP will appear in server console
# Set NODE_ENV=development to skip real SMS
```

## 📞 Support

For issues:
1. Check the terminal/console for error messages
2. Verify all environment variables are set
3. Ensure PostgreSQL is running
4. Check API health: http://localhost:3000/health
5. Review logs in server console

---

**Ready to build!** 🚀

Follow the Quick Start guide above to get IPOO running in less than 5 minutes.
