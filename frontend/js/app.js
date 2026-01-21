/* ==========================================
   APP CONTROLLER - Main Application Logic
   ========================================== */

class App {
  constructor() {
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.setupRouter();
    this.loadInitialData();
    this.initTimers();
  }
  
  setupRouter() {
    // Subscribe to router changes
    router.subscribe((state) => {
      this.updateUI(state);
      
      // Load products only when navigating to home/products screens
      if (state.current === 'home' || state.current === 'products') {
        this.loadProducts();
      }
    });
    
    // Subscribe to store changes
    store.subscribe((state) => {
      this.updateCartBadge(state.cart.totalItems);
      this.showToast(state.ui.toast);
    });
  }
  
  setupEventListeners() {
    // Back button
    document.querySelector('.screen-header-back').addEventListener('click', () => {
      router.back();
    });
    
    // Auth Screens
    this.setupAuthScreens();
    
    // Home Screen
    this.setupHomeScreen();
    
    // Cart Screen
    this.setupCartScreen();
    
    // Checkout Screen
    this.setupCheckoutScreen();
    
    // Orders Screen
    this.setupOrdersScreen();
    
    // Notifications Screen
    this.setupNotificationsScreen();
    
    // Loyalty Points Screen
    this.setupLoyaltyScreen();
    
    // Profile Screen
    this.setupProfileScreen();
  }
  
  setupAuthScreens() {
    // Phone Registration
    document.getElementById('btn-send-otp').addEventListener('click', () => {
      const phone = document.getElementById('phone-input').value.trim();
      if (!phone || phone.length !== 9) {
        store.showToast('Invalid phone number', 'error');
        return;
      }
      
      // Store phone and navigate to OTP screen
      this.userPhone = phone;
      document.getElementById('otp-phone').textContent = `+254 ${phone}`;
      router.navigate('otp');
      this.startResendTimer();
    });
    
    // OTP Verification
    document.getElementById('btn-verify-otp').addEventListener('click', () => {
      const otp = this.getOTPValue();
      if (otp.length !== 4) {
        store.showToast('Invalid OTP', 'error');
        return;
      }
      router.navigate('pin');
    });
    
    // Resend OTP
    document.getElementById('btn-resend-otp').addEventListener('click', () => {
      this.startResendTimer();
      store.showToast('OTP sent', 'success');
    });
    
    // PIN Creation
    document.getElementById('btn-set-pin').addEventListener('click', () => {
      const pin = this.getPINValue();
      const pinConfirm = this.getPINConfirmValue();
      
      if (pin.length !== 4) {
        store.showToast('PIN must be 4 digits', 'error');
        return;
      }
      
      if (pin !== pinConfirm) {
        store.showToast('PINs do not match', 'error');
        return;
      }
      
      this.userPIN = pin;
      router.navigate('shop');
    });
    
    // Shop Details
    document.getElementById('btn-save-shop').addEventListener('click', () => {
      const shopName = document.getElementById('shop-name').value.trim();
      const location = document.getElementById('shop-location').value.trim();
      
      if (!shopName || !location) {
        store.showToast('Please fill all fields', 'error');
        return;
      }
      
      // Mock login - in real app, would call API
      store.setState({
        auth: {
          isAuthenticated: true,
          user: {
            id: '1',
            phone: `+254${this.userPhone}`,
            name: 'User',
            shopName,
            address: location,
            avatar: null,
          },
          token: 'mock_token_123',
        },
      });
      
      router.navigate('home');
      store.showToast('Welcome to IPOO!', 'success');
    });
    
    // Setup OTP input auto-advance
    this.setupOTPInput();
    this.setupPINInput();
  }
  
