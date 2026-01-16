/* ==========================================
   ROUTER - Screen Navigation
   ========================================== */

class Router {
  constructor() {
    this.currentScreen = 'splash';
    this.screenStack = ['splash'];
    this.routes = {
      splash: { title: 'IPOO', requiresAuth: false, showNav: false, showHeader: false },
      login: { title: 'Login', requiresAuth: false, showNav: false, showHeader: false },
      phone: { title: 'Phone Registration', requiresAuth: false, showNav: false, showHeader: true },
      otp: { title: 'Verify OTP', requiresAuth: false, showNav: false, showHeader: true },
      pin: { title: 'Create PIN', requiresAuth: false, showNav: false, showHeader: true },
      shop: { title: 'Shop Details', requiresAuth: false, showNav: false, showHeader: true },
      home: { title: 'Home', requiresAuth: true, showNav: true, showHeader: false },
      products: { title: 'Products', requiresAuth: true, showNav: true, showHeader: true },
      search: { title: 'Search', requiresAuth: true, showNav: false, showHeader: true },
      product: { title: 'Product', requiresAuth: true, showNav: false, showHeader: true },
      cart: { title: 'Cart', requiresAuth: true, showNav: true, showHeader: true },
      checkout: { title: 'Checkout', requiresAuth: true, showNav: false, showHeader: true },
      confirmation: { title: 'Order Confirmed', requiresAuth: true, showNav: false, showHeader: false },
      orders: { title: 'My Orders', requiresAuth: true, showNav: true, showHeader: true },
      order: { title: 'Order Details', requiresAuth: true, showNav: false, showHeader: true },
      loyalty: { title: 'Loyalty Points', requiresAuth: true, showNav: true, showHeader: true },
      profile: { title: 'Profile', requiresAuth: true, showNav: true, showHeader: false },
      editProfile: { title: 'Edit Profile', requiresAuth: true, showNav: false, showHeader: true },
      notifications: { title: 'Notifications', requiresAuth: true, showNav: false, showHeader: true },
    };
    
    this.listeners = [];
  }
  
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }
  
  notify() {
    this.listeners.forEach(callback => callback({
      current: this.currentScreen,
      route: this.routes[this.currentScreen],
    }));
  }
  
  navigate(screenName, params = {}) {
    const state = store.getState();
    const route = this.routes[screenName];
    
    // Check authentication
    if (route?.requiresAuth && !state.auth.isAuthenticated) {
      this.currentScreen = 'login';
      this.screenStack = ['login'];
    } else {
      this.currentScreen = screenName;
      this.screenStack.push(screenName);
    }
    
    // Store params for screen access
    this.currentParams = params;
    
    this.render();
    this.notify();
  }
  
  back() {
    if (this.screenStack.length > 1) {
      this.screenStack.pop();
      this.currentScreen = this.screenStack[this.screenStack.length - 1];
    }
    
    this.render();
    this.notify();
  }
  
  getParams() {
    return this.currentParams || {};
  }
  
  render() {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });
    
    // Show current screen
    const screenElement = document.getElementById(`screen-${this.currentScreen}`);
    if (screenElement) {
      screenElement.classList.add('active');
    }
    
    // Update header
    const route = this.routes[this.currentScreen];
    const header = document.querySelector('.screen-header');
    const backBtn = document.querySelector('.screen-header-back');
    const title = document.querySelector('.screen-header-title');
    
    if (route?.showHeader) {
      if (header) header.style.display = 'flex';
      if (backBtn) backBtn.style.display = this.screenStack.length > 1 ? 'flex' : 'none';
      if (title) title.textContent = route.title || 'IPOO';
    } else {
      if (header) header.style.display = 'none';
    }
    
    // Update bottom navigation
    const nav = document.querySelector('.bottom-nav');
    if (route?.showNav) {
      if (nav) nav.style.display = 'flex';
      this.updateNavigation();
    } else {
      if (nav) nav.style.display = 'none';
    }
    
    // Scroll to top
    const content = document.querySelector('.screen-content');
    if (content) {
      content.scrollTop = 0;
    }
  }
  
  updateNavigation() {
    const navItems = document.querySelectorAll('.bottom-nav-item');
    const navMap = {
      'home': 0,
      'products': 1,
      'cart': 2,
      'orders': 3,
      'profile': 4,
    };
    
    const navIndex = navMap[this.currentScreen];
    
    navItems.forEach((item, index) => {
      item.classList.remove('active');
      if (index === navIndex) {
        item.classList.add('active');
      }
    });
  }
  
  getCurrentRoute() {
    return this.routes[this.currentScreen];
  }
}

// Create global router instance
window.router = new Router();
