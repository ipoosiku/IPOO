# ✅ CORS & Deployment Fix - Complete Guide

## What Was Fixed

### 1. ✅ CORS Enabled
- Added Firebase domain to backend CORS_ORIGIN
- Frontend can now access backend API

### 2. ✅ Deprecated Meta Tag Fixed
- Changed `apple-mobile-web-app-capable` to `mobile-web-app-capable`

### 3. ✅ Dynamic API URL
- Frontend auto-detects environment (local vs deployed)
- Works on localhost:3001 AND Firebase hosting

---

## Quick Deploy (5 minutes)

### Option A: Deploy Backend to Railway ⚡ (RECOMMENDED)

1. **Go to https://railway.app**
2. **Sign up with GitHub** (free account)
3. **Click "New Project" → "Deploy from GitHub"**
4. **Select your repository**
5. **Railway auto-deploys!** (watches your repo)
6. **Copy your Railway URL** (from Railway dashboard)
7. **Update `frontend/js/api.js` line 6:**
```javascript
'https://YOUR-RAILWAY-URL.up.railway.app/api/v1'
```
8. **Deploy frontend:**
```bash
firebase deploy
```
9. **Visit https://ipoo-6e52f.web.app** ✅

---

### Option B: Run Backend Locally (Development Only)

1. **Start backend:**
```bash
cd backend
npm start
```

2. **Start frontend:**
```bash
cd frontend
npx http-server . -p 3001
```

3. **Visit http://localhost:3001** ✅

**NOTE:** This won't work from Firebase hosting - only for local testing.

---

## Files Changed

✅ `backend/.env` - Added Firebase domain to CORS
✅ `backend/Procfile` - Railway deployment config
✅ `backend/railway.json` - Railway build config
✅ `frontend/index.html` - Fixed deprecated meta tag
✅ `frontend/js/api.js` - Dynamic API URL selection

---

## Expected Result

✅ Frontend loads: https://ipoo-6e52f.web.app
✅ API calls work (no CORS errors)
✅ Products load from backend
✅ No console errors

---

## Need Help?

**Q: Backend URL not working?**
A: Make sure Railway deployment is complete. Check Railway dashboard for your live URL.

**Q: Still getting CORS errors?**
A: Verify Firebase domain is in backend/.env CORS_ORIGIN

**Q: Products not loading?**
A: Check browser console (F12). Make sure backend is running AND database is seeded.

---

**Next Steps:**
1. Deploy backend to Railway (5 min)
2. Get Railway URL
3. Update frontend api.js
4. Run `firebase deploy`
5. Test at https://ipoo-6e52f.web.app ✅
