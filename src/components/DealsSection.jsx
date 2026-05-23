import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './Components.css';

const DealsSection = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealProducts = products.filter(p => p.type === 'deals');

  return (
    <section className="deals-section">
      <div className="container">
        <div className="deals-header">
          <div className="deals-title-area">
            <h2 className="section-title">Deals of <span className="luxury-text">the Day</span></h2>
            <p>Hurry up! Offer ends in:</p>
          </div>
          <div className="countdown-timer">
            <div className="timer-box"><span>{timeLeft.hours.toString().padStart(2, '0')}</span><small>Hours</small></div>
            <div className="timer-box"><span>{timeLeft.minutes.toString().padStart(2, '0')}</span><small>Mins</small></div>
            <div className="timer-box"><span>{timeLeft.seconds.toString().padStart(2, '0')}</span><small>Secs</small></div>
          </div>
          <button className="btn-outline" onClick={() => navigate('/login')}>View All Deals</button>
        </div>

        <div className="products-grid-premium">
          {dealProducts.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealsSection;
