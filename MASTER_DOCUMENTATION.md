# 📚 IPOO Master Documentation Index

## 🚀 Getting Started

### Quick Start
1. **[QUICK_LAUNCH.md](QUICK_LAUNCH.md)** - Start frontend in 30 seconds
2. **[STARTUP_GUIDE.md](STARTUP_GUIDE.md)** - Complete setup walkthrough
3. **[FRONTEND_PORTAL_LAUNCHER.md](FRONTEND_PORTAL_LAUNCHER.md)** - Detailed frontend guide

### Launching the Application
```bash
# Option 1: Start everything (Recommended)
START_ALL.bat

# Option 2: Start frontend only
START_FRONTEND_SIMPLE.bat

# Option 3: Automatic diagnostics
DIAGNOSE_FRONTEND.bat
```

---

## 🔧 Troubleshooting & Fixes

### If Something Breaks
1. **[POWER_FIX_PROMPT.md](POWER_FIX_PROMPT.md)** - Power commands to fix any issue
2. **[FRONTEND_TROUBLESHOOTING.md](FRONTEND_TROUBLESHOOTING.md)** - Complete troubleshooting guide

### Common Commands
```bash
# Fix everything
DIAGNOSE_FRONTEND.bat

# Clean restart
GET-PROCESS node | STOP-PROCESS -FORCE
npm cache clean --force
npm install --legacy-peer-deps
START_ALL.bat
```

---

## 📖 Documentation Files

### Setup & Configuration
- **FRONTEND_PORTAL_LAUNCHER.md** - How to launch portal
- **STARTUP_GUIDE.md** - Step-by-step startup
- **QUICK_LAUNCH.md** - Quick reference
- **DEPLOYMENT_GUIDE.md** - Production deployment

### Integration & APIs
- **API_INTEGRATION_GUIDE.md** - Frontend-backend integration
- **API_REFERENCE.md** - Complete API documentation
- **QUICKSTART.md** - Quick reference guide

### Development
- **TESTING_GUIDE.md** - Testing procedures
- **DESIGN_GUIDE.md** - UI/UX guidelines
- **README.md** - Project overview

---

## 🎯 What You Can Do Right Now

### Scenario 1: Start Fresh
```bash
START_ALL.bat
```
This will:
- ✅ Start frontend on port 8080
- ✅ Start backend on port 5000
- ✅ Open browser automatically
- ✅ Show real-time logs

### Scenario 2: Fix Issues
```bash
DIAGNOSE_FRONTEND.bat
```
This will:
- ✅ Check all dependencies
- ✅ Verify ports are free
- ✅ Test file integrity
- ✅ Fix and restart

### Scenario 3: Deploy to Production
See **DEPLOYMENT_GUIDE.md** for:
- Local production setup
- Cloud deployment (AWS, Azure, GCP)
- Docker containerization
- CI/CD pipelines

---

## 📋 Service Architecture

### Frontend (Port 8080)
```
Components → State → API Service → Backend
    ↓
  User Interface
    ↓
HTTP Server (http-server)
```

### Backend (Port 5000)
```
Routes → Controllers → Services → Database
    ↓
JSON API Responses
    ↓
Frontend Consumer
```

### Communication
```
Frontend (8080)
     ↓ HTTP/JSON
Backend (5000)
     ↓ SQL
Database (SQLite)
```

---

## 🔗 Key URLs (When Running)

| Service | URL | Status |
|---------|-----|--------|
| **Frontend Portal** | http://localhost:8080 | HTTP Server |
| **Backend API** | http://localhost:5000/api | Express.js |
| **API Health** | http://localhost:5000/api/health | Health Check |
| **API Docs** | http://localhost:5000/api/docs | Swagger |

---

## 📁 Project Structure

```
IPOO_Complete/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/
│   │   └── theme/
│   ├── App.js
│   ├── index.html
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   └── services/
│   ├── database/
│   ├── server.js
│   └── package.json
├── START_ALL.bat              ← Run this first!
├── START_FRONTEND_SIMPLE.bat
├── DIAGNOSE_FRONTEND.bat
└── Documentation files...
```

---

## ⚡ Quick Commands Reference

### Start Services
```bash
# Start everything
START_ALL.bat

# Start frontend only
START_FRONTEND_SIMPLE.bat

# Start backend manually
cd backend && npm start

# Manual frontend
cd frontend && http-server -p 8080 -c-1
```

### Stop Services
```bash
# In any running terminal
Ctrl+C

# Kill all node processes
taskkill /F /IM node.exe
```

