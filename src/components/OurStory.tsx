import React from 'react';
import { Heart, Compass, Utensils, BookOpen, Smile } from 'lucide-react';

export const OurStory: React.FC = () => {
  const mascotTraits = [
    { icon: <Compass size={18} />, label: 'Curious explorer', desc: 'Travels the Silk Road seeking hidden orchards and rare harvests.' },
    { icon: <Utensils size={18} />, label: 'Loves good food', desc: 'Has an expert palate for the finest nuts and dried fruits.' },
    { icon: <Heart size={18} />, label: 'Kind & generous', desc: 'Shares carefully chosen treasures from every expedition.' },
    { icon: <BookOpen size={18} />, label: 'Tells beautiful stories', desc: 'Captivates hosts with tales of caravans, bazaars, and oases.' },
    { icon: <Smile size={18} />, label: 'Brings wonder home', desc: 'Turns every snack into a moment of discovery.' },
  ];

  return (
    <>
      <section id="story" className="story-section">
      <div className="container">
        
        <div className="grid-2 story-grid">
          <div className="story-narrative-card">
            <span className="story-badge">THE LEGEND</span>
            <h2 className="story-title">Our Story</h2>
            <div className="story-divider"></div>
            
            <p className="story-para">
              Kabuliwala&Co. is a premium lifestyle brand inspired by the legendary Kabuliwala merchants. Every pouch represents a successful expedition—bringing home carefully selected treasures rather than simply selling dry fruits.
            </p>
            <p className="story-para">
              Our world is a timeless universe of the Silk Road: caravans, mountains, deserts, bazaars, and heritage craftsmanship. We transform an everyday healthy snack into a premium storytelling experience.
            </p>
            <p className="story-para highlight-box">
              "Wonder. Every interaction should feel like opening an old travel chest filled with rare discoveries."
            </p>

            <div className="story-pouch-showcase">
              <img
                src="/assets/kabuliwala_official_pouch.png"
                alt="Official Kabuliwala&Co. Premium Dry Fruits Mix packaging"
                className="story-pouch-img"
              />
              <p className="story-pouch-caption">Official packaging — Premium Dry Fruits Mix</p>
            </div>
          </div>

          <div className="story-mascot-card">
            <div className="mascot-img-wrapper">
              <div className="emblem-gold-ring"></div>
              <img 
                src="/assets/kabuliwala_official_mascot.png" 
                alt="The Kabuliwala&Co. Pallas Cat mascot" 
                className="mascot-avatar"
              />
            </div>
            
            <div className="mascot-info">
              <span className="mascot-tag">LOCKED INTELLECTUAL PROPERTY</span>
              <h3 className="mascot-title">The Pallas Cat</h3>
              <p className="mascot-subtitle">Official Kabuliwala&Co. mascot — preserved exactly as designed.</p>

              <p className="mascot-ip-note">
                Facial proportions, fur, expression, clothing, feather, ornaments, and personality must never be redesigned, simplified, recoloured, or replaced.
              </p>
              
              <ul className="traits-list">
                {mascotTraits.map((trait, index) => (
                  <li className="trait-item animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }} key={index}>
                    <span className="trait-icon-box">
                      {trait.icon}
                    </span>
                    <div className="trait-text">
                      <strong className="trait-label">{trait.label}</strong>
                      <span className="trait-desc">{trait.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  </>
  );
};
