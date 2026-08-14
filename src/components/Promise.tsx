import React from 'react';
import { Mountain, PawPrint, Flower2 } from 'lucide-react';

const PeakIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3 20L9 8l3 5 4-7 5 14H3z" />
    <path d="M12 13l2 7" />
  </svg>
);

export const Promise: React.FC = () => {
  const traits = [
    { icon: <Mountain size={20} strokeWidth={1.5} />, label: 'Lives in Central Asia' },
    { icon: <PawPrint size={20} strokeWidth={1.5} />, label: 'Solitary by nature' },
    { icon: <PeakIcon />, label: 'Mountain hunter' },
    { icon: <Flower2 size={20} strokeWidth={1.5} />, label: 'Faces habitat challenges' },
  ];

  const journey = [
    { title: 'YOU', desc: 'Choose with care.', img: '/assets/promise_polaroid.png' },
    { title: 'KABULIWALA', desc: 'Prepares with quality & honesty.', img: '/assets/promise_window_cat.png' },
    { title: 'OUR PARTNERS', desc: 'Help us bring these treasures to you.' },
    { title: 'CONSERVATION', desc: 'We give back to protect what matters.' },
    { title: 'WILD PALLAS CAT', desc: 'A future worth protecting.', img: '/assets/promise_closing_banner.png' },
  ];

  return (
    <section id="promise" className="promise-page" aria-labelledby="promise-heading">
      <h2 id="promise-heading" className="sr-only">Our Promise to the Pallas Cat</h2>
      <div className="promise-exact-wrap">
        <img
          src="/assets/promise_page_full.png"
          alt="Our Promise to the Pallas Cat — Kabuliwala&Co. conservation commitment"
          className="promise-exact-img"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="promise-mobile">
        <header className="promise-mobile-hero">
          <img
            src="/assets/promise_window_cat.png"
            alt="Pallas Cat looking through a window, Kabuliwala&Co. guardian"
            className="promise-mobile-hero-img"
            loading="lazy"
            decoding="async"
          />
          <div className="promise-mobile-hero-overlay">
            <p className="promise-eyebrow">OUR PROMISE TO THE</p>
            <h2 className="promise-main-title">PALLAS CAT</h2>
            <div className="promise-title-rule" aria-hidden="true">
              <span></span>
              <PawPrint size={14} />
              <span></span>
            </div>
            <p className="promise-hero-quote">
              Every great journey should leave the world better than it found it.
            </p>
          </div>
        </header>

        <div className="promise-mobile-sack">
          <img
            src="/assets/promise_hero.png"
            alt="Kabuliwala&Co. dry fruits still life with nuts and heritage pouch"
            className="promise-mobile-sack-img"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="promise-why-block">
          <div className="promise-why-copy">
            <h3 className="promise-section-heading">WHY THE PALLAS CAT?</h3>
            <div className="promise-red-rule" aria-hidden="true"></div>
            <p className="promise-why-lead">Before Kabuliwala became a brand, it had a guardian.</p>
            <p className="promise-why-body">
              The Pallas Cat is one of the world&apos;s most extraordinary wild cats—quiet, independent,
              and perfectly suited to the high mountains of Central Asia.
            </p>
            <p className="promise-why-highlight">
              It reminds us that true treasures deserve protection.
            </p>
          </div>

          <div className="promise-polaroid-wrap">
            <div className="promise-tape" aria-hidden="true"></div>
            <img
              src="/assets/promise_polaroid.png"
              alt="Wild Pallas Cat in its natural rocky habitat"
              className="promise-polaroid-img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <ul className="promise-traits">
            {traits.map((t) => (
              <li key={t.label} className="promise-trait">
                <span className="promise-trait-icon">{t.icon}</span>
                <span>{t.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="promise-callout">
          <div className="promise-callout-inner">
            <PawPrint size={48} strokeWidth={1} className="promise-callout-paw" />
            <div className="promise-callout-copy">
              <h3>OUR PROMISE</h3>
              <p>
                Kabuliwala is committed to dedicating <strong>2% of its annual profits</strong> towards
                verified Pallas cat conservation and habitat protection.
              </p>
            </div>
            <div className="promise-seal">
              <div className="promise-seal-ring">
                <Mountain size={24} strokeWidth={1.25} />
                <PawPrint size={16} strokeWidth={1.5} />
                <span>OUR PROMISE</span>
                <span>FOR THE PALLAS CAT</span>
              </div>
              <p className="promise-signature">Kabuliwala&Co.</p>
            </div>
          </div>
        </div>

        <div className="promise-journey">
          <h3 className="promise-section-heading centered">THE JOURNEY OF EVERY PURCHASE</h3>
          <div className="promise-journey-track">
            {journey.map((step, i) => (
              <React.Fragment key={step.title}>
                <div className="promise-journey-step">
                  <div className="promise-journey-orb">{i + 1}</div>
                  {step.img && (
                    <img src={step.img} alt="" className="promise-journey-thumb" loading="lazy" decoding="async" />
                  )}
                  <strong>{step.title}</strong>
                  <span>{step.desc}</span>
                </div>
                {i < journey.length - 1 && (
                  <span className="promise-journey-arrow" aria-hidden="true">↓</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="promise-closing">
          <div className="promise-closing-card">
            <img
              src="/assets/promise_closing.png"
              alt="Wild Pallas Cat on a rocky ledge — Some journeys end with treasures. The best ones leave hope behind."
              className="promise-closing-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
