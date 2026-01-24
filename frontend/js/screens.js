/* ═══════════════════════════════════════════════════════════════ */
/* IPOO SCREENS */
/* ═══════════════════════════════════════════════════════════════ */

const screens = {
  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 1: SPLASH */
  /* ─────────────────────────────────────────────────────────── */
  splash: () => `
    <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; background: linear-gradient(135deg, #FF6B00 0%, #D05500 100%); gap: 24px;">
      <div style="font-size: 64px;">📦</div>
      <h1 style="color: white; font-size: 28px; margin: 0; text-align: center;">IPOO</h1>
      <p style="color: rgba(255, 255, 255, 0.9); font-size: 14px; margin: 0; text-align: center;">B2B Marketplace for Shopkeepers</p>
      <div class="spinner" style="margin-top: 40px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 2: LOGIN */
  /* ─────────────────────────────────────────────────────────── */
  login: () => `
    <div class="container" style="padding: 40px 16px; display: flex; flex-direction: column; justify-content: center; min-height: 100vh;">
      <div style="margin-bottom: 40px;">
        <h1 class="section-title">Welcome Back</h1>
        <p class="section-subtitle">Login to your IPOO account</p>
      </div>

      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input type="tel" id="login-phone" class="form-input" placeholder="+254701234567" maxlength="13">
      </div>

      <div class="form-group">
        <label class="form-label">PIN</label>
        <input type="password" id="login-pin" class="form-input" placeholder="••••" maxlength="4">
      </div>

      <button class="btn btn-primary" id="login-submit">Login</button>

      <div style="text-align: center; margin-top: 24px;">
        <p style="color: #6B7280; font-size: 14px; margin: 0;">Don't have an account?</p>
        <button class="btn btn-text" style="margin-top: 8px;" id="go-register">Register here</button>
      </div>

      <div id="login-error" style="display: none; color: #DC2626; font-size: 12px; margin-top: 16px; padding: 12px; background: #FEE2E2; border-radius: 8px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 3: PHONE REGISTRATION */
  /* ─────────────────────────────────────────────────────────── */
  phone: () => `
    <div class="container" style="padding: 40px 16px; display: flex; flex-direction: column; justify-content: center; min-height: 100vh;">
      <div style="margin-bottom: 40px;">
        <h1 class="section-title">Get Started</h1>
        <p class="section-subtitle">Enter your phone number to register</p>
      </div>

      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input type="tel" id="reg-phone" class="form-input" placeholder="+254701234567" maxlength="13">
        <p style="font-size: 12px; color: #6B7280; margin-top: 8px;">We'll send you a 4-digit OTP code</p>
      </div>

      <button class="btn btn-primary" id="send-otp">Send OTP</button>

      <div id="phone-error" style="display: none; color: #DC2626; font-size: 12px; margin-top: 16px; padding: 12px; background: #FEE2E2; border-radius: 8px;"></div>

      <div style="text-align: center; margin-top: 24px;">
        <p style="color: #6B7280; font-size: 14px; margin: 0;">Already have an account?</p>
        <button class="btn btn-text" style="margin-top: 8px;">Login instead</button>
      </div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 4: OTP VERIFICATION */
  /* ─────────────────────────────────────────────────────────── */
  otp: () => `
    <div class="container" style="padding: 40px 16px; display: flex; flex-direction: column; justify-content: center; min-height: 100vh;">
      <div style="margin-bottom: 40px;">
        <h1 class="section-title">Verify OTP</h1>
        <p class="section-subtitle">Enter the 4-digit code sent to your phone</p>
      </div>

      <div class="form-group">
        <label class="form-label">OTP Code</label>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px;">
          <input type="text" maxlength="1" class="otp-input form-input" style="text-align: center; font-size: 24px; font-weight: bold;">
          <input type="text" maxlength="1" class="otp-input form-input" style="text-align: center; font-size: 24px; font-weight: bold;">
          <input type="text" maxlength="1" class="otp-input form-input" style="text-align: center; font-size: 24px; font-weight: bold;">
          <input type="text" maxlength="1" class="otp-input form-input" style="text-align: center; font-size: 24px; font-weight: bold;">
        </div>
      </div>

      <button class="btn btn-primary" id="verify-otp">Verify OTP</button>

      <div style="text-align: center; margin-top: 24px;">
        <p style="color: #6B7280; font-size: 14px; margin: 0;">Didn't receive code?</p>
        <button class="btn btn-text" style="margin-top: 8px;" id="resend-otp">Resend OTP</button>
        <p id="resend-timer" style="color: #FF6B00; font-size: 12px; margin-top: 8px; display: none;">Resend in <span id="timer">30</span>s</p>
      </div>

      <div id="otp-error" style="display: none; color: #DC2626; font-size: 12px; margin-top: 16px; padding: 12px; background: #FEE2E2; border-radius: 8px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 5: PIN CREATION */
  /* ─────────────────────────────────────────────────────────── */
  pin: () => `
    <div class="container" style="padding: 40px 16px; display: flex; flex-direction: column; justify-content: center; min-height: 100vh;">
      <div style="margin-bottom: 40px;">
        <h1 class="section-title">Create PIN</h1>
        <p class="section-subtitle">Create a 4-digit PIN for your account</p>
      </div>

      <div class="form-group">
        <label class="form-label">PIN</label>
        <input type="password" id="create-pin" class="form-input" placeholder="••••" maxlength="4">
        <p style="font-size: 12px; color: #6B7280; margin-top: 8px;">You'll use this PIN to login</p>
      </div>

      <div class="form-group">
        <label class="form-label">Confirm PIN</label>
        <input type="password" id="confirm-pin" class="form-input" placeholder="••••" maxlength="4">
      </div>

      <button class="btn btn-primary" id="set-pin">Continue</button>

      <div id="pin-error" style="display: none; color: #DC2626; font-size: 12px; margin-top: 16px; padding: 12px; background: #FEE2E2; border-radius: 8px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 6: SHOP DETAILS */
  /* ─────────────────────────────────────────────────────────── */
  shop: () => `
    <div class="container" style="padding: 16px; margin-top: 16px;">
      <div style="margin-bottom: 24px;">
        <h1 class="section-title">Shop Details</h1>
        <p class="section-subtitle">Help us know your business</p>
      </div>

      <div class="form-group">
        <label class="form-label">Shop Name</label>
        <input type="text" id="shop-name" class="form-input" placeholder="Your shop name">
      </div>

      <div class="form-group">
        <label class="form-label">Location</label>
        <input type="text" id="shop-location" class="form-input" placeholder="e.g., Nairobi CBD">
      </div>

      <div class="form-group">
        <label class="form-label">Description (Optional)</label>
        <textarea id="shop-desc" class="form-textarea" placeholder="Tell us about your shop..."></textarea>
      </div>

      <button class="btn btn-primary" id="complete-setup">Complete Setup</button>

      <div id="shop-error" style="display: none; color: #DC2626; font-size: 12px; margin-top: 16px; padding: 12px; background: #FEE2E2; border-radius: 8px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 7: HOME */
  /* ─────────────────────────────────────────────────────────── */
  home: () => `
    <div style="padding-bottom: 24px;">
      <!-- Hero Banner -->
      <div style="background: linear-gradient(135deg, #FF6B00 0%, #D05500 100%); color: white; padding: 24px; border-radius: 12px; margin: 16px;">
        <h2 style="font-size: 20px; font-weight: bold; margin: 0 0 8px 0;">Welcome back!</h2>
        <p style="margin: 0; font-size: 14px; opacity: 0.9;" id="user-greeting"></p>
      </div>

      <!-- Points Widget -->
      <div class="card" style="margin: 16px;">
        <div class="flex-between">
          <div>
            <p style="color: #6B7280; font-size: 12px; margin: 0;">Your Points</p>
            <h3 style="color: #FFD700; font-size: 24px; font-weight: bold; margin: 8px 0 0 0;" id="points-display">0</h3>
          </div>
          <div style="font-size: 40px;">🎁</div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin: 24px 16px;">
        <h3 class="section-title" style="margin: 0 0 12px 0;">Categories</h3>
        <div class="grid grid-2" id="categories-container"></div>
      </div>

      <!-- Hot Deals -->
      <div style="margin: 24px 16px;">
        <h3 class="section-title" style="margin: 0 0 12px 0;">Hot Deals</h3>
        <div class="grid grid-2" id="hot-deals-container"></div>
      </div>

      <!-- Featured Products -->
      <div style="margin: 24px 16px;">
        <h3 class="section-title" style="margin: 0 0 12px 0;">Featured Products</h3>
        <div class="grid grid-2" id="products-container"></div>
      </div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 8: PRODUCTS */
  /* ─────────────────────────────────────────────────────────── */
  products: () => `
    <div style="padding: 16px; padding-bottom: 80px;">
      <div class="form-group" style="margin-bottom: 24px;">
        <input type="text" id="search-input" class="form-input" placeholder="Search products..." style="border: 1px solid #FF6B00; padding-left: 40px; position: relative;">
      </div>

      <div style="display: flex; gap: 8px; margin-bottom: 16px; overflow-x: auto; padding-bottom: 8px;">
        <button class="btn-outline" style="width: auto; padding: 8px 16px; border-radius: 20px; white-space: nowrap; flex-shrink: 0;">All</button>
        <div id="category-filters"></div>
      </div>

      <div class="grid grid-2" id="products-grid"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 9: PRODUCT DETAIL */
  /* ─────────────────────────────────────────────────────────── */
  productDetail: () => `
    <div style="padding-bottom: 80px;">
      <div id="product-detail-container" class="skeleton" style="height: 300px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 10: SEARCH RESULTS */
  /* ─────────────────────────────────────────────────────────── */
  search: () => `
    <div style="padding: 16px; padding-bottom: 80px;">
      <div class="form-group">
        <input type="text" id="search-query" class="form-input" placeholder="What are you looking for?" autofocus>
      </div>
      <div id="search-results-container"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 11: CART */
  /* ─────────────────────────────────────────────────────────── */
  cart: () => `
    <div style="padding: 16px; padding-bottom: 120px;">
      <div id="cart-empty" class="text-center" style="padding: 60px 20px;">
        <div style="font-size: 64px; margin-bottom: 16px;">🛒</div>
        <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 8px 0;">Cart is Empty</h3>
        <p style="color: #6B7280; margin: 0 0 24px 0;">Start shopping to add items</p>
        <button class="btn btn-primary" style="width: 100%;" onclick="router.go('products')">Start Shopping</button>
      </div>

      <div id="cart-items-container"></div>

      <div id="cart-summary" class="card" style="position: fixed; bottom: 0; left: 0; right: 0; border-radius: 0; border: none; border-top: 1px solid #E5E7EB;">
        <div class="flex-between" style="margin-bottom: 16px;">
          <span>Subtotal:</span>
          <span id="subtotal-price" class="font-bold">KSh 0</span>
        </div>
        <button class="btn btn-primary" onclick="router.go('checkout')">Proceed to Checkout</button>
      </div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 12: CHECKOUT */
  /* ─────────────────────────────────────────────────────────── */
  checkout: () => `
    <div class="container" style="padding-bottom: 100px;">
      <div style="margin: 24px 0;">
        <h3 class="section-title">Delivery Address</h3>
        <div class="card">
          <div class="form-group">
            <input type="text" id="delivery-address" class="form-input" placeholder="Enter delivery address">
          </div>
        </div>
      </div>

      <div style="margin: 24px 0;">
        <h3 class="section-title">Payment Method</h3>
        <div class="form-group">
          <label style="display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid #E5E7EB; border-radius: 8px; cursor: pointer;">
            <input type="radio" name="payment" value="mpesa" checked>
            <span>M-Pesa</span>
          </label>
        </div>
      </div>

      <div style="margin: 24px 0;">
        <h3 class="section-title">Special Instructions</h3>
        <textarea id="special-instructions" class="form-textarea" placeholder="Any special requests?"></textarea>
      </div>

      <div class="card" style="background: #FFF7ED; border: 1px solid #FF6B00;">
        <div class="flex-between" style="margin-bottom: 12px;">
          <span>Subtotal</span>
          <span id="checkout-subtotal" class="font-bold">KSh 0</span>
        </div>
        <div class="flex-between" style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #FFE5CC;">
          <span>Delivery</span>
          <span class="font-bold">KSh 0</span>
        </div>
        <div class="flex-between">
          <span class="font-bold" style="font-size: 16px;">Total</span>
          <span class="font-bold" style="font-size: 18px; color: #FF6B00;" id="checkout-total">KSh 0</span>
        </div>
      </div>

      <button class="btn btn-primary" style="margin-top: 24px;" id="place-order">Place Order</button>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 13: ORDER CONFIRMATION */
  /* ─────────────────────────────────────────────────────────── */
  orderConfirm: () => `
    <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; padding: 40px 20px; background: linear-gradient(135deg, #10B981 0%, #059669 100%);">
      <div style="background: white; border-radius: 16px; padding: 40px; text-align: center; max-width: 400px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
        <div style="font-size: 64px; margin-bottom: 24px;">✅</div>
        <h2 style="font-size: 24px; font-weight: bold; color: #000; margin: 0 0 8px 0;">Order Confirmed!</h2>
        <p style="color: #6B7280; margin: 0 0 24px 0;" id="confirmation-number">Order #ORD-2026-001</p>
        
        <div style="background: #F9FAFB; padding: 16px; border-radius: 8px; margin-bottom: 24px; text-align: left;">
          <p style="margin: 0 0 8px 0; color: #6B7280; font-size: 12px;">Estimated Delivery</p>
          <p style="margin: 0; font-size: 16px; font-weight: bold;">Tomorrow, 2:00 PM - 6:00 PM</p>
        </div>

        <button class="btn btn-primary" onclick="router.go('home')">Back to Home</button>
        <button class="btn btn-outline" style="margin-top: 8px;" onclick="router.go('orders')">View Orders</button>
      </div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 14: ORDERS */
  /* ─────────────────────────────────────────────────────────── */
  orders: () => `
    <div style="padding: 16px; padding-bottom: 80px;">
      <div style="display: flex; gap: 8px; margin-bottom: 16px;">
        <button class="tab-btn active" data-filter="active">Active</button>
        <button class="tab-btn" data-filter="delivered">Delivered</button>
        <button class="tab-btn" data-filter="cancelled">Cancelled</button>
      </div>

      <div id="orders-container">
        <div class="text-center" style="padding: 40px 20px;">
          <p style="color: #6B7280;">No orders yet</p>
        </div>
      </div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 15: ORDER DETAIL */
  /* ─────────────────────────────────────────────────────────── */
  orderDetail: () => `
    <div class="container" style="padding-bottom: 80px;">
      <div id="order-detail-container" class="skeleton" style="height: 400px;"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 16: LOYALTY POINTS */
  /* ─────────────────────────────────────────────────────────── */
  loyalty: () => `
    <div class="container" style="padding-bottom: 80px;">
      <div class="card card-highlighted" style="margin: 24px 0; text-align: center;">
        <p style="color: #6B7280; margin: 0 0 8px 0;">Your Points</p>
        <h2 style="font-size: 36px; font-weight: bold; color: #FFD700; margin: 0;" id="loyalty-points">0</h2>
        <p style="color: #6B7280; margin: 8px 0 0 0; font-size: 12px;">Keep shopping to earn more!</p>
      </div>

      <h3 class="section-title">How to Earn Points</h3>
      <div class="card" style="margin-bottom: 16px;">
        <ul style="list-style: none; padding: 0; margin: 0;">
          <li style="display: flex; gap: 12px; padding: 8px 0;">
            <span style="font-size: 24px;">🛍️</span>
            <div>
              <p style="margin: 0; font-weight: bold; font-size: 14px;">Shop & Earn</p>
              <p style="margin: 0; color: #6B7280; font-size: 12px;">1 point per KSh 10 spent</p>
            </div>
          </li>
          <li style="display: flex; gap: 12px; padding: 8px 0;">
            <span style="font-size: 24px;">📱</span>
            <div>
              <p style="margin: 0; font-weight: bold; font-size: 14px;">Referrals</p>
              <p style="margin: 0; color: #6B7280; font-size: 12px;">50 points per referral</p>
            </div>
          </li>
        </ul>
      </div>

      <h3 class="section-title">Available Rewards</h3>
      <div id="rewards-container"></div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 17: PROFILE */
  /* ─────────────────────────────────────────────────────────── */
  profile: () => `
    <div class="container" style="padding-bottom: 80px;">
      <div class="card text-center" style="margin: 24px 0;">
        <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #FF6B00 0%, #D05500 100%); border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; font-size: 32px; color: white; font-weight: bold;" id="avatar-circle">SN</div>
        <h2 style="margin: 0 0 4px 0;" id="profile-name">Shop Name</h2>
        <p style="color: #6B7280; margin: 0;" id="profile-phone">+254701234567</p>
      </div>

      <div style="margin: 24px 0;">
        <button class="btn btn-outline" style="width: 100%; margin-bottom: 8px; text-align: left; justify-content: flex-start;" onclick="router.go('editProfile')">
          <span style="font-size: 18px; margin-right: 12px;">✏️</span> Edit Profile
        </button>
        <button class="btn btn-outline" style="width: 100%; margin-bottom: 8px; text-align: left; justify-content: flex-start;" onclick="router.go('notifications')">
          <span style="font-size: 18px; margin-right: 12px;">🔔</span> Notifications
        </button>
        <button class="btn btn-outline" style="width: 100%; margin-bottom: 8px; text-align: left; justify-content: flex-start;">
          <span style="font-size: 18px; margin-right: 12px;">❓</span> Help & Support
        </button>
        <button class="btn btn-outline" style="width: 100%; text-align: left; justify-content: flex-start;" id="logout-btn">
          <span style="font-size: 18px; margin-right: 12px;">🚪</span> Logout
        </button>
      </div>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 18: EDIT PROFILE */
  /* ─────────────────────────────────────────────────────────── */
  editProfile: () => `
    <div class="container" style="padding-bottom: 80px;">
      <div class="form-group">
        <label class="form-label">Shop Name</label>
        <input type="text" id="edit-shop-name" class="form-input">
      </div>

      <div class="form-group">
        <label class="form-label">Location</label>
        <input type="text" id="edit-location" class="form-input">
      </div>

      <button class="btn btn-primary" id="save-profile">Save Changes</button>
    </div>
  `,

  /* ─────────────────────────────────────────────────────────── */
  /* SCREEN 19: NOTIFICATIONS */
  /* ─────────────────────────────────────────────────────────── */
  notifications: () => `
    <div style="padding: 16px; padding-bottom: 80px;">
      <div id="notifications-container">
        <div class="text-center" style="padding: 40px 20px;">
          <p style="color: #6B7280;">No notifications</p>
        </div>
      </div>
    </div>
  `,
};

/* Setup functions for screens */
const screensSetup = {};
