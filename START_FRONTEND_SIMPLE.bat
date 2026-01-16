@echo off
REM ============================================
REM IPOO Customer Frontend Portal - Quick Launcher
REM ============================================
title IPOO Frontend Portal
color 0A
cls

echo.
echo ╔═════════════════════════════════════════════════════════╗
echo ║                                                         ║
echo ║      🛍️  IPOO CUSTOMER FRONTEND PORTAL 🛍️              ║
echo ║                                                         ║
echo ║         B2B Marketplace Portal v1.0.0                  ║
echo ║                                                         ║
echo ╚═════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo [*] Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)
echo [OK] Node.js found

REM Check npm
echo [*] Checking npm...
where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm not found.
    pause
    exit /b 1
)
echo [OK] npm found

REM Navigate to the correct directory
echo [*] Setting up frontend directory...
cd /d "%~dp0"
if exist "frontend\node_modules" (
    echo [OK] Dependencies already installed
) else (
    echo [*] Installing dependencies...
    cd frontend
    call npm install --legacy-peer-deps
    if errorlevel 1 (
        echo [ERROR] Installation failed
        pause
        exit /b 1
    )
    cd ..
)

REM Check http-server
echo [*] Checking http-server...
where http-server >nul 2>&1
if errorlevel 1 (
    echo [*] Installing http-server globally...
    call npm install -g http-server
)
echo [OK] http-server ready

echo.
echo ════════════════════════════════════════════════════════
echo [*] STARTING FRONTEND PORTAL...
echo ════════════════════════════════════════════════════════
echo.
echo Server Configuration:
echo   Port: 8080
echo   Cache: Disabled
echo   Directory: %CD%\frontend
echo.
echo Access Portal:
echo   http://localhost:8080
echo.
echo Commands:
echo   Ctrl+C = Stop server
echo   Browser = Open portal
echo.
echo Next: Start backend in new terminal
echo   cd backend ^&^& npm start
echo.
echo ════════════════════════════════════════════════════════
echo.

REM Start the server
cd frontend
http-server -p 8080 -c-1

pause
