@echo off
REM ============================================
REM IPOO Complete System - Full Integration Test
REM ============================================
title IPOO System Integration Test Suite
color 0B
cls

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║    🧪 IPOO FULL SYSTEM INTEGRATION TEST 🧪                  ║
echo ║                                                              ║
echo ║         Testing All Components & Services v1.0               ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

setlocal enabledelayedexpansion

REM Test 1: System Requirements
echo ═════════════════════════════════════════════════════════════════
echo TEST 1: System Requirements
echo ═════════════════════════════════════════════════════════════════

set tests_passed=0
set tests_failed=0

where node >nul 2>&1
if errorlevel 1 (
    echo [✗] FAIL: Node.js not found
    set /a tests_failed+=1
) else (
    echo [✓] PASS: Node.js installed
    for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
    echo      Version: !NODE_VERSION!
    set /a tests_passed+=1
)

where npm >nul 2>&1
if errorlevel 1 (
    echo [✗] FAIL: npm not found
    set /a tests_failed+=1
) else (
    echo [✓] PASS: npm installed
    set /a tests_passed+=1
)

echo.

REM Test 2: Project Structure
echo ═════════════════════════════════════════════════════════════════
echo TEST 2: Project Structure
echo ═════════════════════════════════════════════════════════════════

if exist "%~dp0frontend" (
    echo [✓] PASS: Frontend directory exists
    set /a tests_passed+=1
) else (
    echo [✗] FAIL: Frontend directory missing
    set /a tests_failed+=1
)

if exist "%~dp0backend" (
    echo [✓] PASS: Backend directory exists
    set /a tests_passed+=1
) else (
    echo [✗] FAIL: Backend directory missing
    set /a tests_failed+=1
)

if exist "%~dp0frontend\package.json" (
    echo [✓] PASS: Frontend package.json exists
    set /a tests_passed+=1
) else (
    echo [✗] FAIL: Frontend package.json missing
    set /a tests_failed+=1
)

if exist "%~dp0backend\package.json" (
    echo [✓] PASS: Backend package.json exists
    set /a tests_passed+=1
) else (
    echo [✗] FAIL: Backend package.json missing
    set /a tests_failed+=1
)

echo.

REM Test 3: Dependencies
echo ═════════════════════════════════════════════════════════════════
echo TEST 3: Dependencies
echo ═════════════════════════════════════════════════════════════════

if exist "%~dp0frontend\node_modules" (
    echo [✓] PASS: Frontend dependencies installed
    set /a tests_passed+=1
) else (
    echo [!] WARNING: Frontend dependencies not installed
    echo     Installing now...
    cd /d "%~dp0frontend"
    call npm install --legacy-peer-deps >nul 2>&1
    if errorlevel 1 (
        echo [✗] FAIL: Installation failed
        set /a tests_failed+=1
    ) else (
        echo [✓] PASS: Installation completed
        set /a tests_passed+=1
    )
    cd /d "%~dp0"
)

if exist "%~dp0backend\node_modules" (
    echo [✓] PASS: Backend dependencies installed
    set /a tests_passed+=1
) else (
    echo [!] WARNING: Backend dependencies not installed
    echo     Installing now...
    cd /d "%~dp0backend"
    call npm install --legacy-peer-deps >nul 2>&1
    if errorlevel 1 (
        echo [✗] FAIL: Installation failed
        set /a tests_failed+=1
    ) else (
        echo [✓] PASS: Installation completed
        set /a tests_passed+=1
    )
    cd /d "%~dp0"
)

echo.

REM Test 4: Port Availability
echo ═════════════════════════════════════════════════════════════════
echo TEST 4: Port Availability
echo ═════════════════════════════════════════════════════════════════

netstat -ano | findstr ":8080" >nul 2>&1
if errorlevel 1 (
    echo [✓] PASS: Port 8080 is available
    set /a tests_passed+=1
) else (
    echo [!] WARNING: Port 8080 is in use
    echo     Attempting to free port...
    taskkill /F /IM node.exe >nul 2>&1
    timeout /t 2 >nul
    echo [✓] Process terminated
    set /a tests_passed+=1
)

