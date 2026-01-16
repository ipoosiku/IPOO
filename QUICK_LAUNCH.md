# 🚀 IPOO Customer Frontend Portal - Quick Launch Guide

## ⚡ ONE-COMMAND STARTUP

Choose your preferred method:

### Option 1: Batch File (Windows)
```bash
START_FRONTEND.bat
```
Just double-click the file or run:
```bash
cd c:\Users\admin\Downloads\IPOO_Complete
START_FRONTEND.bat
```

### Option 2: PowerShell (Advanced)
```powershell
.\START_FRONTEND.ps1
```

### Option 3: Direct Command (Manual)
```bash
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
http-server -p 8080 -c-1
```

---

## 🎯 What Happens When You Launch

✅ Verifies Node.js and npm are installed  
✅ Navigates to frontend directory  
✅ Installs dependencies if needed  
✅ Checks for http-server availability  
✅ Starts the HTTP server on port 8080  
✅ Displays server status and access URLs  

---

## 🌐 Access Your Portal

Once launched, open your browser and visit:

**Primary:** `http://localhost:8080`  
**Alternative:** `http://127.0.0.1:8080`  
**Network:** `http://[YOUR-IP]:8080`

---

## 📋 Portal Features Ready

### Frontend Interface (Ready Now)
- 🎨 Professional portal dashboard
- 📊 Status indicators
- 🔗 Navigation system
- ✨ Feature showcase
- 📚 Documentation links
- 🎯 Next steps guide

### Backend Features (Start Backend Server)
- 🔌 Product API integration
- 🔐 User authentication
- 🛒 Shopping cart operations
- 📦 Order processing
- 💳 Payment handling
- 👤 Account management

---

## 🔧 Starting the Backend (In New Terminal)

Once frontend is running, start the backend:

```bash
cd c:\Users\admin\Downloads\IPOO_Complete\backend
npm install --legacy-peer-deps
npm start
```

Backend will run on: `http://localhost:5000`

---

## 📊 System Requirements

- ✅ Node.js (v14+)
- ✅ npm (v6+)
- ✅ Windows PowerShell or Command Prompt
- ✅ 2GB RAM minimum
- ✅ 500MB disk space

---

## 🎮 Interactive Controls

### During Server Execution
- **Ctrl+C** - Stop the server
- **Close Terminal** - Shutdown server
- **Browser Refresh** - Reload portal
- **Open DevTools** - F12 in browser

### Port Management
- **Port 8080** - Frontend portal
- **Port 5000** - Backend API (start separately)
- **Port 3000** - Alternative backend port

---

## 🆘 Troubleshooting

### Port 8080 Already in Use
```powershell
# Find process using port 8080
netstat -ano | findstr "8080"

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Restart on different port
http-server -p 8081 -c-1
```

### Dependencies Not Installing
```bash
cd frontend
npm cache clean --force
rm -r node_modules package-lock.json
npm install --legacy-peer-deps
```

### Node/npm Not Found
1. Install Node.js from https://nodejs.org
2. Restart your terminal
3. Verify: `node -v` and `npm -v`
4. Run the launcher again

### Server Won't Start
```bash
# Clear all node processes
taskkill /F /IM node.exe

# Clear npm cache
npm cache clean --force

# Reinstall http-server
npm install -g http-server

# Try again
START_FRONTEND.bat
```

---

## 📝 Scripts Available

### Windows Batch
`START_FRONTEND.bat` - Simple GUI launcher for Windows

### PowerShell
`START_FRONTEND.ps1` - Advanced launcher with colored output

### Manual Command
```bash
http-server -p 8080 -c-1
```

---

## 🔐 Default Test Credentials

Once backend is running:
```
Email: user@example.com
Password: password123
```

---

## 📚 Documentation Files

Available in project root:
- **FRONTEND_PORTAL_LAUNCHER.md** - Comprehensive setup guide
- **STARTUP_GUIDE.md** - Step-by-step instructions
- **README.md** - Project overview
- **API_REFERENCE.md** - Backend API docs
- **QUICKSTART.md** - Quick reference

---

## 🚀 Quick Reference

| Task | Command |
|------|---------|
| **Start Frontend** | `START_FRONTEND.bat` |
| **Start Frontend (PS)** | `.\START_FRONTEND.ps1` |
| **Manual Start** | `http-server -p 8080 -c-1` |
| **Start Backend** | `cd backend && npm start` |
| **View Portal** | `http://localhost:8080` |
| **View API** | `http://localhost:5000/api/docs` |
| **Stop Server** | `Ctrl+C` in terminal |

---

## ✨ Portal Highlights

### Interactive Dashboard
- Real-time status updates
- Feature overview
- Quick action buttons
- Documentation links

### Responsive Design
- Works on desktop
- Mobile-friendly layout
- Touch-optimized
- Cross-browser compatible

### Professional UI
- Modern gradient design
- Smooth animations
- Clear status indicators
- Intuitive navigation

---

## 🎯 Next Steps

1. **Run launcher** - Double-click `START_FRONTEND.bat` or run PowerShell script
2. **Wait for startup** - Server will initialize (takes 3-5 seconds)
3. **Open browser** - Visit `http://localhost:8080`
4. **Explore portal** - Check out the interactive interface
5. **Start backend** - In new terminal, run backend startup
6. **Test features** - Once connected, test all functionality

---

## 📞 Support Commands

```bash
# Check Node version
node -v

# Check npm version
npm -v

# Check Node packages
npm list -g --depth=0

# View http-server help
http-server --help

# Clear npm cache
npm cache clean --force

# Uninstall http-server
npm uninstall -g http-server

# Reinstall http-server
npm install -g http-server
```

---

## 🎉 You're Ready!

Your IPOO Customer Frontend Portal is completely set up and ready to launch!

**Choose one and run:**
```
START_FRONTEND.bat
OR
.\START_FRONTEND.ps1
OR
http-server -p 8080 -c-1
```

**Then visit:** `http://localhost:8080`

---

**Version:** 1.0.0  
**Last Updated:** January 16, 2026  
**Status:** ✅ Production Ready

