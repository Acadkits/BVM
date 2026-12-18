import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartAddon, CartLine, MenuItem, OrderType, SpiceLevel } from './types';

export const CART_KEY = 'bvm.cart.v1';

interface CartContextValue {
  lines: CartLine[];
  orderType: OrderType;
  setOrderType: (t: OrderType) => void;
  add: (item: MenuItem, spice: SpiceLevel, addons: CartAddon[]) => void;
  setQty: (idx: number, qty: number) => void;
  count: number;
  total: number;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function lineTotal(line: CartLine) {
  return (line.unitPrice + line.addons.reduce((s, a) => s + a.price, 0)) * line.qty;
}

// Two lines match when item, spice level and addon set are identical,
// so they can be merged into one quantity row.
function sameLine(a: CartLine, b: CartLine) {
  const ka = a.addons.map((x) => x.id).sort().join(',');
  const kb = b.addons.map((x) => x.id).sort().join(',');
  return a.itemId === b.itemId && a.spiceLevel === b.spiceLevel && ka === kb;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]') as CartLine[];
    } catch {
      return [];
    }
  });
  const [orderType, setOrderType] = useState<OrderType>('Pickup');

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      // ignore
    }
  }, [lines]);

  const add = useCallback((item: MenuItem, spice: SpiceLevel, addons: CartAddon[]) => {
    setLines((prev) => {
      const candidate: CartLine = { itemId: item.id, name: item.name, unitPrice: item.price, qty: 1, image: item.image, spiceLevel: spice, addons };
      if (prev.some((l) => sameLine(l, candidate))) {
        return prev.map((l) => (sameLine(l, candidate) ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, candidate];
    });
  }, []);

  const setQty = useCallback((idx: number, qty: number) => {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((_, i) => i !== idx);
      return prev.map((l, i) => (i === idx ? { ...l, qty } : l));
    });
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => s + lineTotal(l), 0);
    return { lines, orderType, setOrderType, add, setQty, count, total, clear };
  }, [lines, orderType, add, setQty, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
