# IPOO Security Features

## 🔒 Rate Limiting

Rate limiting protects the API from abuse and DOS attacks.

### Configuration
- **Window**: 15 minutes
- **Default Limit**: 100 requests per IP
- **Auth Endpoint**: 10 requests per IP (stricter)
- **Orders**: 50 requests per IP
- **Products**: 200 requests per IP

### Usage
```javascript
const rateLimit = require('./src/middleware/rateLimit');

// Apply to specific endpoint
app.get('/api/endpoint', rateLimit('auth'), handler);

// Headers returned
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 2026-01-21T16:00:00.000Z
```

### Response on Limit Exceeded (429)
```json
{
  "success": false,
  "error": "Too many requests. Please try again later.",
  "retryAfter": 900
}
```

---

## 🛡️ RBAC (Role-Based Access Control)

Three user roles with specific permissions:

### Roles

#### 1. **ADMIN**
- Can manage users, products, orders
- Can view analytics
- Can manage system settings
- Permissions:
  - read_users, write_users
  - read_orders, write_orders (all)
  - read_products, write_products
  - read_analytics
  - manage_system

#### 2. **SELLER**
- Can manage own products and orders
- Can view own analytics
- Permissions:
  - read_orders, write_orders (own only)
  - read_products, write_products (own)
  - read_own_analytics

#### 3. **BUYER**
- Can browse products, create orders, view own orders
- Permissions:
  - read_products
  - read_orders (own only)
  - write_orders

### Implementation

```javascript
const { requireRole, requireAuth, requirePermission } = require('./src/middleware/rbac');

// Route Protection
router.post('/admin/users', requireAuth, requireRole('admin'), handler);
router.put('/products/:id', requireAuth, requireRole('admin', 'seller'), handler);
router.get('/orders', requireAuth, requireRole('admin', 'buyer', 'seller'), handler);

// Permission-based
router.get('/analytics', requireAuth, requirePermission('read_analytics'), handler);
```

### Response on Unauthorized (401)
```json
{
  "success": false,
  "error": "Authentication required"
}
```

### Response on Forbidden (403)
```json
{
  "success": false,
  "error": "Access denied. Required roles: admin"
}
```

---

## ✅ Input Validation

All requests are validated against defined schemas before processing.

### Validation Schemas

#### Register
```javascript
{
  phone: "254712345678" // Required, 9 digits
}
```

#### Verify OTP
```javascript
{
  sessionId: "session-xxx",
  otp: "1234" // Required, 4 digits
}
```

#### Login
```javascript
{
  phone: "254712345678", // Required, 9 digits
  pin: "1234" // Required, 4 digits
}
```

#### Create Order
```javascript
{
  items: [
    {
      productId: 1, // Required, integer > 0
      quantity: 5 // Required, integer > 0, <= 1000
    }
  ],
  deliveryAddress: "Kibera, Nairobi" // Required, 5-200 chars
}
```

#### Update Profile
```javascript
{
  shopName: "Mama Njeri Shop", // Optional, 2-100 chars
  address: "Kibera, Nairobi" // Optional, 5-200 chars
}
```

### Response on Validation Error (400)
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    "phone is required",
    "otp is invalid"
  ]
}
```

### Input Sanitization

All inputs are automatically sanitized to remove:
- Angle brackets `< >`
- Leading/trailing whitespace
- Potentially dangerous characters

---

## 🔄 Security Middleware Stack

Applied in this order:

1. **Helmet** - Security headers
2. **CORS** - Cross-origin requests
3. **Compression** - Response compression
4. **Rate Limiting** - Request throttling
5. **Input Sanitization** - Clean inputs
6. **Body Parser** - Parse JSON
7. **Logging** - Request logging
8. **Authentication** - Verify credentials
9. **RBAC** - Check permissions
10. **Validation** - Validate request data
11. **Error Handler** - Global error handling

---

## 🚀 Best Practices

### API Security

1. **Always use HTTPS in production** (Firebase/Render handle this)
2. **Rotate API keys regularly**
3. **Never expose secrets in client-side code**
4. **Validate on both client and server**
5. **Log suspicious activity**
6. **Monitor rate limit violations**

### Implementation

```javascript
// ✅ GOOD: Protected route with validation and RBAC
router.post('/api/orders',
  authMiddleware,           // Authenticate
  requireRole('buyer'),     // Check role
  validateCreateOrder,      // Validate input
  validate,                 // Check schema
  orderController.create    // Handler
);

// ❌ BAD: Unprotected route
router.post('/api/orders', orderController.create);
```

---

## 📊 Monitoring

### Rate Limit Cleanup
- Runs every 30 minutes
- Removes expired IP entries
- Logs active IPs count

### Security Logs
```
⚠️ Rate limit exceeded for 192.168.1.100
⚠️ Unauthorized access attempt: user-123 trying to access /admin/users
⚠️ Permission denied: user-456 (buyer) trying to write_products
❌ Validation error: phone is required
```

---

## 🔑 Token Management

### JWT Token Structure
```javascript
{
  id: "user-id",
  email: "user@example.com",
  role: "buyer", // admin, seller, or buyer
  iat: 1234567890,
  exp: 1234571490
}
```

### Token Usage
```javascript
// Client sends token
GET /api/v1/orders
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

// Server validates token in requireAuth middleware
// Extracts user info and attaches to req.user
```

---

## 📝 Examples

### Admin Creating Product
```javascript
POST /api/v1/products
Authorization: Bearer admin-token
X-RateLimit-Limit: 100

{
  "name": "Royco 200g",
  "price": 95,
  "category": "Foods",
  "stock": 1000
}

// Response (200)
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Royco 200g",
    ...
  }
}
```

### Buyer Creating Order
```javascript
POST /api/v1/orders
Authorization: Bearer buyer-token
Idempotency-Key: order-12345-abc

{
  "items": [{"productId": 1, "quantity": 5}],
  "deliveryAddress": "Kibera, Nairobi"
}

// Response (200)
{
  "success": true,
  "data": {
    "id": "IPOO001234",
    "total": 2700,
    "status": "pending",
    ...
  }
}
```

### Rate Limit Exceeded
```javascript
// 101st request in 15 minutes
POST /api/v1/products

// Response (429)
{
  "success": false,
  "error": "Too many requests. Please try again later.",
  "retryAfter": 900
}

// Headers
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 2026-01-21T16:00:00.000Z
```

---

## 🛠️ Configuration

### Environment Variables
```bash
# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000      # 15 minutes
RATE_LIMIT_MAX_REQUESTS=100      # Per IP

# CORS
CORS_ORIGIN=https://ipoo-6e52f.web.app,http://localhost:3000

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=1h

# Database
DATABASE_URL=sqlite://./ipoo.db
```

---

## 🧪 Testing

### Test Rate Limiting
```bash
# Send 101 requests rapidly
for i in {1..101}; do
  curl -H "Authorization: Bearer token" \
    http://localhost:3000/api/v1/products
done

# Last request returns 429 Too Many Requests
```

### Test RBAC
```bash
# Try to access admin endpoint as buyer
curl -H "Authorization: Bearer buyer-token" \
  -X PUT http://localhost:3000/api/v1/orders/123/status \
  -d '{"status": "delivered"}'

# Response: 403 Forbidden
```

### Test Validation
```bash
# Send invalid phone
curl -X POST http://localhost:3000/api/v1/auth/register \
  -d '{"phone": "invalid"}'

# Response: 400 Validation failed
```

---

**Last Updated:** January 21, 2026
**Version:** 1.0.0
**Status:** ✅ Production Ready
