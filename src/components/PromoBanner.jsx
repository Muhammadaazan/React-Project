import React from 'react';
import './Components.css';

const PromoBanner = () => {
  return (
    <section className="promo-section">
      <div className="container promo-grid">
        <div className="promo-banner banner-green">
          <div className="promo-content">
            <span className="promo-subtitle">Big Sale</span>
            <h2 className="promo-title">Up to 50% Off</h2>
            <button className="btn-black">Shop Now</button>
          </div>
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format&fit=crop" alt="Sale" className="promo-img" />
        </div>

        <div className="promo-banner banner-beige">
          <div className="promo-content">
            <span className="promo-subtitle">New Arrivals</span>
            <h2 className="promo-title">Just Dropped!</h2>
            <button className="btn-black">Explore</button>
          </div>
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" alt="New" className="promo-img" />
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
