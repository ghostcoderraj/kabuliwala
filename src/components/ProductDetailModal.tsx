import React, { useState, useEffect } from 'react';
import type { Product } from './Shop';
import { X, Star, ShieldCheck, Leaf, Wind, Check } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  useEffect(() => {
    setSelectedVariantIndex(0);
  }, [product]);

  if (!product) return null;

  const activeVariant = product.variants[selectedVariantIndex];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={24} />
        </button>

        <div className="modal-content grid-2">
          <div className="modal-visual-panel">
            <div className="modal-img-container">
              <img
                src={product.baseImage}
                alt={`${product.name} — Kabuliwala&Co. official pouch`}
                className="modal-main-img animate-float"
                width={415}
                height={766}
              />
            </div>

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

          <div className="modal-details-panel">
            <span className="modal-cat-tag">{product.category}</span>
            <h2 className="modal-title">{product.name}</h2>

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
            </div>

            <p className="modal-description">{product.longDescription}</p>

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

            <div className="modal-selector-group">
              <span className="selector-group-label">Available sizes</span>
              <div className="modal-pills portfolio-pills">
                {product.variants.map((variant, index) => (
                  <button
                    key={variant.weight}
                    type="button"
                    onClick={() => setSelectedVariantIndex(index)}
                    className={`modal-pill ${selectedVariantIndex === index ? 'active' : ''}`}
                  >
                    <span className="pill-weight">{variant.weight}</span>
                  </button>
                ))}
              </div>
              <p className="portfolio-size-note">
                Showcasing {activeVariant.weight} pack — part of the Kabuliwala&Co. collection.
              </p>
            </div>

            <button type="button" className="btn btn-primary modal-close-action" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
