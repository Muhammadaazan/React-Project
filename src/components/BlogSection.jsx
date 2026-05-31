import React from 'react';
import { useNavigate } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { ArrowRight, Calendar, User } from 'lucide-react';
import './Components.css';

const BlogSection = () => {
  const navigate = useNavigate();

  const handleCardClick = (id) => {
    navigate('/blog', { state: { openPostId: id } });
  };

  return (
    <section className="blog-section-premium">
      <div className="container">
        <div className="section-header-split">
          <h2 className="section-title">Latest From <span className="luxury-text">Our Blog</span></h2>
          <button className="btn-outline" onClick={() => navigate('/blog')}>Read All Posts</button>
        </div>

        <div className="blog-grid-premium">
          {blogs.slice(0, 3).map(blog => (
            <div 
              key={blog.id} 
              className="blog-card-premium" 
              onClick={() => handleCardClick(blog.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="blog-img-container">
                <img src={blog.image} alt={blog.title} />
                <span className="blog-category-badge">{blog.category}</span>
              </div>
              <div className="blog-info-premium" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="blog-meta">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
                    <Calendar size={14} /> {blog.date}
                  </span>
                </div>
                <h3 className="blog-title" style={{ fontSize: 'var(--fs-lg)', fontWeight: '700', color: 'var(--secondary-color)', margin: 0 }}>
                  {blog.title}
                </h3>
                <p className="blog-excerpt" style={{ fontSize: 'var(--fs-base)', color: 'var(--text-light)', margin: 0 }}>
                  {blog.excerpt}
                </p>
                <span className="blog-read-more" style={{ cursor: 'pointer' }}>
                  Read More <ArrowRight size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
