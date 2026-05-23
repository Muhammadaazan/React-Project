import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from './AuthHeader';
import AuthFooter from './AuthFooter';
import './Auth.css';

function AuthLanding() {
  const navigate = useNavigate();

  return (
    <div className="auth-page-wrapper">
      <AuthHeader />
      <div className="auth-container" style={{ minHeight: 'calc(100vh - 200px)' }}>
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div className="auth-header">
            <h2 className="auth-title">Get Started</h2>
            <p className="auth-subtitle">Join SHOPIO for a premium shopping experience</p>
          </div>

          <div className="auth-landing-actions" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
            <button className="btn-black" style={{ width: '100%' }} onClick={() => navigate('/login')}>
              Login to Account
            </button>
            <button className="btn-outline" style={{ width: '100%' }} onClick={() => navigate('/signup')}>
              Create New Account
            </button>
          </div>

          <div className="auth-footer" style={{ marginTop: '2.5rem' }}>
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)' }}>
              By continuing, you agree to SHOPIO's Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
      <AuthFooter />
    </div>
  );
}

export default AuthLanding;
