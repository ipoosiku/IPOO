/* ==========================================
   API SERVICE - Backend Communication
   Generated: 2026-01-21
   ========================================== */

// Force production Render URL
const API_BASE_URL = 'https://ipoo.onrender.com/api/v1';
const API_TIMEOUT = 10000; // 10 second timeout

// Timeout wrapper
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('API timeout')), ms)
    )
  ]);
}

// Make API calls with timeout protection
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
    console.log(`📍 Fetching: ${endpoint}`);
    console.log(`🔗 Full URL: ${url}`);
    
    const response = await withTimeout(
      fetch(url, { 
        ...options, 
        headers
      }),
      API_TIMEOUT
    );
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log(`✅ Success: ${endpoint}`, data);
    return data;
  } catch (error) {
    console.error(`❌ API Error: ${endpoint}`, error.message);
    console.error(`🔗 URL attempted: ${url}`);
    console.error(`📋 Headers sent:`, headers);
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
