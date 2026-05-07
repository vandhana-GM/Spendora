import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/add', label: 'Add Expense', icon: '➕' },
    { path: '/expenses', label: 'All Expenses', icon: '📋' },
    { path: '/summary', label: 'Summary', icon: '📈' }
  ];

  return (
    <motion.nav 
      className="navigation"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        <Link to="/dashboard" className="nav-logo">
          💰 Expense Tracker
        </Link>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-user">
          <span className="user-name">Hi, {user?.name}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;