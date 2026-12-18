import { useState } from 'react';
import { Store, ShoppingBag, Car, User, Phone, StickyNote, ChevronLeft, ShieldCheck } from 'lucide-react';
import type { Order, OrderType } from '../types';
import { useCart, lineTotal } from '../cartContext';
import { navigate } from '../router';

const ORDER_TYPES: { id: OrderType; icon: React.ReactNode; hint: string }[] = [
  { id: 'Pickup', icon: <ShoppingBag size={22} />, hint: 'Grab from the counter' },
  { id: 'Dine-in', icon: <Store size={22} />, hint: 'Sit and enjoy' },
  { id: 'Curbside pickup', icon: <Car size={22} />, hint: 'We bring it to your car' },
];

export function CheckoutPage({ onPlaceOrder }: { onPlaceOrder: (draft: Omit<Order, 'id' | 'number' | 'status' | 'createdAt' | 'statusHistory' | 'lines' | 'total'>) => void }) {
  const { lines, total, orderType, setOrderType, clear } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  if (lines.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="text-5xl">🛒</p>
        <h1 className="font-display text-2xl">Your cart is empty</h1>
        <button className="btn-red" onClick={() => navigate('/menu')}>
          Browse the menu
        </button>
      </div>
    );
  }

  const submit = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!/^[0-9+\-\s]{10,}$/.test(phone.trim())) {
      setError('Please enter a valid phone number');
      return;
    }
    onPlaceOrder({ customerName: name.trim(), phone: phone.trim(), note: note.trim(), orderType });
    clear();
  };

  return (
    <div className="py-5 space-y-5 max-w-lg mx-auto">
      <button onClick={() => navigate('/menu')} className="flex items-center gap-1 font-bold text-brand-ink/60">
        <ChevronLeft size={20} /> Back to menu
      </button>
      <h1 className="font-display text-3xl">Checkout</h1>

      <section className="space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50">1 · Order type</p>
        <div className="grid grid-cols-3 gap-2">
          {ORDER_TYPES.map((t) => (
            <button
              key={t.id}
              onClick={() => setOrderType(t.id)}
              className={`card flex flex-col items-center gap-1 py-4 px-2 border-3 transition-colors ${
                orderType === t.id ? 'border-brand-red bg-brand-red/5' : 'border-transparent'
              }`}
            >
              <span className={orderType === t.id ? 'text-brand-red' : 'text-brand-ink/50'}>{t.icon}</span>
              <span className="font-extrabold text-sm leading-tight text-center">{t.id === 'Curbside pickup' ? 'Curbside' : t.id}</span>
              <span className="text-[10px] text-brand-ink/50 font-semibold text-center leading-tight">{t.hint}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50">2 · Your details</p>
        <label className="relative block">
          <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/40" />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-chunky border-3 border-brand-ink/15 bg-white pl-12 pr-4 py-3.5 font-semibold focus:outline-none focus:border-brand-red"
          />
        </label>
        <label className="relative block">
          <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/40" />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            inputMode="tel"
            placeholder="Phone number"
            className="w-full rounded-chunky border-3 border-brand-ink/15 bg-white pl-12 pr-4 py-3.5 font-semibold focus:outline-none focus:border-brand-red"
          />
        </label>
        <label className="relative block">
          <StickyNote size={18} className="absolute left-4 top-4 text-brand-ink/40" />
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Note (optional) - e.g. less spicy, no onion"
            rows={2}
            className="w-full rounded-chunky border-3 border-brand-ink/15 bg-white pl-12 pr-4 py-3 font-semibold focus:outline-none focus:border-brand-red resize-none"
          />
        </label>
      </section>

      <section className="space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50">3 · Review</p>
        <div className="card divide-y divide-brand-ink/5">
          {lines.map((line) => (
            <div key={line.itemId + line.spiceLevel} className="flex justify-between gap-3 p-3 text-sm font-semibold">
              <span>
                {line.qty} × {line.name}
                {line.addons.length > 0 && <span className="text-brand-ink/50"> + {line.addons.map((a) => a.label).join(', ')}</span>}
              </span>
              <span className="font-extrabold">₹{lineTotal(line)}</span>
            </div>
          ))}
          <div className="flex justify-between p-3 font-display text-lg">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>
      </section>

      {error && <p className="bg-red-100 text-red-800 font-bold rounded-xl px-4 py-3 text-sm">{error}</p>}

      <button className="btn-red w-full" onClick={submit}>
        Pay ₹{total} · Demo
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-ink/40">
        <ShieldCheck size={14} /> Demo checkout - no real payment is taken
      </p>
    </div>
  );
}
