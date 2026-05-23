import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthHeader from './AuthHeader';
import AuthFooter from './AuthFooter';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const from = location.state?.from?.pathname || "/home";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    login({ name: 'User', email: 'user@example.com' });
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AuthHeader showBack={true} />
      <div className="auth-container" style={{ minHeight: 'calc(100vh - 200px)', flex: 1 }}>

        <div className="auth-card">
          <div className="auth-header">
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Login to your SHOPIO account</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                placeholder="name@example.com" 
                required 
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••" 
                required 
              />
            </div>

            <div className="form-options">
              <label className="checkbox-group">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" onClick={(e) => e.preventDefault()} className="forgot-link">Forgot password?</a>
            </div>

            <button type="submit" className="auth-btn">Login</button>
          </form>

          <div className="social-auth">
            <div className="divider">Or continue with</div>
            <div className="social-btns">
              <button className="social-btn">
                <span>Google</span>
              </button>
              <button className="social-btn">
                <span>Apple</span>
              </button>
            </div>
          </div>

          <div className="auth-footer">
            Don't have an account? 
            <button className="auth-footer-link" onClick={() => navigate('/signup')}>Sign Up</button>
          </div>
        </div>
      </div>

      <AuthFooter />
    </div>
  );
}

export default Login;

