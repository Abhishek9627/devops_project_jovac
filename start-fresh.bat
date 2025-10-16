@echo off
echo 🧹 Cleaning up existing processes...
taskkill /IM node.exe /F >nul 2>&1
timeout /t 2 /nobreak >nul

echo 🚀 Starting MERN Todo Application...
echo.

echo 📡 Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0backend && npm start"

echo.
echo ⏳ Waiting 8 seconds for backend to start...
timeout /t 8 /nobreak >nul

echo 🎨 Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ✅ Both servers are starting!
echo.
echo 📱 Frontend: http://localhost:3000 (or next available port)
echo 📡 Backend: http://localhost:5002
echo 🗄️ MongoDB: http://localhost:27017
echo.
echo 🔐 Test Login:
echo    Email: john@example.com
echo    Password: password123
echo.
echo ⏹️  Close the command windows to stop the servers.
echo.
pause
