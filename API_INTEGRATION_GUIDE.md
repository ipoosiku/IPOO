# 🔗 API Integration Guide - IPOO Frontend & Backend

## Overview

This guide explains how the frontend and backend communicate, with code examples and integration points.

---

## 🌐 Connection Configuration

### Frontend (Port 8080)
```javascript
// Frontend API Base URL
const API_BASE_URL = 'http://localhost:5000/api';
```

### Backend (Port 5000)
```javascript
// Backend Express server
const PORT = 5000;
const API_PREFIX = '/api';
```

---

## 📡 Core API Endpoints

### Authentication
```
POST   /api/auth/login           - User login
POST   /api/auth/register        - Create account
POST   /api/auth/logout          - User logout
GET    /api/auth/me              - Get current user
POST   /api/auth/refresh         - Refresh token
```

### Products
```
GET    /api/products             - List all products
GET    /api/products/:id         - Get product details
GET    /api/products?category=x  - Filter by category
GET    /api/products/search?q=x  - Search products
POST   /api/products             - Create product (admin)
PUT    /api/products/:id         - Update product (admin)
DELETE /api/products/:id         - Delete product (admin)
```

### Cart
```
GET    /api/cart                 - Get user's cart
POST   /api/cart/items           - Add item to cart
PUT    /api/cart/items/:id       - Update cart item
DELETE /api/cart/items/:id       - Remove from cart
POST   /api/cart/checkout        - Proceed to checkout
```

### Orders
```
GET    /api/orders               - List user's orders
GET    /api/orders/:id           - Get order details
POST   /api/orders               - Create new order
PUT    /api/orders/:id           - Update order status
GET    /api/orders/:id/tracking  - Get shipment tracking
```

### Users
```
GET    /api/users/profile        - Get user profile
PUT    /api/users/profile        - Update profile
GET    /api/users/addresses      - List addresses
POST   /api/users/addresses      - Add address
DELETE /api/users/addresses/:id  - Remove address
```

### Health & Status
```
GET    /api/health               - Server health check
GET    /api/status               - Application status
GET    /api/docs                 - API documentation
```

---

## 🔑 Authentication Flow

### 1. User Login
```javascript
// Frontend Request
const loginUser = async (email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  if (data.success) {
    // Store token
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  }
  throw new Error(data.message);
};
```

### 2. Authenticated Requests
```javascript
// Use stored token for protected endpoints
const getProfile = async () => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/users/profile', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return await response.json();
};
```

### 3. Token Refresh
```javascript
// Automatically refresh expired tokens
const refreshToken = async () => {
  const response = await fetch('http://localhost:5000/api/auth/refresh', {
    method: 'POST'
  });
  
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data.token;
};
```

---

## 🛒 Shopping Flow Example

### 1. Browse Products
```javascript
const loadProducts = async (category = null) => {
  let url = 'http://localhost:5000/api/products';
  if (category) {
    url += `?category=${category}`;
  }
  
  const response = await fetch(url);
  return await response.json();
};
```

### 2. Add to Cart
```javascript
const addToCart = async (productId, quantity) => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/cart/items', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ productId, quantity })
  });
  
  return await response.json();
};
```

### 3. View Cart
```javascript
const getCart = async () => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/cart', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return await response.json();
};
```

### 4. Checkout
```javascript
const checkout = async (cartItems) => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/cart/checkout', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ items: cartItems })
  });
  
  return await response.json();
};
```

---

## 📦 Error Handling

### Standard Response Format
```javascript
// Success Response
{
  success: true,
  status: 200,
  data: { /* response data */ },
  message: "Operation successful"
}

// Error Response
{
  success: false,
  status: 400,
  error: "INVALID_INPUT",
  message: "Email is required"
}
```

### Error Handling Middleware
```javascript
// Frontend error handler
const handleApiError = (error) => {
  if (error.status === 401) {
    // Unauthorized - refresh token
    refreshToken();
  } else if (error.status === 403) {
    // Forbidden - redirect to login
    window.location.href = '/login';
  } else if (error.status === 500) {
    // Server error
    console.error('Server error:', error.message);
  }
};
```

---

## 🔐 Security Features

### CORS Configuration
```javascript
// Backend CORS setup
const corsOptions = {
  origin: 'http://localhost:8080',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
```

### JWT Token Format
```javascript
// Token structure
{
  header: {
    alg: "HS256",
    typ: "JWT"
  },
  payload: {
    userId: "user123",
    email: "user@example.com",
    role: "customer",
    iat: 1234567890,
    exp: 1234571490  // 1 hour expiry
  },
  signature: "..."
}
```

