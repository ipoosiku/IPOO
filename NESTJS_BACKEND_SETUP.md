# 🚀 NestJS Backend - IPOO Mobile App

## Project Structure

```
ipoo-backend/
├── src/
│   ├── main.ts                          ✅ App entry point
│   ├── app.module.ts                    ✅ Root module
│   ├── config/
│   │   └── typeorm.config.ts            ✅ Database config
│   ├── modules/
│   │   ├── auth/                        ✅ Authentication
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── dtos/
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts
│   │   │   └── guards/
│   │   │       └── jwt-auth.guard.ts
│   │   ├── products/                    ✅ Product catalog
│   │   │   ├── products.controller.ts
│   │   │   ├── products.service.ts
│   │   │   └── products.module.ts
│   │   ├── cart/                        📋 Ready to build
│   │   ├── orders/                      📋 Ready to build
│   │   ├── loyalty/                     📋 Ready to build
│   │   ├── profile/                     📋 Ready to build
│   │   └── notifications/               📋 Ready to build
│   └── database/
│       └── entities/                    ✅ Complete
│           ├── user.entity.ts
│           ├── product.entity.ts
│           ├── order.entity.ts
│           ├── order-item.entity.ts
│           ├── cart-item.entity.ts
│           ├── loyalty-points.entity.ts
│           └── notification.entity.ts
├── package.json                         ✅ Dependencies
├── tsconfig.json                        ✅ TypeScript config
└── .env.example                         ✅ Environment template
```

## ✅ What's Been Created

### **1. Core Configuration**
- **package.json** - 25+ dependencies (NestJS, TypeORM, PostgreSQL, Redis, Firebase)
- **tsconfig.json** - TypeScript configuration with path aliases
- **.env.example** - Environment variables template

### **2. Database Entities (TypeORM)**
7 entities with relations:
- **User** - Phone, PIN, shop details, loyalty points
- **Product** - Catalog with categories, pricing
- **Order** - Order management with status tracking
- **OrderItem** - Items in each order
- **CartItem** - Shopping cart items
- **LoyaltyPoints** - Points balance & transactions
- **Notification** - Push notifications

### **3. Authentication Module** ✅ Complete
- **Auth Service**
  - Phone registration with OTP generation
  - OTP verification (4-digit code)
  - PIN creation & hashing (bcrypt)
  - Login with phone + PIN
  - JWT token generation (30 days expiry)
  - Logout functionality

- **Auth Controller** (`/api/v1/auth`)
  - POST `/register` - Phone registration
  - POST `/verify-otp` - OTP verification
  - POST `/set-pin` - PIN setup
  - POST `/login` - Login
  - POST `/logout` - Logout

- **Security**
  - JWT Strategy (Passport)
  - JWT Auth Guard
  - PIN hashing with bcryptjs
  - OTP expiration (10 min)

### **4. Products Module** ✅ Complete
- **Product Service**
  - Get all products (paginated)
  - Get product by ID
  - Search products
  - Get categories
  - Filter by category

- **Product Controller** (`/api/v1/products`)
  - GET `/` - List all products
  - GET `/search?q=...` - Search
  - GET `/categories` - Categories list
  - GET `/:id` - Product details

### **5. Database Config**
- PostgreSQL connection (TypeORM)
- Redis cache integration
- Auto-synchronization for development

## 🔧 Installation & Setup

### **Step 1: Prerequisites**
```bash
# Ensure you have:
- Node.js 18+
- npm or yarn
- PostgreSQL 12+
- Redis 6+ (optional for caching)
```

### **Step 2: Install Dependencies**
```bash
cd ipoo-backend
npm install
# or
yarn install
```

### **Step 3: Setup Environment**
```bash
# Copy example to .env
cp .env.example .env

# Edit .env with your database credentials
# DATABASE_HOST=localhost
# DATABASE_PORT=5432
# DATABASE_USER=your_user
# DATABASE_PASSWORD=your_password
# DATABASE_NAME=ipoo_db
# JWT_SECRET=your_secret_key
```

