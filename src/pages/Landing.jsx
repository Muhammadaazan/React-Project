import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/Auth.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="auth-container landing-bg">
      <div className="auth-card landing-card">
        <div className="auth-header">
          <h1 className="logo" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>SHOPIO</h1>
          <h2 className="auth-title">Elevate Your Lifestyle</h2>
          <p className="auth-subtitle">Join our community of minimalist enthusiasts.</p>
        </div>

        <div className="landing-actions">
          <button className="auth-btn" onClick={() => navigate('/login')}>
            Login to Account
          </button>
          <button className="auth-btn secondary-auth-btn" onClick={() => navigate('/signup')}>
            Create New Account
          </button>
        </div>

        <div className="auth-footer" style={{ marginTop: '2rem' }}>
          <p>By continuing, you agree to our Terms & Conditions</p>
        </div>
      </div>
    </div>
  );
}

export default Landing;
