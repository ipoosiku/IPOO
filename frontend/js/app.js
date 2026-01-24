/* ═══════════════════════════════════════════════════════════════ */
/* IPOO MAIN APP */
/* ═══════════════════════════════════════════════════════════════ */

class IPOOApp {
  constructor() {
    this.init();
  }

  init() {
    this.setupSubscriptions();
    this.setupEventListeners();
    this.checkAuthAndRoute();
    this.loadInitialData();
  }

  setupSubscriptions() {
    store.subscribe('auth', (authState) => {
      if (authState.isAuthenticated) {
        api.token = authState.token;
      }
    });

    store.subscribe('cart', (cartState) => {
      this.updateCartUI();
    });

    store.subscribe('ui', (uiState) => {
      if (uiState.toast) {
        showToast(uiState.toast.message, uiState.toast.type);
      }
      if (uiState.loading) {
        showLoading();
      } else {
        hideLoading();
      }
    });
  }

  setupEventListeners() {
    const auth = store.getAuth();
    if (auth.isAuthenticated && auth.token) {
      api.token = auth.token;
    }
  }

  checkAuthAndRoute() {
    const auth = store.getAuth();
    setTimeout(() => {
      if (auth.isAuthenticated) {
        router.go('home');
      } else {
        router.go('login');
      }
    }, 1000);
  }

  loadInitialData() {
    this.loadProducts();
    this.loadCategories();
    if (store.getAuth().isAuthenticated) {
      this.loadUserData();
    }
  }

  async loadProducts() {
    try {
      const response = await api.getProducts({ limit: 20 });
      store.setProducts(response.data || response);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  }

  async loadCategories() {
    try {
      const response = await api.getCategories();
      store.setCategories(response.data || response);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  }

  async loadUserData() {
    try {
      const [points, orders, notifications] = await Promise.all([
        api.getLoyaltyPoints(),
        api.getOrders(),
        api.getNotifications()
      ]);
      store.setLoyaltyPoints(points);
      store.setOrders(orders);
      store.setNotifications(notifications);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  }

  updateCartUI() {
    const cart = store.getCart();
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
      cartBadge.textContent = cart.items.length;
      cartBadge.style.display = cart.items.length > 0 ? 'flex' : 'none';
    }
  }

  setupAuthScreens() {
    const loginBtn = document.getElementById('login-submit');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => this.handleLogin());
    }

    const goRegisterBtn = document.getElementById('go-register');
    if (goRegisterBtn) {
      goRegisterBtn.addEventListener('click', () => router.go('phone'));
    }

    const sendOtpBtn = document.getElementById('send-otp');
    if (sendOtpBtn) {
      sendOtpBtn.addEventListener('click', () => this.handleSendOTP());
    }

    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach((input, idx) => {
      input.addEventListener('input', (e) => {
        if (e.target.value && idx < otpInputs.length - 1) {
          otpInputs[idx + 1].focus();
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && idx > 0) {
          otpInputs[idx - 1].focus();
        }
      });
    });

    const verifyOtpBtn = document.getElementById('verify-otp');
    if (verifyOtpBtn) {
      verifyOtpBtn.addEventListener('click', () => this.handleVerifyOTP());
    }

    const resendOtpBtn = document.getElementById('resend-otp');
    if (resendOtpBtn) {
      resendOtpBtn.addEventListener('click', () => this.handleResendOTP());
    }

    const setPinBtn = document.getElementById('set-pin');
    if (setPinBtn) {
      setPinBtn.addEventListener('click', () => this.handleSetPIN());
    }

    const completeSetupBtn = document.getElementById('complete-setup');
    if (completeSetupBtn) {
      completeSetupBtn.addEventListener('click', () => this.handleCompleteSetup());
    }
  }

  async handleLogin() {
    const phone = document.getElementById('login-phone')?.value.trim() || '';
    const pin = document.getElementById('login-pin')?.value.trim() || '';
    const errorEl = document.getElementById('login-error');

    if (!validatePhone(phone)) {
      if (errorEl) {
        errorEl.textContent = 'Please enter a valid phone number';
        errorEl.style.display = 'block';
      }
      return;
    }

    if (!validatePIN(pin)) {
      if (errorEl) {
        errorEl.textContent = 'PIN must be 4 digits';
        errorEl.style.display = 'block';
      }
      return;
    }

    try {
      showLoading();
      const response = await api.login(phone, pin);
      hideLoading();

      store.setAuth({
        isAuthenticated: true,
        phone,
        token: response.token,
        user: response.user
      });

      showToast('Login successful', 'success');
      router.go('home');
    } catch (error) {
      hideLoading();
      if (errorEl) {
        errorEl.textContent = error.message || 'Login failed';
        errorEl.style.display = 'block';
      }
    }
  }

  async handleSendOTP() {
    const phone = document.getElementById('phone-number')?.value.trim() || '';
    const errorEl = document.getElementById('phone-error');

    if (!validatePhone(phone)) {
      if (errorEl) {
        errorEl.textContent = 'Please enter a valid phone number';
        errorEl.style.display = 'block';
      }
      return;
    }

    try {
      showLoading();
      await api.sendOTP(phone);
      hideLoading();

      store.setAuth({ phone });
      showToast('OTP sent', 'success');
      router.go('otp');
    } catch (error) {
      hideLoading();
      if (errorEl) {
        errorEl.textContent = error.message || 'Failed to send OTP';
        errorEl.style.display = 'block';
      }
    }
  }

