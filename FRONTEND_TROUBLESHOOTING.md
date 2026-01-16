# 🔧 IPOO Frontend - Diagnostic & Fix Guide

## ⚡ QUICK FIX CHECKLIST

### Step 1: Verify Server is Running
```bash
# Check if port 8080 is in use
netstat -ano | findstr "8080"

# You should see: TCP  0.0.0.0:8080 LISTENING

# If NOT running, start it:
cd c:\Users\admin\Downloads\IPOO_Complete
START_FRONTEND_SIMPLE.bat
```

### Step 2: Test Access
Open these in your browser:
- `http://localhost:8080` ← Should show IPOO portal
- `http://127.0.0.1:8080` ← Alternative localhost
- Check browser console for errors (F12)

### Step 3: Clear Cache & Restart
```powershell
# Kill all Node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Clear npm cache
npm cache clean --force

# Clear browser cache
# Press Ctrl+Shift+Delete in browser

# Restart server
cd c:\Users\admin\Downloads\IPOO_Complete
START_FRONTEND_SIMPLE.bat
```

---

## 🔍 DIAGNOSTIC TESTS

### Test 1: Port Availability
```powershell
# Check if port 8080 is free
netstat -ano | findstr "8080"

# If in use by another process:
# Note the PID and kill it:
taskkill /PID <PID> /F
```

### Test 2: Verify Files Exist
```powershell
cd c:\Users\admin\Downloads\IPOO_Complete\frontend

# Check critical files
if (Test-Path "index.html") { Write-Host "✓ index.html found" } else { Write-Host "✗ index.html MISSING" }
if (Test-Path "node_modules") { Write-Host "✓ node_modules found" } else { Write-Host "✗ node_modules MISSING" }
if (Test-Path "package.json") { Write-Host "✓ package.json found" } else { Write-Host "✗ package.json MISSING" }
if (Test-Path "App.js") { Write-Host "✓ App.js found" } else { Write-Host "✗ App.js MISSING" }
```

### Test 3: Check Dependencies
```bash
cd frontend
npm list --depth=0
```

### Test 4: HTTP Server Health
```bash
# Start with verbose output
http-server -p 8080 -c-1 -g

# You should see requests logged
```

---

## 🚨 COMMON ISSUES & FIXES

### Issue 1: "Cannot GET /"
**Problem:** Server running but no content served
**Solution:**
```bash
cd c:\Users\admin\Downloads\IPOO_Complete\frontend

# Verify index.html exists
dir index.html

# If missing, create it:
type nul > index.html
```

### Issue 2: "Port 8080 already in use"
**Problem:** Another process using the port
**Solution:**
```powershell
# Find the process
netstat -ano | findstr ":8080"

# Kill it (replace PID)
taskkill /PID <PID> /F

# Try different port if needed:
http-server -p 8081 -c-1
```

### Issue 3: CORS Errors in Console
**Problem:** Cross-origin request issues
**Solution:**
```bash
# Start with CORS enabled
http-server -p 8080 -c-1 --cors

# Or proxy to backend
http-server -p 8080 -c-1 -P http://localhost:5000
```

### Issue 4: "node_modules not found"
**Problem:** Dependencies not installed
**Solution:**
```bash
cd frontend

# Clean install
rm -r node_modules package-lock.json
npm install --legacy-peer-deps

# Verify
npm list --depth=0
```

### Issue 5: Dependencies Conflict
**Problem:** npm install fails with peer dependency errors
**Solution:**
```bash
cd frontend
npm install --legacy-peer-deps --force
```

---

## 🔨 COMPLETE FIX PROCEDURE

Run these commands in order:

```powershell
# 1. Stop everything
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# 2. Navigate to project
cd c:\Users\admin\Downloads\IPOO_Complete

# 3. Clean frontend directory
cd frontend
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue

# 4. Reinstall dependencies
npm cache clean --force
npm install --legacy-peer-deps

# 5. Verify files
dir index.html
dir App.js
dir package.json

# 6. Start server
http-server -p 8080 -c-1

# 7. Test
Start-Process http://localhost:8080
```

---

## ✅ VERIFICATION CHECKLIST

After applying fixes, verify:

- [ ] Terminal shows "Hit CTRL-C to stop the server"
- [ ] Terminal shows "Available on: http://127.0.0.1:8080"
- [ ] Browser opens to `http://localhost:8080`
- [ ] Page displays IPOO Portal UI
- [ ] No errors in browser console (F12)
- [ ] No errors in terminal output
- [ ] Can access multiple pages without errors

---

## 🌐 ADVANCED TROUBLESHOOTING

### Enable Verbose Logging
```bash
http-server -p 8080 -c-1 -g
```

### Check Network Connectivity
```powershell
# Test if server is responding
Invoke-WebRequest http://localhost:8080 -UseBasicParsing

# Should return 200 OK
```

