# PowerShell script to start both servers
Write-Host "🚀 Starting MERN Todo Application..." -ForegroundColor Green
Write-Host ""

# Get the current script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start Backend
Write-Host "📡 Starting Backend Server..." -ForegroundColor Blue
$BackendPath = Join-Path $ScriptDir "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$BackendPath'; npm start"

# Wait for backend to start
Write-Host "⏳ Waiting 5 seconds for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start Frontend
Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Cyan
$FrontendPath = Join-Path $ScriptDir "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$FrontendPath'; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend will be available at: http://localhost:3000 (or next available port)" -ForegroundColor White
Write-Host "📡 Backend will be available at: http://localhost:5002" -ForegroundColor White
Write-Host ""
Write-Host "🔧 If you see port conflicts, the servers will automatically find the next available port." -ForegroundColor Yellow
Write-Host ""
Write-Host "⏹️  Close the PowerShell windows to stop the servers." -ForegroundColor Red
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
