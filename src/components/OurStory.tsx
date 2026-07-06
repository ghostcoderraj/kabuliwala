import React from 'react';
import { Heart, Compass, Utensils, BookOpen, Smile } from 'lucide-react';

export const OurStory: React.FC = () => {
  const mascotTraits = [
    { icon: <Compass size={18} />, label: 'Curious explorer', desc: 'Travels far and wide to seek out hidden orchards.' },
    { icon: <Utensils size={18} />, label: 'Loves good food', desc: 'Has an expert palate for high-quality, delicious nuts.' },
    { icon: <Heart size={18} />, label: 'Kind & generous', desc: 'Shares the finest treasures of the harvest with friends.' },
    { icon: <BookOpen size={18} />, label: 'Tells beautiful stories', desc: 'Captivates hosts with tales of ancient trade routes.' },
    { icon: <Smile size={18} />, label: 'Brings happiness home', desc: 'Adds warmth, flavor, and delight to every family.' },
  ];

  return (
    <>
      <section id="story" className="story-section">
      <div className="container">
        
        {/* Story Section */}
        <div className="grid-2 story-grid">
          {/* Column 1: Narrative Story */}
          <div className="story-narrative-card">
            <span className="story-badge">THE LEGEND</span>
            <h2 className="story-title">Our Story</h2>
            <div className="story-divider"></div>
            
            <p className="story-para">
              Kabuliwala, a traveller, a storyteller, a friend. In times past, he walked across burning deserts and snow-capped mountain ranges, carrying heavy packs filled with treasures. 
            </p>
            <p className="story-para">
              He brought more than just the finest nuts and dried fruits from distant lands; he brought laughter, curiosity, and stories of ancient oases and legendary merchants. 
            </p>
            <p className="story-para highlight-box">
              "We continue that tradition with pride, bringing the very best of heritage harvest to your home in packages sealed for today's standard."
            </p>
            
            <div className="camel-caravan-drawing">
              <span className="camel-icon">🐪</span>
              <span className="camel-icon">🐫</span>
              <span className="camel-icon">🐪</span>
              <span className="camel-icon">🐫</span>
              <span className="merchant-path-dots"></span>
            </div>
          </div>

          {/* Column 2: Mascot Presentation */}
          <div className="story-mascot-card">
            <div className="mascot-img-wrapper">
              <div className="emblem-gold-ring"></div>
              <img 
                src="/assets/kabuliwala_mascot.png" 
                alt="The Kabuliwala Cat Mascot" 
                className="mascot-avatar"
              />
            </div>
            
            <div className="mascot-info">
              <span className="mascot-tag">BRAND AMBASSADOR</span>
              <h3 className="mascot-title">Mascot — The Kabuliwala Cat</h3>
              <p className="mascot-subtitle">Our charming guide to the world's finest harvests.</p>
              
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
