import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShieldCheck, Sparkles, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    promoCode,
    applyPromoCode,
    promoMessage,
    cartSubtotal,
    cartDiscount,
    cartTax,
    cartShipping,
    cartTotal,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'payment' | 'success'>('cart');
  
  // Shipping Form State
  const [shippingForm, setShippingForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });
  
  // Payment Form State
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });
  const [upiId, setUpiId] = useState('');
  
  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  if (!isCartOpen) return null;

  const handleCouponApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyPromoCode(couponInput);
    }
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate shipping fields
    const newErrors: Record<string, string> = {};
    if (!shippingForm.name.trim()) newErrors.name = 'Name is required';
    if (!shippingForm.email.trim() || !/\S+@\S+\.\S+/.test(shippingForm.email)) newErrors.email = 'Valid email is required';
    if (!shippingForm.phone.trim() || shippingForm.phone.length < 10) newErrors.phone = 'Valid 10-digit phone is required';
    if (!shippingForm.address.trim()) newErrors.address = 'Address is required';
    if (!shippingForm.city.trim()) newErrors.city = 'City is required';
    if (!shippingForm.pincode.trim() || shippingForm.pincode.length !== 6) newErrors.pincode = '6-digit pincode is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setCheckoutStep('payment');
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (paymentMethod === 'card') {
      if (cardDetails.number.replace(/\s/g, '').length !== 16) newErrors.cardNumber = '16-digit card number is required';
      if (!cardDetails.expiry.includes('/')) newErrors.cardExpiry = 'Expiry MM/YY is required';
      if (cardDetails.cvv.length !== 3) newErrors.cardCvv = '3-digit CVV is required';
    } else {
      if (!upiId.includes('@')) newErrors.upi = 'Valid UPI ID (e.g. name@okhdfc) is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setIsSubmitting(true);

      // Simulate payment processing
      setTimeout(() => {
        setIsSubmitting(false);
        const orderId = `KAB-${Math.floor(100000 + Math.random() * 900000)}`;
        setGeneratedOrderId(orderId);
        setCheckoutStep('success');
        clearCart();
      }, 2000);
    }
  };

  const closeAndReset = () => {
    setIsCartOpen(false);
    // If order was successful, reset state back to cart
    if (checkoutStep === 'success') {
      setCheckoutStep('cart');
    }
  };

  return (
    <div className="cart-backdrop" onClick={closeAndReset}>
      <div className="cart-drawer-container" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="header-title-box">
            <ShoppingBag size={20} color="var(--color-gold)" />
            <h2>
              {checkoutStep === 'cart' && 'Your Shopping Bag'}
              {checkoutStep === 'shipping' && 'Shipping Details'}
              {checkoutStep === 'payment' && 'Payment Gateway'}
              {checkoutStep === 'success' && 'Order Placed!'}
            </h2>
          </div>
          <button className="drawer-close" onClick={closeAndReset} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="drawer-body">
          {/* Step 1: Cart Items */}
          {checkoutStep === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="empty-cart-state text-center">
                  <div className="empty-icon-box">
                    <ShoppingBag size={48} />
                  </div>
                  <h3>Your bag is empty!</h3>
                  <p>Journey back to the harvest store and add some of our premium dry fruit packs.</p>
                  <button className="btn btn-primary empty-shop-btn" onClick={() => setIsCartOpen(false)}>
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={`${item.id}-${item.weight}`}>
                      <img src={item.image} alt={item.name} className="cart-item-thumb" />
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">{item.name}</h4>
                        <span className="cart-item-weight">Weight: {item.weight}</span>
                        <div className="cart-item-price-row">
                          <span className="cart-item-price">₹{item.price * item.quantity}</span>
                          <span className="cart-item-unit-price">(₹{item.price} each)</span>
                        </div>
                        
                        <div className="cart-item-actions">
                          <div className="cart-qty-adjust">
                            <button 
                              onClick={() => updateQuantity(item.id, item.weight, item.quantity - 1)}
                              className="cart-qty-btn"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="cart-qty-num">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.weight, item.quantity + 1)}
                              className="cart-qty-btn"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id, item.weight)}
                            className="cart-remove-btn"
                            title="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Step 2: Shipping Form */}
          {checkoutStep === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="checkout-form">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={shippingForm.name}
                  onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                  placeholder="John Doe" 
                />
                {errors.name && <span className="field-err">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  value={shippingForm.email}
                  onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                  placeholder="john@example.com" 
                />
                {errors.email && <span className="field-err">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Phone Number (10 digits)</label>
                <input 
                  type="tel" 
                  value={shippingForm.phone}
                  onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                  placeholder="9876543210" 
                />
                {errors.phone && <span className="field-err">{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <textarea 
                  rows={3}
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  placeholder="Apartment, Street Name, Landmark"
                />
                {errors.address && <span className="field-err">{errors.address}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    value={shippingForm.city}
                    onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                    placeholder="Mumbai" 
                  />
                  {errors.city && <span className="field-err">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>Pincode (6 digits)</label>
                  <input 
                    type="text" 
                    maxLength={6}
                    value={shippingForm.pincode}
                    onChange={(e) => setShippingForm({ ...shippingForm, pincode: e.target.value })}
                    placeholder="400001" 
                  />
                  {errors.pincode && <span className="field-err">{errors.pincode}</span>}
                </div>
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-secondary" onClick={() => setCheckoutStep('cart')}>
                  Back to Bag
                </button>
                <button type="submit" className="btn btn-primary">
                  Proceed to Pay
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Payment Gateway Simulation */}
          {checkoutStep === 'payment' && (
            <form onSubmit={handlePaymentSubmit} className="checkout-form">
              <div className="payment-method-selector">
                <button
                  type="button"
                  className={`payment-method-tab ${paymentMethod === 'upi' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  UPI (GPay / PhonePe / Paytm)
                </button>
                <button
                  type="button"
                  className={`payment-method-tab ${paymentMethod === 'card' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  Credit / Debit Card
                </button>
              </div>

              {paymentMethod === 'upi' ? (
                <div className="payment-body animate-fade-in-up">
                  <div className="form-group">
                    <label>Enter UPI ID</label>
                    <input 
                      type="text" 
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@okaxis" 
                    />
                    {errors.upi && <span className="field-err">{errors.upi}</span>}
                    <p className="payment-hint">Enter your UPI ID and accept the notification in your UPI application.</p>
                  </div>
                </div>
              ) : (
                <div className="payment-body animate-fade-in-up">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      maxLength={19}
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim() })}
                      placeholder="4321 8765 2341 0987" 
                    />
                    {errors.cardNumber && <span className="field-err">{errors.cardNumber}</span>}
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date (MM/YY)</label>
                      <input 
                        type="text" 
                        maxLength={5}
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        placeholder="12/29" 
                      />
                      {errors.cardExpiry && <span className="field-err">{errors.cardExpiry}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV / CVC</label>
                      <input 
                        type="password" 
                        maxLength={3}
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                        placeholder="***" 
                      />
                      {errors.cardCvv && <span className="field-err">{errors.cardCvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              <div className="security-assurance">
                <ShieldCheck size={18} color="var(--color-maroon)" />
                <span>128-bit SSL Secure Payment Gateway. Simulated Sandbox.</span>
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-secondary" onClick={() => setCheckoutStep('shipping')} disabled={isSubmitting}>
                  Back to Shipping
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Verifying Transaction...' : `Pay ₹${cartTotal}`}
                </button>
              </div>
            </form>
          )}

          {/* Step 4: Checkout Success Confirmation */}
          {checkoutStep === 'success' && (
            <div className="checkout-success-container text-center animate-fade-in-up">
              <div className="success-badge-box">
                <Sparkles size={36} className="sparkle-gold animate-float" />
              </div>
              <h3 className="success-headline">Order Confirmed!</h3>
              <p className="success-para">
                Thank you for buying from <strong>Kabuliwala&Co.</strong> Your payment has been processed and mock verified.
              </p>
              
              <div className="order-details-card">
                <div className="order-row">
                  <span>Order ID:</span>
                  <strong>{generatedOrderId}</strong>
                </div>
                <div className="order-row">
                  <span>Ship To:</span>
                  <span>{shippingForm.name}</span>
                </div>
                <div className="order-row">
                  <span>Delivery Address:</span>
                  <span>{shippingForm.address}, {shippingForm.city} ({shippingForm.pincode})</span>
                </div>
              </div>
              
              <p className="success-hint">A virtual shipment notice with updates will be sent to <strong>{shippingForm.email}</strong>.</p>
              
              <button className="btn btn-primary success-continue-btn" onClick={closeAndReset}>
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer calculations summary (hide on success step) */}
        {checkoutStep !== 'success' && cartItems.length > 0 && (
          <div className="drawer-footer">
            {/* Promo Code Coupon block */}
            {checkoutStep === 'cart' && (
              <form onSubmit={handleCouponApply} className="coupon-form">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter Promo Code (KABULI10)"
                  className="coupon-input"
                />
                <button type="submit" className="btn btn-primary coupon-btn">Apply</button>
              </form>
            )}

            {promoMessage && (
              <div className={`promo-feedback ${promoCode ? 'success' : 'error'}`}>
                {promoMessage}
              </div>
            )}

            {/* Calculations layout */}
            <div className="pricing-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="summary-row discount">
                  <span>Promo Code Applied ({promoCode})</span>
                  <span>- ₹{cartDiscount}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Estimated GST (5%)</span>
                <span>₹{cartTax}</span>
              </div>
              <div className="summary-row">
                <span>Shipping Charges</span>
                <span>
                  {cartShipping === 0 ? <strong className="shipping-free">FREE</strong> : `₹${cartShipping}`}
                </span>
              </div>
              {cartSubtotal < 999 && cartDiscount === 0 && (
                <div className="shipping-reminder">
                  Add <strong>₹{999 - cartSubtotal}</strong> more for <strong>FREE DELIVERY</strong>.
                </div>
              )}
              <div className="total-divider"></div>
              <div className="summary-row grand-total">
                <span>Grand Total</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>

            {/* Primary Action Button */}
            {checkoutStep === 'cart' && (
              <button 
                className="btn btn-gold checkout-primary-action"
                onClick={() => setCheckoutStep('shipping')}
              >
                Checkout Now
              </button>
            )}
          </div>
        )}
      </div>

      
    </div>
  );
};
