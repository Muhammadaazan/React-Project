import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingCart, Menu } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import './Components.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const { getTotalItems } = useCart();

  const handleNavClick = () => {
    // Action placeholder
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
              <button className="search-btn" onClick={handleNavClick}>
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="navbar-right">
            <Link
              to="/login"
              className="nav-icon-item"
            >
              <User size={22} />
              <span className="icon-label">Account</span>
            </Link>

            <Link to="/wishlist" className="nav-icon-item">
              <div className="cart-icon-wrapper">
                <Heart size={22} />
                <span className="cart-badge">{favorites.length}</span>
              </div>
              <span className="icon-label">Wishlist</span>
            </Link>

            <Link to="/cart" className="nav-icon-item">
              <div className="cart-icon-wrapper">
                <ShoppingCart size={22} />
                <span className="cart-badge">{getTotalItems()}</span>
              </div>
              <span className="icon-label">Cart</span>
            </Link>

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

