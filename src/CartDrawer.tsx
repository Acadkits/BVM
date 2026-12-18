import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart, lineTotal } from './cartContext';
import { navigate } from './router';
import { CloseX } from './ui';

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, setQty, total, clear, orderType, setOrderType } = useCart();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close cart" />
      <aside className="relative w-full max-w-md bg-brand-cream shadow-2xl flex flex-col max-h-full animate-slide-up rounded-t-3xl sm:rounded-none mt-10 sm:mt-0">
        <div className="flex items-center justify-between px-4 py-3 bg-brand-red text-white rounded-t-3xl sm:rounded-none">
          <h2 className="font-display text-xl flex items-center gap-2">
            <ShoppingBag size={22} /> Your Order
          </h2>
          <CloseX onClick={onClose} />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {lines.length === 0 && (
            <div className="text-center py-14 text-brand-ink/50 font-semibold">
              <p className="text-5xl mb-3">🍛</p>
              Your cart is empty.
              <div>
                <button
                  className="btn-red mt-5"
                  onClick={() => {
                    onClose();
                    navigate('/menu');
                  }}
                >
                  Browse the menu
                </button>
              </div>
            </div>
          )}

          {lines.map((line, idx) => (
            <div key={`${line.itemId}-${line.spiceLevel}-${line.addons.map((a) => a.id).join()}`} className="card p-3 flex gap-3 items-center">
              {line.image ? (
                <img src={line.image} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-brand-yellow/40 grid place-items-center text-2xl shrink-0">🍛</div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-bold leading-tight">{line.name}</p>
                {line.spiceLevel && <p className="text-xs text-brand-ink/60 font-semibold">Spice: {line.spiceLevel}</p>}
                {line.addons.length > 0 && (
                  <p className="text-xs text-brand-ink/60 font-semibold">+ {line.addons.map((a) => a.label).join(', ')}</p>
                )}
                <p className="text-sm font-extrabold text-brand-red">₹{lineTotal(line)}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => setQty(idx, line.qty - 1)} className="w-10 h-10 grid place-items-center rounded-full bg-brand-ink/5" aria-label="Decrease">
                  {line.qty === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
                </button>
                <span className="w-6 text-center font-extrabold">{line.qty}</span>
                <button onClick={() => setQty(idx, line.qty + 1)} className="w-10 h-10 grid place-items-center rounded-full bg-brand-red text-white" aria-label="Increase">
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {lines.length > 0 && (
          <div className="border-t-2 border-brand-ink/10 bg-white px-4 py-4 space-y-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50 mb-2">How would you like it?</p>
              <div className="grid grid-cols-3 gap-2">
                {(['Pickup', 'Dine-in', 'Curbside pickup'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setOrderType(t)}
                    className={`rounded-xl px-2 py-2.5 text-sm font-extrabold border-2 transition-colors ${
                      orderType === t ? 'bg-brand-red text-white border-brand-red' : 'bg-white border-brand-ink/15 text-brand-ink/70'
                    }`}
                  >
                    {t === 'Curbside pickup' ? 'Curbside' : t}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between font-display text-lg">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button
              className="btn-red w-full"
              onClick={() => {
                onClose();
                navigate('/checkout');
              }}
            >
              Place order · ₹{total}
            </button>
            <button onClick={clear} className="w-full text-sm font-bold text-brand-ink/40 py-1">
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
