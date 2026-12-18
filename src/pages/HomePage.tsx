import { Flame, Clock, Star, Car, Store, ShoppingBag, ParkingCircle, Phone, MapPin, ChevronRight } from 'lucide-react';
import { Leaf } from 'lucide-react';
import { SHOP } from '../data';
import { navigate } from '../router';
import { useMenu } from '../menuContext';
import { ItemCard } from './MenuPage';
import type { MenuItem } from '../types';

export function HomePage({ onCustomize }: { onCustomize: (item: MenuItem) => void }) {
  const { items } = useMenu();
  const popular = items.filter((i) => !i.hidden).slice(0, 4);

  return (
    <div className="pb-8">
      <section className="relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/17223828/pexels-photo-17223828.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Misal Pav"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/25" />
        <div className="relative max-w-5xl mx-auto px-4 pt-14 pb-12 text-white">
          <span className="inline-flex items-center gap-1.5 bg-brand-yellow text-brand-ink rounded-full px-4 py-1.5 text-sm font-extrabold">
            <Flame size={16} /> 100% Pure Veg
          </span>
          <h1 className="font-display text-4xl sm:text-6xl mt-4 leading-[1.1] drop-shadow">
            Authentic Bombay
            <br />
            Misal Pav & Vada Pav,
            <br />
            <span className="text-brand-yellow">fresh and hot.</span>
          </h1>
          <p className="mt-3 font-semibold text-white/85 max-w-md">
            Street-side taste, straight from the tapri to your plate. Served hot all day in Gota.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => navigate('/menu')} className="btn-red !text-white">
              Order Now <ChevronRight size={20} />
            </button>
            <a href={`tel:${SHOP.phone}`} className="btn-yellow">
              <Phone size={20} /> Call Us
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-bold">
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur rounded-full px-4 py-2">
              <Clock size={16} /> Open until 9:30 PM
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur rounded-full px-4 py-2">
              <Star size={16} className="fill-brand-yellow text-brand-yellow" /> 4.9 rating
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { icon: <Leaf size={22} />, label: '100% Pure Veg' },
            { icon: <Store size={22} />, label: 'Dine-in' },
            { icon: <ShoppingBag size={22} />, label: 'Takeaway' },
            { icon: <Car size={22} />, label: 'Curbside pickup' },
            { icon: <ParkingCircle size={22} />, label: 'Parking' },
          ].map((h) => (
            <div key={h.label} className="card flex items-center gap-2.5 px-3.5 py-3.5">
              <span className="text-brand-red">{h.icon}</span>
              <span className="font-extrabold text-sm leading-tight">{h.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 mt-10">
        <div className="flex items-end justify-between mb-4">
          <h2 className="font-display text-2xl">Popular now</h2>
          <button onClick={() => navigate('/menu')} className="font-extrabold text-brand-red text-sm">
            View full menu →
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {popular.map((item) => (
            <ItemCard key={item.id} item={item} onCustomize={onCustomize} />
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 mt-10">
        <div className="rounded-3xl bg-brand-ink text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <h2 className="font-display text-2xl text-brand-yellow">Visit us in Gota</h2>
            <p className="mt-1.5 flex items-start gap-2 text-white/80 font-semibold max-w-md text-sm sm:text-base">
              <MapPin size={20} className="shrink-0 mt-0.5" /> {SHOP.address}
            </p>
          </div>
          <button onClick={() => navigate('/about')} className="btn-yellow shrink-0">
            Directions & hours
          </button>
        </div>
      </section>
    </div>
  );
}
