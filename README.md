# IPOO Backend Setup

## Project Structure
```
IPOO_Complete/
├── backend/
│   ├── src/
│   │   ├── config/           # Database, Redis, etc.
│   │   ├── controllers/      # Business logic
│   │   ├── middleware/       # Auth, error handling
│   │   ├── models/           # Sequelize models
│   │   ├── routes/           # API endpoints
│   │   ├── services/         # SMS, upload, payment
│   │   ├── utils/            # Helpers, validators
│   │   ├── jobs/             # Background jobs
│   │   └── app.js            # Express app setup
│   ├── database/
│   │   ├── schema.sql        # PostgreSQL schema
│   │   ├── migrations/       # Database migrations
│   │   └── seeds/            # Sample data
│   ├── tests/                # Unit & integration tests
│   ├── .env.example          # Environment variables
│   ├── package.json
│   └── server.js             # Server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── screens/          # App screens
│   │   ├── context/          # State management
│   │   ├── services/         # API client
│   │   ├── theme/            # Design system
│   │   └── utils/            # Helpers
│   ├── assets/               # Images, fonts
│   ├── app.json              # Expo config
│   ├── App.js                # Root component
│   └── package.json
│
├── admin-dashboard/          # Web-based admin panel
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create .env File
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Setup PostgreSQL Database
```bash
# Install PostgreSQL if not already installed
# Create database and user
psql -U postgres
CREATE DATABASE ipoo_db;
CREATE USER ipoo_user WITH PASSWORD 'your_password';
ALTER ROLE ipoo_user SET client_encoding TO 'utf8';
ALTER ROLE ipoo_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE ipoo_user SET default_transaction_deferrable TO on;
ALTER ROLE ipoo_user SET default_transaction_read_committed TO on;
ALTER ROLE ipoo_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE ipoo_db TO ipoo_user;
\q

# Run schema
psql -U ipoo_user -d ipoo_db -f database/schema.sql
```

### 4. Start Backend Server
```bash
npm run dev
# Server will run on http://localhost:3000
```

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Create .env File
```bash
REACT_APP_API_URL=http://localhost:3000/api/v1
```

### 3. Start Frontend
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## API Documentation

### Base URL
```
http://localhost:3000/api/v1
```

### Authentication Endpoints

#### Send OTP
```
POST /auth/send-otp
Body: { "phone_number": "0712345678" }
Response: { "success": true, "data": { ... } }
```

#### Verify OTP
```
POST /auth/verify-otp
Body: { "phone_number": "0712345678", "otp_code": "123456" }
Response: { "success": true, "data": { ... } }
```

#### Register
```
POST /auth/register
Body: {
  "phone_number": "0712345678",
  "pin": "1234",
  "shop_name": "My Shop",
  "latitude": -1.2865,
  "longitude": 36.8172,
  "address": "Nairobi"
}
Response: { "success": true, "data": { "token": "...", "user": {...} } }
```

#### Login
```
POST /auth/login
Body: { "phone_number": "0712345678", "pin": "1234" }
Response: { "success": true, "data": { "token": "...", "user": {...} } }
```

### Products Endpoints

#### Get Products
```
GET /products?category_id=1&search=rice&page=1&limit=20
Response: { "success": true, "data": [...], "pagination": {...} }
```

#### Get Categories
```
GET /products/categories
Response: { "success": true, "data": [...] }
```

### Orders Endpoints

#### Create Order
```
POST /orders
Headers: { "Authorization": "Bearer TOKEN" }
Body: {
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 2, "quantity": 1 }
  ],
  "delivery_address": "Nairobi CBD",
  "delivery_phone": "0712345678",
  "payment_method": "cash"
}
Response: { "success": true, "data": { "order_id": 1, "order_number": "IPOO000001" } }
```

#### Get User Orders
```
GET /orders?page=1&limit=10&status=pending
Headers: { "Authorization": "Bearer TOKEN" }
Response: { "success": true, "data": [...], "pagination": {...} }
```

## Testing

### Run Tests
```bash
npm test
```

### Test Authentication Flow
1. Send OTP to phone number
2. Verify with OTP code (check server logs for dev OTP)
3. Create PIN
4. Enter shop details
5. Register

### Test Order Flow
1. Login with phone + PIN
2. Browse products
3. Add to cart
4. Create order
5. View order history

## Deployment

### Backend Deployment (Heroku)
```bash
# Install Heroku CLI
heroku login

# Create app
heroku create ipoo-api

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set DATABASE_URL=postgresql://...
heroku config:set JWT_SECRET=your-secret-key

# Deploy
git push heroku main
```

### Frontend Deployment (Expo)
```bash
# Build APK for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Publish to Expo
eas publish
```

## Monitoring & Logs

### Backend Logs
```bash
# Development
npm run dev   # Shows all console logs

# Production (with Sentry)
# Errors automatically sent to Sentry dashboard
```

### API Health Check
```
GET http://localhost:3000/health
Response: { "status": "OK", "timestamp": "..." }
```

## Database Migrations

### Create Migration
```bash
node database/migrate.js create table_name
```

### Run Migrations
```bash
node database/migrate.js up
```

### Rollback
```bash
node database/migrate.js down
```

## Security Checklist

- [x] JWT authentication implemented
- [x] PIN hashing with bcryptjs
- [x] CORS configured
- [x] Rate limiting enabled
- [x] Helmet security headers
- [x] Input validation
- [ ] HTTPS in production
- [ ] Secure password policies
- [ ] Database backups
- [ ] API key rotation

## Support

For issues or questions:
- Email: support@ipoo.co.ke
- Phone: 0712345678

---

**Last Updated:** January 5, 2026
**Version:** 1.0.0
