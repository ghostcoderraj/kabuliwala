import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Eye } from 'lucide-react';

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
    name: 'Premium Cashew Mix',
    category: 'Cashews',
    description: 'A perfect blend of roasted cashews, almonds, raisins & walnut kernels.',
    longDescription: 'Our signature mix. Hand-selected premium cashews combined with high-grade California almonds, premium sweet raisins, and buttery walnut kernels. Roast-salted to perfection in small batches to preserve flavor and crunch.',
    rating: 5.0,
    reviewsCount: 128,
    badge: 'BEST SELLER',
    baseImage: '/assets/kabuliwala_product_bag.png',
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
    badge: 'NEW ARRIVAL',
    baseImage: '/assets/kabuliwala_product_bag.png', // Filtered golden in css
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
    baseImage: '/assets/kabuliwala_product_bag.png',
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
    baseImage: '/assets/kabuliwala_product_bag.png',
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
    baseImage: '/assets/kabuliwala_product_bag.png',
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
    baseImage: '/assets/kabuliwala_product_bag.png',
    variants: [
      { weight: '500g', price: 1499 }
    ]
  }
];

export const Shop: React.FC<ShopProps> = ({ onProductClick }) => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('best');
  
  // Track selected variant indices per product card
  const [selectedVariantIndices, setSelectedVariantIndices] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    products.forEach((p) => {
      initial[p.id] = 0; // default to first variant (25g or 500g)
    });
    return initial;
  });

  const categories = ['All', 'Cashews', 'Almonds', 'Pistachios', 'Walnuts', 'Gifts'];

  const handleVariantChange = (productId: string, index: number) => {
    setSelectedVariantIndices((prev) => ({
      ...prev,
      [productId]: index
    }));
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // prevent opening details modal
    const variantIndex = selectedVariantIndices[product.id];
    const selectedVariant = product.variants[variantIndex];
    
    addToCart({
      id: `${product.id}-${selectedVariant.weight}`,
      name: product.name,
      price: selectedVariant.price,
      weight: selectedVariant.weight,
      image: product.baseImage
    }, 1);
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'All') return true;
    return product.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aPrice = a.variants[selectedVariantIndices[a.id] || 0].price;
    const bPrice = b.variants[selectedVariantIndices[b.id] || 0].price;
    
    if (sortBy === 'price-low') {
      return aPrice - bPrice;
    } else if (sortBy === 'price-high') {
      return bPrice - aPrice;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // 'best' seller default ordering
  });

  return (
    <>
      <section id="shop" className="shop-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="shop-pre-title">THE HARVEST CATALOG</span>
          <h2 className="section-title">Shop All Products</h2>
          <div className="section-underline"></div>
          <p className="section-subtitle">
            Premium quality dry fruits sealed with fresh nitrogen inside protective bags featuring our Mascot.
          </p>
        </div>

        {/* Filters and Sorting bar */}
        <div className="shop-toolbar">
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sort-wrapper">
            <label htmlFor="sort-select" className="sort-label">Sort By:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="best">Bestsellers First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid-3 shop-grid">
          {sortedProducts.map((product) => {
            const variantIndex = selectedVariantIndices[product.id] || 0;
            const activeVariant = product.variants[variantIndex];
            
            // CSS Filters for visual variation of mock bags
            let imageStyle = {};
            if (product.id === 'royal-almonds') {
              imageStyle = { filter: 'hue-rotate(-15deg) brightness(1.05)' };
            } else if (product.id === 'exotic-pistachios') {
              imageStyle = { filter: 'hue-rotate(60deg) saturate(0.95)' };
            } else if (product.id === 'heritage-walnuts') {
              imageStyle = { filter: 'sepia(0.2) saturate(0.9) brightness(0.95)' };
            } else if (product.id === 'saffron-cashews') {
              imageStyle = { filter: 'hue-rotate(-45deg) saturate(1.2)' };
            } else if (product.id === 'festive-box') {
              imageStyle = { filter: 'hue-rotate(180deg) brightness(0.8)' };
            }

            return (
              <div 
                className="product-card" 
                onClick={() => onProductClick(product)}
                key={product.id}
              >
                {/* Badge */}
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}

                {/* Product Image Panel */}
                <div className="product-image-container">
                  <img 
                    src={product.baseImage} 
                    alt={product.name} 
                    className="product-card-img"
                    style={imageStyle}
                  />
                  <div className="product-card-overlay">
                    <button 
                      className="quick-view-btn" 
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick(product);
                      }}
                      title="Quick View"
                    >
                      <Eye size={20} />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Card details */}
                <div className="product-card-info">
                  <span className="product-card-cat">{product.category}</span>
                  <h3 className="product-card-title">{product.name}</h3>
                  
                  {/* Rating */}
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
                    <span className="reviews-count">({product.reviewsCount} reviews)</span>
                  </div>

                  <p className="product-card-desc">{product.description}</p>

                  {/* Weight Selector */}
                  <div className="weight-selector-row" onClick={(e) => e.stopPropagation()}>
                    <span className="selector-title">Weight:</span>
                    <div className="weight-pills">
                      {product.variants.map((v, i) => (
                        <button
                          key={v.weight}
                          onClick={() => handleVariantChange(product.id, i)}
                          className={`weight-pill ${variantIndex === i ? 'active' : ''}`}
                        >
                          {v.weight}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price and Cart Row */}
                  <div className="product-card-footer" onClick={(e) => e.stopPropagation()}>
                    <div className="product-card-price">
                      <span className="price-symbol">₹</span>
                      <span className="price-amount">{activeVariant.price}</span>
                    </div>
                    <button 
                      onClick={(e) => handleAddToCart(e, product)}
                      className="btn btn-primary add-to-cart-btn"
                    >
                      <ShoppingCart size={16} />
                      <span>Add To Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  </>
  );
};
