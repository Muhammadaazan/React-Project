import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  ChevronDown, 
  Briefcase, 
  HelpCircle, 
  Globe, 
  Building, 
  Check, 
  Loader2
} from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import '../components/Components.css';
import '../components/ComponentsExtra.css';

const ContactUs = () => {
  const { addNotification } = useNotification();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [selectedTemplate, setSelectedTemplate] = useState('general');
  const [isSending, setIsSending] = useState(false);
  const [activeFaqId, setActiveFaqId] = useState(1);

  // Office Locations database with timezone details
  const offices = [
    {
      id: 'ny',
      city: 'New York City',
      region: 'North America HQ',
      address: '123 Fashion Ave, Suite 500, New York, NY 10001',
      phone: '+1 (212) 555-0199',
      email: 'ny.office@shopio.com',
      timezone: 'America/New_York',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'london',
      city: 'London',
      region: 'European Hub',
      address: '45 Regent Street, Soho, London W1B 4DY',
      phone: '+44 20 7946 0958',
      email: 'london.office@shopio.com',
      timezone: 'Europe/London',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'tokyo',
      city: 'Tokyo',
      region: 'Asia-Pacific HQ',
      address: '7-1-1 Ginza, Chuo-ku, Tokyo 104-0061',
      phone: '+81 3 5555 0143',
      email: 'tokyo.office@shopio.com',
      timezone: 'Asia/Tokyo',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const [activeOffice, setActiveOffice] = useState(offices[0]);
  const [officeTime, setOfficeTime] = useState('');

  // Pre-formatted email inquiry subject/message templates
  const inquiryTemplates = [
    {
      id: 'general',
      label: 'General Support',
      desc: 'Order issues or general shopping questions',
      icon: HelpCircle,
      subject: 'General Inquiry - Information Request',
      message: 'Hello Support Team,\n\nI am writing to inquire about...'
    },
    {
      id: 'wholesale',
      label: 'Wholesale B2B',
      desc: 'Bulk purchase & dealer partnerships',
      icon: Briefcase,
      subject: 'Wholesale Partnership - B2B Proposal',
      message: 'Hello Wholesale Department,\n\nI would like to explore partnership opportunities for purchasing bulk units of...'
    },
    {
      id: 'press',
      label: 'Press & Media',
      desc: 'Media relations, PR, and brand features',
      icon: Globe,
      subject: 'Press Inquiry - Media Cooperation',
      message: 'Hello PR Team,\n\nI am reaching out regarding a brand feature/collaboration opportunity...'
    }
  ];

  // FAQ List
  const faqs = [
    {
      id: 1,
      q: "How do I track my order status?",
      a: "Once your order is shipped, you will automatically receive an email confirmation containing a unique courier tracking link. You can also view live tracking updates directly in the 'Order History' section of your Shopio profile."
    },
    {
      id: 2,
      q: "What is your return & exchange policy?",
      a: "We offer complimentary returns and exchanges within 30 days of receiving your item. The item must be in its original unused condition, with all tags and premium packaging intact. Simply visit our Returns Portal to generate a pre-paid shipping label."
    },
    {
      id: 3,
      q: "Do you offer international shipping?",
      a: "Yes, we ship to over 100 countries worldwide. Premium international deliveries usually take between 3-7 business days depending on customs processing times. Duties and import taxes are calculated and collected directly at checkout for full transparency."
    },
    {
      id: 4,
      q: "How can I alter or cancel an active order?",
      a: "To ensure fast deliveries, orders are instantly processed by our fulfillment center. However, you can change or cancel your order within 60 minutes of purchase by clicking 'Modify Order' in your email receipt, or by contacting our instant Live Chat."
    }
  ];

  // Local Ticking Clock Effect for selected Office Timezone
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Date().toLocaleTimeString('en-US', {
          timeZone: activeOffice.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        });
        setOfficeTime(timeStr);
      } catch (e) {
        setOfficeTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [activeOffice]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Change active template and pre-fill form subject & message
  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template.id);
    setFormData(prev => ({
      ...prev,
      subject: template.subject,
      message: template.message
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      addNotification('Please fill in all required fields', 'error');
      return;
    }
    
    setIsSending(true);
    
    // Luxury simulated loading states
    setTimeout(() => {
      addNotification('Message sent successfully! We will contact you soon.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSelectedTemplate('general');
      setIsSending(false);
    }, 1200);
  };

  return (
    <div className="contact-page contact-premium-wrapper">
      <div className="container">
        
        {/* Luxury Page Header */}
        <div className="contact-header">
          <h1 className="page-title">Get in Touch</h1>
          <p className="contact-subtitle">
            Whether you have a product question, B2B wholesale proposal, or press inquiry—our global team is here to assist you.
          </p>
        </div>

        <div className="contact-luxury-grid">
          
          {/* LEFT COLUMN: Luxury Contact Form with Interactive Filters */}
          <div className="contact-form-section" style={{ boxShadow: 'var(--soft-shadow)', padding: '3rem' }}>
            
            {/* Quick Template Selector */}
            <div className="inquiry-prefill-section">
              <h3>Select Inquiry Purpose</h3>
              <div className="quick-inquiry-grid">
                {inquiryTemplates.map((template) => {
                  const IconComponent = template.icon;
                  return (
                    <div
                      key={template.id}
                      onClick={() => handleTemplateSelect(template)}
                      className={`quick-inquiry-card ${selectedTemplate === template.id ? 'active' : ''}`}
                    >
                      <div className="inquiry-icon-badge">
                        <IconComponent size={18} />
                      </div>
                      <h4>{template.label}</h4>
                      <p>{template.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <h2>Send us a Message</h2>

              {/* Floating Name Input */}
              <div className="floating-form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=" "
                  className="floating-input"
                  required
                />
                <label htmlFor="name" className="floating-label">Full Name *</label>
              </div>

              {/* Floating Email Input */}
              <div className="floating-form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" "
                  className="floating-input"
                  required
                />
                <label htmlFor="email" className="floating-label">Email Address *</label>
              </div>

              {/* Floating Subject Input */}
              <div className="floating-form-group" style={{ marginBottom: '1.5rem' }}>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder=" "
                  className="floating-input"
                  required
                />
                <label htmlFor="subject" className="floating-label">Subject *</label>
              </div>

              {/* Floating Message Input */}
              <div className="floating-form-group" style={{ marginBottom: '1.5rem' }}>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder=" "
                  className="floating-textarea"
                  maxLength={1000}
                  required
                ></textarea>
                <label htmlFor="message" className="floating-label">Your Inquiry Message *</label>
                <span className="character-counter">{formData.message.length} / 1000 characters</span>
              </div>

              <button type="submit" className="btn-submit" style={{ width: '100%' }} disabled={isSending}>
                {isSending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" style={{ marginRight: '8px' }} />
                    Transmitting Message...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Secure Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: Luxury Contact Cards */}
          <div className="contact-info-section">
            <div className="luxury-info-list">
              
              <div className="luxury-info-item">
                <div className="luxury-info-icon">
                  <Mail size={22} />
                </div>
                <div className="luxury-info-details">
                  <h3>Direct Email</h3>
                  <p><a href="mailto:support@shopio.com">support@shopio.com</a></p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.1rem' }}>Instant ticket replies in under 24 hours</p>
                </div>
              </div>

              <div className="luxury-info-item">
                <div className="luxury-info-icon">
                  <Phone size={22} />
                </div>
                <div className="luxury-info-details">
                  <h3>Premium Phone Support</h3>
                  <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.1rem' }}>Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>

              <div className="luxury-info-item">
                <div className="luxury-info-icon">
                  <Clock size={22} />
                </div>
                <div className="luxury-info-details">
                  <h3>Concierge Chat Service</h3>
                  <p style={{ fontWeight: 600, color: 'var(--primary-color)' }}>Available Live in App</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.1rem' }}>Click the icon in the lower-right to begin</p>
                </div>
              </div>

              <div className="luxury-info-item">
                <div className="luxury-info-icon">
                  <Globe size={22} />
                </div>
                <div className="luxury-info-details">
                  <h3>Follow Us on Social Media</h3>
                  <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.8rem', flexWrap: 'wrap' }}>
                    <a href="https://twitter.com/shopio" target="_blank" rel="noopener noreferrer" title="Twitter" style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 500 }}>
                      Twitter
                    </a>
                    <a href="https://facebook.com/shopio" target="_blank" rel="noopener noreferrer" title="Facebook" style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 500 }}>
                      Facebook
                    </a>
                    <a href="https://instagram.com/shopio" target="_blank" rel="noopener noreferrer" title="Instagram" style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 500 }}>
                      Instagram
                    </a>
                    <a href="https://linkedin.com/company/shopio" target="_blank" rel="noopener noreferrer" title="LinkedIn" style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 500 }}>
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* INTERACTIVE LOCATION SHOWCASE WITH LIVE TICKING CLOCKS */}
      <section className="location-showcase-section">
        <div className="container">
          <div className="faq-title-area" style={{ marginBottom: '3.5rem' }}>
            <h2>Our Global Offices</h2>
            <p>Select an international office to view coordinates, contact pipelines, and check local operating times.</p>
          </div>

          <div className="location-showcase-grid">
            {/* Left Selection List */}
            <div className="location-tabs-column">
              {offices.map((office) => (
                <div
                  key={office.id}
                  onClick={() => setActiveOffice(office)}
                  className={`location-tab-card ${activeOffice.id === office.id ? 'active' : ''}`}
                >
                  <h3>{office.city}</h3>
                  <p>{office.region}</p>
                </div>
              ))}
            </div>

            {/* Right Selection Display Card */}
            <div className="location-display-card">
              
              <div className="location-display-info">
                <div className="location-display-meta">
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {activeOffice.region}
                  </span>
                  <h2>{activeOffice.city} Office</h2>
                  
                  <div className="location-details-list">
                    <div className="location-detail-row">
                      <MapPin size={18} />
                      <span>{activeOffice.address}</span>
                    </div>
                    <div className="location-detail-row">
                      <Phone size={18} />
                      <span><a href={`tel:${activeOffice.phone}`}>{activeOffice.phone}</a></span>
                    </div>
                    <div className="location-detail-row">
                      <Mail size={18} />
                      <span><a href={`mailto:${activeOffice.email}`}>{activeOffice.email}</a></span>
                    </div>
                  </div>
                </div>

                {/* Local Office Operating Time Clock */}
                <div className="location-clock-card">
                  <span className="clock-label">Local Office Time ({activeOffice.id.toUpperCase()})</span>
                  <span className="clock-time">{officeTime}</span>
                </div>
              </div>

              {/* Map Showcase Frame */}
              <div className="location-display-map">
                <img src={activeOffice.image} alt={`${activeOffice.city} landscape`} />
                <span className="location-map-overlay-badge">
                  <Building size={12} style={{ display: 'inline-block', marginRight: '5px', verticalAlign: 'middle' }} />
                  Operational Hub
                </span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* DYNAMIC FAQ ACCORDION SECTION */}
      <section className="contact-faq-section">
        <div className="container">
          <div className="faq-title-area">
            <h2>Frequently Asked Questions</h2>
            <p>Find immediate answers to our most common inquiries below.</p>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq) => (
              <div 
                key={faq.id} 
                className={`faq-accordion-item ${activeFaqId === faq.id ? 'active' : ''}`}
              >
                <button 
                  onClick={() => setActiveFaqId(activeFaqId === faq.id ? null : faq.id)}
                  className="faq-accordion-trigger"
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="faq-accordion-icon" />
                </button>
                <div className="faq-accordion-content">
                  <div className="faq-accordion-content-inner">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ContactUs;