### Password Security
```javascript
// Backend password hashing
const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const verifyPassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
```

---

## 📊 Request/Response Examples

### Get Products List
```bash
# Request
GET /api/products?page=1&limit=10

# Response (Success)
{
  "success": true,
  "status": 200,
  "data": {
    "products": [
      {
        "id": "prod_001",
        "name": "Product Name",
        "category": "category_name",
        "price": 99.99,
        "stock": 50,
        "image": "url_to_image",
        "description": "Product description"
      }
    ],
    "total": 150,
    "page": 1,
    "pages": 15
  }
}
```

### Create Order
```bash
# Request
POST /api/orders
{
  "items": [
    {
      "productId": "prod_001",
      "quantity": 2,
      "price": 99.99
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "Springfield",
    "state": "IL",
    "zip": "62701"
  },
  "paymentMethod": "credit_card"
}

# Response
{
  "success": true,
  "status": 201,
  "data": {
    "orderId": "ord_12345",
    "status": "confirmed",
    "total": 199.98,
    "estimatedDelivery": "2026-01-23"
  }
}
```

---

## 🔄 Real-time Updates

### WebSocket Events (Future Enhancement)
```javascript
// Connect to WebSocket
const socket = io('http://localhost:5000');

// Listen for order updates
socket.on('order:updated', (order) => {
  console.log('Order updated:', order);
  updateUI(order);
});

// Listen for inventory changes
socket.on('inventory:changed', (product) => {
  console.log('Product stock changed:', product);
  updateProductUI(product);
});

// Listen for notifications
socket.on('notification', (message) => {
  showNotification(message);
});
```

---

## 🧪 Testing Endpoints

### Using cURL
```bash
# Get all products
curl http://localhost:5000/api/products

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get user profile (requires token)
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman
1. Import collection: `backend/postman_collection.json`
2. Set environment: `localhost:5000`
3. Use pre-configured requests
4. Variables auto-populate tokens

### Using Frontend Console
```javascript
// Test API from browser console
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(d => console.log(d));
```

---

## 🚀 Performance Optimization

### Request Caching
```javascript
// Frontend caching
const cache = new Map();

const getCachedProducts = async () => {
  const cacheKey = 'products_list';
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  
  const data = await fetch('/api/products').then(r => r.json());
  cache.set(cacheKey, data);
  
  // Clear cache after 5 minutes
  setTimeout(() => cache.delete(cacheKey), 5 * 60 * 1000);
  
  return data;
};
```

### Pagination
```javascript
// Load products with pagination
const loadProducts = async (page = 1, pageSize = 20) => {
  const response = await fetch(
    `http://localhost:5000/api/products?page=${page}&limit=${pageSize}`
  );
  return await response.json();
};
```

---

## 📚 API Service Class

```javascript
// services/apiService.js
class APIService {
  constructor(baseURL = 'http://localhost:5000/api') {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return await response.json();
  }

  // Products
  getProducts(category = null) {
    const query = category ? `?category=${category}` : '';
    return this.request(`/products${query}`);
  }

  getProduct(id) {
    return this.request(`/products/${id}`);
  }

  // Cart
  getCart() {
    return this.request('/cart');
  }

  addToCart(productId, quantity) {
    return this.request('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
  }

  // Orders
  getOrders() {
    return this.request('/orders');
  }

  createOrder(items, address) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify({ items, address })
    });
  }

  // Auth
  login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  logout() {
    localStorage.removeItem('token');
    return this.request('/auth/logout', { method: 'POST' });
  }
}

export default new APIService();
```

---

## 🔗 Environment Configuration

### Development (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=development
REACT_APP_LOG_LEVEL=debug
```

### Production (.env.production)
```
REACT_APP_API_URL=https://api.ipoo.com/api
REACT_APP_ENVIRONMENT=production
REACT_APP_LOG_LEVEL=error
```

---

## ✅ Integration Checklist

- [ ] Frontend and Backend running
- [ ] Can access http://localhost:8080
- [ ] Can access http://localhost:5000/api/health
- [ ] Login works (F12 > Network tab)
- [ ] Products load from API
- [ ] Add to cart works
- [ ] Checkout flow completes
- [ ] Orders appear in backend
- [ ] No CORS errors in console
- [ ] No authentication errors

---

**API Integration Guide Complete! 🚀**

For backend API details, see: `backend/README.md`  
For frontend integration, see: `frontend/src/services/api.js`
