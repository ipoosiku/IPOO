# IPOO Authentication Flow Test Report

## Test Execution Date
Started: $(date)

## Test Environment
- **Backend URL:** http://localhost:3000/api/v1
- **Frontend URL:** http://127.0.0.1:8080
- **Test Phone:** +256701234567

## Test Cases

### Test 1: Send OTP
**Endpoint:** `POST /api/v1/auth/send-otp`
**Request Body:**
```json
{
  "phone_number": "+256701234567"
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "OTP sent to +256701234567",
  "data": {
    "phone_number": "+256701234567",
    "expires_in": 300
  }
}
```
**Status:** ⏳ PENDING

---

### Test 2: Verify OTP
**Endpoint:** `POST /api/v1/auth/verify-otp`
**Request Body:**
```json
{
  "phone_number": "+256701234567",
  "otp_code": "123456"
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "OTP verified successfully",
  "data": {
    "phone_number": "+256701234567"
  }
}
```
**Status:** ⏳ PENDING

---

### Test 3: Set PIN
**Endpoint:** `POST /api/v1/auth/set-pin`
**Request Body:**
```json
{
  "phone_number": "+256701234567",
  "pin_code": "1234"
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "PIN set successfully",
  "data": {
    "user_id": 1,
    "phone_number": "+256701234567",
    "message": "Please complete your shop setup"
  }
}
```
**Status:** ⏳ PENDING

---

### Test 4: Complete Setup
**Endpoint:** `POST /api/v1/auth/complete-setup`
**Request Body:**
```json
{
  "phone_number": "+256701234567",
  "shopName": "IPOO Shop",
  "desc": "Best wholesale products",
  "location": "Kampala",
  "latitude": 0.3163,
  "longitude": 32.5853,
  "address": "123 Main Street",
  "area": "Central",
  "landmark": "Near Market"
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "Setup completed successfully",
  "data": {
    "user": {
      "user_id": 1,
      "phone_number": "+256701234567",
      "shop_name": "IPOO Shop",
      "status": "active"
    },
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```
**Status:** ⏳ PENDING

---

### Test 5: Login
**Endpoint:** `POST /api/v1/auth/login`
**Request Body:**
```json
{
  "phone_number": "+256701234567",
  "pin_code": "1234"
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "user_id": 1,
      "phone_number": "+256701234567",
      "shop_name": "IPOO Shop",
      "area": "Central",
      "profile_image": null
    },
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```
**Status:** ⏳ PENDING

---

### Test 6: Get Current User (Protected)
**Endpoint:** `GET /api/v1/auth/me`
**Headers:**
```
Authorization: Bearer {token_from_login}
```
**Expected Response:**
```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "phone_number": "+256701234567",
    "shop_name": "IPOO Shop",
    "status": "active",
    ...
  }
}
```
**Status:** ⏳ PENDING

---

### Test 7: Get Products
**Endpoint:** `GET /api/v1/products?page=1&limit=10`
**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "product_id": 1,
      "product_name": "...",
      "brand": "...",
      "price": 5000,
      "category": "..."
    },
    ...
  ]
}
```
**Status:** ⏳ PENDING

---

### Test 8: Get Categories
**Endpoint:** `GET /api/v1/categories`
**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "category_id": 1,
      "category_name": "...",
      "description": "...",
      "product_count": 25
    },
    ...
  ]
}
```
**Status:** ⏳ PENDING

---

## Frontend Verification

### Screen 1: Phone Registration
- [ ] Input accepts phone number
- [ ] "Send OTP" button calls api.sendOTP()
- [ ] Success message shown
- [ ] Auto-advances to OTP screen

### Screen 2: OTP Verification
- [ ] OTP input accepts 6 digits
- [ ] "Verify OTP" button calls api.verifyOTP()
- [ ] Success message shown
- [ ] Auto-advances to PIN screen

### Screen 3: PIN Creation
- [ ] PIN input accepts 4 digits
- [ ] "Set PIN" button calls api.setPIN()
- [ ] Success message shown
- [ ] Auto-advances to Shop screen

### Screen 4: Shop Setup
- [ ] Shop form accepts all fields
- [ ] "Complete Setup" button calls api.completeSetup()
- [ ] Success message shown
- [ ] Auto-advances to Dashboard/Products screen

### Screen 5: Login Screen
- [ ] Phone & PIN inputs work
- [ ] "Login" button calls api.login()
- [ ] JWT token stored in localStorage
- [ ] Auto-advances to Dashboard

---

## Test Results Summary

**Overall Status:** ⏳ READY FOR MANUAL TESTING

**Blockers Fixed:**
- ✅ Added setPIN endpoint to backend
- ✅ Added completeSetup endpoint to backend
- ✅ Updated frontend API methods with correct field names
- ✅ Both servers running locally

**Next Steps:**
1. Test each endpoint using curl or Postman
2. Test frontend UI navigation through auth flow
3. Verify database records are created
4. Fix any issues found
5. Deploy to Railway

---

## Manual Test Instructions

### Option 1: Using Curl

#### Step 1: Send OTP
```bash
curl -X POST http://localhost:3000/api/v1/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+256701234567"}'
```

#### Step 2: Verify OTP (use OTP from database or logs)
```bash
curl -X POST http://localhost:3000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+256701234567", "otp_code": "123456"}'
```

#### Step 3: Set PIN
```bash
curl -X POST http://localhost:3000/api/v1/auth/set-pin \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+256701234567", "pin_code": "1234"}'
```

#### Step 4: Complete Setup
```bash
curl -X POST http://localhost:3000/api/v1/auth/complete-setup \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+256701234567", "shopName": "IPOO Shop", "desc": "Wholesale", "location": "Kampala", "latitude": 0.3163, "longitude": 32.5853, "address": "123 Main", "area": "Central"}'
```

#### Step 5: Login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "+256701234567", "pin_code": "1234"}'
```

### Option 2: Using Frontend Browser

1. Open http://127.0.0.1:8080
2. Go through registration flow (Phone → OTP → PIN → Shop)
3. Check browser console for errors
4. Verify database by querying SQLite

---

## Database Query Commands

### Check OTP Table
```sql
SELECT * FROM otp_codes WHERE phone_number = '+256701234567';
```

### Check Users Table
```sql
SELECT user_id, phone_number, shop_name, status FROM users WHERE phone_number = '+256701234567';
```

### Delete Test User (to re-test)
```sql
DELETE FROM users WHERE phone_number = '+256701234567';
DELETE FROM otp_codes WHERE phone_number = '+256701234567';
```

---

## Status Indicators

🟢 **RUNNING** - Both servers operational
🟡 **TESTING** - Active test in progress
🔴 **FAILED** - Test failed, needs fix
🟢 **PASSED** - Test successful

