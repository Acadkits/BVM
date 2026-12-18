import { useState } from 'react';
import { Eye, EyeOff, Plus, Check, CircleAlert, Search } from 'lucide-react';
import type { Category, MenuItem } from '../types';
import { CATEGORIES } from '../data';
import { useMenu } from '../menuContext';
import { VegDot } from '../ui';

export function MenuManager() {
  const { items, update, addItem } = useMenu();
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);

  const q = query.trim().toLowerCase();
  const filtered = items.filter((i) => !q || i.name.toLowerCase().includes(q));

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items..."
            className="w-full rounded-chunky border-3 border-brand-ink/15 bg-white pl-11 pr-4 py-3 font-semibold focus:outline-none focus:border-brand-red"
          />
        </div>
        <button onClick={() => setAdding(true)} className="btn-red !px-5 !min-h-[52px] !text-base shrink-0">
          <Plus size={20} /> Add
        </button>
      </div>

      <div className="space-y-2">
        {filtered.map((item) => (
          <div key={item.id} className={`card p-3 flex items-center gap-3 ${item.hidden ? 'opacity-55' : ''}`}>
            <img src={item.image} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <VegDot />
                <p className="font-extrabold truncate">{item.name}</p>
              </div>
              <p className="text-xs font-bold text-brand-ink/50">
                {item.category} · ₹{item.price}
                {item.soldOut && <span className="ml-2 text-red-700 uppercase">· Sold out</span>}
                {item.hidden && <span className="ml-2 text-brand-ink/40 uppercase">· Hidden</span>}
              </p>
            </div>
            <button onClick={() => setEditing({ ...item })} className="btn-outline !min-h-[44px] !px-4 !py-2 !text-sm shrink-0">
              Edit
            </button>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-center font-bold text-brand-ink/40 py-8">No items found.</p>}
      </div>

      {(adding || editing) && (
        <ItemForm
          initial={editing}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSave={(data) => {
            if (editing) update(editing.id, data);
            else addItem(data);
            setAdding(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function ItemForm({
  initial,
  onClose,
  onSave,
}: {
  initial: MenuItem | null;
  onClose: () => void;
  onSave: (data: Omit<MenuItem, 'id'>) => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [price, setPrice] = useState(String(initial?.price ?? ''));
  const [category, setCategory] = useState<Category>(initial?.category ?? 'Misal Pav');
  const [image, setImage] = useState(initial?.image ?? '');
  const [soldOut, setSoldOut] = useState(initial?.soldOut ?? false);
  const [hidden, setHidden] = useState(initial?.hidden ?? false);
  const [error, setError] = useState('');

  const submit = () => {
    const parsed = Number(price);
    if (!name.trim()) return setError('Item name is required');
    if (!Number.isFinite(parsed) || parsed <= 0) return setError('Enter a valid price');
    onSave({
      name: name.trim(),
      description: description.trim() || 'Freshly made at BVM',
      price: Math.round(parsed),
      category,
      image: image.trim() || FALLBACK_IMG,
      veg: true,
      soldOut,
      hidden,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <button className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto p-5 space-y-4 animate-pop-in">
        <h3 className="font-display text-xl">{initial ? 'Edit item' : 'Add item'}</h3>

        {error && (
          <p className="bg-red-100 text-red-800 font-bold rounded-xl px-4 py-2.5 text-sm flex items-center gap-2">
            <CircleAlert size={16} /> {error}
          </p>
        )}

        <Field label="Name">
          <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="e.g. Cheese Vada Pav" />
        </Field>
        <Field label="Description">
          <input value={description} onChange={(e) => setDescription(e.target.value)} className={inputCls} placeholder="Short description" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Price (₹)">
            <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" inputMode="numeric" className={inputCls} placeholder="49" />
          </Field>
          <Field label="Category">
            <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className={inputCls}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Image URL (optional)">
          <input value={image} onChange={(e) => setImage(e.target.value)} className={inputCls} placeholder="Leave empty for a default photo" />
        </Field>

        <div className="flex gap-3">
          <Toggle label={soldOut ? 'Sold out' : 'In stock'} on={soldOut} onToggle={() => setSoldOut(!soldOut)} onIcon={<CircleAlert size={16} />} offIcon={<Check size={16} />} />
          <Toggle label={hidden ? 'Hidden' : 'Visible'} on={hidden} onToggle={() => setHidden(!hidden)} onIcon={<EyeOff size={16} />} offIcon={<Eye size={16} />} />
        </div>

        <div className="flex gap-3 pt-1">
          <button onClick={onClose} className="btn-outline flex-1 !text-base">
            Cancel
          </button>
          <button onClick={submit} className="btn-red flex-1 !text-base">
            {initial ? 'Save changes' : 'Add item'}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border-2 border-brand-ink/15 bg-white px-3.5 py-3 font-semibold focus:outline-none focus:border-brand-red';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50 block mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function Toggle({ label, on, onToggle, onIcon, offIcon }: { label: string; on: boolean; onToggle: () => void; onIcon: React.ReactNode; offIcon: React.ReactNode }) {
  return (
    <button
      onClick={onToggle}
      className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl border-2 py-3 font-extrabold text-sm ${
        on ? 'bg-brand-red text-white border-brand-red' : 'border-brand-ink/15 text-brand-ink/60'
      }`}
    >
      {on ? onIcon : offIcon} {label}
    </button>
  );
}

const FALLBACK_IMG =
  'https://images.pexels.com/photos/17223837/pexels-photo-17223837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
