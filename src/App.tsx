import { useState } from 'react';
import { DemoBanner, Header, Footer, MobileTabs, PageShell } from './ui';
import { CartDrawer } from './CartDrawer';
import { CartProvider, useCart } from './cartContext';
import { MenuProvider } from './menuContext';
import { useHashRoute, navigate } from './router';
import { HomePage } from './pages/HomePage';
import { MenuPage, CustomizeSheet } from './pages/MenuPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DemoPayPage } from './pages/DemoPayPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { AboutPage } from './pages/AboutPage';
import { AdminApp } from './admin/AdminPanel';
import { loadOrders, nextOrderNumber, saveOrders } from './storage';
import type { MenuItem, Order } from './types';

function SiteChrome({ children }: { children: (onCart: () => void) => React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <DemoBanner />
      <Header onCart={() => setCartOpen(true)} />
      <div className="flex-1">{children(() => setCartOpen(true))}</div>
      <Footer />
      <MobileTabs />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

function Site() {
  const { hash } = useHashRoute();
  const { lines, total, orderType, clear } = useCart();
  const [unpaidOrder, setUnpaidOrder] = useState<Order | null>(null);
  const [customizeItem, setCustomizeItem] = useState<MenuItem | null>(null);

  const path = hash.split('?')[0].replace(/\/+$/, '') || '/';

  const showCustomize = (node: React.ReactNode) => (
    <>
      {node}
      {customizeItem && <CustomizeSheet item={customizeItem} onClose={() => setCustomizeItem(null)} />}
    </>
  );

  if (path === '/admin') {
    return <AdminApp />;
  }

  if (path === '/pay' && unpaidOrder) {
    const place = () => {
      const existing = loadOrders();
      saveOrders([unpaidOrder, ...existing]);
      setUnpaidOrder(null);
      clear();
      navigate(`/order/${unpaidOrder.id}`);
    };
    return (
      <SiteChrome>
        {() => <DemoPayPage order={unpaidOrder} onPaid={place} />}
      </SiteChrome>
    );
  }

  if (path.startsWith('/order/')) {
    const orderId = path.replace('/order/', '');
    return (
      <SiteChrome>{() => <ConfirmationPage orderId={orderId} />}</SiteChrome>
    );
  }

  if (path === '/checkout') {
    return (
      <SiteChrome>
        {() => (
          <CheckoutPage
            onPlaceOrder={(details) => {
              setUnpaidOrder({
                ...details,
                lines,
                total,
                id: `o-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
                number: nextOrderNumber(),
                status: 'Received',
                createdAt: Date.now(),
                statusHistory: [{ status: 'Received', at: Date.now() }],
              });
              navigate('/pay');
            }}
          />
        )}
      </SiteChrome>
    );
  }

  if (path === '/about') {
    return <SiteChrome>{() => <AboutPage />}</SiteChrome>;
  }

  if (path === '/menu') {
    return <SiteChrome>{() => showCustomize(<MenuPage />)}</SiteChrome>;
  }

  // Home
  return (
    <SiteChrome>
      {(onCart) =>
        showCustomize(
          <>
            <HomePage onCustomize={setCustomizeItem} />
            <FloatingOrderBar onCart={onCart} />
          </>,
        )
      }
    </SiteChrome>
  );
}

function FloatingOrderBar({ onCart }: { onCart: () => void }) {
  const { count, total } = useCart();
  if (count === 0) return null;
  return (
    <button onClick={onCart} className="md:hidden fixed bottom-20 inset-x-4 z-40 btn-red !justify-between shadow-2xl">
      <span>
        Your order · {count} item{count > 1 ? 's' : ''}
      </span>
      <span>₹{total} →</span>
    </button>
  );
}

export default function App() {
  return (
    <MenuProvider>
      <CartProvider>
        <Site />
      </CartProvider>
    </MenuProvider>
  );
}
