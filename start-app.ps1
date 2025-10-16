# PowerShell script to start both frontend and backend
Write-Host "🚀 Starting MERN Todo Application..." -ForegroundColor Green

# Function to start backend
function Start-Backend {
    Write-Host "📡 Starting Backend Server..." -ForegroundColor Blue
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm start"
}

# Function to start frontend
function Start-Frontend {
    Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Yellow
    Start-Sleep -Seconds 3  # Wait for backend to start
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev"
}

# Start both servers
Start-Backend
Start-Frontend

Write-Host "✅ Both servers are starting..." -ForegroundColor Green
Write-Host "📱 Frontend: http://localhost:3001" -ForegroundColor Cyan
Write-Host "📡 Backend: http://localhost:5002" -ForegroundColor Cyan
Write-Host "⏹️  Press Ctrl+C to stop all servers" -ForegroundColor Red
