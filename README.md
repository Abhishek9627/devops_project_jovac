# 🚀 MERN Todo Application

A full-stack Todo application built with MongoDB, Express.js, React, and Node.js, featuring user authentication and secure API endpoints.

## ✨ Features

- 🔐 **User Authentication** - Register, login, and secure sessions
- 📝 **Todo Management** - Add, complete, and delete todos
- 👤 **User-Specific Data** - Each user has their own private todo list
- 🔒 **Secure API** - JWT token authentication with bcrypt password hashing
- 📱 **Responsive Design** - Beautiful UI with Tailwind CSS
- 🔄 **Real-time Updates** - Instant UI updates with hot reload

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

### Frontend
- React 19 with Vite
- Axios for API calls
- Tailwind CSS for styling
- Local storage for token management

## 🚀 Quick Start

### Option 1: Single Command (Recommended)
```bash
cd Devops_and_cloud_computing_project
npm run dev
```

### Option 2: Windows Batch File
```bash
# Double-click start-app.bat or run in terminal
start-app.bat
```

### Option 3: PowerShell Script
```powershell
# Run in PowerShell
.\start-app.ps1
```

### Option 4: Manual (Separate Terminals)
```bash
# Terminal 1 - Backend
cd Devops_and_cloud_computing_project/backend
npm start

# Terminal 2 - Frontend  
cd Devops_and_cloud_computing_project/frontend
npm run dev
```

## 🌐 Access Your Application

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:5002

## 👥 Test Users

| Username | Email | Password |
|----------|-------|----------|
| john_doe | john@example.com | password123 |
| jane_smith | jane@example.com | password123 |
| mike_wilson | mike@example.com | password123 |
| sarah_jones | sarah@example.com | password123 |

## 📋 Available Scripts

### Root Level
```bash
npm run dev          # Start both frontend and backend
npm run server       # Start only backend
npm run client       # Start only frontend
npm run install-all  # Install dependencies for all projects
npm run build        # Build frontend for production
npm start           # Start backend in production mode
```

### Backend
```bash
npm start           # Start backend server
npm run dev         # Start backend in development mode
```

### Frontend
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Run ESLint
```

## 🔧 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user

### Todos (Protected - Requires JWT token)
- `GET /api/todos` - Get user's todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo completion status
- `DELETE /api/todos/:id` - Delete todo

## 🗄️ Database

The application uses MongoDB. Make sure MongoDB is running locally or update the `MONGO_URI` in the backend `.env` file.

Default connection: `mongodb://localhost:27017/tododb`

## 🔒 Environment Variables

Create a `.env` file in the backend directory:

```env
MONGO_URI=mongodb://localhost:27017/tododb
JWT_SECRET=your-secret-key-change-in-production
PORT=5002
CORS_ORIGIN=http://localhost:3001
```

## 🐳 Docker Support

The project includes Dockerfiles for both frontend and backend. See individual Dockerfiles for containerization options.

## 📱 Usage

1. **Register** a new account or **login** with test credentials
2. **Add todos** by typing in the input field and clicking "Add"
3. **Mark complete** by clicking the circle button (○ → ✓)
4. **Delete todos** by clicking the ❌ button
5. **Logout** to switch users and see different todo lists

## 🔧 Development

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- npm or yarn

### Setup
```bash
# Clone and navigate to project
cd Devops_and_cloud_computing_project

# Install all dependencies
npm run install-all

# Start both servers
npm run dev
```

## 📄 License

MIT License - feel free to use this project for learning and development!

---

**Happy Coding! 🎉**