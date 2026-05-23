import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingCart, Menu } from 'lucide-react';

import './Components.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const goLoginFromHere = () => {
    navigate('/login', { state: { from: { pathname: location.pathname } } });
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <div className="container navbar-main">
          <div className="navbar-left">
            <Link to="/" className="brand-logo">
              Shopio
            </Link>
          </div>

          <div className="navbar-center">
            <div className="search-container">
              <input type="text" placeholder="Search for products, brands and more..." />
              <button className="search-btn" onClick={goLoginFromHere}>
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="navbar-right">
            <Link
              to="/login"
              className="nav-icon-item"
              onClick={(e) => {
                // prevent instant nav and pass state
                e.preventDefault();
                goLoginFromHere();
              }}
            >
              <User size={22} />
              <span className="icon-label">Account</span>
            </Link>

            <div className="nav-icon-item" style={{ cursor: 'pointer' }} onClick={goLoginFromHere}>
              <Heart size={22} />
              <span className="icon-label">Wishlist</span>
            </div>

            <div className="nav-icon-item" style={{ cursor: 'pointer' }} onClick={goLoginFromHere}>
              <div className="cart-icon-wrapper">
                <ShoppingCart size={22} />
                <span className="cart-badge">3</span>
              </div>
              <span className="icon-label">Cart</span>
            </div>

            <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

