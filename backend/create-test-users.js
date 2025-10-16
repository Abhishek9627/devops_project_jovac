require('dotenv').config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/tododb";

// User Schema
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const User = mongoose.model("User", UserSchema);

// Test users data
const testUsers = [
  {
    username: "john_doe",
    email: "john@example.com",
    password: "password123"
  },
  {
    username: "jane_smith",
    email: "jane@example.com", 
    password: "password123"
  },
  {
    username: "mike_wilson",
    email: "mike@example.com",
    password: "password123"
  },
  {
    username: "sarah_jones",
    email: "sarah@example.com",
    password: "password123"
  }
];

async function createTestUsers() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log("✅ Connected to MongoDB");

    // Clear existing users (optional - comment out if you want to keep existing users)
    await User.deleteMany({});
    console.log("🗑️ Cleared existing users");

    // Create test users
    for (const userData of testUsers) {
      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

      // Create user
      const user = new User({
        username: userData.username,
        email: userData.email,
        password: hashedPassword
      });

      await user.save();
      console.log(`✅ Created user: ${userData.username} (${userData.email})`);
    }

    console.log("\n🎉 Test users created successfully!");
    console.log("\n📋 Test User Credentials:");
    console.log("=" * 40);
    testUsers.forEach(user => {
      console.log(`Username: ${user.username}`);
      console.log(`Email: ${user.email}`);
      console.log(`Password: ${user.password}`);
      console.log("-" * 20);
    });

  } catch (error) {
    console.error("❌ Error creating test users:", error);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
}

// Run the script
createTestUsers();
