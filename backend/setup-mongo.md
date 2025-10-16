# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/atlas
2. Click "Try Free" and create an account
3. Choose the free tier (M0)

### Step 2: Create a Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select a cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region close to you
5. Click "Create"

### Step 3: Set Up Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Create a username and password (remember these!)
4. Select "Read and write to any database"
5. Click "Add User"

### Step 4: Set Up Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 5: Get Your Connection String
1. Go back to "Database" in the left sidebar
2. Click "Connect"
3. Choose "Connect your application"
4. Copy the connection string

### Step 6: Update .env File
Replace the MONGO_URI in your .env file with your actual connection string:
```
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER_URL/tododb?retryWrites=true&w=majority
```

## Option 2: Local MongoDB Installation

### Windows Installation:
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Run the installer and follow the setup wizard
3. Install MongoDB Compass (GUI tool) if prompted
4. Start MongoDB service

### Start MongoDB Service:
```powershell
# Start MongoDB service
net start MongoDB

# Or if using MongoDB as a Windows service
sc start MongoDB
```

### Update .env File for Local MongoDB:
```
MONGO_URI=mongodb://localhost:27017/tododb
```

## Test Your Setup

After setting up either option, run:
```bash
npm run dev
```

You should see: "✅ MongoDB Connected" in the console.

## Troubleshooting

### If MongoDB Atlas connection fails:
- Check your username and password
- Make sure your IP is whitelisted
- Verify the connection string format

### If Local MongoDB connection fails:
- Make sure MongoDB service is running
- Check if port 27017 is available
- Verify MongoDB is installed correctly
