# 🚀 IPOO CUSTOMER FRONTEND - COMPLETE REBUILD PROMPT

## PROJECT OVERVIEW

**Project:** IPOO B2B E-Commerce Platform - Mobile Customer App
**Objective:** Complete rebuild of customer-facing frontend from pixel-perfect Figma design specifications
**Current State:** Existing React Native frontend to be deleted and replaced
**Scope:** 16 screens, complete component library, animations, API integration, accessibility

---

## 🗑️ DELETION REQUIREMENTS

### Phase 1: Backup & Clean
1. **Backup existing frontend** (optional but recommended):
   - Copy entire `frontend/` folder to `frontend-backup-[timestamp]/`
   - This preserves React Native app, context management, and existing API integration logic

2. **Delete current frontend structure**:
   - Remove: `frontend/src/` (all screens, components, context, services)
   - Remove: `frontend/node_modules/`
   - Keep: `frontend/public/index.html` (will be regenerated)
   - Keep: `frontend/package.json` (will be updated)
   - Remove: Expo configuration files

3. **Start fresh with clean project structure**

---

## 📱 TECHNOLOGY CHOICE

**Choose ONE of the following:**

### Option A: HTML/CSS/JavaScript (Recommended for Speed)
- **Advantages:** Pixel-perfect match to Figma, instant deployment, no build required, works in any browser
- **Disadvantages:** Requires manual state management for complex features
- **Output:** Static HTML served via http-server or nginx
- **File structure:** 
  ```
  frontend/
  ├── index.html (main app shell)
  ├── pages/ (16 screen HTML files)
  ├── css/ (styles.css with all designs)
  ├── js/ (app.js, router.js, state.js, api.js)
  ├── components/ (reusable HTML components)
  └── assets/ (images, icons)
  ```

### Option B: React
- **Advantages:** Component reusability, state management, hot reload, modern tooling
- **Disadvantages:** Build step required, slightly more complexity
- **Output:** React app with Vite or Create React App bundler
- **File structure:**
  ```
  frontend/
  ├── src/
  │   ├── App.jsx
  │   ├── index.css
  │   ├── pages/ (16 screen components)
  │   ├── components/ (reusable components)
  │   ├── context/ (AuthContext, CartContext, etc.)
  │   ├── services/ (API integration)
  │   └── hooks/ (custom hooks)
  └── package.json
  ```

### Option C: React Native
- **Advantages:** Mobile-first, works on iOS/Android, native feel
- **Disadvantages:** Requires Expo or React Native CLI, platform-specific testing
- **Output:** React Native app with Expo
- **File structure:** (Similar to Option B but with React Native components)

**→ Please specify which option (A, B, or C) before proceeding**

---

## 🎨 DESIGN SPECIFICATIONS SUMMARY

### 16 Screens to Implement:

#### Authentication Flow (3 screens)
1. **Splash Screen** - Logo, tagline, loading indicator
2. **Phone Number Registration** - Phone input, OTP sending, validation
3. **OTP Verification** - 4-digit code input, resend timer, confirmation

#### Onboarding (2 screens)
4. **PIN Creation** - 4-digit PIN setup, confirmation
5. **Shop Details & Location** - Shop name, auto-detect location, map integration

#### Shopping Experience (5 screens)
6. **Home Screen** - Hero banner, categories, hot deals, product grid, loyalty points widget, bottom navigation
7. **Product Details** - Product image, description, quantity selector, nutrition facts, add to cart
8. **Search Results** - Search bar, filtered results, no-results state
9. **Cart** - Item list with quantity controls, order summary, sticky checkout button
10. **Checkout** - Delivery address, payment method selection, special instructions, order summary

#### Order Management (3 screens)
11. **Order Confirmation** - Success state, order details, tracking, continue shopping
12. **My Orders** - Tabbed view (Active/Delivered/Cancelled), order cards, empty state
13. **Order Details** - Status timeline with icons, items list, payment summary, delivery info, actions

