import { ShoppingCart, Phone, Flame, Menu as MenuIcon, X, LayoutDashboard } from 'lucide-react';
import { useCart } from './cartContext';
import { navigate } from './router';
import { SHOP } from './data';

export function DemoBanner() {
  return (
    <div className="bg-brand-ink text-brand-yellow text-center text-xs sm:text-sm font-bold py-1.5 px-3 tracking-wide">
      Concept demo, sample data
    </div>
  );
}

export function Header({ onCart }: { onCart: () => void }) {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-30 bg-brand-cream/95 backdrop-blur border-b-4 border-brand-red">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand-red text-brand-yellow font-display text-sm tracking-tight shadow-card">BVM</span>
          <span className="leading-tight">
            <span className="block font-display text-base sm:text-lg">BVM</span>
            <span className="block text-[11px] font-semibold text-brand-ink/60 -mt-0.5">Bombay Misal & Vadapav</span>
          </span>
        </button>
        <nav className="hidden md:flex items-center gap-1 font-bold text-sm">
          {[
            ['Home', '/'],
            ['Menu', '/menu'],
            ['About & Contact', '/about'],
          ].map(([label, path]) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="px-4 py-2 rounded-full hover:bg-brand-yellow/40 transition-colors"
            >
              {label}
            </button>
          ))}
          <a href={`tel:${SHOP.phone}`} className="px-4 py-2 rounded-full hover:bg-brand-yellow/40 transition-colors flex items-center gap-1.5">
            <Phone size={16} /> Call
          </a>
          <a href="#/admin" className="px-3 py-2 rounded-full text-brand-ink/40 hover:text-brand-ink/70 transition-colors" aria-label="Admin">
            <LayoutDashboard size={18} />
          </a>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => navigate('/admin')}
            className="grid place-items-center w-12 h-12 rounded-full text-brand-ink/50"
            aria-label="Admin panel"
          >
            <LayoutDashboard size={20} />
          </button>
          <button
            onClick={onCart}
            className="relative grid place-items-center w-12 h-12 rounded-full bg-brand-red text-white shadow-card"
            aria-label="Open cart"
          >
            <ShoppingCart size={22} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 grid place-items-center rounded-full bg-brand-yellow text-brand-ink text-xs font-extrabold border-2 border-brand-cream">
                {count}
              </span>
            )}
          </button>
        </div>
        <button onClick={onCart} className="btn-yellow !px-5 !py-2.5 !min-h-[44px] !text-base relative hidden md:inline-flex">
          <ShoppingCart size={18} /> Cart
          {count > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[24px] h-6 px-1 grid place-items-center rounded-full bg-brand-red text-white text-xs font-extrabold border-2 border-brand-cream">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

export function MobileTabs() {
  const items: { label: string; path: string; icon: React.ReactNode }[] = [
    { label: 'Home', path: '/', icon: <Flame size={22} /> },
    { label: 'Menu', path: '/menu', icon: <MenuIcon size={22} /> },
    { label: 'Call', path: `tel:${SHOP.phone}`, icon: <Phone size={22} /> },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-brand-ink/10 pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3">
        {items.map((item) =>
          item.path.startsWith('tel:') ? (
            <a key={item.label} href={item.path} className="flex flex-col items-center gap-0.5 py-2.5 font-bold text-sm text-brand-ink/70">
              {item.icon} {item.label}
            </a>
          ) : (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-0.5 py-2.5 font-bold text-sm text-brand-ink/70 active:text-brand-red"
            >
              {item.icon} {item.label}
            </button>
          ),
        )}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 bg-brand-ink text-white/80">
      <div className="max-w-5xl mx-auto px-4 py-8 text-center space-y-2">
        <div className="font-display text-2xl text-brand-yellow">BVM</div>
        <p className="text-sm">Bombay Misal & Vadapav · Gota, Ahmedabad</p>
        <p className="text-xs text-white/50 pt-3">Demo by Prince Patel</p>
      </div>
    </footer>
  );
}

export function VegDot() {
  return (
    <span className="inline-grid place-items-center w-5 h-5 rounded border-2 border-green-600 bg-white shrink-0" title="Pure Veg">
      <span className="w-2.5 h-2.5 rounded-full bg-green-600" />
    </span>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <main className="max-w-5xl mx-auto px-4 pb-24 md:pb-12">{children}</main>;
}

export function CloseX({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="grid place-items-center w-11 h-11 rounded-full hover:bg-brand-ink/10" aria-label="Close">
      <X size={24} />
    </button>
  );
}
