import React from 'react';
import { useNavigate } from 'react-router-dom';
import { testimonials } from '../data/testimonials';
import { Star, Quote } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Components.css';

const Testimonials = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleCardClick = () => {
    if (isAuthenticated) {
      navigate('/shop');
    } else {
      navigate('/auth');
    }
  };

  return (
    <section className="testimonials-section-premium">
      <div className="container">
        <div className="section-header-centered">
          <h2 className="section-title">What Our <span className="luxury-text">Customers Say</span></h2>
        </div>
        
        <div className="testimonials-grid-premium">
          {testimonials.map(item => (
            <div 
              key={item.id} 
              className="testimonial-card-premium"
              onClick={handleCardClick}
              style={{ cursor: 'pointer' }}
            >
              <Quote className="quote-icon" size={40} />
              <p className="testimonial-text">{item.review}</p>
              <div className="testimonial-footer">
                <img src={item.image} alt={item.name} className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>{item.name}</h4>
                  <span>{item.country}</span>
                </div>
                <div className="testimonial-rating">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
