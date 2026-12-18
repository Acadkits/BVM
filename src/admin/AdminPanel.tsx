import { useEffect, useRef, useState } from 'react';
import { Lock, LogOut, Volume2, VolumeX, ClipboardList, UtensilsCrossed, IndianRupee, Timer, PackageCheck, Phone } from 'lucide-react';
import type { Order, OrderStatus } from '../types';
import { NEXT_STATUS } from '../types';
import { loadOrders, saveOrders } from '../storage';
import { navigate } from '../router';
import { playAlarmLoop, stopAlarm } from '../alarm';
import { MenuManager } from './MenuManager';

const ADMIN_KEY = 'bvm.adminSession.v1';
const STATUS_STYLES: Record<OrderStatus, string> = {
  Received: 'bg-red-100 text-red-800',
  Preparing: 'bg-amber-100 text-amber-800',
  Ready: 'bg-green-100 text-green-800',
  Completed: 'bg-brand-ink/10 text-brand-ink/60',
};

export function AdminApp() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem(ADMIN_KEY) === '1');
  if (!loggedIn) {
    return (
      <AdminLogin
        onSuccess={() => {
          sessionStorage.setItem(ADMIN_KEY, '1');
          setLoggedIn(true);
        }}
      />
    );
  }
  return (
    <AdminDashboard
      onLogout={() => {
        sessionStorage.removeItem(ADMIN_KEY);
        setLoggedIn(false);
      }}
    />
  );
}

