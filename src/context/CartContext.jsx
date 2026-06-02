import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Failed to persist storage', key, error);
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('ecommerce-cart', []));
  const [orders, setOrders] = useState(() => readStorage('ecommerce-orders', []));

  useEffect(() => {
    writeStorage('ecommerce-cart', cart);
  }, [cart]);

  useEffect(() => {
    writeStorage('ecommerce-orders', orders);
  }, [orders]);

  const totals = useMemo(() => {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.quantity * (item.price || 0), 0);
    return { itemCount, subtotal };
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const existingIndex = current.findIndex((item) => item.id === product.id);
      if (existingIndex >= 0) {
        const next = [...current];
        next[existingIndex].quantity += quantity;
        return next;
      }
      return [...current, { ...product, quantity }];
    });
  };

  const updateQuantity = (id, quantity) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const saveOrder = (order) => {
    setOrders((current) => [{ ...order, id: Date.now().toString() }, ...current]);
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        saveOrder,
        totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return context;
}
