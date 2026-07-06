import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Promise as BrandPromise } from './components/Promise';
import { Shop } from './components/Shop';
import type { Product } from './components/Shop';
import { OurStory } from './components/OurStory';
import { FAQContact } from './components/FAQContact';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="app-layout" style={{ paddingTop: '80px' }}>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero 
        onShopClick={() => handleNavClick('shop')} 
        onStoryClick={() => handleNavClick('story')} 
      />
      <BrandPromise />
      <Shop onProductClick={(product) => setSelectedProduct(product)} />
      <OurStory />
      <FAQContact />
      <Footer />

      {/* Overlays / Drawers / Modals */}
      <CartDrawer />
      <ProductDetailModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
}

export default function AppWrapper() {
  return (
    <CartProvider>
      <App />
    </CartProvider>
  );
}
