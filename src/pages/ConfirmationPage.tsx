import { useEffect, useState } from 'react';
import { Check, Receipt, Clock, Phone } from 'lucide-react';
import type { Order, OrderStatus } from '../types';
import { loadOrders, saveOrders } from '../storage';
import { navigate } from '../router';
import { SHOP } from '../data';

const STEPS: OrderStatus[] = ['Received', 'Preparing', 'Ready', 'Completed'];

export function ConfirmationPage({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null>(() => loadOrders().find((o) => o.id === orderId) ?? null);

  useEffect(() => {
    const t = setInterval(() => {
      setOrder(loadOrders().find((o) => o.id === orderId) ?? null);
    }, 3000);
    return () => clearInterval(t);
  }, [orderId]);

  // Kitchen simulation: if this tab placed the order, nudge its status forward
  // every ~25 seconds so the live status is visible on one device.
  useEffect(() => {
    const t = setInterval(() => {
      const orders = loadOrders();
      const target = orders.find((o) => o.id === orderId);
      if (!target || target.status === 'Completed') return;
      const next = STEPS[Math.min(STEPS.indexOf(target.status) + 1, 2)];
      if (next !== target.status) {
        target.status = next;
        target.statusHistory.push({ status: next, at: Date.now() });
        saveOrders(orders);
        setOrder({ ...target });
      }
    }, 25000);
    return () => clearInterval(t);
  }, [orderId]);

  if (!order) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="font-display text-2xl">Order not found</p>
        <button className="btn-red" onClick={() => navigate('/')}>Go home</button>
      </div>
    );
  }

  const stepIndex = STEPS.indexOf(order.status);

  return (
    <div className="py-6 max-w-lg mx-auto space-y-5">
      <div className="card p-6 text-center space-y-2">
        <div className="mx-auto w-20 h-20 rounded-full bg-green-100 grid place-items-center">
          <Check size={40} strokeWidth={3} className="text-green-600" />
        </div>
        <h1 className="font-display text-3xl">Order confirmed!</h1>
        <p className="font-display text-xl text-brand-red">#{order.number}</p>
        <p className="text-sm font-semibold text-brand-ink/60">
          {order.orderType} · {order.customerName} · {SHOP.hours}
        </p>
      </div>

      <div className="card p-5">
        <h2 className="font-display text-lg mb-4 flex items-center gap-2">
          <Clock size={20} /> Live status
        </h2>
        <ol className="space-y-0">
          {STEPS.map((step, i) => {
            const done = i <= stepIndex;
            const current = i === stepIndex;
            return (
              <li key={step} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={`grid place-items-center w-9 h-9 rounded-full border-3 shrink-0 transition-colors ${
                      done ? 'bg-brand-red border-brand-red text-white' : 'border-brand-ink/15 text-brand-ink/30 bg-white'
                    } ${current ? 'relative pulse-ring text-brand-red' : ''}`}
                  >
                    {done ? <Check size={16} strokeWidth={3} /> : <span className="w-2 h-2 rounded-full bg-current" />}
                  </span>
                  {i < STEPS.length - 1 && <span className={`w-1 flex-1 min-h-[24px] ${done ? 'bg-brand-red' : 'bg-brand-ink/10'}`} />}
                </div>
                <div className={`pb-5 ${current ? 'text-brand-red font-extrabold' : done ? 'font-bold' : 'text-brand-ink/40 font-bold'}`}>
                  {step}
                  {current && step !== 'Completed' && <p className="text-xs font-semibold text-brand-ink/50">We're on it right now</p>}
                  {step === 'Ready' && current && <p className="text-xs font-semibold text-brand-ink/50">Come grab it!</p>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="card p-5">
        <h2 className="font-display text-lg mb-3 flex items-center gap-2">
          <Receipt size={20} /> Order summary
        </h2>
        <div className="divide-y divide-brand-ink/5">
          {order.lines.map((l, i) => (
            <div key={i} className="flex justify-between py-2 text-sm font-semibold">
              <span>
                {l.qty} × {l.name}
                {l.addons.length > 0 && <span className="text-brand-ink/50"> + {l.addons.map((a) => a.label).join(', ')}</span>}
              </span>
              <span>₹{(l.unitPrice + l.addons.reduce((s, a) => s + a.price, 0)) * l.qty}</span>
            </div>
          ))}
          {order.note && <p className="text-xs text-brand-ink/50 py-2 font-semibold">Note: {order.note}</p>}
          <div className="flex justify-between py-2 font-display text-lg">
            <span>Total paid (demo)</span>
            <span>₹{order.total}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <a href={`tel:${SHOP.phone}`} className="btn-outline flex-1 !text-base">
          <Phone size={18} /> Call
        </a>
        <button className="btn-red flex-1" onClick={() => navigate('/menu')}>
          Order again
        </button>
      </div>
    </div>
  );
}
