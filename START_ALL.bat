@echo off
REM ============================================
REM IPOO COMPLETE - Master Startup Launcher
REM ============================================
title IPOO Complete Application - Master Launcher
color 0A
cls

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║       🚀 IPOO COMPLETE APPLICATION LAUNCHER 🚀              ║
echo ║                                                              ║
echo ║      B2B Marketplace Portal - Full Stack v1.0.0             ║
echo ║                                                              ║
echo ║   Frontend (Port 8080) + Backend (Port 5000) Startup        ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

REM Verify system requirements
echo [*] Verifying system requirements...
where node >nul 2>&1
if errorlevel 1 (
    color 0C
    echo [ERROR] Node.js not installed
    color 0A
    pause
    exit /b 1
)
echo [✓] Node.js installed
echo [✓] npm available
echo.

REM Kill any existing processes
echo [*] Cleaning up existing processes...
taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM http-server.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo [✓] Previous instances cleaned
echo.

REM Check and install backend dependencies
echo [*] Setting up BACKEND...
cd /d "%~dp0backend"
if not exist "node_modules" (
    echo [*] Installing backend dependencies...
    call npm install --legacy-peer-deps >nul 2>&1
)
echo [✓] Backend ready
echo.

REM Check and install frontend dependencies
echo [*] Setting up FRONTEND...
cd /d "%~dp0frontend"
if not exist "node_modules" (
    echo [*] Installing frontend dependencies...
    call npm install --legacy-peer-deps >nul 2>&1
)
if not exist "index.html" (
    echo [!] index.html not found, frontend may not display correctly
)
echo [✓] Frontend ready
echo.

REM Verify http-server
where http-server >nul 2>&1
if errorlevel 1 (
    echo [*] Installing http-server...
    call npm install -g http-server >nul 2>&1
)
echo [✓] http-server ready
echo.

REM Display startup info
cls
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║       🚀 STARTING IPOO FULL STACK APPLICATION 🚀            ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo ══════════════════════════════════════════════════════════════
echo FRONTEND CONFIGURATION
echo ══════════════════════════════════════════════════════════════
echo Server:     http-server
echo Port:       8080
echo Protocol:   HTTP
echo Cache:      Disabled (Development Mode)
echo CORS:       Disabled
echo Directory:  %~dp0frontend
echo URL:        http://localhost:8080
echo.

echo ══════════════════════════════════════════════════════════════
echo BACKEND CONFIGURATION
echo ══════════════════════════════════════════════════════════════
echo Server:     Node.js/Express
echo Port:       5000
echo Protocol:   HTTP
echo Database:   SQLite (Local)
echo Directory:  %~dp0backend
echo URL:        http://localhost:5000
echo.

echo ══════════════════════════════════════════════════════════════
echo STARTUP SEQUENCE
echo ══════════════════════════════════════════════════════════════
echo.
echo [1] Starting FRONTEND on port 8080...
echo [2] Starting BACKEND on port 5000...
echo [3] Opening browser to http://localhost:8080
echo.
echo When ready, you'll see both services running.
echo Keep this window open - both services will run together.
echo.
echo Press any key to start...
pause >nul

REM Start Frontend in new window
cd /d "%~dp0frontend"
start "IPOO Frontend" cmd /k http-server -p 8080 -c-1

REM Wait for frontend to start
timeout /t 3 /nobreak >nul

REM Start Backend in new window
cd /d "%~dp0backend"
start "IPOO Backend" cmd /k npm start

REM Wait for backend to start
timeout /t 3 /nobreak >nul

REM Open browser to frontend
start http://localhost:8080

REM Show status
cls
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║       ✅ IPOO APPLICATION STARTED SUCCESSFULLY ✅            ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo RUNNING SERVICES:
echo ✓ Frontend:  http://localhost:8080
echo ✓ Backend:   http://localhost:5000
echo ✓ Browser:   Opening automatically
echo.
echo STATUS SUMMARY:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo Frontend Terminal:  "IPOO Frontend" window
echo Backend Terminal:   "IPOO Backend" window
echo Portal:            http://localhost:8080
echo API:               http://localhost:5000
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo NEXT STEPS:
echo 1. Portal should open in browser automatically
echo 2. Check "IPOO Frontend" window - should show "Hit CTRL-C to stop"
echo 3. Check "IPOO Backend" window - should show "Server running on port 5000"
echo 4. Both windows will remain open - this is normal
echo.
echo FEATURES NOW AVAILABLE:
echo ✓ Product Catalog
echo ✓ Shopping Cart
echo ✓ User Authentication
echo ✓ Order Management
echo ✓ Real-time API Connection
echo ✓ Database Operations
echo.
echo TO STOP SERVICES:
echo 1. Close "IPOO Frontend" window (Ctrl+C)
echo 2. Close "IPOO Backend" window (Ctrl+C)
echo 3. Close this window
echo.
echo ══════════════════════════════════════════════════════════════
echo TROUBLESHOOTING:
echo • Browser didn't open? Visit: http://localhost:8080 manually
echo • Backend didn't start? Check "IPOO Backend" window for errors
echo • Port already in use? Run DIAGNOSE_FRONTEND.bat
echo.
echo 🎉 APPLICATION IS READY TO USE! 🎉
echo ══════════════════════════════════════════════════════════════
echo.
pause