### Reset Everything
```bash
# Cleanup and reinstall
Get-Process node | Stop-Process -Force
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
npm cache clean --force
Remove-Item node_modules, package-lock.json
npm install --legacy-peer-deps
START_ALL.bat
```

### Check Status
```powershell
# Check if services running
netstat -ano | findstr "8080\|5000"

# Check node processes
Get-Process node

# Test frontend
Invoke-WebRequest http://localhost:8080

# Test backend
Invoke-WebRequest http://localhost:5000/api/health
```

---

## 🔐 Default Credentials (For Testing)

```
Admin:
  Email: admin@ipoo.com
  Password: admin123

Customer:
  Email: customer@ipoo.com
  Password: customer123

Test Account:
  Email: test@example.com
  Password: test123
```

---

## 📊 System Requirements

### Minimum
- Node.js v14+
- npm v6+
- 2GB RAM
- 500MB disk space
- Windows/Mac/Linux

### Recommended
- Node.js v18+
- npm v9+
- 4GB RAM
- 2GB disk space
- Fast internet for initial setup

---

## 🎓 Learning Resources

### For Frontend Development
- Explore `frontend/src/` to understand structure
- Check `API_INTEGRATION_GUIDE.md` for API usage
- See `DESIGN_GUIDE.md` for UI patterns

### For Backend Development
- Explore `backend/src/` for API implementation
- Check `API_REFERENCE.md` for endpoint details
- See `database/schema.sql` for data structure

### For Testing
- Read `TESTING_GUIDE.md` for test procedures
- Check `backend/tests/` for test examples
- See `frontend/src/__tests__/` for component tests

### For Deployment
- Read `DEPLOYMENT_GUIDE.md` for all options
- Check cloud provider documentation
- See `docker/` for containerization

---

## 🆘 Help & Support

### If Frontend Won't Load
1. Open `POWER_FIX_PROMPT.md`
2. Copy "Fastest Fix" command
3. Paste into PowerShell
4. Visit `http://localhost:8080`

### If Backend Won't Start
1. Run `DIAGNOSE_FRONTEND.bat`
2. Check "IPOO Backend" window for errors
3. Review `backend/` logs
4. See `DEPLOYMENT_GUIDE.md` troubleshooting

### If API Won't Connect
1. Verify both services running
2. Check `API_INTEGRATION_GUIDE.md`
3. Review browser console (F12)
4. Check backend logs for errors

### If Database Issues
1. Stop all services
2. Delete `backend/data/` folder
3. Run `npm run migrate && npm run seed`
4. Restart `START_ALL.bat`

---

## ✅ Success Indicators

When working correctly, you'll see:

✅ **Frontend (8080)**
- Professional UI with shopping cart icon
- Blue/purple gradient background
- Feature list and status indicators
- Interactive buttons

✅ **Backend (5000)**
- Console shows "Server running on port 5000"
- "Connected to database..." message
- No error messages

✅ **Browser**
- Portal opens automatically
- No red errors in console (F12)
- Can click buttons
- Responsive design works

✅ **Integration**
- Login feature works
- Products load from API
- Add to cart functions
- Orders can be placed

---

## 🚀 Next Steps

### Step 1: Launch
```bash
START_ALL.bat
```

### Step 2: Verify
- Frontend loads at http://localhost:8080
- Backend shows status messages
- Browser displays portal

### Step 3: Test
- Click navigation buttons
- Try adding products to cart
- Test login (use test credentials)

### Step 4: Explore
- Check API endpoints in Postman
- Review code in IDE
- Run test suite (see TESTING_GUIDE.md)

### Step 5: Deploy
- Follow DEPLOYMENT_GUIDE.md
- Choose cloud platform
- Configure environment
- Go live!

---

## 📞 Support Matrix

| Issue | File | Command |
|-------|------|---------|
| Frontend won't start | POWER_FIX_PROMPT.md | See "Nuclear Reset" |
| Port conflicts | DIAGNOSE_FRONTEND.bat | Run diagnostic |
| Dependencies fail | README.md | npm install --legacy-peer-deps |
| Need API help | API_INTEGRATION_GUIDE.md | Review endpoints |
| Deployment help | DEPLOYMENT_GUIDE.md | Choose platform |
| Testing help | TESTING_GUIDE.md | See test examples |

---

## 🎉 You're All Set!

Your IPOO application is ready to:
- 🌐 Serve customers
- 📦 Manage products
- 🛒 Handle shopping
- 💳 Process orders
- 📊 Track analytics

**Start now:** `START_ALL.bat`

---

**Last Updated:** January 16, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

