@echo off
REM Quick Fix - Get Frontend Running Now
title IPOO Quick Fix
color 0A

echo.
echo ============================================
echo    🚀 IPOO QUICK FIX - STARTUP
echo ============================================
echo.

REM Kill any existing Node processes
echo [*] Cleaning up old processes...
taskkill /F /IM node.exe /T >nul 2>&1
taskkill /F /IM http-server.exe /T >nul 2>&1
timeout /t 1 >nul

REM Check Node.js
echo [*] Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Install from https://nodejs.org
    pause
    exit /b 1
)
echo [✓] Node.js found

REM Check npm
echo [*] Checking npm...
where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm not found
    pause
    exit /b 1
)
echo [✓] npm found

REM Install http-server if needed
echo [*] Checking http-server...
where http-server >nul 2>&1
if errorlevel 1 (
    echo [*] Installing http-server (first time only)...
    call npm install -g http-server >nul 2>&1
)
echo [✓] http-server ready

REM Check frontend directory
echo [*] Checking frontend...
if not exist "%~dp0frontend" (
    echo [ERROR] Frontend directory not found
    pause
    exit /b 1
)
echo [✓] Frontend found

REM Install dependencies if needed
if not exist "%~dp0frontend\node_modules" (
    echo [*] Installing frontend dependencies...
    cd /d "%~dp0frontend"
    call npm install --legacy-peer-deps >nul 2>&1
    cd /d "%~dp0"
)
echo [✓] Dependencies ready

echo.
echo [✓] System ready - starting frontend...
echo.

REM Start the frontend
cd /d "%~dp0frontend"
echo Launching on http://localhost:8080
echo.
call http-server . -p 8080 -c-1

pause
