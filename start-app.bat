@echo off
echo 🚀 Starting MERN Todo Application...

echo 📡 Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak >nul

echo 🎨 Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo ✅ Both servers are starting...
echo 📱 Frontend: http://localhost:3001
echo 📡 Backend: http://localhost:5002
echo ⏹️  Close the command windows to stop servers

pause
