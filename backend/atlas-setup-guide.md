# MongoDB Atlas Setup Guide - Step by Step

## Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/atlas
2. Click "Try Free"
3. Fill in your details:
   - Email: Your email address
   - Password: Create a strong password
   - Account name: Your name or company name
4. Click "Create Account"

## Step 2: Create Free Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select a cloud provider:
   - AWS (recommended)
   - Google Cloud
   - Azure
4. Choose a region close to you
5. Click "Create"

## Step 3: Set Up Database User
1. Go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Fill in:
   - Username: `todouser`
   - Password: `todopass123`
   - Authentication Method: Password
   - Built-in Role: "Read and write to any database"
4. Click "Add User"

## Step 4: Allow Network Access
1. Go to "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

## Step 5: Get Connection String
1. Go back to "Database" (left sidebar)
2. Click "Connect"
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with `todopass123`
6. Replace `<dbname>` with `tododb`

## Step 6: Update Your .env File
Replace the MONGO_URI in your .env file with your actual connection string.

Example:
```
MONGO_URI=mongodb+srv://todouser:todopass123@cluster0.abc123.mongodb.net/tododb?retryWrites=true&w=majority
```

## Step 7: Test Connection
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
- If connection fails, check:
  - Username and password are correct
  - IP is whitelisted (0.0.0.0/0)
  - Cluster is running
  - Connection string format is correct
