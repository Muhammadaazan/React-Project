import React from 'react';

const sectionHeaderStyle = {
  textAlign: 'center',
  marginBottom: 'var(--space-lg)',
  marginTop: 'var(--space-xl)'
};

const titleStyle = {
  fontSize: '2rem',
  fontWeight: '800',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '1px'
};

const subtitleStyle = {
  color: 'var(--text-muted)',
  fontSize: '1rem',
  fontWeight: '400'
};

function SectionHeader({ title, subtitle }) {
  return (
    <div style={sectionHeaderStyle} className="container">
      <h2 style={titleStyle}>{title}</h2>
      {subtitle && <p style={subtitleStyle}>{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;
