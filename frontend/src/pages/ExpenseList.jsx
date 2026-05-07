import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { expenseAPI } from '../utils/api';
import './ExpenseList.css';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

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

  const handleDelete = async (id) => {
    try {
      await expenseAPI.delete(id);
      setExpenses(expenses.filter(expense => expense._id !== id));
      setDeleteId(null);
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
  };

  const cancelDelete = () => {
    setDeleteId(null);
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
      className="expense-list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="list-header">
        <h1>All Expenses</h1>
        <Link to="/add" className="add-btn">
          <span>➕</span> Add New Expense
        </Link>
      </div>

      {expenses.length === 0 ? (
        <motion.div 
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-icon">📝</div>
          <h2>No expenses yet</h2>
          <p>Start tracking your expenses by adding your first one!</p>
          <Link to="/add" className="cta-btn">Add Your First Expense</Link>
        </motion.div>
      ) : (
        <div className="expenses-grid">
          <AnimatePresence>
            {expenses.map((expense, index) => (
              <motion.div
                key={expense._id}
                className="expense-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1 }}
                layout
              >
                <div className="expense-header">
                  <h3>{expense.title}</h3>
                  <div className="expense-amount">${expense.amount.toFixed(2)}</div>
                </div>
                
                <div className="expense-details">
                  <div className="expense-category">
                    <span className={`category-badge ${expense.category.toLowerCase()}`}>
                      {expense.category}
                    </span>
                  </div>
                  <div className="expense-date">
                    {new Date(expense.date).toLocaleDateString()}
                  </div>
                </div>

                {expense.notes && (
                  <div className="expense-notes">
                    <p>{expense.notes}</p>
                  </div>
                )}

                <div className="expense-actions">
                  <Link 
                    to={`/edit/${expense._id}`} 
                    className="edit-btn"
                  >
                    ✏️ Edit
                  </Link>
                  <button 
                    onClick={() => confirmDelete(expense._id)}
                    className="delete-btn"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteId && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cancelDelete}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Confirm Delete</h3>
              <p>Are you sure you want to delete this expense? This action cannot be undone.</p>
              <div className="modal-actions">
                <button onClick={cancelDelete} className="cancel-btn">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteId)} className="confirm-delete-btn">
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ExpenseList;