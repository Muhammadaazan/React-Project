import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import '../components/Components.css';


const Wishlist = () => {
  const { favorites, removeFromFavorites } = useFavorites();
  const { addToCart } = useCart();
  const { addNotification } = useNotification();

  const handleAddToCart = (product) => {
    addToCart(product);
    addNotification(`${product.name} added to cart!`, 'success');
  };

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1 className="page-title">My Wishlist</h1>
          <p className="wishlist-count">{favorites.length} items</p>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-wishlist">
            <Heart size={64} />
            <h2>Your wishlist is empty</h2>
            <p>Start adding products to your wishlist!</p>
            <Link to="/" className="btn-black">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="products-grid-premium">
            {favorites.map((product) => (
              <div key={product.id} className="product-card-premium wishlist-item" style={{ position: 'relative' }}>
                <button
                  className="wishlist-remove-x wishlist-remove-x-top"
                  title="Remove from Wishlist"
                  onClick={() => removeFromFavorites(product.id)}
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1rem',
                    color: '#ff2b2b',
                    background: '#ffffff',
                    border: '2px solid #ff2b2b',
                    borderRadius: '50%',
                    width: '2.25rem',
                    height: '2.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    lineHeight: 1,
                    cursor: 'pointer',
                    padding: 0,
                    zIndex: 10,
                  }}
                >
                  <span aria-hidden>×</span>
                </button>

                <div className="product-card-premium wishlist-item-inner">
                  <div className="product-img-container">
                    {product.badge && (
                      <span className="product-badge">{product.badge}</span>
                    )}
                    {product.discount && (
                      <span className="discount-tag">-{product.discount}%</span>
                    )}
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info-premium">
                    <div className="product-cat-row">
                      <span className="product-category-text">{product.category}</span>
                    </div>
                    <h3 className="product-name-premium">{product.name}</h3>
                    <div className="product-price-row">
                      <span className="current-price">${product.price}</span>
                      {product.originalPrice && (
                        <span className="old-price">${product.originalPrice}</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="btn-black"
                        style={{ width: '85%', marginTop: '0.75rem' }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {favorites.length > 0 && (
          <div className="wishlist-go-home" style={{ display: 'flex', justifyContent: 'center' }}>
            <Link to="/" className="btn-black wishlist-go-home-btn">
              Go back to home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;

