# Browser Testing Instructions

## Purpose
We've added extensive logging to diagnose the product loading issue. The browser console will now show exactly where the problem is.

## Step-by-Step Testing

### 1. Open the App
- Go to: https://ipoo-6e52f.web.app
- The app should load with the splash screen

### 2. Open Browser DevTools
Press: **F12** (or right-click → Inspect)

### 3. Go to Console Tab
Click the "Console" tab at the top of DevTools

### 4. Complete Auth Flow
Enter the following:
- **Phone**: 712345678 (any 9 digits)
- Click "SEND OTP"
- **OTP**: 1234 (any 4 digits, we mock this)
- Click "VERIFY"
- **PIN**: 1234
- **PIN Confirm**: 1234
- Click "CREATE PIN"
- **Shop Name**: My Shop
- **Location**: Nairobi
- Click "SAVE SHOP"

### 5. Watch Console Logs
As you go through auth, watch the console for logs like:
- `🔀 Router state changed to: "phone"`
- `🔀 Router state changed to: "home"`
- `✅ Triggering loadProducts for screen: home`
- `📦 [LOAD_PRODUCTS_START]...`

### 6. Once on Home Screen
You should see one of these outcomes:

**SUCCESS** (products appear):
```
📦 [LOAD_PRODUCTS_START] Initiating product load
🔗 Calling API.products.getProducts(1, 50)...
📥 [RAW_RESPONSE]: {"success":true,"data":[...]}
✅ Got 257 products from API
✅ [LOAD_COMPLETE] Rendered 257/257 products
```

**FAILURE** (no products):
Look for error messages like:
- `❌ [LOAD_FAILED]` - tells us what went wrong
- `⚠️ Error rendering product X` - tells us which product failed
- `🎯 products-grid element not found` - DOM issue
- Network errors like `Failed to fetch`

### 7. Capture Console Output
- Select all console text (Ctrl+A)
- Copy (Ctrl+C)
- Paste it in your next message

### 8. Check Network Tab (if console shows fetch errors)
1. Go to DevTools → Network tab
2. Reload page (Ctrl+Shift+R)
3. Complete auth again
4. Look for request to `/api/v1/products`
5. Check:
   - Status (should be 200)
   - Response tab (should show product JSON)
   - Headers tab (should show CORS headers)

## Key Timestamps in Console Logs

| Log | Meaning |
|-----|---------|
| `🔀 Router state changed` | Navigation happened |
| `✅ Triggering loadProducts` | Products should start loading |
| `❌ [LOAD_FAILED]` | Critical error - check message |
| `📊 Grid now has X child elements` | How many products actually rendered |
| `⚠️ Still loading after 15s` | Timeout - something is stuck |

## Expected Console Output (SUCCESS)

```
🏠 Home screen setup...
🔀 Router state changed to: "home"
✅ Triggering loadProducts for screen: home
📦 [LOAD_PRODUCTS_START] Initiating product load
🔍 API URL: https://ipoo.onrender.com/api/v1
🔗 Calling API.products.getProducts(1, 50)...
📍 Fetching: /products?page=1&limit=50
🔗 Full URL: https://ipoo.onrender.com/api/v1/products?page=1&limit=50
📥 [RAW_RESPONSE]: {"success":true,"data":[{id:1,name:"Product 1",...},...]}
✅ Got 257 products from API
🎯 products-grid element found, clearing content
  📌 Product 1: Milk 500ml
  📌 Product 2: Sugar 1kg
  📌 Product 3: Rice 2kg
✅ [LOAD_COMPLETE] Rendered 257/257 products
📊 Grid now has 257 child elements
```

## What We're Looking For

Your console output will tell us:
1. ✅ Are router changes being triggered?
2. ✅ Is loadProducts() being called?
3. ✅ Is the API being called?
4. ✅ What does the API response look like?
5. ✅ Are products being rendered to the grid?
6. ❌ If it fails, exactly where and why?

---

**IMPORTANT**: Don't close DevTools after reaching home screen. Keep it open so we can see the logs.

Once you've done this, share:
1. The console output (copy-paste)
2. Any error messages you see
3. Screenshot of the home screen
