import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  weight: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: string, weight: string) => void;
  updateQuantity: (id: string, weight: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  promoCode: string;
  applyPromoCode: (code: string) => boolean;
  discountPercentage: number;
  promoMessage: string;
  cartSubtotal: number;
  cartDiscount: number;
  cartTax: number;
  cartShipping: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kabuliwala_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  // Persist cart to local storage
  useEffect(() => {
    localStorage.setItem('kabuliwala_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (i) => i.id === item.id && i.weight === item.weight
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      }

      return [...prevItems, { ...item, quantity }];
    });
    // Auto-open drawer when adding
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, weight: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === id && item.weight === weight))
    );
  };

  const updateQuantity = (id: string, weight: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, weight);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.weight === weight
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setPromoCode('');
    setDiscountPercentage(0);
    setPromoMessage('');
  };

  const applyPromoCode = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'KABULI10') {
      setPromoCode(cleanCode);
      setDiscountPercentage(10);
      setPromoMessage('10% discount applied successfully!');
      return true;
    } else if (cleanCode === 'FREEKABULI') {
      setPromoCode(cleanCode);
      setDiscountPercentage(15);
      setPromoMessage('15% discount applied successfully!');
      return true;
    }
    setPromoMessage('Invalid coupon code.');
    return false;
  };

  // Pricing calculations
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartDiscount = (cartSubtotal * discountPercentage) / 100;
  
  // Tax (5% GST)
  const cartTax = Math.round((cartSubtotal - cartDiscount) * 0.05);

  // Shipping (Free above ₹999, else ₹50. Shipping is ₹0 if cart is empty)
  const cartShipping = cartSubtotal === 0 ? 0 : (cartSubtotal - cartDiscount) >= 999 ? 0 : 50;

  const cartTotal = cartSubtotal - cartDiscount + cartTax + cartShipping;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        promoCode,
        applyPromoCode,
        discountPercentage,
        promoMessage,
        cartSubtotal,
        cartDiscount,
        cartTax,
        cartShipping,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
