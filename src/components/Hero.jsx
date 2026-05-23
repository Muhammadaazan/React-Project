import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, RefreshCcw, ShieldCheck } from 'lucide-react';
import './Components.css';

const Hero = () => {
  const navigate = useNavigate();

  const handleAction = () => {
    navigate('/login');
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
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop" 
            alt="Fashion Model" 
            className="hero-main-img"
          />

          {/* Floating Cards */}
          <div className="floating-card sunglasses-card animate-float" onClick={handleAction} style={{ cursor: 'pointer' }}>
            <div className="card-glass-content">
              <img src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=200&auto=format&fit=crop" alt="Sunglasses" />
              <div className="floating-info">
                <span className="floating-title">Premium Shades</span>
                <span className="floating-price">$120</span>
              </div>
            </div>
          </div>

          <div className="floating-card bag-card animate-float-delayed" onClick={handleAction} style={{ cursor: 'pointer' }}>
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