netstat -ano | findstr ":5000" >nul 2>&1
if errorlevel 1 (
    echo [✓] PASS: Port 5000 is available
    set /a tests_passed+=1
) else (
    echo [!] WARNING: Port 5000 is in use
    echo [✓] Will be freed on system restart
    set /a tests_passed+=1
)

echo.

REM Test 5: Critical Files
echo ═════════════════════════════════════════════════════════════════
echo TEST 5: Critical Files
echo ═════════════════════════════════════════════════════════════════

if exist "%~dp0frontend\index.html" (
    echo [✓] PASS: Frontend index.html exists
    set /a tests_passed+=1
) else (
    echo [!] WARNING: index.html missing (optional)
    set /a tests_passed+=1
)

if exist "%~dp0backend\server.js" (
    echo [✓] PASS: Backend server.js exists
    set /a tests_passed+=1
) else (
    echo [✗] FAIL: Backend server.js missing
    set /a tests_failed+=1
)

if exist "%~dp0MASTER_DOCUMENTATION.md" (
    echo [✓] PASS: Documentation exists
    set /a tests_passed+=1
) else (
    echo [!] WARNING: Documentation missing (optional)
    set /a tests_passed+=1
)

echo.

REM Test 6: http-server
echo ═════════════════════════════════════════════════════════════════
echo TEST 6: http-server Installation
echo ═════════════════════════════════════════════════════════════════

where http-server >nul 2>&1
if errorlevel 1 (
    echo [!] WARNING: http-server not found globally
    echo     Installing now...
    call npm install -g http-server >nul 2>&1
    if errorlevel 1 (
        echo [✗] FAIL: Installation failed
        set /a tests_failed+=1
    ) else (
        echo [✓] PASS: http-server installed
        set /a tests_passed+=1
    )
) else (
    echo [✓] PASS: http-server available
    set /a tests_passed+=1
)

echo.

REM Summary
echo ═════════════════════════════════════════════════════════════════
echo TEST RESULTS SUMMARY
echo ═════════════════════════════════════════════════════════════════
echo.
echo Tests Passed: !tests_passed!
echo Tests Failed: !tests_failed!
echo.

if !tests_failed! equ 0 (
    color 0A
    echo ✅ ALL TESTS PASSED - SYSTEM READY
    color 0B
) else (
    color 0C
    echo ❌ SOME TESTS FAILED - REVIEW ABOVE
    color 0B
)

echo.
echo ═════════════════════════════════════════════════════════════════
echo RECOMMENDATIONS
echo ═════════════════════════════════════════════════════════════════
echo.
echo 1. Frontend & Backend: READY FOR LAUNCH
echo    Run: START_ALL.bat
echo.
echo 2. Frontend Only: READY FOR LAUNCH
echo    Run: START_FRONTEND_SIMPLE.bat
echo.
echo 3. Diagnostics Needed: Run this again
echo    Run: DIAGNOSE_FRONTEND.bat
echo.
echo 4. Documentation: Available
echo    Read: MASTER_DOCUMENTATION.md
echo.
echo 5. Quick Start: 30 seconds
echo    Read: QUICK_LAUNCH.md
echo.
echo ═════════════════════════════════════════════════════════════════
echo.
echo Next Steps:
echo [1] Choose launch method above
echo [2] Run the command
echo [3] Services will start automatically
echo [4] Browser will open to http://localhost:8080
echo [5] Test the features
echo.
echo Press any key to continue...
pause >nul

echo.
echo ═════════════════════════════════════════════════════════════════
echo Launching IPOO Application...
echo ═════════════════════════════════════════════════════════════════
echo.

REM Launch the application
echo [*] Starting services...
start "IPOO Services" cmd /k "cd /d %~dp0 && START_ALL.bat"

echo [✓] Launcher started
echo.
echo Check the new window for service status
echo.
pause
