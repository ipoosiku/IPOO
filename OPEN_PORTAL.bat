@echo off
REM ============================================
REM  IPOO Customer Frontend Portal Launcher
REM  Opens http://localhost:3001
REM ============================================

setlocal enabledelayedexpansion

cls
echo.
echo ╔════════════════════════════════════════╗
echo ║  IPOO Customer Portal                  ║
echo ║  Starting Frontend Server...           ║
echo ╚════════════════════════════════════════╝
echo.

REM Set the path
set FRONTEND_PATH=c:\Users\admin\Downloads\IPOO_Complete\frontend

REM Check if frontend folder exists
if not exist "%FRONTEND_PATH%" (
    echo ❌ ERROR: Frontend folder not found!
    echo    Expected: %FRONTEND_PATH%
    pause
    exit /b 1
)

REM Check if index.html exists
if not exist "%FRONTEND_PATH%\index.html" (
    echo ❌ ERROR: index.html not found!
    echo    Expected: %FRONTEND_PATH%\index.html
    pause
    exit /b 1
)

echo ✓ Frontend folder verified
echo ✓ index.html found
echo.

REM Kill any existing processes on port 3001
echo Checking for processes on port 3001...
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":3001"') do (
    echo   Stopping process %%a...
    taskkill /f /pid %%a >nul 2>&1
)
echo ✓ Port 3001 cleared
echo.

REM Navigate to frontend directory
cd /d "%FRONTEND_PATH%"
if errorlevel 1 (
    echo ❌ ERROR: Could not navigate to frontend folder
    pause
    exit /b 1
)

echo ✓ Navigated to: %CD%
echo.

REM Start http-server
echo Starting http-server on port 3001...
echo.
echo ════════════════════════════════════════
echo   Server starting. Please wait...
echo ════════════════════════════════════════
echo.

REM Run http-server with output
npx http-server . -p 3001

echo.
echo ════════════════════════════════════════
echo Server stopped.
pause