  setupOTPInput() {
    const inputs = document.querySelectorAll('.otp-input');
    inputs.forEach((input, index) => {
      input.addEventListener('input', (e) => {
        if (e.target.value && index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
        e.target.classList.toggle('filled', !!e.target.value);
      });
      
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
          inputs[index - 1].focus();
        }
      });
    });
  }
  
  setupPINInput() {
    const setupInputs = (inputs) => {
      inputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
          e.target.value = e.target.value.replace(/\D/g, '').slice(0, 1);
          if (e.target.value && index < inputs.length - 1) {
            inputs[index + 1].focus();
          }
          e.target.classList.toggle('filled', !!e.target.value);
        });
        
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !e.target.value && index > 0) {
            inputs[index - 1].focus();
          }
        });
      });
    };
    
    setupInputs(document.querySelectorAll('.pin-input'));
    setupInputs(document.querySelectorAll('.pin-confirm-input'));
  }
  
  setupHomeScreen() {
    // Products will be loaded by router when home screen is shown
    console.log('🏠 Home screen ready...');
    
    // Force refresh after 15 seconds if still loading
    setTimeout(() => {
      const splash = document.getElementById('screen-splash');
      if (splash && splash.classList.contains('active')) {
        console.warn('⚠️ Still loading after 15s, showing error');
        this.showLoadingError();
      }
    }, 15000);
  }
  
  showLoadingError() {
    const grid = document.getElementById('products-grid');
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 40px; text-align: center;">
          <div style="font-size: 48px; margin-bottom: 20px;">⚠️</div>
          <p style="color: #999; font-size: 14px; margin-bottom: 20px;">Slow connection or server issue</p>
          <button onclick="location.reload()" style="padding: 10px 20px; background: #FF6B00; color: white; border: none; border-radius: 8px; cursor: pointer;">
            Retry
          </button>
        </div>
      `;
    }
    this.hideSplash();
  }
  
  async loadProducts() {
    try {
      console.log('📦 Loading products from API...');
      console.log('🔍 API URL:', window.API_BASE_URL || 'https://ipoo.onrender.com/api/v1');
      
      // Fetch products from backend API
      const response = await API.products.getProducts(1, 50);
      console.log('📥 RAW API Response:', response);
      
      // Handle various response formats
      let products = [];
      
      if (response && response.success && response.data && Array.isArray(response.data)) {
        // Standard format: { success: true, data: [...] }
        products = response.data;
        console.log('✅ Using response.data format');
      } else if (Array.isArray(response)) {
        // Direct array format: [...]
        products = response;
        console.log('✅ Using direct array format');
      } else if (response && response.products && Array.isArray(response.products)) {
        // Alternative format: { products: [...] }
        products = response.products;
        console.log('✅ Using response.products format');
      } else if (response && response.data && typeof response.data === 'object') {
        // Wrapped object format
        products = Array.isArray(response.data) ? response.data : Object.values(response.data);
        console.log('✅ Using extracted data format');
      } else {
        throw new Error(`Unexpected API response format: ${JSON.stringify(response).substring(0, 200)}`);
      }
      
      if (!Array.isArray(products)) {
        throw new Error(`Products is not an array: ${typeof products}`);
      }
      
      console.log(`✅ Got ${products.length} products from API`);
      
      const grid = document.getElementById('products-grid');
      if (!grid) {
        throw new Error('products-grid element not found in DOM');
      }
      
      grid.innerHTML = '';
      
      if (products.length === 0) {
        console.warn('⚠️ No products returned from API');
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1; padding: 40px; text-align: center;">
            <p style="color: #666; font-size: 16px;">No products available</p>
          </div>
        `;
        this.hideSplash();
        return;
      }
      
      let successCount = 0;
      let errorCount = 0;
      
      products.forEach((product, index) => {
        try {
          const card = this.createProductCard(product);
          grid.appendChild(card);
          successCount++;
        } catch (error) {
          errorCount++;
          console.error(`❌ Error rendering product ${index}:`, error.message, product);
        }
      });
      
      console.log(`✅ Rendered ${successCount}/${products.length} products (${errorCount} errors)`);
      this.hideSplash();
      
    } catch (error) {
      console.error('❌ Failed to load products:', error.message);
      this.showLoadingError();
    }
  }
  
  hideSplash() {
    const splash = document.getElementById('screen-splash');
    if (splash) {
      splash.classList.remove('active');
    }
  }
  
  createProductCard(product) {
    // Validate product object
    if (!product || typeof product !== 'object') {
      throw new Error('Invalid product object');
    }
    
    // Extract product properties with defaults
    const id = product.id || product.Id || Math.random();
    const name = product.name || product.Name || 'Unknown Product';
    const price = product.price || product.Price || product.selling_price || 0;
    const cost = product.cost || product.Cost || product.cost_price || 0;
    const image = product.image || product.Image || product.image_url || null;
    const category = product.category || product.Category || 'Uncategorized';
    
    // Validate price and cost are numbers
    const numPrice = parseFloat(price) || 0;
    const numCost = parseFloat(cost) || 0;
    
    if (numPrice === 0) {
      console.warn(`⚠️ Product ${name} has no price, using 0`);
    }
    
    const div = document.createElement('div');
    div.className = 'product-card';
    div.style.cursor = 'pointer';
    div.id = `product-${id}`;
    
    // Use product image or fallback to emoji
    const imageElement = image && typeof image === 'string' && image.length > 0
      ? `<img src="${image}" alt="${name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'">`
      : `<div style="display: flex; align-items: center; justify-content: center; font-size: 40px; width: 100%; height: 100%; background: #F5F5F5;">📦</div>`;
    
    // Get markup percentage
    const markup = numCost > 0 && numPrice > 0
      ? (((numPrice - numCost) / numCost) * 100).toFixed(0)
      : '0';
    
    div.innerHTML = `
      <div class="product-image-container">
        ${imageElement}
      </div>
      <h3 style="font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${name}</h3>
      <p style="font-size: 12px; color: #6B7280; margin: 4px 0;">Category: ${category}</p>
      <div style="display: flex; align-items: baseline; gap: 8px; margin: 8px 0;">
        <span style="font-size: 16px; font-weight: 600; color: #FF6B00;">KSh ${numPrice.toFixed(2)}</span>
        ${numCost > 0 ? `<span style="font-size: 12px; color: #999; text-decoration: line-through;">KSh ${numCost.toFixed(2)}</span>` : ''}
      </div>
      <button class="btn btn-sm btn-primary" style="width: 100%; font-size: 12px;" data-product-id="${id}">ADD TO CART</button>
    `;
    
    // Add click handler
    const btn = div.querySelector('button');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log(`🛒 Added product ${id} (${name}) to cart`);
        // Cart functionality here
      });
    }
    
    div.addEventListener('click', () => {
      router.currentParams = { product };
      router.navigate('product-detail');
    });
    
    return div;
  }
  
  setupCartScreen() {
    // Cart updates handled by store subscription
  }
  
  setupCheckoutScreen() {
    // Checkout handled by router navigation
  }
  
  setupOrdersScreen() {
    // Tab switching
    document.querySelectorAll('.orders-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.orders-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        // Load orders for this tab
      });
    });
  }
  
  setupNotificationsScreen() {
    // Tab switching
    document.querySelectorAll('.notif-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.notif-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        // Load notifications for this tab
      });
    });
    
    // Load notifications
    this.loadNotifications();
  }
  
  async loadNotifications() {
    try {
      const notifications = [
        {
          id: 1,
          title: 'Order Confirmed',
          message: 'Your order #IPOO001234 has been confirmed and is being prepared.',
          type: 'order_confirmed',
          icon: '✓',
          isRead: false,
        },
        {
          id: 2,
          title: '🔥 Hot Deal Alert!',
          message: 'Royco 200g at KSh 80. Only 2 hours left!',
          type: 'deal',
          icon: '🔥',
          isRead: false,
        },
        {
          id: 3,
          title: 'New Products Available',
          message: 'Check out our latest products. Shop now and earn double points!',
          type: 'new_product',
          icon: '🎁',
          isRead: true,
        },
      ];
      
      const list = document.getElementById('notifications-list');
      list.innerHTML = '';
      
      notifications.forEach(notif => {
        const card = this.createNotificationCard(notif);
        list.appendChild(card);
      });
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  }
  
  createNotificationCard(notif) {
    const div = document.createElement('div');
    div.className = `notification-card ${notif.isRead ? '' : 'unread'}`;
    div.innerHTML = `
      <div class="notification-unread-badge" style="display: ${notif.isRead ? 'none' : 'block'};"></div>
      <div class="notification-icon" style="background: ${this.getNotificationBgColor(notif.type)};">
        ${notif.icon}
      </div>
      <div class="notification-content">
        <div class="notification-title">${notif.title}</div>
        <div class="notification-message">${notif.message}</div>
        <div class="notification-time">2 hours ago</div>
        ${notif.type === 'order_confirmed' ? '<button class="btn btn-sm btn-text" style="margin-top: 8px;">VIEW ORDER</button>' : ''}
      </div>
    `;
    return div;
  }
  
  getNotificationBgColor(type) {
    const colors = {
      order_confirmed: '#FFF7ED',
      order_delivered: '#F0FDF4',
      deal: '#FFF9E6',
      new_product: '#EEF2FF',
    };
    return colors[type] || '#F9FAFB';
  }

  // ========================================
  // LOYALTY POINTS SCREEN
  // ========================================
  
  setupLoyaltyScreen() {
    this.loadRewards();
    this.loadPointsHistory();
  }
  
  loadRewards() {
    const rewards = [
      { id: 1, name: 'KSh 50 Discount', points: 100, icon: '🎁' },
      { id: 2, name: 'KSh 100 Discount', points: 200, icon: '🎁' },
      { id: 3, name: 'KSh 200 Discount', points: 400, icon: '🎁' },
      { id: 4, name: 'Free Delivery', points: 150, icon: '🚚' },
      { id: 5, name: 'KSh 500 Discount', points: 1000, icon: '🎁' },
      { id: 6, name: 'Premium Gift', points: 2000, icon: '🎉' },
    ];
    
    const rewardsList = document.getElementById('rewards-list');
    if (!rewardsList) return;
    
    rewardsList.innerHTML = '';
    const userPoints = 250; // Should come from store/API
    
    rewards.forEach(reward => {
      const hasEnoughPoints = userPoints >= reward.points;
      const card = document.createElement('div');
      card.style.cssText = 'background: white; border-radius: 12px; border: 1px solid #E5E7EB; padding: 12px; display: flex; flex-direction: column; align-items: center; text-align: center; min-height: 180px; justify-content: space-between;';
      
      const pointsNeeded = reward.points - userPoints;
      const buttonText = hasEnoughPoints ? 'REDEEM' : `${pointsNeeded} more`;
      const buttonBg = hasEnoughPoints ? '#FF6B00' : '#F3F4F6';
      const buttonColor = hasEnoughPoints ? 'white' : '#9CA3AF';
      
      card.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; width: 80px; height: 80px; background: #FFF9E6; border-radius: 8px; margin: 0 auto 12px;">
          <div style="font-size: 40px;">${reward.icon}</div>
        </div>
        <p style="font-size: 14px; font-weight: 600; margin: 0 0 8px 0;">${reward.name}</p>
        <p style="font-size: 16px; font-weight: 600; color: #FFD700; margin: 0 0 12px 0;">💎 ${reward.points}</p>
        <button style="width: 100%; height: 32px; border-radius: 6px; border: none; background: ${buttonBg}; color: ${buttonColor}; font-size: 12px; font-weight: 600; cursor: ${hasEnoughPoints ? 'pointer' : 'not-allowed'};">${buttonText}</button>
      `;
      
      rewardsList.appendChild(card);
    });
  }
  
  loadPointsHistory() {
    const history = [
      { id: 1, type: 'earn', title: 'Order #IPOO001234', date: '2 Jan 2026', points: 50 },
      { id: 2, type: 'earn', title: 'Order #IPOO001233', date: '1 Jan 2026', points: 27 },
      { id: 3, type: 'redeem', title: 'Redeemed Discount', date: '25 Dec 2025', points: 100 },
      { id: 4, type: 'earn', title: 'Order #IPOO001232', date: '20 Dec 2025', points: 75 },
    ];
    
    const historyList = document.getElementById('points-history');
    if (!historyList) return;
    
    historyList.innerHTML = '';
    
    history.forEach(item => {
      const isEarn = item.type === 'earn';
      const icon = isEarn ? '+' : '−';
      const iconBg = isEarn ? '#10B981' : '#DC2626';
      const pointsColor = isEarn ? '#10B981' : '#DC2626';
      const sign = isEarn ? '+' : '−';
      
      const itemEl = document.createElement('div');
      itemEl.style.cssText = `background: white; border-radius: 8px; padding: 12px 16px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;`;
      
      itemEl.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 12px;">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: ${iconBg}; color: white; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; font-weight: 600;">${icon}</div>
          <div>
            <p style="font-size: 14px; font-weight: 600; margin: 0; color: #000;">${item.title}</p>
            <p style="font-size: 12px; color: #6B7280; margin: 2px 0 0 0;">${item.date}</p>
          </div>
        </div>
        <p style="font-size: 16px; font-weight: 600; color: ${pointsColor}; margin: 0;">${sign}${item.points}</p>
      `;
      
      historyList.appendChild(itemEl);
    });
  }
  
  setupProfileScreen() {
    // Profile navigation handled by onclick in HTML
  }
  
  // Utility Methods
  
  getOTPValue() {
    return Array.from(document.querySelectorAll('.otp-input'))
      .map(input => input.value)
      .join('');
  }
  
  getPINValue() {
    return Array.from(document.querySelectorAll('.pin-input'))
      .map(input => input.value)
      .join('');
  }
  
  getPINConfirmValue() {
    return Array.from(document.querySelectorAll('.pin-confirm-input'))
      .map(input => input.value)
      .join('');
  }
  
  startResendTimer() {
    let seconds = 60;
    const timer = document.getElementById('resend-timer');
    const btn = document.getElementById('btn-resend-otp');
    btn.disabled = true;
    
    const interval = setInterval(() => {
      seconds--;
      timer.textContent = seconds;
      
      if (seconds === 0) {
        clearInterval(interval);
        btn.disabled = false;
        timer.textContent = '60';
      }
    }, 1000);
  }
  
  initTimers() {
    // Any timers needed on startup
  }
  
  updateUI(routeState) {
    // Router updates handled
  }
  
  updateCartBadge(count) {
    const badge = document.querySelector('.bottom-nav .badge-count');
    if (count > 0) {
      badge.style.display = 'flex';
      badge.textContent = count > 9 ? '9+' : count;
    } else {
      badge.style.display = 'none';
    }
  }
  
  showToast(toast) {
    if (!toast) return;
    
    const container = document.querySelector('.toast-container');
    const toastEl = document.createElement('div');
    toastEl.className = `toast ${toast.type || 'success'}`;
    toastEl.textContent = toast.message;
    
    container.appendChild(toastEl);
    
    setTimeout(() => {
      toastEl.remove();
    }, 3000);
  }
  
  loadInitialData() {
    // Load initial data on app startup
    const state = store.getState();
    if (state.auth.isAuthenticated) {
      store.loadPoints();
      store.loadNotifications();
      store.getCart();
    }
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
  });
} else {
  window.app = new App();
}
