import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesBar } from './components/FeaturesBar';
import { Promise as BrandPromise } from './components/Promise';
import { Shop } from './components/Shop';
import type { Product } from './components/Shop';
import { OurStory } from './components/OurStory';
import { FAQContact } from './components/FAQContact';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Seo } from './components/Seo';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-layout">
      <Seo />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onNavigate={handleNavClick}
      />
      <main id="main-content">
        <Hero onNavigate={handleNavClick} />
        <FeaturesBar />
        <Shop onProductClick={(product) => setSelectedProduct(product)} />
        <OurStory />
        <BrandPromise />
        <FAQContact />
      </main>
      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;
