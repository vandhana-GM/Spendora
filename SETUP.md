# Quick Setup Guide

## Before You Start

1. **Update MongoDB Connection**:
   - Open `backend/.env`
   - Replace `your-username:your-password@cluster0.mongodb.net` with your actual MongoDB Atlas credentials
   - Example: `mongodb+srv://john:mypassword123@cluster0.abc123.mongodb.net/expense-tracker?retryWrites=true&w=majority`

## Running the Application

### Option 1: Use the Startup Script (Recommended)
1. Double-click `start.bat`
2. This will open two command windows - one for backend, one for frontend
3. Wait for both servers to start
4. Open http://localhost:5173 in your browser

### Option 2: Manual Start
1. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend** (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

3. Open http://localhost:5173 in your browser

## MongoDB Atlas Setup

1. Go to https://cloud.mongodb.com/
2. Create a free account
3. Create a new cluster (free tier)
4. Create a database user:
   - Go to Database Access
   - Add New Database User
   - Choose password authentication
   - Remember the username and password
5. Get connection string:
   - Go to Database → Connect
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your actual password
6. Update the `.env` file in the backend folder

## Troubleshooting

- **Port 5000 already in use**: Change PORT in `backend/.env` to 5001
- **Port 5173 already in use**: The frontend will automatically use the next available port
- **MongoDB connection error**: Double-check your connection string and network access settings
- **Dependencies issues**: Run `npm install --legacy-peer-deps` in the frontend folder

## Features to Test

1. **Dashboard**: View total expenses and recent transactions
2. **Add Expense**: Create new expenses with different categories
3. **All Expenses**: View, edit, and delete expenses
4. **Summary**: See category and monthly breakdowns

Enjoy your expense tracker! 🎉