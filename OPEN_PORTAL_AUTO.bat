@echo off
REM ============================================
REM  IPOO Portal - Quick Launch
REM  Starts server + opens browser
REM ============================================

setlocal enabledelayedexpansion

cls
echo.
echo 🚀 IPOO Customer Portal
echo.

set FRONTEND=c:\Users\admin\Downloads\IPOO_Complete\frontend

REM Kill old processes
taskkill /f /im node.exe >nul 2>&1

REM Navigate and start
cd /d "%FRONTEND%"

echo Starting on http://localhost:3001
echo.

REM Start server in background
start "" npx http-server . -p 3001

REM Wait for server to start
timeout /t 2 /nobreak

REM Open browser
start http://localhost:3001

echo.
echo ✓ Portal opened in your browser!
echo ✓ Server running on http://localhost:3001
echo.
echo Press any key to close this window...
pause >nul
