import React, { useState, useMemo } from 'react';
import { Filter, ChevronDown, Heart, Star, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import '../components/Components.css';

const Shop = () => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCart } = useCart();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState('newest');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Category options with special handling for "Deals" and "New Arrivals"
  const categories = [
    { label: 'All', value: 'All' },
    { label: 'Men', value: 'Men' },
    { label: 'Women', value: 'Women' },
    { label: 'Kids', value: 'Kids' },
    { label: 'Electronics', value: 'Electronics' },
    { label: 'Bags', value: 'Bags' },
    { label: 'Beauty', value: 'Beauty' },
    { label: 'Shoes', value: 'Shoes' },
    { label: 'Deals', value: 'Deals', isDeal: true },
    { label: 'New Arrivals', value: 'NewArrivals', isNew: true }
  ];

  // Filter products based on selected criteria
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      // Category filter
      let categoryMatch = true;
      if (selectedCategory === 'Deals') {
        categoryMatch = product.type === 'deals' || product.discount > 25;
      } else if (selectedCategory === 'NewArrivals') {
        categoryMatch = product.type === 'new' || product.badge === 'New';
      } else if (selectedCategory !== 'All') {
        categoryMatch = product.category === selectedCategory;
      }

      // Price filter
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];

      return categoryMatch && priceMatch;
    });

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      // Keep original order for newest
    }

    return result;
  }, [selectedCategory, priceRange, sortBy]);

  const handleCategoryClick = (value) => {
    setSelectedCategory(value);
    if (window.innerWidth < 1024) {
      setIsMobileSidebarOpen(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  };

  return (
    <div className="shop-page-wrapper">
      {/* Mobile overlay for sidebar */}
      {isMobileSidebarOpen && (
        <div className="shop-mobile-overlay" onClick={() => setIsMobileSidebarOpen(false)} />
      )}

      <div className="shop-page-container">
        {/* Sticky Sidebar */}
        <aside className={`shop-sidebar ${isMobileSidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <button className="sidebar-close-btn" onClick={() => setIsMobileSidebarOpen(false)}>
              <X size={20} />
            </button>
          </div>

          {/* Categories */}
          <div className="filter-section">
            <h4 className="filter-title">
              <span>Categories</span>
              <ChevronDown size={16} />
            </h4>
            <div className="filter-options">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryClick(cat.value)}
                  className={`category-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                  style={{
                    fontWeight: selectedCategory === cat.value ? 600 : 400,
                    color: selectedCategory === cat.value ? 'var(--primary-color)' : 'var(--text-secondary)'
                  }}
                >
                  {cat.label}
                  {cat.isDeal && <span className="deal-badge">Sale</span>}
                  {cat.isNew && <span className="new-badge">New</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="filter-section" style={{ marginTop: '2rem' }}>
            <h4 className="filter-title">Price Range</h4>
            <div className="price-range-container">
              <div className="price-inputs">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Math.max(0, parseInt(e.target.value) || 0), priceRange[1]])}
                  className="price-input"
                  placeholder="Min"
                  min="0"
                />
                <span>-</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Math.min(500, parseInt(e.target.value) || 500)])}
                  className="price-input"
                  placeholder="Max"
                  max="500"
                />
              </div>
              <div className="price-slider">
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                  className="slider"
                />
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="slider"
                />
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSelectedCategory('All');
              setPriceRange([0, 500]);
            }}
            style={{
              marginTop: '2rem',
              width: '100%',
              padding: '0.75rem',
              backgroundColor: 'var(--bg-secondary)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              transition: 'all 0.3s'
            }}
          >
            Clear Filters
          </button>
        </aside>

        {/* Main Content */}
        <main className="shop-main">
          {/* Shop Header with Sort */}
          <div className="shop-header">
            <div className="shop-title-area">
              <button 
                className="mobile-filter-btn"
                onClick={() => setIsMobileSidebarOpen(true)}
                style={{ display: window.innerWidth > 1024 ? 'none' : 'flex' }}
              >
                <Filter size={20} />
                <span>Filters</span>
              </button>
              <h1>Shop</h1>
              <p className="product-count">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
            </div>

            <div className="sort-container">
              <label htmlFor="sort-select">Sort by:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card-shop">
                  {/* Product Image */}
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.name} className="product-image" />
                    {product.badge && (
                      <div className={`product-badge ${product.badge.toLowerCase()}`}>
                        {product.badge}
                      </div>
                    )}
                    {product.discount && (
                      <div className="discount-badge">-{product.discount}%</div>
                    )}
                    <button
                      className={`wishlist-btn ${isFavorite(product.id) ? 'liked' : ''}`}
                      onClick={() => toggleFavorite(product)}
                    >
                      <Heart size={20} fill={isFavorite(product.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>

                    {/* Rating */}
                    <div className="product-rating">
                      <div className="stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                            style={{
                              color: i < Math.floor(product.rating) ? '#fbbf24' : '#d1d5db'
                            }}
                          />
                        ))}
                      </div>
                      <span className="rating-text">({product.reviews})</span>
                    </div>

                    {/* Price */}
                    <div className="product-price">
                      <span className="current-price">${product.price}</span>
                      {product.originalPrice && (
                        <span className="original-price">${product.originalPrice}</span>
                      )}
                    </div>

                    {/* Category Badge */}
                    <span className="category-label">{product.category}</span>

                    {/* Add to Cart Button */}
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>No products found matching your filters.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setPriceRange([0, 500]);
                }}
                className="reset-btn"
              >
                Reset Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
