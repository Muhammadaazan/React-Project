import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, User, ArrowRight, Search, X, MessageSquare, Clock, Tag } from 'lucide-react';
import { blogs } from '../data/blogs';
import { useNotification } from '../context/NotificationContext';
import '../components/Components.css';
import '../components/ComponentsExtra.css';

const Blog = () => {
  const location = useLocation();
  const { addNotification } = useNotification();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    if (location.state?.openPostId) {
      const post = blogs.find(b => b.id === location.state.openPostId);
      if (post) {
        setActivePost(post);
        // Clear the state so refreshing doesn't reopen it
        window.history.replaceState({}, document.title);
      }
    }
  }, [location.state]);
  
  // Simulated dynamic comments system
  const [commentsData, setCommentsData] = useState({
    1: [
      { name: "Amara Jones", date: "May 16, 2026", text: "This article is an absolute lifesaver! I struggled to style wide-leg linen pants, but layering them with a silk tank is such a game changer." },
      { name: "Liam Sterling", date: "May 17, 2026", text: "Loved the recommendations for neutral accessories. Definitely upgrading my straw tote this season!" }
    ],
    2: [
      { name: "Isabella Cruz", date: "May 12, 2026", text: "Completely agree on the structured leather tote. It keeps everything organized and looks incredibly polished." }
    ],
    3: [
      { name: "David Kim", date: "May 06, 2026", text: "Brushed aluminum stands are indeed a game changer. The ergonomics improvement is worth every single penny." }
    ]
  });

  const [commentForm, setCommentForm] = useState({ name: '', text: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Extract unique categories dynamically
  const categories = ['All', ...new Set(blogs.map(post => post.category))];

  // Filter and search logic
  const filteredBlogs = blogs.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Handle Comment Submission
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.text.trim()) {
      addNotification('Please enter your name and message', 'error');
      return;
    }

    const newComment = {
      name: commentForm.name.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      text: commentForm.text.trim()
    };

    setCommentsData(prev => ({
      ...prev,
      [activePost.id]: [...(prev[activePost.id] || []), newComment]
    }));

    addNotification('Comment posted successfully!', 'success');
    setCommentForm({ name: '', text: '' });
  };

  // Handle Newsletter Submission
  const handleNewsletterSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      addNotification('Please enter a valid email address', 'error');
      return;
    }

    addNotification('Thank you for subscribing to our newsletter! Check your inbox for your 10% discount code.', 'success');
    setNewsletterEmail('');
  };

  return (
    <div className="blog-page">
      <div className="container">
        
        {/* Page Header */}
        <div className="blog-header">
          <h1 className="page-title">Our Blog</h1>
          <p className="blog-subtitle">Discover the latest trends, styling guides, and professional lifestyle insights curated by our experts.</p>
        </div>

        {/* Filters and Search Bar */}
        <div className="blog-filters-bar">
          <div className="blog-categories">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`blog-category-btn ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="blog-search-wrapper">
            <Search size={18} className="blog-search-icon" />
            <input
              type="text"
              placeholder="Search articles or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="blog-search-input"
            />
          </div>
        </div>

        {/* Blog Post Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="blog-grid-premium">
            {filteredBlogs.map((post) => (
              <article key={post.id} className="blog-card-premium" style={{ cursor: 'pointer' }} onClick={() => setActivePost(post)}>
                <div className="blog-img-container">
                  <img src={post.image} alt={post.title} />
                  <span className="blog-category-badge">{post.category}</span>
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <div className="blog-date">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="blog-date">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h2 className="blog-title">{post.title}</h2>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <button className="blog-read-more" onClick={(e) => {
                    e.stopPropagation(); // Prevent duplicate trigger
                    setActivePost(post);
                  }}>
                    Read More
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
            <h3>No articles found matching your criteria.</h3>
            <p>Try clearing your search or choosing another category.</p>
            <button className="btn-secondary" style={{ marginTop: '1.5rem' }} onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
              Reset Filters
            </button>
          </div>
        )}

        {/* Newsletter Subscription */}
        <div className="blog-newsletter">
          <div className="newsletter-content">
            <h2>Subscribe to Our Newsletter</h2>
            <p>Get the latest styling trends, exclusive collections, and early event invitations delivered directly to your inbox.</p>
            <form onSubmit={handleNewsletterSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="newsletter-input"
                required
              />
              <button type="submit" className="btn-black">Subscribe</button>
            </form>
          </div>
        </div>

      </div>

      {/* Modern, Beautiful Blog Detail Modal */}
      {activePost && (
        <div className="blog-modal-overlay" onClick={() => setActivePost(null)}>
          <div className="blog-modal-card" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div className="blog-modal-header">
              <h2>{activePost.category} Article</h2>
              <button className="blog-modal-close-btn" onClick={() => setActivePost(null)}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="blog-modal-content">
              <img src={activePost.image} alt={activePost.title} className="blog-modal-cover" />
              
              <div className="blog-modal-meta-row">
                <div className="blog-modal-meta-item">
                  <User size={16} />
                  <span>By <strong>{activePost.author}</strong></span>
                </div>
                <div className="blog-modal-meta-item">
                  <Calendar size={16} />
                  <span>{activePost.date}</span>
                </div>
                <div className="blog-modal-meta-item">
                  <Clock size={16} />
                  <span>{activePost.readTime}</span>
                </div>
              </div>

              <h1 className="blog-modal-title">{activePost.title}</h1>

              <div className="blog-modal-body-text">
                {activePost.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Tags */}
              <div className="blog-modal-tags">
                {activePost.tags.map(tag => (
                  <span key={tag} className="blog-modal-tag">
                    <Tag size={12} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Dynamic Comments Section */}
              <div className="blog-modal-comments">
                <h3>Comments ({commentsData[activePost.id]?.length || 0})</h3>
                
                <div className="comments-list">
                  {commentsData[activePost.id]?.map((cmt, idx) => (
                    <div key={idx} className="comment-card">
                      <div className="comment-card-header">
                        <span className="comment-author">{cmt.name}</span>
                        <span className="comment-date">{cmt.date}</span>
                      </div>
                      <p className="comment-text">{cmt.text}</p>
                    </div>
                  ))}
                  {(!commentsData[activePost.id] || commentsData[activePost.id].length === 0) && (
                    <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No comments yet. Be the first to share your thoughts!</p>
                  )}
                </div>

                {/* Comment Form */}
                <form onSubmit={handleCommentSubmit} className="comment-form">
                  <h4>Leave a Reply</h4>
                  <div className="comment-form-row">
                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={commentForm.name}
                      onChange={(e) => setCommentForm(prev => ({ ...prev, name: e.target.value }))}
                      className="comment-input"
                      required
                    />
                  </div>
                  <textarea
                    placeholder="Your Comment *"
                    value={commentForm.text}
                    onChange={(e) => setCommentForm(prev => ({ ...prev, text: e.target.value }))}
                    className="comment-textarea"
                    rows="4"
                    required
                  ></textarea>
                  <button type="submit" className="comment-submit-btn">
                    Post Comment
                  </button>
                </form>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
