import React, { useState } from 'react';
import { Star, Eye } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  rating: number;
  reviewsCount: number;
  badge: string;
  baseImage: string;
  variants: { weight: string; price: number }[];
}

interface ShopProps {
  onProductClick: (product: Product) => void;
}

export const products: Product[] = [
  {
    id: 'cashew-mix',
    name: 'Premium Dry Fruits Mix',
    category: 'Cashews',
    description: 'A curated treasure of cashews, almonds, raisins & walnuts—handpicked from distant harvests.',
    longDescription: 'Our signature expedition mix. Carefully selected cashews, almonds, sweet raisins, and walnut kernels gathered like rare discoveries along the Silk Road. Packed to preserve the crunch and character of every journey.',
    rating: 5.0,
    reviewsCount: 128,
    badge: 'SIGNATURE',
    baseImage: '/assets/kabuliwala_official_pouch.png',
    variants: [
      { weight: '25g', price: 249 },
      { weight: '100g', price: 799 },
      { weight: '250g', price: 1899 }
    ]
  },
  {
    id: 'royal-almonds',
    name: 'Royal Almond Harvest',
    category: 'Almonds',
    description: 'Handpicked roasted California almonds with a light dusting of sea salt.',
    longDescription: 'Grown in sun-drenched orchards, these supreme-sized almonds are dry roasted slowly to release their natural oils, giving them an exceptionally sweet, nutty flavour and an ultra-crisp bite.',
    rating: 4.9,
    reviewsCount: 94,
    badge: 'FEATURED',
    baseImage: '/assets/kabuliwala_official_pouch.png',
    variants: [
      { weight: '25g', price: 219 },
      { weight: '100g', price: 699 },
      { weight: '250g', price: 1699 }
    ]
  },
  {
    id: 'exotic-pistachios',
    name: 'Exotic Pistachio Delight',
    category: 'Pistachios',
    description: 'Jumbo roasted and lightly salted pistachios, bursting with flavor.',
    longDescription: 'Sourced from legendary dryland orchards, these shell-on pistachios are roasted whole, ensuring the delicate kernels absorb just the right amount of salt. Healthy, crisp, and immensely satisfying.',
    rating: 4.8,
    reviewsCount: 76,
    badge: 'GIFT SPECIAL',
    baseImage: '/assets/kabuliwala_official_pouch.png',
    variants: [
      { weight: '25g', price: 279 },
      { weight: '100g', price: 899 },
      { weight: '250g', price: 2199 }
    ]
  },
  {
    id: 'heritage-walnuts',
    name: 'Heritage Walnut Harvest',
    category: 'Walnuts',
    description: 'Premium light-colored half-kernels from the orchards of Kashmir.',
    longDescription: 'Naturally rich in heart-healthy Omega-3 fatty acids. These walnuts are cracked open with extreme care to maintain complete halves, providing a mild, sweet nuttiness without the bitter aftertaste.',
    rating: 4.9,
    reviewsCount: 43,
    badge: 'LIMITED',
    baseImage: '/assets/kabuliwala_official_pouch.png',
    variants: [
      { weight: '25g', price: 319 },
      { weight: '100g', price: 999 },
      { weight: '250g', price: 2399 }
    ]
  },
  {
    id: 'saffron-cashews',
    name: 'Saffron Cashew Infusion',
    category: 'Cashews',
    description: 'Rich cashews lightly roasted and infused with organic saffron threads.',
    longDescription: 'A true royal delicacy. High-grade cashews are dry roasted, then glazed lightly with premium saffron extract and salt, creating an aromatic, golden treat fit for celebrations.',
    rating: 5.0,
    reviewsCount: 57,
    badge: 'PREMIUM',
    baseImage: '/assets/kabuliwala_official_pouch.png',
    variants: [
      { weight: '25g', price: 349 },
      { weight: '100g', price: 1199 },
      { weight: '250g', price: 2799 }
    ]
  },
  {
    id: 'festive-box',
    name: 'Kabuliwala Festive Box',
    category: 'Gifts',
    description: 'An elegant wooden box containing cashews, almonds, pistachios & raisins.',
    longDescription: 'Perfect for sharing. Our hand-carved pine box features four glass containers filled with our supreme-grade nuts: Saffron Cashews, Royal Almonds, Salted Pistachios, and Kashmiri Walnut Kernels (125g each).',
    rating: 5.0,
    reviewsCount: 112,
    badge: 'GIFT BOX',
    baseImage: '/assets/kabuliwala_official_pouch.png',
    variants: [
      { weight: '500g', price: 1499 }
    ]
  }
];

export const Shop: React.FC<ShopProps> = ({ onProductClick }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Cashews', 'Almonds', 'Pistachios', 'Walnuts', 'Gifts'];

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'All') return true;
    return product.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <section id="shop" className="shop-section" aria-labelledby="treasures-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="shop-pre-title">THE HARVEST CATALOG</span>
          <h2 id="treasures-heading" className="section-title">Our Treasures</h2>
          <div className="section-underline"></div>
          <p className="section-subtitle">
            A curated collection of premium dry fruits—each pouch a carefully chosen treasure from the Silk Road.
          </p>
        </div>

        <div className="shop-toolbar">
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3 shop-grid">
          {filteredProducts.map((product) => {
            const sizes = product.variants.map((v) => v.weight).join(' · ');

            return (
              <div
                className="product-card portfolio-card"
                onClick={() => onProductClick(product)}
                key={product.id}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onProductClick(product);
                  }
                }}
              >
                {product.badge && <span className="product-badge">{product.badge}</span>}

                <div className="product-image-container">
                  <img
                    src={product.baseImage}
                    alt={`${product.name} — Kabuliwala&Co. premium ${product.category.toLowerCase()} packaging`}
                    className="product-card-img"
                    width={415}
                    height={766}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="product-card-overlay">
                    <button
                      type="button"
                      className="quick-view-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick(product);
                      }}
                    >
                      <Eye size={20} />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>

                <div className="product-card-info">
                  <span className="product-card-cat">{product.category}</span>
                  <h3 className="product-card-title">{product.name}</h3>

                  <div className="product-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < Math.floor(product.rating) ? 'var(--color-gold)' : 'none'}
                          color="var(--color-gold)"
                        />
                      ))}
                    </div>
                    <span className="reviews-count">{product.rating.toFixed(1)}</span>
                  </div>

                  <p className="product-card-desc">{product.description}</p>

                  <div className="product-card-footer portfolio-footer">
                    <span className="product-sizes">{sizes}</span>
                    <span className="view-more-link">Explore →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