### **Step 4: Setup Database**

**Option A: Using PostgreSQL locally**
```bash
# Create database
createdb ipoo_db

# Create user
psql -U postgres -d ipoo_db -c "CREATE USER ipoo_user WITH PASSWORD 'ipoo_password_123';"
psql -U postgres -d ipoo_db -c "GRANT ALL PRIVILEGES ON DATABASE ipoo_db TO ipoo_user;"
```

**Option B: Using Docker**
```bash
docker run --name ipoo-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=ipoo_db -p 5432:5432 -d postgres:15
```

### **Step 5: Run Application**

**Development Mode**
```bash
npm run start:dev
# Hot reload enabled, watches for changes
# http://localhost:3000
```

**Production Mode**
```bash
npm run build
npm run start:prod
```

### **Step 6: Verify Running**
```bash
# Test endpoint
curl http://localhost:3000/api/v1/products

# You should get:
# {"products":[],"pagination":{"total":0,"page":1,"limit":20,"pages":0}}
```

## 📚 API Endpoints

### **Authentication**
```
POST   /api/v1/auth/register       Register phone number
POST   /api/v1/auth/verify-otp     Verify OTP code
POST   /api/v1/auth/set-pin        Set 4-digit PIN
POST   /api/v1/auth/login          Login with phone + PIN
POST   /api/v1/auth/logout         Logout user
```

### **Products** (No Auth Required)
```
GET    /api/v1/products            Get all products (paginated)
GET    /api/v1/products/:id        Get product details
GET    /api/v1/products/search     Search products
GET    /api/v1/products/categories Get categories
```

### **Cart** (Coming Soon)
```
GET    /api/v1/cart                Get user's cart
POST   /api/v1/cart/add            Add item to cart
PUT    /api/v1/cart/:id            Update cart item
DELETE /api/v1/cart/:id            Remove item
POST   /api/v1/cart/clear          Clear cart
```

### **Orders** (Coming Soon)
```
GET    /api/v1/orders              Get user's orders
GET    /api/v1/orders/:id          Get order details
POST   /api/v1/orders/create       Create new order
POST   /api/v1/orders/:id/cancel   Cancel order
```

### **Loyalty** (Coming Soon)
```
GET    /api/v1/loyalty/points      Get loyalty points
GET    /api/v1/loyalty/rewards     Get rewards catalog
POST   /api/v1/loyalty/redeem      Redeem points
```

## 🧪 Testing Auth Flow

### **1. Register Phone**
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"phone": "+254712345678"}'

# Response:
# {"sessionId": "uuid-here", "expiresIn": 600}
```

### **2. Verify OTP**
```bash
curl -X POST http://localhost:3000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "uuid-here", "otp": "1234"}'

# Response:
# {"token": "jwt-token-here", "userId": "uuid-here"}
```

### **3. Set PIN**
```bash
curl -X POST http://localhost:3000/api/v1/auth/set-pin \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer jwt-token-here" \
  -d '{"pin": "1234", "pinConfirm": "1234"}'

# Response:
# {"token": "jwt-token-here", "userId": "uuid-here", "phone": "+254712345678"}
```

### **4. Login**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone": "+254712345678", "pin": "1234"}'

# Response:
# {"token": "jwt-token-here", "userId": "uuid-here", "phone": "+254712345678"}
```

## 🛠️ Development Commands

```bash
# Build
npm run build

# Start development
npm run start:dev

# Start with debugging
npm run start:debug

# Format code
npm run format

# Lint
npm run lint

# Run tests
npm run test

# Run e2e tests
npm run test:e2e

# Run with watch
npm run test:watch

# Database migrations (when ready)
npm run migration:generate
npm run migration:run
npm run migration:revert

# Seed database (when ready)
npm run seed
```

