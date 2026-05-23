import React from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/categories';
import './Components.css';

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Shop by Categories</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <div 
              key={index} 
              className="category-card-circular" 
              onClick={() => navigate('/login')}
              style={{ cursor: 'pointer' }}
            >
              <div className="category-img-wrapper">
                <img src={cat.image} alt={cat.name} />
              </div>
              <span className="category-label">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