function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.trim() === 'admin' && pass === 'demo') onSuccess();
    else setError('Wrong username or password (hint: admin / demo)');
  };

  return (
    <div className="min-h-[80vh] grid place-items-center px-4">
      <form onSubmit={submit} className="card w-full max-w-sm p-6 space-y-4">
        <div className="text-center space-y-1">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-brand-red text-brand-yellow grid place-items-center font-display">BVM</div>
          <h1 className="font-display text-2xl">Admin Panel</h1>
          <p className="text-xs font-bold text-brand-ink/40 uppercase tracking-wide">Demo login · admin / demo</p>
        </div>
        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Username"
          autoComplete="username"
          className="w-full rounded-chunky border-3 border-brand-ink/15 px-4 py-3.5 font-semibold focus:outline-none focus:border-brand-red"
        />
        <input
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Password"
          type="password"
          autoComplete="current-password"
          className="w-full rounded-chunky border-3 border-brand-ink/15 px-4 py-3.5 font-semibold focus:outline-none focus:border-brand-red"
        />
        {error && <p className="bg-red-100 text-red-800 font-bold rounded-xl px-4 py-2.5 text-sm">{error}</p>}
        <button type="submit" className="btn-red w-full">
          <Lock size={18} /> Sign in
        </button>
        <button type="button" onClick={() => navigate('/')} className="w-full text-sm font-bold text-brand-ink/50 py-1">
          ← Back to site
        </button>
      </form>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<'orders' | 'menu'>('orders');
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [soundOn, setSoundOn] = useState(false);
  const [alertOrder, setAlertOrder] = useState<Order | null>(null);
  const lastCount = useRef<number | null>(null);
  const soundRef = useRef(false);
  soundRef.current = soundOn;

  // Poll localStorage every 2s so orders placed elsewhere on this device appear live.
  useEffect(() => {
    const poll = () => {
      const fresh = loadOrders();
      setOrders(fresh);
      const count = fresh.filter((o) => !o.id.startsWith('seed-')).length;
      if (lastCount.current !== null && count > lastCount.current) {
        const newest = fresh
          .filter((o) => !o.id.startsWith('seed-'))
          .reduce((a, b) => (a.createdAt > b.createdAt ? a : b));
        setAlertOrder((current) => current ?? newest);
        if (soundRef.current) playAlarmLoop();
      }
      lastCount.current = count;
    };
    poll();
    const t = setInterval(poll, 2000);
    return () => {
      clearInterval(t);
      stopAlarm();
    };
  }, []);

  const advance = (id: string) => {
    const fresh = loadOrders();
    const target = fresh.find((o) => o.id === id);
    if (!target) return;
    const next = NEXT_STATUS[target.status];
    if (!next) return;
    target.status = next;
    target.statusHistory.push({ status: next, at: Date.now() });
    saveOrders(fresh);
    setOrders([...fresh]);
  };

  const pending = orders.filter((o) => o.status !== 'Completed');
  const today = orders.filter((o) => new Date(o.createdAt).toDateString() === new Date().toDateString());
  const todaySales = today.reduce((s, o) => s + o.total, 0);

  const toggleSound = () => {
    if (soundOn) {
      stopAlarm();
      setSoundOn(false);
    } else {
      // Short test beep counts as the user gesture browsers require.
      playAlarmLoop();
      setTimeout(stopAlarm, 1600);
      setSoundOn(true);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream">
      <header className="bg-brand-ink text-white sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-brand-red text-brand-yellow font-display text-xs">BVM</span>
          <span className="font-display">Kitchen Admin</span>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={toggleSound}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 font-extrabold text-sm ${soundOn ? 'bg-green-500 text-white' : 'bg-white/10'}`}
            >
              {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />} {soundOn ? 'Sound on' : 'Enable sound'}
            </button>
            <button onClick={onLogout} className="grid place-items-center w-11 h-11 rounded-full bg-white/10" aria-label="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 pb-2 flex gap-2">
          {([
            ['orders', 'Orders', <ClipboardList size={16} key="o" />],
            ['menu', 'Menu Manager', <UtensilsCrossed size={16} key="m" />],
          ] as const).map(([id, label, icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold text-sm ${
                tab === id ? 'bg-brand-yellow text-brand-ink' : 'bg-white/10 text-white/70'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-5 space-y-5 pb-24">
        <div className="grid grid-cols-3 gap-3">
          <StatCard icon={<ClipboardList size={20} />} label="Today's orders" value={String(today.length)} />
          <StatCard icon={<IndianRupee size={20} />} label="Today's sales" value={`₹${todaySales}`} />
          <StatCard icon={<Timer size={20} />} label="Pending" value={String(pending.length)} highlight={pending.length > 0} />
        </div>

        {!soundOn && (
          <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl px-4 py-3 text-sm font-bold text-amber-900 flex items-center gap-2">
            <VolumeX size={18} /> Tap "Enable sound" once so the new-order alarm can play. Browsers need a tap first.
          </div>
        )}

        {tab === 'orders' ? <OrdersBoard orders={orders} onAdvance={advance} /> : <MenuManager />}
      </main>

      {alertOrder && (
        <NewOrderAlert
          order={alertOrder}
          onAccept={() => {
            stopAlarm();
            setAlertOrder(null);
          }}
        />
      )}
    </div>
  );
}

function StatCard({ icon, label, value, highlight }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`card p-4 flex flex-col gap-1 ${highlight ? 'ring-3 ring-brand-red/30' : ''}`}>
      <span className="text-brand-red">{icon}</span>
      <span className="font-display text-2xl leading-none">{value}</span>
      <span className="text-xs font-extrabold uppercase tracking-wide text-brand-ink/50">{label}</span>
    </div>
  );
}

function OrdersBoard({ orders, onAdvance }: { orders: Order[]; onAdvance: (id: string) => void }) {
  const active = orders.filter((o) => o.status !== 'Completed').sort((a, b) => b.createdAt - a.createdAt);
  const done = orders
    .filter((o) => o.status === 'Completed')
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 8);

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="font-display text-xl flex items-center gap-2">
          <PackageCheck size={20} /> Active orders
        </h2>
        {active.length === 0 && <p className="text-brand-ink/40 font-bold py-6 text-center">No active orders right now.</p>}
        {active.map((o) => (
          <OrderRow key={o.id} order={o} onAdvance={onAdvance} />
        ))}
      </section>
      {done.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl text-brand-ink/50">Recently completed</h2>
          {done.map((o) => (
            <OrderRow key={o.id} order={o} />
          ))}
        </section>
      )}
    </div>
  );
}

function OrderRow({ order, onAdvance }: { order: Order; onAdvance?: (id: string) => void }) {
  const next = NEXT_STATUS[order.status];
  const time = new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <div className="card p-4 space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-display text-lg">#{order.number}</span>
        <span className={`text-xs font-extrabold uppercase rounded-full px-2.5 py-1 ${STATUS_STYLES[order.status]}`}>{order.status}</span>
        <span className="text-xs font-bold text-brand-ink/50">{order.orderType}</span>
        <span className="ml-auto text-xs font-bold text-brand-ink/50">{time}</span>
      </div>
      <p className="font-semibold text-sm">{order.lines.map((l) => `${l.qty}× ${l.name}`).join(' · ')}</p>
      {order.note && <p className="text-xs font-semibold text-brand-ink/50">Note: {order.note}</p>}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="font-display text-lg">₹{order.total}</span>
        <span className="text-sm font-bold text-brand-ink/60 flex items-center gap-1">
          <Phone size={13} /> {order.customerName} · {order.phone}
        </span>
        {next && onAdvance && (
          <button onClick={() => onAdvance(order.id)} className="btn-red !min-h-[44px] !px-4 !py-2 !text-sm ml-auto">
            Mark {next}
          </button>
        )}
      </div>
    </div>
  );
}

function NewOrderAlert({ order, onAccept }: { order: Order; onAccept: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] bg-brand-red/[0.97] flex flex-col items-center justify-center text-white p-6 text-center animate-pop-in">
      <div className="relative rounded-full p-6 pulse-ring">
        <ClipboardList size={64} />
      </div>
      <h2 className="font-display text-4xl mt-8">New order!</h2>
      <p className="font-display text-2xl mt-2 text-brand-yellow">#{order.number}</p>
      <div className="mt-4 bg-white/15 rounded-2xl px-6 py-4 font-bold max-w-md">
        <p>{order.lines.map((l) => `${l.qty}× ${l.name}`).join(' · ')}</p>
        <p className="mt-1 text-sm text-white/80">
          {order.customerName} · {order.phone} · {order.orderType} · ₹{order.total}
        </p>
      </div>
      <button onClick={onAccept} className="btn-yellow mt-10 !px-12 !text-xl">
        Accept
      </button>
    </div>
  );
}
