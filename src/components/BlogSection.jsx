import React from 'react';
import { useNavigate } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Components.css';

const BlogSection = () => {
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
    <section className="blog-section-premium">
      <div className="container">
        <div className="section-header-split">
          <h2 className="section-title">Latest From <span className="luxury-text">Our Blog</span></h2>
          <button className="btn-outline" onClick={() => navigate('/auth')}>Read All Posts</button>
        </div>

        <div className="blog-grid-premium">
          {blogs.map(blog => (
            <div 
              key={blog.id} 
              className="blog-card-premium" 
              onClick={handleCardClick}
              style={{ cursor: 'pointer' }}
            >
              <div className="blog-img-container">
                <img src={blog.image} alt={blog.title} />
                <span className="blog-category-badge">{blog.category}</span>
              </div>
              <div className="blog-info-premium">
                <div className="blog-meta">
                  <span><Calendar size={14} /> {blog.date}</span>
                  <span><User size={14} /> By Admin</span>
                </div>
                <h3 className="blog-title-premium">{blog.title}</h3>
                <span className="blog-link">Read More <ArrowRight size={16} /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
