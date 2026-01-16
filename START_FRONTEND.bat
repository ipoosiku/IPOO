@echo off
REM ============================================
REM IPOO Customer Frontend Portal - Launcher
REM ============================================
title IPOO Frontend Portal
color 0A
cls

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🛍️  IPOO CUSTOMER FRONTEND PORTAL LAUNCHER 🛍️           ║
echo ║                                                           ║
echo ║              B2B Marketplace Portal v1.0.0               ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo [*] Checking system requirements...
node -v >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)
echo [✓] Node.js is installed
npm -v >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed.
    pause
    exit /b 1
)
echo [✓] npm is installed

REM Navigate to frontend directory
cd /d "%~dp0\frontend" >nul 2>&1
if errorlevel 1 (
    echo.
    echo [ERROR] Frontend directory not found!
    echo Current location: %CD%
    echo Expected: %~dp0\frontend
    echo [INFO] Please run this script from the project root directory.
    pause
    exit /b 1
)
echo [✓] Frontend directory found: %CD%

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules" (
    echo.
    echo [*] Installing dependencies (this may take a moment)...
    echo.
    call npm install --legacy-peer-deps
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo [✓] Dependencies installed successfully
)
echo [✓] Dependencies verified

REM Check if http-server is installed globally
echo [*] Checking for http-server...
http-server --version >nul 2>&1
if errorlevel 1 (
    echo [*] Installing http-server globally...
    call npm install -g http-server
)
echo [✓] http-server ready

echo.
echo ════════════════════════════════════════════════════════════
echo [*] Starting Frontend Portal Server...
echo ════════════════════════════════════════════════════════════
echo.
echo 📊 Server Configuration:
echo    • Port: 8080
echo    • Cache: Disabled (Development Mode)
echo    • CORS: Disabled
echo    • Directory: %CD%
echo.
echo 🌐 Access Portal at:
echo    • http://localhost:8080
echo    • http://127.0.0.1:8080
echo.
echo 📋 Available Commands:
echo    • Press Ctrl+C to stop the server
echo    • Check browser for portal interface
echo.
echo 🔌 Next Step:
echo    • Open a NEW terminal window
echo    • Navigate to backend folder
echo    • Run: npm install && npm start
echo.
echo ════════════════════════════════════════════════════════════
echo.

REM Start the HTTP server
http-server -p 8080 -c-1

REM If server exits
if errorlevel 1 (
    echo.
    echo [ERROR] Failed to start http-server
    pause
    exit /b 1
)

pause
