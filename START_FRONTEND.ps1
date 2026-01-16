# IPOO Customer Frontend Portal - PowerShell Launcher
# Usage: .\START_FRONTEND.ps1

$ErrorActionPreference = "Stop"

# Color configuration
$colors = @{
    Success = "Green"
    Error   = "Red"
    Warning = "Yellow"
    Info    = "Cyan"
}

# Clear screen
Clear-Host

# Header
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor $colors.Info
Write-Host "" 
Write-Host "    🛍️  IPOO CUSTOMER FRONTEND PORTAL LAUNCHER 🛍️" -ForegroundColor Cyan -BackgroundColor Black
Write-Host ""
Write-Host "         B2B Marketplace Portal v1.0.0" -ForegroundColor White
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor $colors.Info
Write-Host ""

# Check Node.js
Write-Host "[*] Checking system requirements..." -ForegroundColor $colors.Info
try {
    $nodeVersion = node -v
    Write-Host "[✓] Node.js is installed ($nodeVersion)" -ForegroundColor $colors.Success
} catch {
    Write-Host "[ERROR] Node.js is not installed. Please install Node.js first." -ForegroundColor $colors.Error
    Read-Host "Press Enter to exit"
    exit 1
}

# Check npm
try {
    $npmVersion = npm -v
    Write-Host "[✓] npm is installed ($npmVersion)" -ForegroundColor $colors.Success
} catch {
    Write-Host "[ERROR] npm is not installed." -ForegroundColor $colors.Error
    Read-Host "Press Enter to exit"
    exit 1
}

# Navigate to frontend
$frontendPath = Join-Path $PSScriptRoot "frontend"
if (-not (Test-Path $frontendPath)) {
    Write-Host "[ERROR] Frontend directory not found at: $frontendPath" -ForegroundColor $colors.Error
    Write-Host "[INFO] Please run this script from the project root directory." -ForegroundColor $colors.Warning
    Read-Host "Press Enter to exit"
    exit 1
}

Set-Location $frontendPath
Write-Host "[✓] Frontend directory found: $frontendPath" -ForegroundColor $colors.Success

# Check dependencies
if (-not (Test-Path "node_modules")) {
    Write-Host ""
    Write-Host "[*] Installing dependencies (this may take a moment)..." -ForegroundColor $colors.Info
    Write-Host ""
    npm install --legacy-peer-deps
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] Failed to install dependencies" -ForegroundColor $colors.Error
        Read-Host "Press Enter to exit"
        exit 1
    }
    Write-Host "[✓] Dependencies installed successfully" -ForegroundColor $colors.Success
} else {
    Write-Host "[✓] Dependencies verified" -ForegroundColor $colors.Success
}

# Check http-server
Write-Host "[*] Checking for http-server..." -ForegroundColor $colors.Info
try {
    http-server --version | Out-Null
    Write-Host "[✓] http-server is available" -ForegroundColor $colors.Success
} catch {
    Write-Host "[*] Installing http-server globally..." -ForegroundColor $colors.Info
    npm install -g http-server
}

# Display startup information
Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor $colors.Info
Write-Host "[*] Starting Frontend Portal Server..." -ForegroundColor $colors.Info
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor $colors.Info
Write-Host ""

Write-Host "📊 Server Configuration:" -ForegroundColor Cyan
Write-Host "   • Port: 8080" -ForegroundColor White
Write-Host "   • Cache: Disabled (Development Mode)" -ForegroundColor White
Write-Host "   • CORS: Disabled" -ForegroundColor White
Write-Host "   • Directory: $((Get-Location).Path)" -ForegroundColor White
Write-Host ""

Write-Host "🌐 Access Portal at:" -ForegroundColor Green
Write-Host "   ✓ http://localhost:8080" -ForegroundColor White
Write-Host "   ✓ http://127.0.0.1:8080" -ForegroundColor White
Write-Host ""

Write-Host "📋 Available Commands:" -ForegroundColor Yellow
Write-Host "   • Press Ctrl+C to stop the server" -ForegroundColor White
Write-Host "   • Check browser for portal interface" -ForegroundColor White
Write-Host ""

Write-Host "🔌 Next Step:" -ForegroundColor Magenta
Write-Host "   • Open a NEW terminal window" -ForegroundColor White
Write-Host "   • Navigate to backend folder" -ForegroundColor White
Write-Host "   • Run: npm install && npm start" -ForegroundColor White
Write-Host ""

Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor $colors.Info
Write-Host ""

# Start the server
Write-Host "Starting http-server on port 8080..." -ForegroundColor $colors.Info
http-server -p 8080 -c-1

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[ERROR] Failed to start http-server" -ForegroundColor $colors.Error
    Read-Host "Press Enter to exit"
    exit 1
}
