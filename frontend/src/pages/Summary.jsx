import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { expenseAPI } from '../utils/api';
import './Summary.css';

const Summary = () => {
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

  // Calculate category totals
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  // Calculate monthly totals
  const monthlyTotals = expenses.reduce((acc, expense) => {
    const month = new Date(expense.date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
    acc[month] = (acc[month] || 0) + expense.amount;
    return acc;
  }, {});

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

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

  return (
    <motion.div 
      className="summary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Expense Summary</h1>

      {expenses.length === 0 ? (
        <motion.div 
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-icon">📊</div>
          <h2>No data to summarize</h2>
          <p>Add some expenses to see your spending summary!</p>
        </motion.div>
      ) : (
        <>
          {/* Total Overview */}
          <motion.div 
            className="total-overview"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
          >
            <div className="overview-card">
              <div className="overview-icon">💰</div>
              <div className="overview-content">
                <h2>Total Expenses</h2>
                <p className="total-amount">${totalAmount.toFixed(2)}</p>
                <span className="total-count">{expenses.length} transactions</span>
              </div>
            </div>
          </motion.div>

          <div className="summary-grid">
            {/* Category Breakdown */}
            <motion.div 
              className="summary-section"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
            >
              <h2>Expenses by Category</h2>
              <div className="category-breakdown">
                {Object.entries(categoryTotals)
                  .sort(([,a], [,b]) => b - a)
                  .map(([category, amount], index) => {
                    const percentage = ((amount / totalAmount) * 100).toFixed(1);
                    return (
                      <motion.div 
                        key={category} 
                        className="category-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <div className="category-header">
                          <span className={`category-badge ${category.toLowerCase()}`}>
                            {category}
                          </span>
                          <div className="category-stats">
                            <span className="category-amount">${amount.toFixed(2)}</span>
                            <span className="category-percentage">{percentage}%</span>
                          </div>
                        </div>
                        <div className="category-bar">
                          <motion.div 
                            className="category-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.div>

            {/* Monthly Breakdown */}
            <motion.div 
              className="summary-section"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
            >
              <h2>Monthly Expenses</h2>
              <div className="monthly-breakdown">
                {Object.entries(monthlyTotals)
                  .sort(([a], [b]) => new Date(a) - new Date(b))
                  .map(([month, amount], index) => (
                    <motion.div 
                      key={month} 
                      className="monthly-item"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <div className="monthly-header">
                        <span className="month-name">{month}</span>
                        <span className="month-amount">${amount.toFixed(2)}</span>
                      </div>
                      <div className="monthly-bar">
                        <motion.div 
                          className="monthly-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${(amount / Math.max(...Object.values(monthlyTotals))) * 100}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                        />
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Stats */}
          <motion.div 
            className="quick-stats"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          >
            <h2>Quick Statistics</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">${(totalAmount / expenses.length).toFixed(2)}</div>
                <div className="stat-label">Average per Transaction</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">${Math.max(...expenses.map(e => e.amount)).toFixed(2)}</div>
                <div className="stat-label">Highest Expense</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">${Math.min(...expenses.map(e => e.amount)).toFixed(2)}</div>
                <div className="stat-label">Lowest Expense</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{Object.keys(categoryTotals).length}</div>
                <div className="stat-label">Categories Used</div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
};

export default Summary;