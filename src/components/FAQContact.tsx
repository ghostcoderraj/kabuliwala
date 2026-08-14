import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, Check } from 'lucide-react';
import { FAQ_ITEMS } from '../data/site';

export const FAQContact: React.FC = () => {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);
  
  // Form submissions mock
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setContactSuccess(true);
      setTimeout(() => {
        setContactForm({ name: '', email: '', message: '' });
        setContactSuccess(false);
      }, 3000);
    }
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail) {
      setNewsSuccess(true);
      setTimeout(() => {
        setNewsEmail('');
        setNewsSuccess(false);
      }, 4000);
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  return (
    <>
      <section id="faq-contact" className="faq-contact-section" aria-labelledby="contact-heading">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="faq-pre-title">GET IN TOUCH & LEARN MORE</span>
          <h2 id="contact-heading" className="section-title">Contact & FAQ</h2>
          <div className="section-underline"></div>
        </div>

        <div className="grid-2 faq-contact-grid">
          {/* Left: Contact Form & Info */}
          <div className="contact-column">
            <div className="contact-info-card">
              <h3>Reach Out To Us</h3>
              <p>Have questions about partnerships, gifting concepts, or our collection? Message our merchant team.</p>
              
              <div className="info-details-list">
                <div className="info-detail-item">
                  <Mail size={18} color="var(--color-gold)" />
                  <a href="mailto:hello@kabuliwala.co" className="contact-link">hello@kabuliwala.co</a>
                </div>
                <div className="info-detail-item">
                  <Phone size={18} color="var(--color-gold)" />
                  <a href="tel:+917409807553" className="contact-link">+91 74098 07553</a>
                </div>
                <div className="info-detail-item">
                  <MapPin size={18} color="var(--color-gold)" />
                  <span>161 Mahatma Gandhi Road, Kolkata 700007</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleContactSubmit} className="contact-form-box" aria-label="Contact Kabuliwala&Co.">
              {contactSuccess ? (
                <div className="form-success-alert animate-fade-in-up">
                  <Check size={20} />
                  <span>Message Sent! We will get back to you within 24 hours.</span>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="contact-name" className="sr-only">Your Name</label>
                    <input 
                      id="contact-name"
                      type="text" 
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email" className="sr-only">Your Email</label>
                    <input 
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message" className="sr-only">Your Message</label>
                    <textarea 
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Your Message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary contact-submit-btn">
                    <span>Send Message</span>
                    <Send size={14} />
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Right: FAQ accordions */}
          <div className="faq-column">
            <div className="faq-card">
              <h3>Frequently Asked Questions</h3>
              
              <div className="accordion-list">
                {FAQ_ITEMS.map((faq, i) => {
                  const isOpen = openFAQIndex === i;
                  const panelId = `faq-panel-${i}`;
                  return (
                    <div className={`accordion-item ${isOpen ? 'open' : ''}`} key={faq.question}>
                      <button
                        type="button"
                        className="accordion-trigger"
                        onClick={() => toggleFAQ(i)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                      >
                        <div className="trigger-title-box">
                          <HelpCircle size={18} className="faq-q-icon" />
                          <span>{faq.question}</span>
                        </div>
                        <ChevronDown size={16} className="faq-chevron" />
                      </button>
                      
                      <div className="accordion-content" id={panelId}>
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Newsletter card */}
            <div className="newsletter-card">
              <h3>Subscribe to Newsletter</h3>
              <p>Join the Kabuliwala mailing list for exclusive harvest updates and a 10% coupon code.</p>
              
              {newsSuccess ? (
                <div className="news-success-box animate-fade-in-up">
                  <Check size={18} />
                  <span>Welcome! Use code <strong>KABULI10</strong> for 10% off.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsSubmit} className="newsletter-form" aria-label="Newsletter signup">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="Enter email address"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    className="news-input"
                  />
                  <button type="submit" className="btn btn-gold news-btn">Subscribe</button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  </>
  );
};
