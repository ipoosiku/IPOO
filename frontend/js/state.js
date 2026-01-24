/* ═══════════════════════════════════════════════════════════════ */
/* IPOO STATE MANAGEMENT */
/* ═══════════════════════════════════════════════════════════════ */

class StateManager {
  constructor() {
    this.state = {
      auth: {
        isAuthenticated: false,
        user: null,
        token: null,
        phone: '',
        otp: '',
        pin: '',
      },
      cart: {
        items: [],
        totalItems: 0,
        totalPrice: 0,
      },
      user: {
        points: 0,
        loyaltyTier: 'bronze',
        notifications: [],
        unreadCount: 0,
      },
      ui: {
        loading: false,
        error: null,
        toast: null,
        currentScreen: 'splash',
      },
      products: {
        items: [],
        currentProduct: null,
        categories: [],
        searchResults: [],
      },
      orders: {
        items: [],
        currentOrder: null,
        filter: 'active',
      },
    };

    this.listeners = {};
    this.loadFromStorage();
  }

  /* ─────────────────────────────────────────────────────────── */
  /* GETTERS */
  /* ─────────────────────────────────────────────────────────── */

  getState() {
    return this.state;
  }

  getAuth() {
    return this.state.auth;
  }

  getCart() {
    return this.state.cart;
  }

  getUser() {
    return this.state.user;
  }

  getUI() {
    return this.state.ui;
  }

  getProducts() {
    return this.state.products;
  }

  getOrders() {
    return this.state.orders;
  }

  /* ─────────────────────────────────────────────────────────── */
  /* AUTH ACTIONS */
  /* ─────────────────────────────────────────────────────────── */

  setPhone(phone) {
    this.state.auth.phone = phone;
    this.notify('auth');
  }

  setOTP(otp) {
    this.state.auth.otp = otp;
    this.notify('auth');
  }

  setPIN(pin) {
    this.state.auth.pin = pin;
    this.notify('auth');
  }

  setAuthenticated(user, token) {
    this.state.auth.isAuthenticated = true;
    this.state.auth.user = user;
    this.state.auth.token = token;
    this.state.auth.phone = '';
    this.state.auth.otp = '';
    this.state.auth.pin = '';
    this.saveToStorage();
    this.notify('auth');
  }

  logout() {
    this.state.auth = {
      isAuthenticated: false,
      user: null,
      token: null,
      phone: '',
      otp: '',
      pin: '',
    };
    this.state.cart = { items: [], totalItems: 0, totalPrice: 0 };
    this.saveToStorage();
    this.notify('auth');
  }

  /* ─────────────────────────────────────────────────────────── */
  /* CART ACTIONS */
  /* ─────────────────────────────────────────────────────────── */

  addToCart(product, quantity = 1) {
    const existing = this.state.cart.items.find(item => item.productId === product.id);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.state.cart.items.push({
        productId: product.id,
        name: product.product_name,
        price: product.selling_price,
        quantity: quantity,
        image: product.primary_image,
        brand: product.brand,
      });
    }

    this.updateCartTotals();
    this.saveToStorage();
    this.notify('cart');
  }

  removeFromCart(productId) {
    this.state.cart.items = this.state.cart.items.filter(
      item => item.productId !== productId
    );
    this.updateCartTotals();
    this.saveToStorage();
    this.notify('cart');
  }

  updateCartQuantity(productId, quantity) {
    const item = this.state.cart.items.find(item => item.productId === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.updateCartTotals();
      this.saveToStorage();
      this.notify('cart');
    }
  }

  clearCart() {
    this.state.cart.items = [];
    this.updateCartTotals();
    this.saveToStorage();
    this.notify('cart');
  }

  updateCartTotals() {
    this.state.cart.totalItems = this.state.cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    this.state.cart.totalPrice = this.state.cart.items.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
  }

  /* ─────────────────────────────────────────────────────────── */
  /* PRODUCT ACTIONS */
  /* ─────────────────────────────────────────────────────────── */

  setProducts(products) {
    this.state.products.items = products;
    this.notify('products');
  }

  setCategories(categories) {
    this.state.products.categories = categories;
    this.notify('products');
  }

  setCurrentProduct(product) {
    this.state.products.currentProduct = product;
    this.notify('products');
  }

  setSearchResults(results) {
    this.state.products.searchResults = results;
    this.notify('products');
  }

  /* ─────────────────────────────────────────────────────────── */
  /* ORDER ACTIONS */
  /* ─────────────────────────────────────────────────────────── */

  setOrders(orders) {
    this.state.orders.items = orders;
    this.notify('orders');
  }

  setCurrentOrder(order) {
    this.state.orders.currentOrder = order;
    this.notify('orders');
  }

  setOrderFilter(filter) {
    this.state.orders.filter = filter;
    this.notify('orders');
  }

  /* ─────────────────────────────────────────────────────────── */
  /* USER ACTIONS */
  /* ─────────────────────────────────────────────────────────── */

  setPoints(points) {
    this.state.user.points = points;
    this.notify('user');
  }

  addPoints(amount) {
    this.state.user.points += amount;
    this.saveToStorage();
    this.notify('user');
  }

  setNotifications(notifications) {
    this.state.user.notifications = notifications;
    this.state.user.unreadCount = notifications.filter(n => !n.read).length;
    this.notify('user');
  }

  /* ─────────────────────────────────────────────────────────── */
  /* UI ACTIONS */
  /* ─────────────────────────────────────────────────────────── */

  setLoading(loading) {
    this.state.ui.loading = loading;
    this.notify('ui');
  }

  setError(error) {
    this.state.ui.error = error;
    this.notify('ui');
  }

  setToast(message, type = 'info', duration = 3000) {
    this.state.ui.toast = { message, type };
    this.notify('ui');

    if (duration > 0) {
      setTimeout(() => {
        this.state.ui.toast = null;
        this.notify('ui');
      }, duration);
    }
  }

  setScreen(screen) {
    this.state.ui.currentScreen = screen;
    this.notify('ui');
  }

  /* ─────────────────────────────────────────────────────────── */
  /* STORAGE */
  /* ─────────────────────────────────────────────────────────── */

  saveToStorage() {
    const toStore = {
      auth: {
        isAuthenticated: this.state.auth.isAuthenticated,
        user: this.state.auth.user,
        token: this.state.auth.token,
      },
      cart: this.state.cart,
      user: {
        points: this.state.user.points,
      },
    };
    localStorage.setItem('ipoo_state', JSON.stringify(toStore));
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem('ipoo_state');
      if (stored) {
        const data = JSON.parse(stored);
        if (data.auth?.isAuthenticated) {
          this.state.auth = data.auth;
        }
        if (data.cart) {
          this.state.cart = data.cart;
        }
        if (data.user?.points) {
          this.state.user.points = data.user.points;
        }
      }
    } catch (error) {
      console.error('Failed to load state from storage:', error);
    }
  }

  /* ─────────────────────────────────────────────────────────── */
  /* OBSERVERS */
  /* ─────────────────────────────────────────────────────────── */

  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);

    // Return unsubscribe function
    return () => {
      this.listeners[key] = this.listeners[key].filter(cb => cb !== callback);
    };
  }

  notify(key) {
    if (this.listeners[key]) {
      this.listeners[key].forEach(callback => {
        callback(this.state[key]);
      });
    }
  }
}

// Create global state instance
const store = new StateManager();
