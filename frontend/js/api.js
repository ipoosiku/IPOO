/* ═══════════════════════════════════════════════════════════════ */
/* IPOO API SERVICE */
/* ═══════════════════════════════════════════════════════════════ */

class APIService {
  constructor() {
    this.baseURL = 'http://127.0.0.1:3000/api/v1';
    this.token = null;
  }

  /* ─────────────────────────────────────────────────────────── */
  /* HTTP METHODS */
  /* ─────────────────────────────────────────────────────────── */

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        if (response.status === 401) {
          store.logout();
          router.go('login');
        }
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  /* ─────────────────────────────────────────────────────────── */
  /* AUTHENTICATION */
  /* ─────────────────────────────────────────────────────────── */

  async sendOTP(phone) {
    const response = await this.post('/auth/send-otp', { phone_number: phone });
    return response;
  }

  async register(phone) {
    const response = await this.post('/auth/register', { phone });
    return response;
  }

  async verifyOTP(phone, otp) {
    const response = await this.post('/auth/verify-otp', { phone_number: phone, otp_code: otp });
    return response;
  }

  async setPIN(phone, pin) {
    const response = await this.post('/auth/set-pin', { phone_number: phone, pin_code: pin });
    return response;
  }

  async setupShop(shopData) {
    const response = await this.post('/auth/setup-shop', shopData);
    if (response.token) {
      this.token = response.token;
      store.setAuthenticated(response.user, response.token);
    }
    return response;
  }

  async login(phone, pin) {
    const response = await this.post('/auth/login', { phone_number: phone, pin_code: pin });
    if (response.token) {
      this.token = response.token;
      store.setAuthenticated(response.user, response.token);
    }
    return response;
  }

  async completeSetup(phone, setupData) {
    const response = await this.post('/auth/complete-setup', { 
      phone_number: phone, 
      ...setupData 
    });
    if (response.token) {
      this.token = response.token;
      store.setAuthenticated(response.user, response.token);
    }
    return response;
  }

  /* ─────────────────────────────────────────────────────────── */
  /* PRODUCTS */
  /* ─────────────────────────────────────────────────────────── */

  async getProducts(filter = {}) {
    const params = new URLSearchParams();
    if (filter.category) params.append('category', filter.category);
    if (filter.search) params.append('search', filter.search);
    if (filter.page) params.append('page', filter.page);
    if (filter.limit) params.append('limit', filter.limit);

    const endpoint = `/products${params.toString() ? '?' + params.toString() : ''}`;
    return this.get(endpoint);
  }

  async getProduct(productId) {
    return this.get(`/products/${productId}`);
  }

  async getCategories() {
    return this.get('/categories');
  }

  async searchProducts(query) {
    const params = new URLSearchParams({ q: query });
    return this.get(`/products/search?${params.toString()}`);
  }

  /* ─────────────────────────────────────────────────────────── */
  /* CART */
  /* ─────────────────────────────────────────────────────────── */

  async getCart() {
    return this.get('/cart');
  }

  async addToCart(productId, quantity) {
    return this.post('/cart/add', { productId, quantity });
  }

  async updateCartItem(productId, quantity) {
    return this.put(`/cart/items/${productId}`, { quantity });
  }

  async removeFromCart(productId) {
    return this.delete(`/cart/items/${productId}`);
  }

  async clearCart() {
    return this.post('/cart/clear', {});
  }

  /* ─────────────────────────────────────────────────────────── */
  /* ORDERS */
  /* ─────────────────────────────────────────────────────────── */

  async getOrders(filter = 'active') {
    return this.get(`/orders?status=${filter}`);
  }

  async getOrder(orderId) {
    return this.get(`/orders/${orderId}`);
  }

  async createOrder(orderData) {
    return this.post('/orders', orderData);
  }

  async cancelOrder(orderId) {
    return this.post(`/orders/${orderId}/cancel`, {});
  }

  async trackOrder(orderId) {
    return this.get(`/orders/${orderId}/track`);
  }

  /* ─────────────────────────────────────────────────────────── */
  /* LOYALTY POINTS */
  /* ─────────────────────────────────────────────────────────── */

  async getPoints() {
    return this.get('/loyalty/points');
  }

  async getPointsHistory() {
    return this.get('/loyalty/history');
  }

  async getRewards() {
    return this.get('/loyalty/rewards');
  }

  async redeemReward(rewardId) {
    return this.post('/loyalty/redeem', { rewardId });
  }

  /* ─────────────────────────────────────────────────────────── */
  /* USER PROFILE */
  /* ─────────────────────────────────────────────────────────── */

  async getProfile() {
    return this.get('/profile');
  }

  async updateProfile(data) {
    return this.put('/profile', data);
  }

  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);

    return fetch(`${this.baseURL}/profile/avatar`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
      },
      body: formData,
    }).then(r => r.json());
  }

  /* ─────────────────────────────────────────────────────────── */
  /* NOTIFICATIONS */
  /* ─────────────────────────────────────────────────────────── */

  async getNotifications() {
    return this.get('/notifications');
  }

  async markNotificationAsRead(notificationId) {
    return this.put(`/notifications/${notificationId}/read`, {});
  }

  async markAllNotificationsAsRead() {
    return this.post('/notifications/read-all', {});
  }

  /* ─────────────────────────────────────────────────────────── */
  /* HEALTH CHECK */
  /* ─────────────────────────────────────────────────────────── */

  async health() {
    try {
      return await this.get('/health');
    } catch (error) {
      return { status: 'offline' };
    }
  }
}

// Create global API instance
const api = new APIService();

// Restore token if authenticated
if (store.getAuth().token) {
  api.token = store.getAuth().token;
}
