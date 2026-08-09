import React from 'react';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const PawIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <ellipse cx="12" cy="16.5" rx="4.2" ry="3.4" />
    <circle cx="6.2" cy="10.2" r="2.1" />
    <circle cx="10" cy="7.2" r="2.2" />
    <circle cx="14.2" cy="7.2" r="2.2" />
    <circle cx="17.8" cy="10.2" r="2.1" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-exact-wrap">
        <img
          src="/assets/homepage_hero_no_nav.png"
          alt="Kabuliwala&Co. Premium Dry Fruits Mix — Every journey begins with a treasure"
          className="hero-exact-img"
        />

        <button
          type="button"
          className="hero-hotspot hero-hotspot-cta"
          onClick={() => onNavigate('shop')}
          aria-label="Begin the journey"
        />
      </div>

      {/* Mobile: keep the photo, add clear actions underneath */}
      <div className="hero-mobile-panel">
        <p className="hero-mobile-brand">Kabuliwala&Co.</p>
        <h1 className="hero-mobile-headline">
          Every journey begins with a <em>treasure</em>
        </h1>
        <p className="hero-mobile-sub">
          Inspired by the legendary merchants of the Silk Road—finest dry fruits, handpicked with love.
        </p>
        <div className="hero-mobile-actions">
          <button type="button" className="btn hero-cta-journey" onClick={() => onNavigate('shop')}>
            <span>BEGIN THE JOURNEY</span>
            <PawIcon size={16} />
          </button>
          <button type="button" className="btn hero-cta-secondary-mobile" onClick={() => onNavigate('story')}>
            Meet the Guardian
          </button>
        </div>
      </div>
    </section>
  );
};
