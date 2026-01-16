/* ==========================================
   API SERVICE - Backend Communication
   ========================================== */

// Auto-detect API base URL based on environment
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://127.0.0.1:3000/api/v1'
  : 'https://ipoo-backend-prod.up.railway.app/api/v1'; // Update with your Railway URL

// Helper function to handle API responses
async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.status}`);
  }
  return response.json();
}

// Helper function to make API calls
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('auth_token');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    ...options,
  };
  
  try {
    const response = await fetch(url, config);
    return await handleResponse(response);
  } catch (error) {
    console.error(`API Error: ${endpoint}`, error);
    throw error;
  }
}

// ==========================================
// Authentication Endpoints
// ==========================================

const AuthAPI = {
  // Register with phone number (format: +254XXXXXXXXX)
  async register(phone) {
    return apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  },
  
  // Verify OTP - returns token and userId
  async verifyOTP(sessionId, otp) {
    return apiCall('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ sessionId, otp }),
    });
  },
  
  // Set PIN - requires JWT token from OTP verification
  async setPIN(pin, pinConfirm) {
    return apiCall('/auth/set-pin', {
      method: 'POST',
      body: JSON.stringify({ pin, pinConfirm }),
    });
  },
  
  // Login with phone and PIN
  async login(phone, pin) {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, pin }),
    });
  },
  
  // Logout
  async logout() {
    return apiCall('/auth/logout', {
      method: 'POST',
    });
  },

  // Refresh token
  async refreshToken() {
    return apiCall('/auth/refresh-token', {
      method: 'POST',
    });
  },
};

// ==========================================
// Product Endpoints
// ==========================================

const ProductAPI = {
  // Get all products with pagination
  async getProducts(page = 1, limit = 20) {
    const params = new URLSearchParams({ page, limit });
    return apiCall(`/products?${params}`);
  },
  
  // Get product by ID
  async getProduct(productId) {
    return apiCall(`/products/${productId}`);
  },
  
  // Search products
  async searchProducts(query) {
    const params = new URLSearchParams({ q: query });
    return apiCall(`/products/search?${params}`);
  },
  
  // Get categories
  async getCategories() {
    return apiCall('/products/categories');
  },

  // Get products by category
  async getProductsByCategory(category) {
    return apiCall(`/products?category=${category}`);
  },
};

// ==========================================
// Cart Endpoints
// ==========================================

const CartAPI = {
  // Get current cart
  async getCart() {
    return apiCall('/cart');
  },
  
  // Add item to cart
  async addToCart(productId, quantity = 1) {
    return apiCall('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  },
  
  // Update cart item quantity
  async updateCart(cartItemId, quantity) {
    return apiCall(`/cart/update/${cartItemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },
  
  // Remove item from cart
  async removeFromCart(cartItemId) {
    return apiCall(`/cart/remove/${cartItemId}`, {
      method: 'DELETE',
    });
  },
  
  // Clear cart
  async clearCart() {
    return apiCall('/cart/clear', {
      method: 'POST',
    });
  },
};

// ==========================================
// Order Endpoints
// ==========================================

const OrderAPI = {
  // Get user's orders
  async getOrders(status = null, page = 1) {
    const params = new URLSearchParams({ page });
    if (status) params.append('status', status);
    return apiCall(`/orders?${params}`);
  },
  
  // Get order details
  async getOrder(orderId) {
    return apiCall(`/orders/${orderId}`);
  },
  
  // Create new order
  async createOrder(orderData) {
    return apiCall('/orders/create', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },
  
  // Cancel order
  async cancelOrder(orderId) {
    return apiCall(`/orders/${orderId}/cancel`, {
      method: 'POST',
    });
  },
};

// ==========================================
// Loyalty Points Endpoints
// ==========================================

const LoyaltyAPI = {
  // Get points balance
  async getPoints() {
    return apiCall('/loyalty/points');
  },
  
  // Get available rewards
  async getRewards() {
    return apiCall('/loyalty/rewards');
  },
  
  // Redeem reward
  async redeemReward(rewardId) {
    return apiCall('/loyalty/redeem', {
      method: 'POST',
      body: JSON.stringify({ rewardId }),
    });
  },
};

// ==========================================
// Profile Endpoints
// ==========================================

const ProfileAPI = {
  // Get user profile
  async getProfile() {
    return apiCall('/profile');
  },
  
  // Update shop details
  async updateShopDetails(shopName, location) {
    return apiCall('/profile/shop', {
      method: 'PUT',
      body: JSON.stringify({ shopName, location }),
    });
  },
  
  // Change PIN
  async changePIN(oldPin, newPin) {
    return apiCall('/auth/change-pin', {
      method: 'POST',
      body: JSON.stringify({ oldPin, newPin }),
    });
  },
};

// ==========================================
// Notifications Endpoints
// ==========================================

const NotificationAPI = {
  // Get notifications
  async getNotifications(page = 1, limit = 20) {
    const params = new URLSearchParams({ page, limit });
    return apiCall(`/notifications?${params}`);
  },
  
  // Mark notification as read
  async markAsRead(notificationId) {
    return apiCall(`/notifications/${notificationId}/read`, {
      method: 'POST',
    });
  },
  
  // Mark all as read
  async markAllAsRead() {
    return apiCall('/notifications/mark-all-read', {
      method: 'POST',
    });
  },
};

// Export all APIs
window.API = {
  auth: AuthAPI,
  products: ProductAPI,
  cart: CartAPI,
  orders: OrderAPI,
  loyalty: LoyaltyAPI,
  profile: ProfileAPI,
  notifications: NotificationAPI,
};
