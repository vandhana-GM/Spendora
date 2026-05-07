import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <motion.div 
      className="landing-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-section">
        <motion.div 
          className="hero-content"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h1 className="hero-title">
            💰 Expense Tracker
          </h1>
          <p className="hero-subtitle">
            Take control of your finances with our easy-to-use expense tracking app
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">📊</span>
              <span>Track Expenses</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📈</span>
              <span>View Analytics</span>
            </div>
            <div className="feature">
              <span className="feature-icon">💡</span>
              <span>Smart Insights</span>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary btn-large">
              Get Started Free
            </Link>
            <Link to="/login" className="btn btn-secondary btn-large">
              Sign In
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LandingPage;