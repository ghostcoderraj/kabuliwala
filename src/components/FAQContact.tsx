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
      question: 'Do you ship across India? What are the charges?',
      answer: 'Yes! We ship to all pincodes across India. Shipping is completely free for all orders above ₹999. For orders below ₹999, a flat shipping charge of ₹50 is added. Orders are usually delivered within 3-5 business days.'
    },
    {
      question: 'Can I customize a gift collection for corporate gifting?',
      answer: 'Absolutely. We offer premium corporate and wedding gift customization, including personalized laser-engraved wooden boxes and greeting cards. Please reach out via corporate@kabuliwala.co or fill out the contact form.'
    },
    {
      question: 'Are there any added preservatives, colorings, or artificial flavors?',
      answer: 'Never. Our brand is built on raw purity and heritage. We guarantee that all our cashews, almonds, pistachios, and walnuts are 100% natural with zero chemical additives, preservatives, or artificial coloring.'
    },
    {
      question: 'How can I track my order?',
      answer: 'Once your order is shipped, a tracking link from our delivery partner will be sent to your registered email and phone number via SMS/WhatsApp, allowing you to monitor the transit in real-time.'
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
              <p>Have questions about bulk orders, custom gifts, or partnerships? Message our merchant team.</p>
              
              <div className="info-details-list">
                <div className="info-detail-item">
                  <Mail size={18} color="var(--color-gold)" />
                  <span>support@kabuliwala.co</span>
                </div>
                <div className="info-detail-item">
                  <Phone size={18} color="var(--color-gold)" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="info-detail-item">
                  <MapPin size={18} color="var(--color-gold)" />
                  <span>101, Heritage Tower, MG Road, Mumbai, India</span>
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
