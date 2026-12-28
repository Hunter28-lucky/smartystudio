# Smarty Stylo Storefront

Complete responsive e-commerce storefront clone built with **React 19 + TypeScript + Vite + React Router**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Routes

- `/` — Storefront Home (hero carousel with interactive product hotspots, 5-column categories, Best sellers grid, split promo banners, footer)
- `/new-in`, `/men`, `/women`, `/anime`, `/toys`, `/tech`, `/all` — Filterable & sortable category listings
- `/product/pulse-pro-earbuds` — Tech product detail page (color swatch image swap, PIN delivery check, specifications accordion)
- `/product/ronin-oversized-tee` — Apparel product detail page (size selector, size guide modal, fit & fabric accordion)
- `/bag` — Shopping bag (quantity stepper, coupon codes, order summary)
- `/checkout` — Checkout flow (delivery address with validation, UPI / Card / COD options, demo order confirmation)
- `/track-order`, `/returns`, `/faqs`, `/shipping`, `/about`, `/stores`, `/careers`, `/contact`, `/support`

## Working Coupon Codes

- `STYLO10` — 10% off your order
- `DROP100` — ₹100 off orders above ₹700
- `FREESHIP` — Free delivery
