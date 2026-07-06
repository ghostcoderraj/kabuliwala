import React from 'react';
import { Crown, ShieldCheck, Leaf, Heart, Globe } from 'lucide-react';

export const Promise: React.FC = () => {
  const promises = [
    {
      icon: <Crown className="promise-icon" size={32} />,
      title: 'Premium Quality',
      description: 'Hand-selected jumbo-sized grade-A nuts, ensuring uniform shape, crisp crunch, and rich buttery taste.'
    },
    {
      icon: <span className="promise-n2-badge">N₂</span>,
      title: 'Nitrogen Sealed',
      description: 'Flush-packed with clean nitrogen gas to eliminate oxidation, locking in peak crispness and freshness.'
    },
    {
      icon: <Leaf className="promise-icon" size={32} />,
      title: 'Freshly Packed',
      description: 'Processed and packed in small, controlled batches to maintain strict quality and prevent staleness.'
    },
    {
      icon: <ShieldCheck className="promise-icon" size={32} />,
      title: 'No Added Preservatives',
      description: '100% natural, direct-from-orchard goodness with zero chemicals, synthetic dyes, or artificial flavors.'
    },
    {
      icon: <Heart className="promise-icon" size={32} />,
      title: 'Rich In Nutrients',
      description: 'Powerhouses of essential minerals, dietary fibers, proteins, and heart-healthy unsaturated fats.'
    },
    {
      icon: <Globe className="promise-icon" size={32} />,
      title: 'Ethically Sourced',
      description: 'Sourced directly from local farmers and fair-trade orchards, supporting global agrarian communities.'
    }
  ];

  return (
    <>
      <section id="promise" className="promise-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Our Promise</h2>
          <div className="section-underline"></div>
          <p className="section-subtitle">
            Crafted for discerning palates. We stand behind the absolute purity, freshness, and heritage of our harvest.
          </p>
        </div>

        <div className="grid-3 promise-grid">
          {promises.map((promise, index) => (
            <div className="promise-card" key={index}>
              <div className="promise-icon-wrapper">
                {promise.icon}
              </div>
              <h3 className="promise-card-title">{promise.title}</h3>
              <p className="promise-card-desc">{promise.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
  );
};