#### Loyalty & Profile (3 screens)
14. **Loyalty Points** - Current points, next reward, how to earn rules, rewards catalog, points history
15. **Profile/Menu** - User avatar, points widget, menu items (profile, orders, help, etc.), logout
16. **Edit Profile** - Avatar upload, form fields, save changes
17. **Notifications** - Notification types, tabs, empty state, action buttons

---

## 🎭 COMPONENT LIBRARY

### Buttons
- **Primary Button**: 328px × 48px, #FF6B00, white text, hover/pressed/disabled states
- **Secondary Button**: White background, 2px #FF6B00 border, orange text
- **Outline Button**: White background, 1px #E5E7EB border, black text
- **Text Button**: Transparent background, orange text, no border
- **All buttons**: Support loading state with spinner

### Form Inputs
- **Text Input**: 328px × 48px, 1px #E5E7EB border, focus state with 2px #FF6B00 border
- **Textarea**: 328px × 80px, optional resizable
- **Search Input**: #F5F5F5 background, search + clear icons
- **All inputs**: Support error/success states, disabled state, placeholder text

### Cards
- **Standard Card**: White background, 1px border, 12px border-radius, 16px padding
- **Elevated Card**: Same + shadow 0px 4px 12px rgba(0,0,0,0.12)
- **Highlighted Card**: 2px #FF6B00 border, orange shadow
- **Product Card**: Image + name + price + button (vertical layout)
- **Order Card**: Order number, status badge, date, price (horizontal with action arrow)

### Navigation
- **Bottom Navigation**: 4 items (Home, Products, Cart, Orders, Profile), fixed bottom, 56px height
- **Tab Bar**: Segmented tabs with underline indicator, scrollable if needed
- **Header**: 56px height, back arrow + title + actions

### Status & Feedback
- **Badges**: Pending (orange), Success (black), Error (red), Info (blue)
- **Toast**: Bottom center, 3-second duration, multiple variants (success, error, warning)
- **Spinner**: 32px, #FF6B00, rotating animation
- **Skeleton**: Shimmer effect for loading states

### Empty States
- 64×64px icon, title, description, optional action button
- Examples: Empty cart, no orders, no notifications, no search results

---

## 🎨 COLOR PALETTE

| Name | Hex | Usage |
|------|-----|-------|
| Primary Orange | #FF6B00 | Buttons, links, focus states, badges |
| Black | #000000 | Text, headers, dark accents |
| Dark Gray | #6B7280 | Secondary text, labels |
| Light Gray | #9CA3AF | Tertiary text, placeholders |
| Neutral Gray | #E5E7EB | Borders, dividers |
| Background | #F9FAFB | Page backgrounds |
| White | #FFFFFF | Cards, inputs, overlays |
| Success | #10B981 | Checkmarks, success messages |
| Error | #DC2626 | Errors, cancellations |
| Warning | #D97706 | Warnings |
| Gold | #FFD700 | Points, achievements |
| Light Orange BG | #FFF7ED | Highlighted sections, focus |
| Light Gold BG | #FFF9E6 | Points banners |

---

## 📐 SPACING & TYPOGRAPHY

### Spacing Scale (8px base)
- xs: 4px | sm: 8px | md: 12px | lg: 16px | xl: 20px | 2xl: 24px | 3xl: 32px

### Typography
- **Hero/Title**: 24px Bold (700)
- **Screen Title**: 20px Bold (700)
- **Section Title**: 16px SemiBold (600)
- **Body Bold**: 14px SemiBold (600)
- **Body Regular**: 14px Regular (400)
- **Caption**: 12px Regular (400)
- **Tiny**: 11px Regular (400)
- **Font Family**: System default (iOS: San Francisco, Android: Roboto, Web: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif)

---

## 📡 API INTEGRATION

### Backend Connection
- **Base URL**: `http://127.0.0.1:3000/api/v1` (development)
- **Port**: 3000
- **Database**: SQLite at `backend/data/ipoo.db`

### API Endpoints to Integrate

