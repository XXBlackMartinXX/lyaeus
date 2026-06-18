import { createContext, useContext, useMemo, useReducer, useState } from "react";

// Lightweight in-memory cart. No persistence — state lives for the session,
// which is appropriate for a concept build and keeps the demo self-contained.
const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const key = `${action.item.id}-${action.item.size}`;
      const existing = state.find((l) => l.key === key);
      if (existing) {
        return state.map((l) =>
          l.key === key ? { ...l, qty: l.qty + action.item.qty } : l
        );
      }
      return [...state, { ...action.item, key }];
    }
    case "remove":
      return state.filter((l) => l.key !== action.key);
    case "qty":
      return state.map((l) =>
        l.key === action.key ? { ...l, qty: Math.max(1, action.qty) } : l
      );
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, []);
  const [open, setOpen] = useState(false);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.price, 0);
    return {
      lines,
      open,
      count,
      subtotal,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      add: (item) => {
        dispatch({ type: "add", item: { qty: 1, ...item } });
        setOpen(true);
      },
      remove: (key) => dispatch({ type: "remove", key }),
      setQty: (key, qty) => dispatch({ type: "qty", key, qty }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [lines, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