### Monitor Real-time Activity
```bash
# Watch for access logs
http-server -p 8080 -c-1 | Select-String "GET|POST|ERROR"
```

### Test from Command Line
```powershell
# Download homepage
Invoke-WebRequest http://localhost:8080 -OutFile homepage.html

# Check if content received
Get-Content homepage.html | Select-Object -First 10
```

---

## 🔌 BACKEND INTEGRATION

If frontend loads but features don't work:

### 1. Start Backend
```bash
cd backend
npm install --legacy-peer-deps
npm start
```

### 2. Verify Backend Running
```bash
# Should show "Server running on http://localhost:5000"
# And "Connected to database..."
```

### 3. Test API Connection
```powershell
# From PowerShell
Invoke-WebRequest http://localhost:5000/api/health

# Should return 200 OK with status
```

### 4. Enable CORS in Frontend
```bash
# If API calls fail, restart with:
http-server -p 8080 -c-1 --cors
```

---

## 🎯 FINAL TEST PROTOCOL

1. **Verify Port 8080 is Free**
   ```bash
   netstat -ano | findstr "8080"
   ```
   Should show: NOTHING (port is free)

2. **Start Frontend**
   ```bash
   cd c:\Users\admin\Downloads\IPOO_Complete
   START_FRONTEND_SIMPLE.bat
   ```
   Should show: "Hit CTRL-C to stop the server"

3. **Open Browser**
   ```
   http://localhost:8080
   ```
   Should display: IPOO Portal with features

4. **Check Console**
   Press F12, check console tab
   Should show: No red errors

5. **Start Backend** (in new terminal)
   ```bash
   cd backend
   npm start
   ```
   Should show: "Server running on port 5000"

6. **Test Features**
   - Click navigation buttons
   - Try login (once backend is ready)
   - Browse products
   - Add to cart

---

## 📊 SERVER STATUS CHECK

Run this to see complete status:

```powershell
# Check Node processes
Get-Process node -ErrorAction SilentlyContinue | Format-Table Name, ProcessName, Id, CPU, Memory

# Check ports
netstat -ano | findstr ":8080\|:5000\|:3000"

# Check npm version
npm -v

# Check node version
node -v

# List global packages
npm list -g --depth=0
```

---

## 🚀 NUCLEAR OPTION (Full Reset)

If nothing works, do a complete reset:

```powershell
# 1. Kill all Node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# 2. Clear caches
npm cache clean --force
npm cache verify

# 3. Reinstall npm
npm install -g npm@latest

# 4. Clean uninstall http-server
npm uninstall -g http-server
npm install -g http-server

# 5. Reset frontend directory
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
Remove-Item -Recurse -Force node_modules .expo .expo-shared
Remove-Item package-lock.json

# 6. Fresh install
npm install --legacy-peer-deps

# 7. Restart
cd ..
START_FRONTEND_SIMPLE.bat
```

---

## 💡 PRO TIPS

### Tip 1: Use Different Port
If port 8080 is problematic:
```bash
http-server -p 3000 -c-1
# Then visit: http://localhost:3000
```

### Tip 2: Monitor Connections
```bash
# Watch real-time connections
netstat -ano -b | findstr "node\|http-server"
```

### Tip 3: Force Reload Browser
```
Ctrl+Shift+R  (Windows/Linux)
Cmd+Shift+R   (Mac)
```

### Tip 4: Check Available Ports
```powershell
# Find a free port
1..10000 | ForEach-Object {
    $socket = New-Object System.Net.Sockets.TcpClient
    $socket.ConnectAsync("127.0.0.1", $_) | Out-Null
    if (-not $socket.Connected) { Write-Host "Port $_ is FREE" }
}
```

---

## 📞 SUPPORT MATRIX

| Issue | Command | Expected Result |
|-------|---------|-----------------|
| Port in use | `netstat -ano \| findstr "8080"` | No output (port free) |
| Server not starting | `http-server -p 8080 -c-1` | "Hit CTRL-C to stop" |
| Browser can't connect | `Invoke-WebRequest http://localhost:8080` | HTTP 200 OK |
| Dependencies missing | `npm install --legacy-peer-deps` | "up to date" message |
| Node not found | `node -v` | Version number appears |

---

## ✨ SUCCESS INDICATORS

When everything is working:

✅ Terminal: "Starting up http-server, serving ./"  
✅ Terminal: "Available on: http://127.0.0.1:8080"  
✅ Terminal: No error messages  
✅ Browser: Shows IPOO Portal UI  
✅ Browser: No red errors in console  
✅ Backend: Running on port 5000 (separate terminal)  
✅ Features: Click buttons, navigate pages  

---

**Last Updated:** January 16, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Troubleshooting Guide

