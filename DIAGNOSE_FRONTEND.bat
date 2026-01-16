@echo off
REM IPOO Frontend - Automated Diagnostic & Fix Tool
title IPOO Frontend Diagnostic Tool
color 0B
cls

echo.
echo ╔═════════════════════════════════════════════════════════════╗
echo ║                                                             ║
echo ║    🔧 IPOO FRONTEND DIAGNOSTIC & FIX TOOL 🔧               ║
echo ║                                                             ║
echo ║         Automated Troubleshooting System v1.0               ║
echo ║                                                             ║
echo ╚═════════════════════════════════════════════════════════════╝
echo.

REM Color codes
REM 0A = Black bg, Green text (success)
REM 0C = Black bg, Red text (error)
REM 0E = Black bg, Yellow text (warning)

echo [*] Starting diagnostic tests...
echo.

REM TEST 1: Check Node.js
echo ─────────────────────────────────────────────────────────
echo TEST 1: Node.js Installation
echo ─────────────────────────────────────────────────────────
where node >nul 2>&1
if errorlevel 1 (
    color 0C
    echo [✗] FAIL: Node.js not found!
    color 0B
    echo    Solution: Install Node.js from https://nodejs.org
    goto :fix_node
) else (
    color 0A
    echo [✓] PASS: Node.js found
    color 0B
    for /f "tokens=*" %%i in ('node -v 2^>nul') do set NODE_VERSION=%%i
    echo    Version: %NODE_VERSION%
)
echo.

REM TEST 2: Check npm
echo ─────────────────────────────────────────────────────────
echo TEST 2: npm Installation
echo ─────────────────────────────────────────────────────────
where npm >nul 2>&1
if errorlevel 1 (
    color 0C
    echo [✗] FAIL: npm not found!
    color 0B
    goto :fix_npm
) else (
    color 0A
    echo [✓] PASS: npm found
    color 0B
    for /f "tokens=*" %%i in ('npm -v 2^>nul') do set NPM_VERSION=%%i
    echo    Version: %NPM_VERSION%
)
echo.

REM TEST 3: Check Frontend Directory
echo ─────────────────────────────────────────────────────────
echo TEST 3: Frontend Directory
echo ─────────────────────────────────────────────────────────
if exist "%~dp0frontend" (
    color 0A
    echo [✓] PASS: Frontend directory found
    color 0B
    echo    Path: %~dp0frontend
) else (
    color 0C
    echo [✗] FAIL: Frontend directory not found!
    color 0B
    echo    Expected: %~dp0frontend
    goto :fix_directory
)
echo.

REM TEST 4: Check Critical Files
echo ─────────────────────────────────────────────────────────
echo TEST 4: Critical Files
echo ─────────────────────────────────────────────────────────
cd /d "%~dp0frontend"

if exist "index.html" (
    color 0A
    echo [✓] index.html found
    color 0B
) else (
    color 0C
    echo [✗] index.html MISSING
    color 0B
)

if exist "package.json" (
    color 0A
    echo [✓] package.json found
    color 0B
) else (
    color 0C
    echo [✗] package.json MISSING
    color 0B
)

if exist "App.js" (
    color 0A
    echo [✓] App.js found
    color 0B
) else (
    color 0E
    echo [!] App.js not found (optional for static server)
    color 0B
)
echo.

REM TEST 5: Check Dependencies
echo ─────────────────────────────────────────────────────────
echo TEST 5: Dependencies
echo ─────────────────────────────────────────────────────────
if exist "node_modules" (
    color 0A
    echo [✓] node_modules found
    color 0B
) else (
    color 0C
    echo [✗] FAIL: node_modules not found
    color 0B
    echo    Installing dependencies...
    call npm install --legacy-peer-deps
)
echo.

REM TEST 6: Check Port 8080
echo ─────────────────────────────────────────────────────────
echo TEST 6: Port 8080 Availability
echo ─────────────────────────────────────────────────────────
netstat -ano | findstr ":8080" >nul 2>&1
if errorlevel 1 (
    color 0A
    echo [✓] PASS: Port 8080 is available
    color 0B
) else (
    color 0C
    echo [!] WARNING: Port 8080 is in use
    color 0B
    netstat -ano | findstr ":8080"
    echo.
    echo    Killing existing process...
    taskkill /F /IM node.exe >nul 2>&1
    taskkill /F /IM http-server.exe >nul 2>&1
)
echo.

REM TEST 7: Check http-server
echo ─────────────────────────────────────────────────────────
echo TEST 7: http-server Installation
echo ─────────────────────────────────────────────────────────
where http-server >nul 2>&1
if errorlevel 1 (
    color 0E
    echo [!] http-server not found globally
    color 0B
    echo    Installing globally...
    call npm install -g http-server
) else (
    color 0A
    echo [✓] PASS: http-server found
    color 0B
)
echo.

REM Summary
echo ═════════════════════════════════════════════════════════════
color 0A
echo [✓] DIAGNOSTIC COMPLETE
color 0B
echo ═════════════════════════════════════════════════════════════
echo.
echo Ready to start server. Press any key to continue...
pause >nul
cls

REM Start the server
echo ═════════════════════════════════════════════════════════════
echo [*] STARTING FRONTEND PORTAL
echo ═════════════════════════════════════════════════════════════
echo.
echo Server Configuration:
echo   ✓ Port: 8080
echo   ✓ Cache: Disabled
echo   ✓ CORS: Disabled
echo   ✓ Directory: %CD%
echo.
echo Access Portal:
echo   ✓ http://localhost:8080
echo   ✓ http://127.0.0.1:8080
echo.
echo Commands:
echo   • Ctrl+C = Stop server
echo   • Browser = Open portal
echo.
echo ═════════════════════════════════════════════════════════════
echo.

http-server -p 8080 -c-1

goto :end

:fix_node
echo.
echo ACTION REQUIRED: Install Node.js
echo 1. Download from https://nodejs.org (LTS recommended)
echo 2. Run the installer
echo 3. Restart terminal
echo 4. Run this tool again
pause
exit /b 1

:fix_npm
echo.
echo ACTION REQUIRED: Reinstall npm
echo   npm install -g npm@latest
pause
exit /b 1

:fix_directory
echo.
echo ACTION REQUIRED: Frontend directory not found
echo   Expected: %~dp0frontend
echo   Make sure you're running this from the project root
pause
exit /b 1

:end
pause
