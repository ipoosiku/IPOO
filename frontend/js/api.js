/* ==========================================
   API SERVICE - Backend Communication
   Generated: 2026-01-21
   ========================================== */

// Force production Render URL - no fallback
const API_BASE_URL = 'https://ipoo.onrender.com/api/v1';

// Make API calls with local network access
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('auth_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  try {
    // Allow local network access from HTTPS context
    const response = await fetch(url, { 
      ...options, 
      headers,
      targetAddressSpace: 'private'  // Tell Chrome this is a local network request
    });
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`API Error: ${endpoint}`, error);
    throw error;
  }
}

// ==========================================
// Authentication
// ==========================================

const AuthAPI = {
  async register(phone) {
    return apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  },
  
  async verifyOTP(sessionId, otp) {
    return apiCall('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ sessionId, otp }),
    });
  },
  
  async login(phone, pin) {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, pin }),
    });
  },
};

// ==========================================
// Products
// ==========================================

const ProductAPI = {
  async getProducts(page = 1, limit = 50) {
    return apiCall(`/products?page=${page}&limit=${limit}`);
  },
  
  async getProduct(productId) {
    return apiCall(`/products/${productId}`);
  },
  
  async searchProducts(query) {
    return apiCall(`/products/search?q=${query}`);
  },
};

// ==========================================
// Orders with Idempotency
// ==========================================

const OrderAPI = {
  async getOrders(page = 1) {
    return apiCall(`/orders?page=${page}`);
  },
  
  async getOrder(orderId) {
    return apiCall(`/orders/${orderId}`);
  },
  
  async createOrder(orderData) {
    // Generate unique idempotency key (UUID-like)
    const idempotencyKey = `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    return apiCall('/orders/create', {
      method: 'POST',
      body: JSON.stringify(orderData),
      headers: {
        'idempotency-key': idempotencyKey
      }
    });
  },
};

// Export APIs
window.API = {
  auth: AuthAPI,
  products: ProductAPI,
  orders: OrderAPI,
};
