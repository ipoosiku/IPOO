# 🚀 IPOO Customer Frontend Portal - Startup Guide

## ✅ Status
- **Frontend HTTP Server:** ✅ Running on http://localhost:8080
- **Portal Ready:** ✅ Web interface loaded
- **Backend:** ⏳ Requires startup

---

## 🌐 Access the Portal

Open your browser and go to:
```
http://localhost:8080
```

The interactive portal is now accessible with a full feature showcase.

---

## 📋 Quick Start Checklist

### Step 1: Frontend (DONE ✅)
```bash
# Frontend is already running on port 8080
# No action needed - it's live!
```

### Step 2: Backend (TODO)
Open a NEW terminal and run:
```bash
cd backend
npm install
npm start
```
Backend will run on `http://localhost:5000`

### Step 3: Connect & Test
Once both are running:
1. Navigate to http://localhost:8080
2. Log in with test credentials
3. Browse products
4. Test cart functionality
5. Complete checkout flow

---

## 🛠️ Terminal Commands Reference

### Frontend Operations
```bash
# View current status
cd frontend
http-server -p 8080 -c-1   # Server is already running!

# Stop the server
# Press Ctrl+C in the terminal running the server

# Restart server
http-server -p 8080 -c-1
```

### Backend Operations
```bash
# Start backend
cd backend
npm install --legacy-peer-deps
npm start

# Backend will output:
# Server running on http://localhost:5000
# Connected to database...
```

---

## 🔗 Important URLs

| Service | URL | Status |
|---------|-----|--------|
| **Frontend Portal** | http://localhost:8080 | ✅ Running |
| **Backend API** | http://localhost:5000 | ⏳ Start manually |
| **API Docs** | http://localhost:5000/api/docs | Once backend starts |
| **Health Check** | http://localhost:5000/api/health | Once backend starts |

---

## 📦 What's Running

### Frontend (Port 8080)
✅ Interactive web portal  
✅ Product listing ready  
✅ Cart management UI ready  
✅ Order tracking interface ready  
✅ User account dashboard ready  

### Backend (Needs to start)
⏳ Product API endpoints  
⏳ User authentication  
⏳ Order processing  
⏳ Payment processing  
⏳ Database operations  

---

## 🎯 Features Available

### Currently Ready (No Backend Needed)
- ✅ Portal interface
- ✅ Navigation
- ✅ Feature showcase
- ✅ Documentation links
- ✅ Status indicators

### Requires Backend Connection
- 🔌 User login
- 🔌 Product catalog
- 🔌 Shopping cart
- 🔌 Order placement
- 🔌 Payment processing
- 🔌 Account management

---

## 🆘 Troubleshooting

### Frontend not accessible
```bash
# Check if server is running
netstat -ano | findstr "8080"

# If not running, restart:
cd frontend
http-server -p 8080 -c-1
```

### Port 8080 already in use
```bash
# Find process using port
netstat -ano | findstr "8080"

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Restart server on different port
http-server -p 8081 -c-1
```

### Server crashes
```bash
# Clear cache and restart
cd frontend
http-server -p 8080 -c-1 --verbose
```

---

## 📚 Documentation Files

Available in the project root:
- `FRONTEND_PORTAL_LAUNCHER.md` - Detailed setup guide
- `README.md` - Project overview
- `API_REFERENCE.md` - Backend API documentation
- `QUICKSTART.md` - Quick reference
- `DESIGN_GUIDE.md` - UI/UX guidelines

---

## 🎨 Portal Interface

The portal provides:
- **Dashboard** - Overview of your account
- **Products** - Browse & search catalog
- **Cart** - View & manage items
- **Orders** - Order history & tracking
- **Account** - Profile & settings
- **Notifications** - Real-time updates

---

## 🔐 Test Credentials

Once backend is running, use these to test:
```
Email: user@example.com
Password: password123
```

---

## ✨ Next Steps

1. **Keep frontend running** - Leave this terminal open
2. **Open browser** - Go to http://localhost:8080
3. **Start backend** - In a new terminal, run: `cd backend && npm start`
4. **Explore features** - Test the full portal experience
5. **Check logs** - Monitor both terminals for any issues

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Verify both servers are running
3. Check console logs (F12 in browser)
4. Review error messages in terminals
5. Restart the services

---

**Frontend Portal Ready! ✅**  
**Start Backend Next! ⏳**

Last Updated: January 16, 2026
