import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './Components.css';

const FeaturedProducts = () => {
  const [activeTab, setActiveTab] = useState('featured');

  const filteredProducts = products.filter(p => p.type === activeTab || (activeTab === 'featured' && p.type !== 'deals'));

  return (
    <section className="featured-section">
      <div className="container">
        <div className="section-header-centered">
          <h2 className="section-title">Our <span className="luxury-text">Best Collections</span></h2>
          <div className="tabs-container">
            {['featured', 'new', 'bestseller', 'top-rated'].map((tab) => (
              <button 
                key={tab} 
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid-premium">
          {filteredProducts.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
