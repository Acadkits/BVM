export type Category = 'Misal Pav' | 'Vada Pav' | 'Chaat' | 'Sandwiches' | 'Beverages';

export type OrderType = 'Pickup' | 'Dine-in' | 'Curbside pickup';

export type OrderStatus = 'Received' | 'Preparing' | 'Ready' | 'Completed';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  veg: boolean;
  hidden: boolean;
  soldOut: boolean;
}

export interface CartAddon {
  id: string;
  label: string;
  price: number;
}

export interface CartLine {
  itemId: string;
  name: string;
  unitPrice: number;
  qty: number;
  image: string;
  spiceLevel?: SpiceLevel;
  addons: CartAddon[];
}

export type SpiceLevel = 'Mild' | 'Medium' | 'Spicy';

export interface Order {
  id: string;
  number: number;
  customerName: string;
  phone: string;
  note: string;
  orderType: OrderType;
  lines: CartLine[];
  total: number;
  status: OrderStatus;
  createdAt: number;
  statusHistory: { status: OrderStatus; at: number }[];
}

export const NEXT_STATUS: Record<OrderStatus, OrderStatus | null> = {
  Received: 'Preparing',
  Preparing: 'Ready',
  Ready: 'Completed',
  Completed: null,
};

export const ADDONS: CartAddon[] = [
  { id: 'extra-pav', label: 'Extra Pav', price: 10 },
  { id: 'extra-cheese', label: 'Extra Cheese', price: 20 },
  { id: 'extra-farsan', label: 'Extra Farsan', price: 15 },
];

export const SPICE_LEVELS: { id: SpiceLevel; emoji: string }[] = [
  { id: 'Mild', emoji: ' Chill' },
  { id: 'Medium', emoji: '🌶' },
  { id: 'Spicy', emoji: '🔥' },
];
