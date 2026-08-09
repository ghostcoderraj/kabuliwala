import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, Check } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQContact: React.FC = () => {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);
  
  // Form submissions mock
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  const faqData: FAQItem[] = [
    {
      question: 'How do you guarantee the freshness of your dry fruits?',
      answer: 'All our dry fruits are flush-packed with clean nitrogen gas immediately after roasting and sorting. This process removes all oxygen from inside the package, preventing oxidation, preserving the natural oils, and locking in crisp crunch.'
    },
    {
      question: 'Where are your dry fruits sourced from?',
      answer: 'We source from trusted orchards and partners across Central Asia and India—including Kashmiri walnuts and carefully selected cashews, almonds, and pistachios—chosen for quality, taste, and heritage craftsmanship.'
    },
    {
      question: 'Can I inquire about corporate or wedding gifting?',
      answer: 'Absolutely. We offer premium corporate and wedding gift concepts, including personalized wooden boxes and curated collections. Please reach out via partnerships@kabuliwala.co or fill out the contact form.'
    },
    {
      question: 'Are there any added preservatives, colorings, or artificial flavors?',
      answer: 'Never. Our brand is built on raw purity and heritage. We guarantee that all our cashews, almonds, pistachios, and walnuts are 100% natural with zero chemical additives, preservatives, or artificial coloring.'
    },
    {
      question: 'What is your promise to the Pallas Cat?',
      answer: 'Kabuliwala&Co. is committed to dedicating 2% of annual profits toward verified Pallas cat conservation and habitat protection—because every journey should leave the world better than it found it.'
    }
  ];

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
      <section id="faq-contact" className="faq-contact-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="faq-pre-title">GET IN TOUCH & LEARN MORE</span>
          <h2 className="section-title">Contact & FAQ</h2>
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
                  <span>hello@kabuliwala.co</span>
                </div>
                <div className="info-detail-item">
                  <Phone size={18} color="var(--color-gold)" />
                  <a href="tel:7409807553" className="contact-link">+91 74098 07553</a>
                </div>
                <div className="info-detail-item">
                  <MapPin size={18} color="var(--color-gold)" />
                  <span>161 Mahatma Gandhi Road, Kolkata 700007</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleContactSubmit} className="contact-form-box">
              {contactSuccess ? (
                <div className="form-success-alert animate-fade-in-up">
                  <Check size={20} />
                  <span>Message Sent! We will get back to you within 24 hours.</span>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      type="email" 
                      required
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <textarea 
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
                {faqData.map((faq, i) => {
                  const isOpen = openFAQIndex === i;
                  return (
                    <div className={`accordion-item ${isOpen ? 'open' : ''}`} key={i}>
                      <button className="accordion-trigger" onClick={() => toggleFAQ(i)}>
                        <div className="trigger-title-box">
                          <HelpCircle size={18} className="faq-q-icon" />
                          <span>{faq.question}</span>
                        </div>
                        <ChevronDown size={16} className="faq-chevron" />
                      </button>
                      
                      <div className="accordion-content">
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
                <form onSubmit={handleNewsSubmit} className="newsletter-form">
                  <input
                    type="email"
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
