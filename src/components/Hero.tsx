import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
  onStoryClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onStoryClick }) => {
  return (
    <>
      <section id="hero" className="hero-section">
      {/* Visual Background with Desert Caravan */}
      <div className="hero-bg-overlay"></div>
      
      <div className="container hero-container grid-2">
        {/* Left: Branding & Tagline */}
        <div className="hero-content animate-fade-in-up">
          <div className="hero-badge">
            <Sparkles size={14} className="badge-icon" />
            <span>INSPIRED BY HERITAGE. CRAFTED FOR TODAY.</span>
          </div>
          
          <h1 className="hero-title">
            Every journey brings home <span className="highlight">something worth sharing.</span>
          </h1>
          
          <p className="hero-description">
            A timeless merchant. Journeying across mountains and dunes to bring the finest, handpicked nuts and dried fruits from distant lands to your table. Seal the purity, taste the tradition.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-gold hero-cta-primary" onClick={onShopClick}>
              <span>Shop All Products</span>
              <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary hero-cta-secondary" onClick={onStoryClick}>
              Explore Our Story
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">100%</span>
              <span className="stat-label">Natural</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">N₂</span>
              <span className="stat-label">Sealed Fresh</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">128+</span>
              <span className="stat-label">Five-Star Reviews</span>
            </div>
          </div>
        </div>

        {/* Right: Floating Product Mockup */}
        <div className="hero-visual">
          <div className="product-glow"></div>
          <img 
            src="/assets/kabuliwala_product_bag.png" 
            alt="Kabuliwala Premium Dry Fruits Pouch" 
            className="hero-product-img animate-float"
          />
          <div className="nuts-scatter-overlay"></div>
        </div>
      </div>

      {/* Decorative Bottom Wave/Caravan Spacer */}
      <div className="desert-bottom-spacer">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60C360 10 720 110 1080 30C1200 15 1320 10 1440 40V100H0V60Z" fill="var(--color-cream)" />
        </svg>
      </div>
    </section>
  </>
  );
};