  handleVerifyOTP() {
    const otpInputs = document.querySelectorAll('.otp-input');
    const otp = Array.from(otpInputs).map(input => input.value).join('');

    if (!validateOTP(otp)) {
      showToast('Please enter all 4 digits', 'error');
      return;
    }

    this.handleOTPVerifyAPI(otp);
  }

  async handleOTPVerifyAPI(otp) {
    try {
      showLoading();
      const phone = store.getAuth().phone;
      await api.verifyOTP(phone, otp);
      hideLoading();

      store.setOTP(otp);
      showToast('OTP verified', 'success');
      router.go('pin');
    } catch (error) {
      hideLoading();
      showToast(error.message || 'Invalid OTP', 'error');
    }
  }

  handleResendOTP() {
    const button = document.getElementById('resend-otp');
    const timer = document.getElementById('resend-timer');

    if (button) button.disabled = true;
    let seconds = 30;

    if (timer) timer.style.display = 'block';

    const interval = setInterval(() => {
      seconds--;
      const timerEl = document.getElementById('timer');
      if (timerEl) timerEl.textContent = seconds;

      if (seconds === 0) {
        clearInterval(interval);
        if (button) button.disabled = false;
        if (timer) timer.style.display = 'none';
      }
    }, 1000);
  }

  async handleSetPIN() {
    const pin = document.getElementById('create-pin')?.value || '';
    const confirmPin = document.getElementById('confirm-pin')?.value || '';
    const errorEl = document.getElementById('pin-error');

    if (!validatePIN(pin)) {
      if (errorEl) {
        errorEl.textContent = 'PIN must be 4 digits';
        errorEl.style.display = 'block';
      }
      return;
    }

    if (pin !== confirmPin) {
      if (errorEl) {
        errorEl.textContent = 'PINs do not match';
        errorEl.style.display = 'block';
      }
      return;
    }

    try {
      showLoading();
      const phone = store.getAuth().phone;
      await api.setPIN(phone, pin);
      hideLoading();

      store.setPIN(pin);
      showToast('PIN created', 'success');
      router.go('shop');
    } catch (error) {
      hideLoading();
      if (errorEl) {
        errorEl.textContent = error.message || 'Failed to set PIN';
        errorEl.style.display = 'block';
      }
    }
  }

  async handleCompleteSetup() {
    const shopName = document.getElementById('shop-name')?.value.trim() || '';
    const location = document.getElementById('shop-location')?.value.trim() || '';
    const desc = document.getElementById('shop-desc')?.value.trim() || '';
    const errorEl = document.getElementById('shop-error');

    if (!shopName) {
      if (errorEl) {
        errorEl.textContent = 'Shop name is required';
        errorEl.style.display = 'block';
      }
      return;
    }

    try {
      showLoading();
      const phone = store.getAuth().phone;
      await api.completeSetup(phone, { shopName, location, desc });
      hideLoading();

      store.setShopDetails({ shopName, location, desc });
      showToast('Setup complete!', 'success');

      const auth = store.getAuth();
      store.setAuth({
        ...auth,
        isAuthenticated: true
      });

      router.go('home');
    } catch (error) {
      hideLoading();
      if (errorEl) {
        errorEl.textContent = error.message || 'Failed to setup';
        errorEl.style.display = 'block';
      }
    }
  }

  setupHomeScreen() {
    const searchInput = document.getElementById('search-products');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        query.length > 0 ? this.searchProducts(query) : this.loadProducts();
      });
    }
  }

  async searchProducts(query) {
    try {
      const response = await api.searchProducts(query);
      store.setProducts(response.data || response);
    } catch (error) {
      showToast('Search failed', 'error');
    }
  }

  setupProductsScreen() {
    const categoryFilters = document.querySelectorAll('[data-category]');
    categoryFilters.forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.filterByCategory(e.target.dataset.category);
      });
    });
  }

  async filterByCategory(category) {
    try {
      const response = await api.getProducts({ category });
      store.setProducts(response.data || response);
    } catch (error) {
      showToast('Failed to load', 'error');
    }
  }

  setupCartScreen() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => router.go('checkout'));
    }
  }

  setupCheckoutScreen() {
    const placeOrderBtn = document.getElementById('place-order');
    if (placeOrderBtn) {
      placeOrderBtn.addEventListener('click', () => this.handlePlaceOrder());
    }
  }

  async handlePlaceOrder() {
    try {
      showLoading();
      const cart = store.getCart();
      await api.createOrder(cart);
      hideLoading();

      store.setCart({ items: [], total: 0 });
      showToast('Order placed!', 'success');
      router.go('home');
    } catch (error) {
      hideLoading();
      showToast(error.message || 'Order failed', 'error');
    }
  }

  setupProfileScreen() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }
  }

  async handleLogout() {
    try {
      showLoading();
      await api.logout();
      hideLoading();

      store.setAuth({
        isAuthenticated: false,
        phone: null,
        token: null,
        user: null
      });

      showToast('Logged out', 'success');
      router.go('login');
    } catch (error) {
      hideLoading();
      showToast('Logout failed', 'error');
    }
  }

  setupAllScreens() {
    this.setupAuthScreens();
    this.setupHomeScreen();
    this.setupProductsScreen();
    this.setupCartScreen();
    this.setupCheckoutScreen();
    this.setupProfileScreen();
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new IPOOApp();
    app.setupAllScreens();
  });
} else {
  const app = new IPOOApp();
  app.setupAllScreens();
}
