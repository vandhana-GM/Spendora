import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { expenseAPI } from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const { isAuthenticated } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await expenseAPI.getAll();
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const recentExpenses = expenses.slice(0, 5);
  
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="loading">
        <motion.div
          className="spinner"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <motion.div
        className="dashboard welcome"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Welcome to Expense Tracker</h1>
        <p>Track your expenses easily and manage your budget.</p>
        <div className="welcome-actions">
          <Link to="/add" className="btn btn-primary">Add Expense</Link>
          <Link to="/signup" className="btn btn-secondary">Sign Up</Link>
          <Link to="/login" className="btn btn-link">Login</Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <motion.div 
          className="stat-card total"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Expenses</h3>
            <p className="stat-value">${totalExpenses.toFixed(2)}</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card count"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Count</h3>
            <p className="stat-value">{expenses.length}</p>
          </div>
        </motion.div>
      </div>

      <div className="dashboard-content">
        <motion.div 
          className="recent-expenses"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <h2>Recent Expenses</h2>
          {recentExpenses.length > 0 ? (
            <div className="expense-list">
              {recentExpenses.map((expense, index) => (
                <motion.div 
                  key={expense._id} 
                  className="expense-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="expense-info">
                    <h4>{expense.title}</h4>
                    <p>{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                  </div>
                  <div className="expense-amount">${expense.amount.toFixed(2)}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="no-data">No expenses yet. Start by adding your first expense!</p>
          )}
        </motion.div>

        <motion.div 
          className="category-summary"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <h2>Category Summary</h2>
          {Object.keys(categoryTotals).length > 0 ? (
            <div className="category-list">
              {Object.entries(categoryTotals).map(([category, amount], index) => (
                <motion.div 
                  key={category} 
                  className="category-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="category-info">
                    <span className="category-name">{category}</span>
                    <span className="category-amount">${amount.toFixed(2)}</span>
                  </div>
                  <div className="category-bar">
                    <motion.div 
                      className="category-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(amount / totalExpenses) * 100}%` }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="no-data">No category data available.</p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;