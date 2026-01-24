/* ═══════════════════════════════════════════════════════════════ */
/* IPOO ROUTER */
/* ═══════════════════════════════════════════════════════════════ */

class Router {
  constructor() {
    this.currentScreen = 'splash';
    this.previousScreen = null;
    this.screenStack = [];

    this.routes = {
      // Auth Screens
      splash: { showHeader: false, showNav: false, title: 'IPOO' },
      login: { showHeader: false, showNav: false, title: 'Login' },
      phone: { showHeader: true, showNav: false, title: 'Phone' },
      otp: { showHeader: true, showNav: false, title: 'Verify OTP' },
      pin: { showHeader: true, showNav: false, title: 'Create PIN' },
      shop: { showHeader: true, showNav: false, title: 'Shop Details' },

      // Main Screens
      home: { showHeader: false, showNav: true, title: 'Home' },
      products: { showHeader: true, showNav: true, title: 'Products' },
      productDetail: { showHeader: true, showNav: false, title: 'Product' },
      search: { showHeader: true, showNav: true, title: 'Search' },
      cart: { showHeader: true, showNav: true, title: 'Cart' },
      checkout: { showHeader: true, showNav: false, title: 'Checkout' },
      orderConfirm: { showHeader: false, showNav: false, title: 'Order Confirmed' },

      // Order & Loyalty
      orders: { showHeader: true, showNav: true, title: 'Orders' },
      orderDetail: { showHeader: true, showNav: false, title: 'Order Details' },
      loyalty: { showHeader: true, showNav: true, title: 'Loyalty Points' },

      // Profile
      profile: { showHeader: true, showNav: true, title: 'Profile' },
      editProfile: { showHeader: true, showNav: false, title: 'Edit Profile' },
      notifications: { showHeader: true, showNav: true, title: 'Notifications' },
    };
  }

  /* ─────────────────────────────────────────────────────────── */
  /* NAVIGATION */
  /* ─────────────────────────────────────────────────────────── */

  go(screen, data = {}) {
    if (this.currentScreen === screen) return;

    this.previousScreen = this.currentScreen;
    this.screenStack.push(this.currentScreen);
    this.currentScreen = screen;

    this.render(screen, data);
    store.setScreen(screen);
  }

  back() {
    if (this.screenStack.length === 0) return;

    this.previousScreen = this.currentScreen;
    this.currentScreen = this.screenStack.pop();
    this.render(this.currentScreen);
    store.setScreen(this.currentScreen);
  }

  canGoBack() {
    return this.screenStack.length > 0;
  }

  /* ─────────────────────────────────────────────────────────── */
  /* RENDERING */
  /* ─────────────────────────────────────────────────────────── */

  render(screen, data = {}) {
    const route = this.routes[screen];
    const container = document.getElementById('screen-container');
    const header = document.getElementById('screen-header');
    const nav = document.getElementById('bottom-nav');
    const headerBack = document.getElementById('header-back');
    const headerTitle = document.getElementById('header-title');

    // Update header
    if (route.showHeader) {
      header.style.display = 'flex';
      headerTitle.textContent = route.title;
      headerBack.style.display = this.canGoBack() ? 'flex' : 'none';
    } else {
      header.style.display = 'none';
    }

    // Update navigation
    if (route.showNav) {
      nav.style.display = 'flex';
    } else {
      nav.style.display = 'none';
    }

    // Render screen content
    container.innerHTML = '';
    const screenHTML = screens[screen](data);
    container.innerHTML = screenHTML;

    // Setup event listeners
    this.setupEventListeners(screen);

    // Scroll to top
    container.scrollTop = 0;
  }

  setupEventListeners(screen) {
    // Back button
    document.getElementById('header-back')?.addEventListener('click', () => this.back());

    // Bottom nav
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const targetScreen = e.currentTarget.getAttribute('data-screen');
        this.go(targetScreen);
      });
    });

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-screen') === screen) {
        item.classList.add('active');
      }
    });

    // Call screen setup function
    if (screensSetup[screen]) {
      screensSetup[screen]();
    }
  }

  /* ─────────────────────────────────────────────────────────── */
  /* GUARDS */
  /* ─────────────────────────────────────────────────────────── */

  requireAuth(screen) {
    if (!store.getAuth().isAuthenticated) {
      this.go('login');
      return false;
    }
    return true;
  }

  redirectIfAuth(screen) {
    if (store.getAuth().isAuthenticated) {
      this.go('home');
      return false;
    }
    return true;
  }
}

// Create global router instance
const router = new Router();
