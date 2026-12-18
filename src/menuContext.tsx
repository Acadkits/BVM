import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { MenuItem } from './types';
import { loadMenu, saveMenu } from './storage';

interface MenuContextValue {
  items: MenuItem[];
  update: (id: string, patch: Partial<MenuItem>) => void;
  addItem: (item: Omit<MenuItem, 'id'>) => void;
}

const MenuContext = createContext<MenuContextValue | null>(null);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MenuItem[]>(() => loadMenu());

  useEffect(() => {
    saveMenu(items);
  }, [items]);

  const value: MenuContextValue = {
    items,
    update: (id, patch) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i))),
    addItem: (item) =>
      setItems((prev) => [
        ...prev,
        { ...item, id: `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` },
      ]),
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenu must be used inside MenuProvider');
  return ctx;
}
