import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        
        {/* Brand footer block */}
        <div className="footer-brand-block text-center">
          <div className="footer-brand" onClick={scrollToTop}>
            <span className="brand-title">Kabuliwala&Co.</span>
            <span className="brand-subtitle">PREMIUM DRY FRUITS MIX</span>
          </div>
          <p className="footer-tagline">
            "Every pouch is a carefully chosen treasure. Every journey has a story."
          </p>
        </div>

        <div className="footer-divider"></div>

        {/* Links and Socials */}
        <div className="footer-content-row">
          <div className="footer-social-column">
            <h4>Follow Our Journey</h4>
            <div className="social-links-grid">
              <a href="https://www.instagram.com/kabuliwala46?igsh=cnNxZGN4dW5yeGI4" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Youtube">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Pinterest">
                {/* Custom Pinterest SVG */}
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.07-.63-.13-1.6.03-2.3l1.37-5.8s-.35-.7-.35-1.74c0-1.63.95-2.85 2.13-2.85 1.01 0 1.49.75 1.49 1.66 0 1-.64 2.52-.98 3.92-.28 1.18.6 2.13 1.76 2.13 2.11 0 3.74-2.23 3.74-5.44 0-2.85-2.05-4.83-4.97-4.83-3.4 0-5.38 2.54-5.38 5.17 0 1 .39 2.1 1 2.72.1.12.12.23.09.37l-.37 1.5c-.06.24-.2.32-.46.2-1.72-.8-2.82-3.3-2.82-5.3 0-4.3 3.14-8.27 9.03-8.27 4.74 0 8.42 3.38 8.42 7.9 0 4.7-2.97 8.5-7.1 8.5-1.39 0-2.7-.72-3.14-1.57l-.85 3.27c-.3 1.18-1.14 2.67-1.7 3.6A12 12 0 1 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links-column">
            <h4>Quick Links</h4>
            <div className="footer-nav">
              <a href="#hero" className="footer-nav-link">Home</a>
              <a href="#shop" className="footer-nav-link">Our Treasures</a>
              <a href="#story" className="footer-nav-link">Our Story</a>
              <a href="#promise" className="footer-nav-link">Our Promise</a>
              <a href="#faq-contact" className="footer-nav-link">Contact</a>
            </div>
          </div>

          <div className="footer-contact-column">
            <h4>Merchant Office</h4>
            <address>
              Kabuliwala&amp;Co.<br />
              161 Mahatma Gandhi Road<br />
              Kolkata 700007
            </address>
            <p className="footer-phone">
              <a href="tel:+917409807553">+91 74098 07553</a>
            </p>
          </div>
        </div>

        <div className="footer-divider"></div>

        {/* Bottom row copyrights */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} Kabuliwala&Co. All rights reserved. Made with <Heart size={10} fill="var(--color-gold)" color="var(--color-gold)" /> for dry fruit lovers.
          </p>

          <button className="back-to-top-btn" onClick={scrollToTop} aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>

      
    </footer>
  );
};
