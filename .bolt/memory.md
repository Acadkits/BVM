# Project memory

## Product intent & audience

- Demo mobile-first ordering site + admin panel for **BVM Bombay Misal and Vadapav** (Indian street food).
- Customers: browse menu, search/filter by category, cart, checkout, demo payment, live order tracking.
- Admin: dashboard cards, live order queue, menu manager, login at `/admin`.
- Entirely frontend demo — persistence via browser local storage so one device can run customer + admin flows.

## Brand personality & voice

- Casual, food-forward Indian street-food vibe; friendly and appetizing copy.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS classes, `lucide-react` for icons/logos (no extra UI/theme packages unless essential).
- `@/` path alias for `src/` module imports (e.g. `@/components/Foo`), not deep relative paths.
- Public pages: home, menu (search + category filters), cart, checkout, demo payment, order tracking (live status), about/contact.
- Order flow: checkout form → navigate to fake Razorpay-style payment screen → confirmation with order number + live status.
- Admin: login-gated; dashboard stat cards; live orders with audible siren + full-screen alert for new orders; menu manager for editing items.

## Decisions, constraints & rationale

- Demo credentials exist for admin login (stored in code, not a real auth system).
- Local storage is the single source of truth shared between customer site and admin panel.
- Payment is simulated (Razorpay-style mock screen), no real gateway integration.
- All flows verified to typecheck and build cleanly.

## Open questions & assumptions

- Single-device demo assumed; multi-device sync would need a backend.
- Real authentication, payment gateway, and order database are out of scope for now.
- Menu items are sample data; content (prices, categories, images) awaits real menu details.