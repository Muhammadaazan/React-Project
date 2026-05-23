import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Camera, 
  Bird, 
  MessageSquare, 
  Video, 
  Mail, 
  MapPin, 
  Phone,
  Truck,
  RefreshCcw,
  ShieldCheck,
  Headphones
} from 'lucide-react';
import './Components.css';

const Footer = () => {
  const handleStubClick = (e) => e.preventDefault();

  return (
    <footer className="footer-premium">
      <div className="footer-features-bar">
        <div className="container features-grid">
          <div className="feature-item">
            <Truck size={30} />
            <div className="feature-text">
              <h4>Free Shipping</h4>
              <p>On all orders over $50</p>
            </div>
          </div>
          <div className="feature-item">
            <RefreshCcw size={30} />
            <div className="feature-text">
              <h4>30-Day Returns</h4>
              <p>Money back guarantee</p>
            </div>
          </div>
          <div className="feature-item">
            <ShieldCheck size={30} />
            <div className="feature-text">
              <h4>Secure Checkout</h4>
              <p>100% protected payment</p>
            </div>
          </div>
          <div className="feature-item">
            <Headphones size={30} />
            <div className="feature-text">
              <h4>24/7 Support</h4>
              <p>Dedicated support team</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="container footer-grid-main">
          <div className="footer-col brand-col">
            <h2 className="brand-logo" style={{ color: 'white' }}>Shopio</h2>
            <p className="footer-desc">
              Your premier destination for high-end fashion and lifestyle essentials. 
              We curate only the best for our global community.
            </p>
            <div className="social-links-premium">
              <a href="#" onClick={handleStubClick}><Camera size={20} /></a>
              <a href="#" onClick={handleStubClick}><Bird size={20} /></a>
              <a href="#" onClick={handleStubClick}><MessageSquare size={20} /></a>
              <a href="#" onClick={handleStubClick}><Video size={20} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links-list">
              <li><a href="#" onClick={handleStubClick}>About Us</a></li>
              <li><Link to="/shop">Shop Collection</Link></li>
              <li><Link to="/shop">New Arrivals</Link></li>
              <li><Link to="/blog">Latest News</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Customer Service</h4>
            <ul className="footer-links-list">
              <li><a href="#" onClick={handleStubClick}>Shipping Policy</a></li>
              <li><a href="#" onClick={handleStubClick}>Returns & Refunds</a></li>
              <li><a href="#" onClick={handleStubClick}>Terms & Conditions</a></li>
              <li><a href="#" onClick={handleStubClick}>Privacy Policy</a></li>
              <li><a href="#" onClick={handleStubClick}>FAQS</a></li>
            </ul>
          </div>

          <div className="footer-col newsletter-col">
            <h4 className="footer-title">Newsletter</h4>
            <p>Subscribe to get 10% off your first order and stay updated.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your Email Address" />
              <button><Mail size={20} /></button>
            </div>
            <div className="payment-icons">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-premium">
        <div className="container bottom-flex">
          <p>&copy; 2026 Shopio. All rights reserved.</p>
          <div className="bottom-links">
            <a href="#" onClick={handleStubClick}>Privacy</a>
            <a href="#" onClick={handleStubClick}>Terms</a>
            <a href="#" onClick={handleStubClick}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
