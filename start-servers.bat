@echo off
echo 🚀 Starting MERN Todo Application...
echo.

echo 📡 Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0backend && npm start"

echo.
echo ⏳ Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo 🎨 Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ✅ Both servers are starting!
echo.
echo 📱 Frontend will be available at: http://localhost:3000 (or next available port)
echo 📡 Backend will be available at: http://localhost:5002
echo.
echo 🔧 If you see port conflicts, the servers will automatically find the next available port.
echo.
echo ⏹️  Close the command windows to stop the servers.
echo.
pause
