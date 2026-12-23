import { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "glacier-cart";

function cartReducer(items, action) {
  switch (action.type) {
    case "add": {
      const { id, title, price, image } = action.product;
      if (items.some((item) => item.id === id)) {
        return items.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { id, title, price, image, quantity: 1 }];
    }
    case "remove":
      return items.filter((item) => item.id !== action.id);
    case "update":
      if (action.quantity < 1)
        return items.filter((item) => item.id !== action.id);
      return items.map((item) =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item,
      );
    case "clear":
      return [];
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    addToCart: (product) => dispatch({ type: "add", product }),
    removeFromCart: (id) => dispatch({ type: "remove", id }),
    updateQuantity: (id, quantity) =>
      dispatch({ type: "update", id, quantity }),
    clearCart: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
