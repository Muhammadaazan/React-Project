import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Components.css';

const HeaderSubnav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Home', to: '/', redirect: false },
    { label: 'Shop', to: '/shop', redirect: true },
    { label: 'Men', to: '#', redirect: true },
    { label: 'Women', to: '#', redirect: true },
    { label: 'Kids', to: '#', redirect: true },
    { label: 'Best Sellers', to: '#', redirect: true },
    { label: 'New Arrivals', to: '#', redirect: true },
    { label: 'Deals', to: '#', redirect: true },
    { label: 'Blog', to: '#', redirect: true },
    { label: 'Contact Us', to: '#', redirect: true },
  ];

  const goLoginFromHere = () => {
    navigate('/login', { state: { from: { pathname: location.pathname } } });
  };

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
                  onClick={(e) => {
                    if (link.redirect) {
                      e.preventDefault();
                      goLoginFromHere();
                    }
                  }}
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

