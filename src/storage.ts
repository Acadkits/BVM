import type { MenuItem, Order } from './types';
import { seedMenu } from './data';

const MENU_KEY = 'bvm.menu.v1';
const ORDERS_KEY = 'bvm.orders.v1';
const NEXT_NUM_KEY = 'bvm.nextOrderNumber.v1';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable (private mode) - demo keeps running in memory
  }
}

export function loadMenu(): MenuItem[] {
  return read<MenuItem[]>(MENU_KEY, seedMenu());
}

export function saveMenu(menu: MenuItem[]) {
  write(MENU_KEY, menu);
}

export function loadOrders(): Order[] {
  return read<Order[]>(ORDERS_KEY, []);
}

export function saveOrders(orders: Order[]) {
  write(ORDERS_KEY, orders);
}

export function nextOrderNumber(): number {
  const n = Number(read<number>(NEXT_NUM_KEY, 101));
  write(NEXT_NUM_KEY, n + 1);
  return n;
}

const FAKE_NAMES = ['Rajesh P.', 'Nidhi S.', 'Manav D.', 'Krupa M.', 'Harsh T.', 'Dipti R.', 'Jay B.', 'Falguni K.'];
const FAKE_PHONES = ['98765 43210', '98111 22334', '97250 11223', '99043 55667', '95587 09912', '93777 45201', '90999 88112', '94260 77345'];

export function seedPastOrders(): Order[] {
  const statuses = ['Completed', 'Completed', 'Completed', 'Ready', 'Completed', 'Completed', 'Completed', 'Completed'] as const;
  return statuses.map((status, i) => {
    const createdAt = Date.now() - (i + 1) * 3600_000 - Math.floor(Math.random() * 40 * 60_000);
    const lines = [
      { itemId: 'v1', name: 'Vada Pav', unitPrice: 25, qty: 2 + (i % 3), image: '', addons: [] },
      ...(i % 2 === 0 ? [{ itemId: 'b1', name: 'Masala Chai', unitPrice: 20, qty: 2, image: '', addons: [] }] : []),
      ...(i % 3 === 0 ? [{ itemId: 'm1', name: 'Bombay Misal Pav', unitPrice: 79, qty: 1, image: '', addons: [{ id: 'extra-pav', label: 'Extra Pav', price: 10 }] }] : []),
    ];
    return {
      id: `seed-${i + 1}`,
      number: 100 - (8 - i),
      customerName: FAKE_NAMES[i],
      phone: FAKE_PHONES[i],
      note: '',
      orderType: (['Pickup', 'Dine-in', 'Curbside pickup'] as const)[i % 3],
      lines,
      total: lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0),
      status,
      createdAt,
      statusHistory: [{ status: 'Received' as const, at: createdAt }],
    };
  });
}

export function ensureSeeded() {
  if (!localStorage.getItem(ORDERS_KEY)) {
    saveOrders(seedPastOrders());
  }
}
