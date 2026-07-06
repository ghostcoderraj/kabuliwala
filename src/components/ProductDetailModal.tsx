import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from './Shop';
import { X, Star, Plus, Minus, ShieldCheck, Leaf, Wind, Check } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { addToCart, setIsCartOpen } = useCart();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Reset local state when product changes
  useEffect(() => {
    setSelectedVariantIndex(0);
    setQuantity(1);
    setIsAdded(false);
  }, [product]);

  if (!product) return null;

  const activeVariant = product.variants[selectedVariantIndex];
  const reviews = [
    { name: 'Aarav Mehta', rating: 5, date: 'June 14, 2026', comment: 'Absolutely fresh! The nitrogen sealing really works. The crunch on the cashews is top notch.' },
    { name: 'Priya Sharma', rating: 5, date: 'May 28, 2026', comment: 'Extremely premium packaging, perfect for gifting. The almonds are enormous and sweet.' },
    { name: 'Rahul Nair', rating: 4, date: 'May 04, 2026', comment: 'Superb quality cashews and raisins. The walnuts are clean without any bitter shells.' }
  ];

  const handleAddToCart = () => {
    addToCart({
      id: `${product.id}-${activeVariant.weight}`,
      name: product.name,
      price: activeVariant.price,
      weight: activeVariant.weight,
      image: product.baseImage
    }, quantity);
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart({
      id: `${product.id}-${activeVariant.weight}`,
      name: product.name,
      price: activeVariant.price,
      weight: activeVariant.weight,
      image: product.baseImage
    }, quantity);
    
    onClose();
    setIsCartOpen(true);
  };

  // Mock CSS hue filters for matching shop catalog variations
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
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="modal-content grid-2">
          {/* Left: Product Images Panel */}
          <div className="modal-visual-panel">
            <div className="modal-img-container">
              <img 
                src={product.baseImage} 
                alt={product.name} 
                className="modal-main-img animate-float"
                style={imageStyle}
              />
            </div>
            
            {/* Small icon thumbnails indicating safety features */}
            <div className="badge-thumbnails">
              <div className="thumbnail-badge">
                <Wind size={18} />
                <span>N₂ Sealed</span>
              </div>
              <div className="thumbnail-badge">
                <ShieldCheck size={18} />
                <span>Grade-A</span>
              </div>
              <div className="thumbnail-badge">
                <Leaf size={18} />
                <span>Raw Purity</span>
              </div>
            </div>
          </div>

          {/* Right: Product Details Panel */}
          <div className="modal-details-panel">
            <span className="modal-cat-tag">{product.category}</span>
            <h1 className="modal-title">{product.name} ({activeVariant.weight})</h1>
            
            {/* Rating row */}
            <div className="modal-rating-row">
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.floor(product.rating) ? 'var(--color-gold)' : 'none'} 
                    color="var(--color-gold)"
                  />
                ))}
              </div>
              <span className="rating-text">{product.rating.toFixed(1)} / 5.0</span>
              <span className="rating-divider">|</span>
              <span className="reviews-count-text">{product.reviewsCount} customer reviews</span>
            </div>

            {/* Live Price display */}
            <div className="modal-price-display">
              <span className="modal-price-symbol">₹</span>
              <span className="modal-price-val">{activeVariant.price}</span>
              <span className="tax-inclusive-tag">inclusive of all taxes</span>
            </div>

            {/* Description details */}
            <p className="modal-description">{product.longDescription}</p>

            {/* Badges details block */}
            <div className="features-checklist">
              <div className="feature-check-item">
                <span className="check-box"><Check size={14} /></span>
                <span><strong>Nitrogen Sealed:</strong> Zero oxidation process.</span>
              </div>
              <div className="feature-check-item">
                <span className="check-box"><Check size={14} /></span>
                <span><strong>Premium Quality:</strong> Grade-A selection of nuts.</span>
              </div>
              <div className="feature-check-item">
                <span className="check-box"><Check size={14} /></span>
                <span><strong>Freshly Packed:</strong> Directly from farm to package.</span>
              </div>
            </div>

            {/* Weight selector */}
            <div className="modal-selector-group">
              <span className="selector-group-label">Select Weight / Pack:</span>
              <div className="modal-pills">
                {product.variants.map((variant, index) => (
                  <button
                    key={variant.weight}
                    onClick={() => setSelectedVariantIndex(index)}
                    className={`modal-pill ${selectedVariantIndex === index ? 'active' : ''}`}
                  >
                    <span className="pill-weight">{variant.weight}</span>
                    <span className="pill-price">₹{variant.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Actions Block */}
            <div className="modal-actions-group">
              <div className="quantity-adjuster">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="qty-btn"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="qty-number">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="qty-btn"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="action-buttons-wrapper">
                <button 
                  onClick={handleAddToCart}
                  className={`btn ${isAdded ? 'btn-gold' : 'btn-primary'} modal-add-cart`}
                >
                  {isAdded ? (
                    <>
                      <Check size={16} />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <span>Add To Cart</span>
                    </>
                  )}
                </button>
                <button onClick={handleBuyNow} className="btn btn-gold modal-buy-now">
                  Buy Now
                </button>
              </div>
            </div>

            {/* Reviews Section inside modal */}
            <div className="modal-reviews-section">
              <h3 className="reviews-section-title">Verified Reviews</h3>
              <div className="reviews-list">
                {reviews.map((rev, index) => (
                  <div className="review-item" key={index}>
                    <div className="review-meta">
                      <span className="reviewer-name">{rev.name}</span>
                      <span className="review-date">{rev.date}</span>
                    </div>
                    <div className="review-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={12} 
                          fill={i < rev.rating ? 'var(--color-gold)' : 'none'} 
                          color="var(--color-gold)"
                        />
                      ))}
                    </div>
                    <p className="review-comment">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      
    </div>
  );
};
