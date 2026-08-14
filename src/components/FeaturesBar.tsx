import React from 'react';

const MountainStarIcon = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="#E5C158" strokeWidth="1.2" aria-hidden="true">
    <path d="M16 3l1.2 2.5L20 6l-2 2 .5 2.8L16 9.5 13.5 10.8l.5-2.8-2-2 2.8-.5L16 3z" fill="#E5C158" stroke="none" />
    <path d="M4 27l8-14 4 6 5-8 7 16H4z" />
    <path d="M12 19l3.5 5.5" />
    <path d="M21 15l2.5 4" />
  </svg>
);

const LeafBranchIcon = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="#E5C158" strokeWidth="1.2" aria-hidden="true">
    <path d="M16 29V7" />
    <path d="M16 23c-4.5 0-8-3.5-8-7 0-3.5 3.5-5.5 8-5.5" />
    <path d="M16 23c4.5 0 8-3.5 8-7 0-3.5-3.5-5.5-8-5.5" />
    <path d="M16 16c-4 0-7-2.5-7-5 0-2.5 3-4 7-4" />
    <path d="M16 16c4 0 7-2.5 7-5 0-2.5-3-4-7-4" />
    <path d="M16 9c-2.5 0-4.5-1.5-4.5-3 0-1.5 2-2 4.5-2" />
    <path d="M16 9c2.5 0 4.5-1.5 4.5-3 0-1.5-2-2-4.5-2" />
  </svg>
);

const UrnIcon = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="#E5C158" strokeWidth="1.2" aria-hidden="true">
    <path d="M16 3a2 2 0 100 4 2 2 0 000-4z" fill="#E5C158" />
    <path d="M11 7h10v2H11z" />
    <path d="M9 9c0 0-3 2-3 5 0 2.5 2 3.5 3 3.5h14c1 0 3-1 3-3.5 0-3-3-5-3-5H9z" />
    <path d="M8 17.5c0 4.5 3.5 8.5 8 8.5s8-4 8-8.5H8z" />
    <path d="M11 26v2h10v-2" />
  </svg>
);

const GiftBoxIcon = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="#E5C158" strokeWidth="1.2" aria-hidden="true">
    <rect x="6" y="14" width="20" height="13" rx="1" />
    <rect x="4.5" y="9.5" width="23" height="4.5" rx="1" />
    <path d="M16 9.5v17.5" />
    <path d="M16 9.5c-3-3.5-6-4-6-1.5 0 2.5 6 1.5 6 1.5z" />
    <path d="M16 9.5c3-3.5 6-4 6-1.5 0 2.5-6 1.5-6 1.5z" />
  </svg>
);

export const FeaturesBar: React.FC = () => {
  const features = [
    {
      icon: <MountainStarIcon />,
      title: 'SOURCED GLOBALLY',
      desc: 'From the finest corners of the world',
    },
    {
      icon: <LeafBranchIcon />,
      title: 'PREMIUM QUALITY',
      desc: 'Handpicked for taste and purity',
    },
    {
      icon: <UrnIcon />,
      title: 'RICH IN NUTRITION',
      desc: 'Wholesome treasures for a healthy you',
    },
    {
      icon: <GiftBoxIcon />,
      title: 'PERFECT FOR GIFTING',
      desc: 'Thoughtful gifts for every special moment',
    },
  ];

  return (
    <section id="features-bar" className="features-bar" aria-label="Why choose Kabuliwala&Co.">
      <div className="features-bar-container">
        {features.map((f, index) => (
          <React.Fragment key={f.title}>
            <div className="feature-item">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-copy">
                <strong className="feature-title">{f.title}</strong>
                <span className="feature-desc">{f.desc}</span>
              </div>
            </div>
            {index < features.length - 1 && <div className="feature-divider" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

