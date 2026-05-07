# MERN Stack Expense Tracker

A complete expense tracking application built with MongoDB, Express.js, React, and Node.js.

## Features

- 📊 **Dashboard**: Overview of total expenses, recent transactions, and category summaries
- ➕ **Add Expenses**: Easy form to add new expenses with validation
- 📋 **Expense List**: View all expenses with edit and delete functionality
- ✏️ **Edit Expenses**: Update existing expense details
- 📈 **Summary**: Analytics with category and monthly breakdowns
- 🎨 **Animations**: Smooth transitions and loading states
- 📱 **Responsive**: Works on desktop and mobile devices

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

### Frontend
- React 19
- Vite
- React Router DOM
- Axios
- Framer Motion

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=5000
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

### 3. MongoDB Atlas Setup

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Create a database user
4. Get your connection string
5. Replace `your_mongodb_atlas_connection_string` in the `.env` file

## API Endpoints

- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get single expense
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

## Project Structure

```
expense-tracker/
├── backend/
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenses.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navigation.jsx
    │   │   └── Navigation.css
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── AddExpense.jsx
    │   │   ├── ExpenseList.jsx
    │   │   ├── EditExpense.jsx
    │   │   └── Summary.jsx
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Usage

1. Start both backend and frontend servers
2. Open http://localhost:5173 in your browser
3. Navigate through the app using the navigation bar
4. Add your first expense using the "Add Expense" page
5. View your expenses in the "All Expenses" page
6. Check your spending summary in the "Summary" page

## License

MIT License