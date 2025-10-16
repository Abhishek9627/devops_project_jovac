# MongoDB Setup Instructions

## Option 1: MongoDB Atlas (Cloud - EASIEST) ⭐

### Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/atlas
2. Click "Try Free"
3. Create an account (email + password)

### Step 2: Create Free Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select any cloud provider (AWS/Google Cloud/Azure)
4. Choose a region close to you
5. Click "Create"

### Step 3: Set Up Database User
1. Go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Username: `todouser`
4. Password: `todopass123`
5. Select "Read and write to any database"
6. Click "Add User"

### Step 4: Allow Network Access
1. Go to "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Step 5: Get Connection String
1. Go back to "Database" (left sidebar)
2. Click "Connect"
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with `todopass123`
6. Replace `<dbname>` with `tododb`

### Step 6: Update .env File
Replace the MONGO_URI in your .env file with your actual connection string.

## Option 2: Local MongoDB Installation

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Select: Windows, msi package
3. Click Download

### Step 2: Install MongoDB
1. Run the downloaded .msi file
2. Choose "Complete" installation
3. Install MongoDB Compass (GUI tool)
4. Complete installation

### Step 3: Start MongoDB Service
After installation, run these commands in PowerShell as Administrator:

```powershell
# Start MongoDB service
net start MongoDB

# Or if that doesn't work:
sc start MongoDB
```

### Step 4: Update .env File
For local MongoDB, use:
```
MONGO_URI=mongodb://localhost:27017/tododb
```

## Test Your Setup

After completing either option:

1. Make sure you're in the backend directory:
```powershell
cd "Devops_and_cloud_computing_project/backend"
```

2. Start the server:
```powershell
npm run dev
```

3. You should see: "✅ MongoDB Connected"

## Troubleshooting

### If MongoDB Atlas doesn't connect:
- Check username/password in connection string
- Make sure IP is whitelisted (0.0.0.0/0)
- Verify the cluster is running

### If Local MongoDB doesn't start:
- Run PowerShell as Administrator
- Check if MongoDB service exists: `sc query MongoDB`
- Try: `net start MongoDB`

### Current Status:
- Backend: Running on port 5001
- Frontend: Running on port 5173
- Database: Demo mode (in-memory) until MongoDB is connected
