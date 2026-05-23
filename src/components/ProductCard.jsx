import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingBag, Eye, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Components.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleCardClick = (e) => {
    // Prevent navigation if clicking on action buttons
    if (e.target.closest('.action-btn-circle')) return;

    if (isAuthenticated) {
      navigate('/shop');
    } else {
      navigate('/login', { state: { from: { pathname: '/shop' } } });
    }
  };

  return (
    <div className="product-card-premium" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="product-img-container">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {product.discount && <span className="discount-tag">-{product.discount}%</span>}
        <img src={product.image} alt={product.name} />
        
        <div className="product-actions-overlay">
          <button className="action-btn-circle" title="Add to Wishlist"><Heart size={18} /></button>
          <button className="action-btn-circle" title="Quick View"><Eye size={18} /></button>
          <button className="action-btn-circle" title="Add to Cart"><ShoppingBag size={18} /></button>
        </div>

        <div className="add-to-cart-hover">
          <button className="quick-add-btn">
            <span>Shop Now</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="product-info-premium">
        <div className="product-cat-row">
          <span className="product-category-text">{product.category}</span>
          <div className="product-rating-small">
            <Star size={12} fill="currentColor" />
            <span>{product.rating}</span>
          </div>
        </div>
        <h3 className="product-name-premium">{product.name}</h3>
        <div className="product-price-row">
          <span className="current-price">${product.price}</span>
          {product.originalPrice && <span className="old-price">${product.originalPrice}</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
