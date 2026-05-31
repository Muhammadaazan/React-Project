import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Components.css';

const HeaderSubnav = () => {
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/', redirect: false },
    { label: 'Shop', to: '/shop', redirect: false },
    { label: 'Best Sellers', to: '/best-sellers', redirect: false },
    { label: 'Blog', to: '/blog', redirect: false },
    { label: 'Contact Us', to: '/contact-us', redirect: false },
  ];

  return (
    <div className="header-subnav-wrapper">
      <div className="container header-subnav">
        <div className="header-subnav-left">{/* Logo removed as requested */}</div>

        <div className="header-subnav-center">
          <ul className="subnav-links">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.to}
                  className={`subnav-link ${location.pathname === link.to ? 'active' : ''}`}
                  style={link.redirect ? { cursor: 'pointer' } : {}}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="header-subnav-right">{/* Optional: Placeholder */}</div>
      </div>
    </div>
  );
};

export default HeaderSubnav;