#### Authentication
- `POST /auth/register` - Phone registration
- `POST /auth/verify-otp` - OTP verification
- `POST /auth/set-pin` - PIN setup
- `POST /auth/login` - Login with phone + PIN
- `POST /auth/logout` - Logout

#### Products
- `GET /products` - List all products (with search, filter, pagination)
- `GET /products/:id` - Product details
- `GET /products/search` - Search products
- `GET /categories` - List categories

#### Cart
- `GET /cart` - Get current cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/:itemId` - Update quantity
- `DELETE /cart/:itemId` - Remove item
- `POST /cart/checkout` - Prepare for checkout

#### Orders
- `GET /orders` - List user's orders
- `GET /orders/:id` - Order details
- `POST /orders` - Create order
- `PUT /orders/:id/cancel` - Cancel order
- `GET /orders/:id/track` - Track order status

#### Loyalty Points
- `GET /loyalty/points` - Current points balance
- `GET /loyalty/history` - Points transaction history
- `GET /loyalty/rewards` - Available rewards
- `POST /loyalty/redeem` - Redeem reward

#### User Profile
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `POST /profile/avatar` - Upload avatar

#### Notifications
- `GET /notifications` - List notifications
- `PUT /notifications/:id/read` - Mark as read
- `PUT /notifications/read-all` - Mark all as read

---

## 🎭 ANIMATIONS & INTERACTIONS

### Screen Transitions
- **Duration**: 300ms
- **Easing**: ease-in-out
- **Direction**: Slide from right on push, slide to right on pop

### Micro-interactions
- **Button press**: Scale 0.98 for 100ms, spring back in 150ms
- **Add to cart**: Scale 0.9 → 1.1 → 1.0, product image floats up, badge bounces
- **Quantity change**: Old number fades out (100ms), new fades in (100ms), total color flashes Orange
- **Item remove**: Slide left with fade out (300ms), siblings slide up to fill
- **Success animation**: Checkmark SVG draws, circle scales 0 → 1.0 over 600ms
- **Pull to refresh**: Spinner rotates, content translates based on pull distance
- **Loading spinner**: 32px circle, rotates 360° in 800ms, linear infinite

### Loading States
- Use skeleton loaders matching component shapes
- Shimmer effect: Gradient animation left to right, 1500ms duration
- Show spinner for API calls
- Toast feedback for success/error

---

## ♿ ACCESSIBILITY REQUIREMENTS

### Touch Targets
- Minimum 44×44px (iOS), 48×48px (Android)
- 8px spacing between interactive elements
- Visual size can be smaller if touch area is larger

### Contrast Requirements
- Text on white: 4.5:1 (AA standard)
- Large text (18px+): 3:1 minimum
- Orange #FF6B00 on white: 4.6:1 ✓
- Gray #6B7280 on white: 4.5:1 ✓

### Screen Reader Support (if web)
- All images: Meaningful alt text
- Buttons: Descriptive labels, not just icons
- Form fields: Associated labels, error messages announced
- Status changes: Announce "Order confirmed" etc.
- Loading: Announce "Loading products..."

### Keyboard Navigation (if web)
- Tab order: Logical flow left-to-right, top-to-bottom
- Focus indicators: 2px solid #FF6B00 outline
- Enter/Space: Activate buttons and links
- Escape: Close modals
- Arrow keys: Navigate between tabs/options

---

## 🌐 LOCALIZATION CONSIDERATIONS

### Text & Numbers
- All text should be translatable (move to i18n strings)
- Currency: Always "KSh" prefix (e.g., "KSh 2,700")
- Numbers: Comma separator for thousands
- Decimals: 2 places (KSh 95.00 not KSh 95)
- Dates: "4 Jan 2026, 2:30 PM" format
- Relative times: "2 hours ago", "Yesterday", "Last week"

### Image Considerations
- Keep all media LTR (don't mirror for RTL)
- Logo should work in both light and dark contexts
- Test text-heavy designs with expanded translations

---

## 📋 IMPLEMENTATION CHECKLIST

### Phase 1: Project Setup
- [ ] Initialize project (HTML/React/React Native)
- [ ] Set up folder structure
- [ ] Configure build tools (if needed)
- [ ] Set up CSS/styling system
- [ ] Create global styles and variables

### Phase 2: Core Infrastructure
- [ ] Implement routing/navigation system
- [ ] Create state management (global state for auth, cart, user)
- [ ] Set up API service with base URL and interceptors
- [ ] Create utility functions (formatting, validation)
- [ ] Build error handling and logging

### Phase 3: Component Library (Reusable)
- [ ] Primary Button (all states)
- [ ] Secondary Button (all states)
- [ ] Text Input (all states)
- [ ] Search Input with icons
- [ ] Cards (standard, elevated, highlighted)
- [ ] Status badges (all types)
- [ ] Bottom navigation bar
- [ ] Header with back button
- [ ] Tab bar with indicator
- [ ] Toast notifications
- [ ] Loading spinner
- [ ] Skeleton loaders
- [ ] Empty state component

### Phase 4: Authentication Flow (Screens 1-3)
- [ ] Splash screen with loading animation
- [ ] Phone number input with validation
- [ ] OTP entry (4-digit boxes)
- [ ] OTP resend timer logic
- [ ] PIN creation with confirmation
- [ ] Error handling and validation messages

### Phase 5: Onboarding (Screens 4-5)
- [ ] PIN confirmation screen
- [ ] Shop details form
- [ ] Address/location selection
- [ ] Form validation
- [ ] Save to API

### Phase 6: Shopping Experience (Screens 6-10)
- [ ] Home screen layout
- [ ] Category carousel
- [ ] Hot deals section
- [ ] Product grid with lazy loading
- [ ] Product details page with image carousel
- [ ] Add to cart functionality
- [ ] Cart page with quantity controls
- [ ] Checkout page with address selection
- [ ] Payment method selection
- [ ] Special instructions textarea
- [ ] Order total calculation

### Phase 7: Order Management (Screens 11-13)
- [ ] Order confirmation screen
- [ ] My orders list with tabs
- [ ] Order detail page
- [ ] Status timeline with animations
- [ ] Delivery information display
- [ ] Payment summary
- [ ] Order actions (track, reorder, cancel)

### Phase 8: Loyalty System (Screen 14)
- [ ] Points display with animation
- [ ] Next reward progress bar
- [ ] How to earn rules
- [ ] Rewards catalog with icons
- [ ] Redeem buttons with state management
- [ ] Points history with transactions

### Phase 9: Profile (Screens 15-16)
- [ ] User profile display
- [ ] Avatar display/upload
- [ ] Menu items navigation
- [ ] Edit profile form
- [ ] Logout functionality
- [ ] Notifications screen with types

### Phase 10: Polish & Testing
- [ ] Implement all animations and transitions
- [ ] Add micro-interactions (button press, quantity change)
- [ ] Test all API integrations
- [ ] Verify responsive behavior
- [ ] Test accessibility (keyboard nav, screen readers if web)
- [ ] Performance optimization
- [ ] Error state testing
- [ ] Empty state display
- [ ] Loading state display
- [ ] Cross-browser testing (if web)

### Phase 11: Deployment
- [ ] Build for production
- [ ] Set API base URL for production
- [ ] Deploy frontend
- [ ] Set up CORS if needed
- [ ] Verify all API calls working
- [ ] Test on actual devices/browsers
- [ ] Monitor errors and performance

---

## 🔌 STATE MANAGEMENT REQUIREMENTS

### Global State (Persist where noted)
```
AuthState {
  isAuthenticated: boolean
  user: {
    id: string
    phone: string
    name: string
    shopName: string
    address: string
    avatar: string
  }
  token: string (JWT) ← persist to localStorage/AsyncStorage
}