## 🔐 Security Features Implemented

✅ JWT authentication with 30-day expiry
✅ PIN hashing with bcryptjs
✅ OTP verification with 10-minute expiry
✅ Rate limiting on OTP (max 5 attempts)
✅ CORS enabled for Flutter app
✅ Input validation with class-validator
✅ Passport.js integration
✅ Auth Guard protection on protected routes

## 📊 Architecture Patterns

### **Module Structure**
Each feature module contains:
- **Controller** - HTTP requests/responses
- **Service** - Business logic
- **DTOs** - Data validation & transfer
- **Module** - Feature registration

### **Database Layer**
- TypeORM entities with relationships
- Automatic schema synchronization (dev)
- Ready for migrations (production)

### **Authentication Flow**
```
Phone Registration
    ↓
OTP Verification
    ↓
PIN Creation
    ↓
JWT Token Generation
    ↓
Protected Routes
```

## 📝 Remaining Modules to Build

### **Cart Module** (~2 hours)
- Cart service with add/update/remove
- Cart controller with endpoints
- Integration with products

### **Orders Module** (~3 hours)
- Order creation from cart
- Order status tracking
- Order history & details
- Delivery tracking

### **Loyalty Module** (~2 hours)
- Points calculation (per purchase)
- Points redemption
- Rewards catalog
- Points history

### **Profile Module** (~1.5 hours)
- User profile update
- Avatar upload (Cloud Storage)
- Shop details management
- Profile retrieval

### **Notifications Module** (~2 hours)
- Firebase Cloud Messaging integration
- Push notification sending
- Notification history & status
- In-app notifications

## 🚀 Next Steps

**To continue building:**

### Option A: Complete Cart Module
```bash
# Create cart endpoints
cd src/modules/cart
# Implement service, controller, module
```

### Option B: Complete Orders Module
```bash
# Create order management
cd src/modules/orders
# Implement service, controller, module
```

### Option C: Seed Database
```bash
# Add sample data
npm run seed
```

## 🔗 Integration with Flutter

The Flutter app (`ipoo_mobile`) is already configured to connect:

```dart
// lib/config/constants.dart
static const String baseUrl = 'http://localhost:3000/api/v1';
// For emulator: 'http://10.0.2.2:3000/api/v1'
```

All API methods in `api_service.dart` are ready to call these endpoints.

## 📞 Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
Solution: Ensure PostgreSQL is running
```bash
# Windows
net start postgresql-x64-15

# Mac
brew services start postgresql

# Docker
docker start ipoo-postgres
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
Solution: Kill process on port 3000
```bash
# Windows (PowerShell)
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```
Error: Cannot find module '@src/...'
```
Solution: Ensure path aliases in `tsconfig.json` are correct

## 📦 Dependencies Overview

| Package | Purpose | Version |
|---------|---------|---------|
| @nestjs/core | NestJS core | 10.3.0 |
| @nestjs/jwt | JWT tokens | 12.0.0 |
| passport-jwt | JWT strategy | 4.0.0 |
| typeorm | ORM | 0.3.17 |
| pg | PostgreSQL driver | 8.11.0 |
| redis | Redis client | 4.6.0 |
| bcryptjs | Password hashing | 2.4.3 |
| firebase-admin | Firebase integration | 12.0.0 |

## ✨ Status

| Component | Status | Progress |
|-----------|--------|----------|
| Setup & Config | ✅ Complete | 100% |
| Auth Module | ✅ Complete | 100% |
| Products Module | ✅ Complete | 100% |
| **Cart Module** | 📋 Ready | 0% |
| **Orders Module** | 📋 Ready | 0% |
| **Loyalty Module** | 📋 Ready | 0% |
| **Profile Module** | 📋 Ready | 0% |
| **Notifications** | 📋 Ready | 0% |
| **Testing** | 📋 Ready | 0% |

---

**Ready to build Cart, Orders, or Loyalty modules next?**

