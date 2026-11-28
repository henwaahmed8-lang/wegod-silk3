import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const CartContext = createContext();

export const FREE_SHIPPING_THRESHOLD = 500;

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("wegod-cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingCocoons, setFlyingCocoons] = useState([]);
  const [cartBounce, setCartBounce] = useState(false);
  const cartButtonRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem("wegod-cart", JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const triggerCocoonFlight = useCallback((event) => {
    if (!cartButtonRef.current) return;

    const targetRect = cartButtonRef.current.getBoundingClientRect();
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;

    if (event?.currentTarget) {
      const btnRect = event.currentTarget.getBoundingClientRect();
      startX = btnRect.left + btnRect.width / 2;
      startY = btnRect.top + btnRect.height / 2;
    } else if (event?.clientX && event?.clientY) {
      startX = event.clientX;
      startY = event.clientY;
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setFlyingCocoons((prev) => [...prev, { id, startX, startY, endX, endY }]);
  }, []);

  const handleCocoonComplete = useCallback((id) => {
    setFlyingCocoons((prev) => prev.filter((item) => item.id !== id));
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 550);
  }, []);

  const addToCart = useCallback(
    (product, event, quantity = 1) => {
      if (!product) return;

      if (event) {
        triggerCocoonFlight(event);
      }

      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { ...product, quantity }];
      });
    },
    [triggerCocoonFlight]
  );

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * item.quantity,
    0
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        remainingForFreeShipping,
        flyingCocoons,
        handleCocoonComplete,
        cartBounce,
        cartButtonRef,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}