CartState {
  items: [
    {
      productId: string
      name: string
      price: number
      quantity: number
      image: string
    }
  ]
  totalItems: number
  totalPrice: number
  ← persist to localStorage/AsyncStorage
}

UserState {
  points: number
  loyaltyTier: string
  notifications: Notification[]
  unreadCount: number
}

UIState {
  loading: boolean
  error: string | null
  toast: {
    message: string
    type: 'success' | 'error' | 'info'
  } | null
}
```

---

## 🚨 Error Handling

### Network Errors
- Show toast with error message
- Provide retry button
- Store failed requests for retry when online

### Validation Errors
- Show inline error messages below inputs
- Highlight invalid fields with red border
- Clear errors on field change

### API Errors
- 401 Unauthorized: Redirect to login
- 403 Forbidden: Show "Access denied" toast
- 404 Not Found: Show "Item not found" or empty state
- 500 Server Error: Show generic error message, retry option
- Network timeout: Show "Connection timeout" message

### User Feedback
- Success toast for all successful actions (add to cart, order placed, etc.)
- Error toast with specific messages
- Loading states for all API calls
- Disabled buttons during submission

---

## 📊 Testing Checklist

### Functional Testing
- [ ] All screens load correctly
- [ ] Navigation between screens works
- [ ] All buttons trigger correct actions
- [ ] Form validation works correctly
- [ ] API calls succeed and fail gracefully
- [ ] Cart operations (add, update, remove, checkout)
- [ ] Order creation and retrieval
- [ ] Points calculation and display

### User Experience Testing
- [ ] Smooth animations and transitions
- [ ] Consistent styling across screens
- [ ] Loading states display correctly
- [ ] Empty states display appropriately
- [ ] Error messages are clear
- [ ] Success feedback is immediate

### Performance Testing
- [ ] App loads in < 2 seconds
- [ ] Scroll performance is smooth (60fps)
- [ ] Images are optimized
- [ ] No memory leaks
- [ ] API calls are efficient

### Responsive Testing
- [ ] All screens fit within 360×800px viewport
- [ ] Touch targets are minimum 44px
- [ ] Text is readable without zooming
- [ ] Scrollable content works smoothly
- [ ] Images scale appropriately

---

## 📦 DELIVERABLES

1. **Complete frontend application** with all 16 screens
2. **Pixel-perfect implementation** matching Figma design
3. **Full API integration** with backend
4. **Component library** for reuse and maintenance
5. **State management** for cart, auth, user, notifications
6. **Animation & transitions** as specified
7. **Error handling** and user feedback
8. **Responsive design** for mobile devices
9. **Accessibility** compliance (WCAG AA)
10. **Documentation** for setup and deployment

---

## 🚀 SUCCESS CRITERIA

✅ All 16 screens implemented and matching design specs  
✅ All API endpoints integrated and working  
✅ Cart and checkout flow fully functional  
✅ Loyalty points system working  
✅ Authentication flow complete  
✅ Bottom navigation working across all screens  
✅ Animations and micro-interactions smooth  
✅ Error states and empty states displaying correctly  
✅ Loading states with spinners/skeletons  
✅ Toast notifications for user feedback  
✅ Responsive on 360×800px and larger screens  
✅ Accessible keyboard navigation (if web)  
✅ No console errors or warnings  
✅ API calls properly authenticated  
✅ State persists across app restarts (auth, cart)  

---

## 📞 REFERENCE MATERIALS

**Design Specifications Provided:**
- Part A: Screens 1-8 with complete styling details
- Part B: Screens 9-16, components library, animations, accessibility guidelines

**Backend Reference:**
- Running on: `http://127.0.0.1:3000`
- API Base: `/api/v1`
- Database: SQLite
- Port: 3000

**Existing Resources:**
- Backend: `c:\Users\admin\Downloads\IPOO_Complete\backend\`
- Current Frontend (to be deleted): `c:\Users\admin\Downloads\IPOO_Complete\frontend\`
- Documentation: Multiple markdown files in root directory

---

**This prompt is comprehensive and ready to hand off to a developer or AI agent for implementation. Choose your technology stack (A/B/C) and proceed! 🚀**
