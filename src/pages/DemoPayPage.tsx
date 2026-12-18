import { useEffect, useState } from 'react';
import { Check, ShieldCheck, Loader2 } from 'lucide-react';
import type { Order } from '../types';
import { SHOP } from '../data';

declare global {
  interface Window {
    Razorpay?: unknown;
  }
}

export function DemoPayPage({ order, onPaid }: { order: Order; onPaid: () => void }) {
  const [phase, setPhase] = useState<'form' | 'processing' | 'done'>('form');
  const upiId = 'bvm@okdemo';

  useEffect(() => {
    if (phase === 'processing') {
      const t = setTimeout(() => {
        setPhase('done');
        setTimeout(onPaid, 1400);
      }, 2200);
      return () => clearTimeout(t);
    }
  }, [phase, onPaid]);

  return (
    <div className="py-6 max-w-md mx-auto min-h-[70vh] flex flex-col">
      <div className="bg-brand-ink text-white rounded-3xl p-5 flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[#0C2451] grid place-items-center font-display text-[#3395FF] text-xs">R</div>
        <div>
          <p className="font-display text-lg">Razorpay Demo</p>
          <p className="text-xs text-white/60 font-semibold">Test checkout - no real money moves</p>
        </div>
        <span className="ml-auto text-[10px] font-extrabold uppercase bg-white/10 rounded-full px-2.5 py-1">Sandbox</span>
      </div>

      <div className="card mt-4 p-5">
        <p className="text-sm font-semibold text-brand-ink/50">Pay BVM - Bombay Misal and Vadapav</p>
        <p className="font-display text-4xl mt-1">₹{order.total}</p>
        <p className="text-sm font-bold text-brand-ink/60 mt-1">Order #{order.number} · {order.orderType}</p>
      </div>

      {phase === 'form' && (
        <div className="mt-4 space-y-3">
          <div className="card p-4 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50">Pay using UPI (demo)</p>
            {['GPay · demo@okdemo', 'PhonePe · demo@okpe', 'Paytm · demo@oktm'].map((m) => (
              <div key={m} className="flex items-center justify-between rounded-xl border-2 border-brand-ink/10 px-4 py-3 font-bold text-sm">
                {m}
                <span className="w-5 h-5 rounded-full border-2 border-brand-ink/20" />
              </div>
            ))}
            <div className="flex items-center justify-between rounded-xl border-2 border-brand-ink/10 px-4 py-3 font-bold text-sm">
              <span>Card ········4242</span>
              <span className="w-5 h-5 rounded-full border-2 border-brand-ink/20" />
            </div>
            <p className="text-xs text-brand-ink/40 font-semibold pt-1">This is a visual demo - any option leads to a fake success.</p>
          </div>
          <button className="btn-red w-full" onClick={() => setPhase('processing')}>
            <ShieldCheck size={20} /> Pay ₹{order.total}
          </button>
          <a href={`tel:${SHOP.phone}`} className="block text-center text-sm font-bold text-brand-ink/50 py-2">
            Trouble paying? Call us
          </a>
        </div>
      )}

      {phase === 'processing' && (
        <div className="mt-10 text-center space-y-4">
          <Loader2 size={44} className="animate-spin mx-auto text-brand-red" />
          <p className="font-display text-xl">Processing payment...</p>
          <p className="text-sm font-semibold text-brand-ink/50">Do not close this screen</p>
        </div>
      )}

      {phase === 'done' && (
        <div className="mt-10 text-center space-y-3 animate-pop-in">
          <div className="mx-auto w-20 h-20 rounded-full bg-green-100 grid place-items-center">
            <Check size={40} strokeWidth={3} className="text-green-600" />
          </div>
          <p className="font-display text-2xl">Payment successful</p>
          <p className="text-sm font-semibold text-brand-ink/50">UPI · ₹{order.total} paid to {upiId} (demo)</p>
        </div>
      )}
    </div>
  );
}
