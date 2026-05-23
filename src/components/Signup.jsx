import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthHeader from './AuthHeader';
import AuthFooter from './AuthFooter';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || "/home";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate signup/login
    login({ name: 'New User', email: 'newuser@example.com' });
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AuthHeader showBack={true} />
      <div className="auth-container" style={{ minHeight: 'calc(100vh - 200px)', flex: 1 }}>

        <div className="auth-card">
          <div className="auth-header">
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Join the SHOPIO community</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="John Doe" 
                required 
              />
            </div>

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
                placeholder="Min. 8 characters" 
                required 
              />
            </div>

            <label className="checkbox-group" style={{ fontSize: 'var(--fs-xs)' }}>
              <input type="checkbox" required /> I agree to the Terms of Service and Privacy Policy
            </label>

            <button type="submit" className="auth-btn">Create Account</button>
          </form>

          <div className="social-auth">
            <div className="divider">Or sign up with</div>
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
            Already have an account? 
            <button className="auth-footer-link" onClick={() => navigate('/login')}>Login</button>
          </div>
        </div>
      </div>

      <AuthFooter />
    </div>
  );
}

export default Signup;
