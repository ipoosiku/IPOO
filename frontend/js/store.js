/* ==========================================
   STATE MANAGEMENT - Global App State
   ========================================== */

class Store {
  constructor() {
    this.state = {
      auth: {
        isAuthenticated: false,
        user: null,
        token: null,
      },
      cart: {
        items: [],
        totalItems: 0,
        totalPrice: 0,
      },
      user: {
        points: 0,
        notifications: [],
        unreadNotifications: 0,
      },
      ui: {
        loading: false,
        error: null,
        toast: null,
      },
    };
    
    this.listeners = [];
    
    // Load persisted state from localStorage
    this.loadState();
  }
  
  // Subscribe to state changes
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }
  
  // Notify all listeners of state changes
  notify() {
    this.listeners.forEach(callback => callback(this.state));
  }
  
  // Get current state
  getState() {
    return this.state;
  }
  
  // Update state
  setState(updates) {
    this.state = {
      ...this.state,
      ...updates,
    };
    this.saveState();
    this.notify();
  }
  
  // ==========================================
  // Authentication Actions
  // ==========================================
  
  async login(phoneNumber, pin) {
    try {
      this.setState({ ui: { ...this.state.ui, loading: true } });
      
      const response = await API.auth.login(phoneNumber, pin);
      
      this.setState({
        auth: {
          isAuthenticated: true,
          user: response.user,
          token: response.token,
        },
        ui: { ...this.state.ui, loading: false },
      });
      
      localStorage.setItem('auth_token', response.token);
      return response;
    } catch (error) {
      this.setState({
        ui: { ...this.state.ui, loading: false, error: error.message },
      });
      throw error;
    }
  }
  
  async logout() {
    try {
      this.setState({ ui: { ...this.state.ui, loading: true } });
      
      await API.auth.logout();
      
      this.setState({
        auth: {
          isAuthenticated: false,
          user: null,
          token: null,
        },
        cart: {
          items: [],
          totalItems: 0,
          totalPrice: 0,
        },
        ui: { ...this.state.ui, loading: false },
      });
      
      localStorage.removeItem('auth_token');
    } catch (error) {
      this.setState({
        ui: { ...this.state.ui, loading: false, error: error.message },
      });
      throw error;
    }
  }
  
  // ==========================================
  // Cart Actions
  // ==========================================
  
  async addToCart(productId, quantity = 1) {
    try {
      this.setState({ ui: { ...this.state.ui, loading: true } });
      
      const response = await API.cart.addToCart(productId, quantity);
      
      this.setState({
        cart: {
          items: response.items,
          totalItems: response.total_items,
          totalPrice: response.total_price,
        },
        ui: { ...this.state.ui, loading: false },
      });
      
      this.showToast('Added to cart', 'success');
      return response;
    } catch (error) {
      this.setState({
        ui: { ...this.state.ui, loading: false, error: error.message },
      });
      this.showToast(error.message, 'error');
      throw error;
    }
  }
  
  async updateCartItem(itemId, quantity) {
    try {
      const response = await API.cart.updateCartItem(itemId, quantity);
      
      this.setState({
        cart: {
          items: response.items,
          totalItems: response.total_items,
          totalPrice: response.total_price,
        },
      });
      
      return response;
    } catch (error) {
      this.setState({
        ui: { ...this.state.ui, error: error.message },
      });
      throw error;
    }
  }
  
  async removeFromCart(itemId) {
    try {
      const response = await API.cart.removeFromCart(itemId);
      
      this.setState({
        cart: {
          items: response.items,
          totalItems: response.total_items,
          totalPrice: response.total_price,
        },
      });
      
      return response;
    } catch (error) {
      this.setState({
        ui: { ...this.state.ui, error: error.message },
      });
      throw error;
    }
  }
  
  async getCart() {
    try {
      const response = await API.cart.getCart();
      
      this.setState({
        cart: {
          items: response.items,
          totalItems: response.total_items,
          totalPrice: response.total_price,
        },
      });
      
      return response;
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  }
  
  // ==========================================
  // User Actions
  // ==========================================
  
  async loadPoints() {
    try {
      const response = await API.loyalty.getPoints();
      
      this.setState({
        user: {
          ...this.state.user,
          points: response.total_points,
        },
      });
      
      return response;
    } catch (error) {
      console.error('Failed to load points:', error);
    }
  }
  
  async loadNotifications() {
    try {
      const response = await API.notifications.getNotifications();
      
      const unreadCount = response.notifications.filter(n => !n.is_read).length;
      
      this.setState({
        user: {
          ...this.state.user,
          notifications: response.notifications,
          unreadNotifications: unreadCount,
        },
      });
      
      return response;
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  }
  
  // ==========================================
  // UI Actions
  // ==========================================
  
  showToast(message, type = 'success', duration = 3000) {
    this.setState({
      ui: {
        ...this.state.ui,
        toast: { message, type },
      },
    });
    
    setTimeout(() => {
      this.setState({
        ui: {
          ...this.state.ui,
          toast: null,
        },
      });
    }, duration);
  }
  
  setLoading(loading) {
    this.setState({
      ui: { ...this.state.ui, loading },
    });
  }
  
  setError(error) {
    this.setState({
      ui: { ...this.state.ui, error },
    });
  }
  
  clearError() {
    this.setState({
      ui: { ...this.state.ui, error: null },
    });
  }
  
  // ==========================================
  // Persistence
  // ==========================================
  
  loadState() {
    try {
      const token = localStorage.getItem('auth_token');
      const cartData = localStorage.getItem('cart');
      
      if (token) {
        this.state.auth.token = token;
        this.state.auth.isAuthenticated = true;
      }
      
      if (cartData) {
        const cart = JSON.parse(cartData);
        this.state.cart = cart;
      }
    } catch (error) {
      console.error('Failed to load persisted state:', error);
    }
  }
  
  saveState() {
    try {
      // Persist cart
      localStorage.setItem('cart', JSON.stringify(this.state.cart));
    } catch (error) {
      console.error('Failed to save state:', error);
    }
  }
}

// Create global store instance
window.store = new Store();
