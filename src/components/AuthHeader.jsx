import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Components.css';

function AuthHeader({ showBack = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    const fromPath = location.state?.from?.pathname;
    if (fromPath) {
      navigate(fromPath);
      return;
    }
    navigate(-1);
  };

  return (
    <header
      className="sticky-header"
      style={{
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        background: 'var(--white)',
        padding: '0.5rem 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {showBack && (
            <button
              className="back-btn"
              type="button"
              onClick={handleBack}
              style={{
                position: 'static',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--secondary-color)',
                fontSize: 'var(--fs-sm)',
                fontWeight: '700',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                transition: 'var(--transition)',
                padding: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              ← Back
            </button>
          )}

          <div
            className="brand-logo"
            onClick={() => navigate('/')}
            style={{
              cursor: 'pointer',
              fontSize: '1.85rem'
            }}
          >
            Shopio
          </div>
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              color: 'var(--text-light)',
              fontSize: 'var(--fs-xs)',
              fontWeight: '700',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              transition: 'var(--transition)',
            }}
          >
            Support
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              color: 'var(--text-light)',
              fontSize: 'var(--fs-xs)',
              fontWeight: '700',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              transition: 'var(--transition)',
            }}
          >
            Help
          </a>
        </div>
      </div>
    </header>
  );
}

export default AuthHeader;

