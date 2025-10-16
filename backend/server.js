require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
// MONGO_URI=mongodb://localhost:27017/tododb;

const app = express();
app.use(cors());
app.use(express.json());
// MongoDB connection (optional for development)
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tododb";
console.log("Mongo URI:", MONGO_URI);

let isMongoConnected = false;

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB Connected");
  isMongoConnected = true;
})
.catch(err => {
  console.warn("⚠️ MongoDB connection failed - running in demo mode");
  console.warn("To use MongoDB, install and start MongoDB locally or set MONGO_URI environment variable");
  isMongoConnected = false;
});

// Schemas + Models
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const TodoSchema = new mongoose.Schema({
  text: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  completed: { type: Boolean, default: false }
});

const User = mongoose.model("User", UserSchema);
const Todo = mongoose.model("Todo", TodoSchema);

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// In-memory storage for demo mode
let demoTodos = [
  { id: 1, text: "Learn React", _id: "1" },
  { id: 2, text: "Build MERN App", _id: "2" }
];

// Authentication Routes
app.post("/api/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (isMongoConnected) {
      // Check if user already exists
      const existingUser = await User.findOne({ $or: [{ email }, { username }] });
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
      }

      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Create user
      const user = new User({
        username,
        email,
        password: hashedPassword
      });

      await user.save();

      // Generate JWT
      const token = jwt.sign(
        { userId: user._id, username: user.username },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.status(201).json({
        message: 'User created successfully',
        token,
        user: { id: user._id, username: user.username, email: user.email }
      });
    } else {
      res.status(503).json({ error: 'Database not available' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (isMongoConnected) {
      // Find user
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT
      const token = jwt.sign(
        { userId: user._id, username: user.username },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        user: { id: user._id, username: user.username, email: user.email }
      });
    } else {
      res.status(503).json({ error: 'Database not available' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Protected Routes
app.get("/api/todos", authenticateToken, async (req, res) => {
  if (isMongoConnected) {
    try {
      const todos = await Todo.find({ userId: req.user.userId });
      res.json(todos);
    } catch (err) {
      res.status(500).json({ error: "Database error" });
    }
  } else {
    // Demo mode - return empty array for authenticated users
    res.json([]);
  }
});

app.post("/api/todos", authenticateToken, async (req, res) => {
  if (isMongoConnected) {
    try {
      const todo = new Todo({ 
        text: req.body.text,
        userId: req.user.userId,
        completed: req.body.completed || false
      });
      await todo.save();
      res.json(todo);
    } catch (err) {
      res.status(500).json({ error: "Database error" });
    }
  } else {
    res.status(503).json({ error: 'Database not available' });
  }
});

app.delete("/api/todos/:id", authenticateToken, async (req, res) => {
  if (isMongoConnected) {
    try {
      const todo = await Todo.findOneAndDelete({ 
        _id: req.params.id, 
        userId: req.user.userId 
      });
      if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
      }
      res.json({ message: "Deleted" });
    } catch (err) {
      res.status(500).json({ error: "Database error" });
    }
  } else {
    res.status(503).json({ error: 'Database not available' });
  }
});

// Update todo completion status
app.put("/api/todos/:id", authenticateToken, async (req, res) => {
  if (isMongoConnected) {
    try {
      const todo = await Todo.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.userId },
        { completed: req.body.completed },
        { new: true }
      );
      if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
      }
      res.json(todo);
    } catch (err) {
      res.status(500).json({ error: "Database error" });
    }
  } else {
    res.status(503).json({ error: 'Database not available' });
  }
});

// Start server
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));

