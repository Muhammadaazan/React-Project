import React from 'react';

function AuthFooter() {
  const handleStubClick = (e) => e.preventDefault();
  return (
    <footer style={{
      background: 'var(--white)',
      borderTop: '1px solid rgba(0,0,0,0.05)',
      padding: '3rem 0',
      marginTop: 'auto'
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-sm)', fontWeight: '500' }}>
          &copy; 2026 SHOPIO. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', marginTop: '1.5rem' }}>
          <a href="#" onClick={handleStubClick} style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: 'var(--fs-xs)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Privacy Policy</a>
          <a href="#" onClick={handleStubClick} style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: 'var(--fs-xs)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Terms of Service</a>
          <a href="#" onClick={handleStubClick} style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: 'var(--fs-xs)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default AuthFooter;
