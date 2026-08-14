import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onNavigate?: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'HOME' },
    { id: 'story', label: 'OUR STORY' },
    { id: 'shop', label: 'TREASURES' },
    { id: 'promise', label: 'PROMISE' },
    { id: 'faq-contact', label: 'CONTACT' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    setActiveSection(id);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="primary-navigation"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <button type="button" className="navbar-brand" onClick={() => handleNavClick('hero')}>
          <div className="brand-badge-box">
            <span className="brand-crest-icon" aria-hidden="true">
              <svg width="24" height="20" viewBox="0 0 24 20" fill="currentColor">
                <path d="M12 0L15 6L21 7L16.5 11.5L18 18L12 14.5L6 18L7.5 11.5L3 7L9 6L12 0Z" />
              </svg>
            </span>
            <span className="brand-title">Kabuliwala&Co.</span>
            <span className="brand-rule" aria-hidden="true"></span>
            <span className="brand-subtitle">PREMIUM DRY FRUITS MIX</span>
          </div>
        </button>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              (link.label === 'HOME' && activeSection === 'hero') ||
              (link.label === 'TREASURES' && activeSection === 'shop') ||
              (link.label === 'OUR STORY' && activeSection === 'story') ||
              (link.label === 'PROMISE' && activeSection === 'promise') ||
              (link.label === 'CONTACT' && activeSection === 'faq-contact');
            return (
              <a
                key={`${link.id}-${link.label}`}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`nav-link ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <span className="nav-link-label">{link.label}</span>
                {active && (
                  <span className="nav-active-ornament" aria-hidden="true">
                    <span className="ornament-line"></span>
                    <span className="ornament-diamond">◆</span>
                    <span className="ornament-line"></span>
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="action-btn menu-btn desktop-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`} id="primary-navigation">
        <nav className="mobile-nav-links" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={`m-${link.id}-${link.label}`}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
