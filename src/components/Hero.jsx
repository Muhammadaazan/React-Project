import React from 'react';
import { Truck, RefreshCcw, ShieldCheck } from 'lucide-react';
import './Components.css';

const Hero = () => {
  const handleAction = () => {
    // Action removed
  };

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Summer Collection 2024</span>
          <h1 className="hero-title">
            Discover Fashion That <span className="highlight luxury-text">Defines You</span>
          </h1>
          <p className="hero-description">
            Experience the ultimate in minimalist luxury with our curated 
            collection of essentials for the modern lifestyle.
          </p>
          <div className="hero-btns">
            <button className="btn-black" onClick={handleAction}>Shop Now</button>
            <button className="btn-outline" onClick={handleAction}>Explore Collection</button>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-circle-bg"></div>
          <img 
            src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Fashion Model" 
            className="hero-main-img"
          />

          {/* Floating Cards */}
          <div className="floating-card sunglasses-card" onClick={handleAction} style={{ cursor: 'pointer' }}>
            <div className="card-glass-content">
              <img src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=200&auto=format&fit=crop" alt="Sunglasses" />
              <div className="floating-info">
                <span className="floating-title">Premium Shades</span>
                <span className="floating-price">$120</span>
              </div>
            </div>
          </div>

          <div className="floating-card bag-card" onClick={handleAction} style={{ cursor: 'pointer' }}>
            <div className="card-glass-content">
              <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=200&auto=format&fit=crop" alt="Bag" />
              <div className="floating-info">
                <span className="floating-title">Luxury Tote</span>
                <span className="floating-price">$249</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
