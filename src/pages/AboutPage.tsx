import { MapPin, Phone, MessageCircle, Clock, Navigation } from 'lucide-react';
import { SHOP } from '../data';

export function AboutPage() {
  return (
    <div className="py-5 space-y-5 max-w-2xl mx-auto">
      <div>
        <h1 className="font-display text-3xl">About & Contact</h1>
        <p className="mt-2 font-semibold text-brand-ink/70">
          BVM brings the taste of Bombay's tapri culture to Gota, Ahmedabad. Pure veg, made fresh to order -
          misal with proper tarri, vada pav with dry garlic chutney, and kadak chai to wash it down.
        </p>
      </div>

      <div className="card p-5 space-y-4">
        <div className="flex gap-3">
          <MapPin size={22} className="text-brand-red shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold">Address</p>
            <p className="font-semibold text-brand-ink/70">{SHOP.address}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock size={22} className="text-brand-red shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold">Hours</p>
            <p className="font-semibold text-brand-ink/70">Open daily until 9:30 PM</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a href={`tel:${SHOP.phone}`} className="btn-red !text-base">
          <Phone size={18} /> Call Us
        </a>
        <a
          href={`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent('Hi BVM! I would like to place an order.')}`}
          target="_blank"
          rel="noreferrer"
          className="btn-chunky bg-[#25D366] text-white shadow-pop active:translate-y-[3px] font-extrabold !text-base"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.address)}`}
          target="_blank"
          rel="noreferrer"
          className="btn-yellow !text-base"
        >
          <Navigation size={18} /> Directions
        </a>
      </div>

      <div className="card overflow-hidden">
        <div className="bg-brand-yellow/30 h-56 grid place-items-center text-center px-6">
          <div>
            <MapPin size={36} className="mx-auto text-brand-red" />
            <p className="font-extrabold mt-2">Map placeholder</p>
            <p className="text-sm font-semibold text-brand-ink/60">Gota, Ahmedabad - off Sarkhej-Gandhinagar Highway</p>
            <p className="text-xs text-brand-ink/40 mt-1">(Demo build - interactive map not included)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
