import { useMemo, useState } from 'react';
import { Search, Plus, Check, Leaf, Flame } from 'lucide-react';
import type { CartAddon, MenuItem, SpiceLevel } from '../types';
import { ADDONS, SPICE_LEVELS } from '../types';
import { CATEGORIES } from '../data';
import { useCart } from '../cartContext';
import { useMenu } from '../menuContext';
import { VegDot } from '../ui';

export function ItemCard({ item, onCustomize }: { item: MenuItem; onCustomize: (item: MenuItem) => void }) {
  return (
    <div className={`card overflow-hidden flex gap-3 p-3 ${item.soldOut || item.hidden ? 'opacity-60' : ''}`}>
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0 bg-brand-yellow/30"
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start gap-2">
          <VegDot />
          <h3 className="font-extrabold leading-tight flex-1">{item.name}</h3>
        </div>
        <p className="text-sm text-brand-ink/60 line-clamp-2 mt-0.5">{item.description}</p>
        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <span className="font-display text-lg">₹{item.price}</span>
          {item.soldOut ? (
            <span className="text-xs font-extrabold uppercase tracking-wide bg-brand-ink/10 text-brand-ink/60 rounded-full px-3 py-2">
              Sold out
            </span>
          ) : (
            <button onClick={() => onCustomize(item)} className="btn-yellow !min-h-[44px] !px-4 !py-2 !text-base">
              <Plus size={18} /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CustomizeSheet({
  item,
  onClose,
}: {
  item: MenuItem;
  onClose: () => void;
}) {
  const { add } = useCart();
  const [spice, setSpice] = useState<SpiceLevel>('Medium');
  const [addons, setAddons] = useState<CartAddon[]>([]);

  const total = item.price + addons.reduce((s, a) => s + a.price, 0);

  const toggleAddon = (addon: CartAddon) => {
    setAddons((prev) => (prev.some((a) => a.id === addon.id) ? prev.filter((a) => a.id !== addon.id) : [...prev, addon]));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <button className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl animate-pop-in max-h-[92vh] overflow-y-auto">
        <img src={item.image} alt="" className="w-full h-44 object-cover rounded-t-3xl" />
        <div className="p-5 space-y-5">
          <div className="flex items-start gap-2 -mt-2">
            <VegDot />
            <div className="flex-1">
              <h3 className="font-display text-xl leading-tight">{item.name}</h3>
              <p className="text-sm text-brand-ink/60 mt-0.5">{item.description}</p>
            </div>
            <span className="font-display text-xl">₹{item.price}</span>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50 mb-2">Spice level</p>
            <div className="grid grid-cols-3 gap-2">
              {SPICE_LEVELS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSpice(s.id)}
                  className={`rounded-xl border-2 py-3 font-extrabold transition-colors ${
                    spice === s.id ? 'bg-brand-red text-white border-brand-red' : 'border-brand-ink/15 text-brand-ink/70'
                  }`}
                >
                  {s.id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50 mb-2">Add-ons</p>
            <div className="space-y-2">
              {ADDONS.map((a) => {
                const on = addons.some((x) => x.id === a.id);
                return (
                  <button
                    key={a.id}
                    onClick={() => toggleAddon(a)}
                    className={`w-full flex items-center justify-between rounded-xl border-2 px-4 py-3 font-bold transition-colors ${
                      on ? 'bg-brand-yellow/30 border-brand-yellowDark' : 'border-brand-ink/15'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`grid place-items-center w-6 h-6 rounded-md border-2 ${on ? 'bg-brand-red border-brand-red text-white' : 'border-brand-ink/25'}`}>
                        {on && <Check size={14} strokeWidth={3} />}
                      </span>
                      {a.label}
                    </span>
                    <span className="font-extrabold text-brand-red">+₹{a.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            className="btn-red w-full"
            onClick={() => {
              add(item, spice, addons);
              onClose();
            }}
          >
            <Plus size={20} /> Add to order · ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MenuPage() {
  const { items } = useMenu();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('All');
  const [customItem, setCustomItem] = useState<MenuItem | null>(null);

  const q = query.trim().toLowerCase();

  const groups = useMemo(() => {
    const visible = items.filter((i) => !i.hidden);
    const searchHit = (i: MenuItem) => !q || i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q);
    return CATEGORIES.map((c) => ({ category: c, items: visible.filter((i) => i.category === c && searchHit(i)) })).filter(
      (g) => g.items.length > 0,
    );
  }, [items, q]);

  return (
    <div className="py-5 space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="font-display text-3xl">Menu</h1>
        <span className="text-xs font-extrabold uppercase tracking-wide bg-brand-ink/10 text-brand-ink/60 rounded-full px-3 py-1.5">
          Sample menu
        </span>
      </div>

      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search misal, vada pav, chai..."
          className="w-full rounded-chunky border-3 border-brand-ink/15 bg-white pl-12 pr-4 py-3.5 font-semibold text-lg placeholder:text-brand-ink/35 focus:outline-none focus:border-brand-red"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
        {['All', ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full px-5 py-2.5 font-extrabold border-2 transition-colors ${
              cat === c ? 'bg-brand-red text-white border-brand-red' : 'bg-white border-brand-ink/15 text-brand-ink/70'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {groups.length === 0 && <p className="text-center text-brand-ink/50 font-bold py-14">No items match "{query}"</p>}

      {groups
        .filter((g) => cat === 'All' || g.category === cat)
        .map((group) => (
          <section key={group.category} className="space-y-3">
            <h2 className="font-display text-xl text-brand-red">{group.category}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {group.items.map((item) => (
                <ItemCard key={item.id} item={item} onCustomize={setCustomItem} />
              ))}
            </div>
          </section>
        ))}

      <p className="text-center text-sm font-semibold text-brand-ink/50 flex items-center justify-center gap-3 pt-2">
        <span className="flex items-center gap-1"><Leaf size={14} className="text-green-600" /> 100% Pure Veg</span>
        <span className="flex items-center gap-1"><Flame size={14} className="text-brand-red" /> Made fresh & hot</span>
      </p>

      {customItem && <CustomizeSheet item={customItem} onClose={() => setCustomItem(null)} />}
    </div>
  );
}
