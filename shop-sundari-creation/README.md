# Shop Sundari Creation

Premium digital audio products store for Indian music producers, singers, sound engineers, and studios — loops, samples, presets, mixing/mastering chains built for Indian vocals and instrumentation.

**Domain:** shopsundaricreation.com

## Stack

| Layer    | Technology |
|----------|------------|
| Frontend | Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion |
| Backend  | Node.js, Express.js |
| Database | MySQL + Prisma ORM |
| Auth     | JWT (httpOnly cookies) + role-based access |
| Hosting  | Hostinger (Git deploy) |

## Folder Structure

```
shop-sundari-creation/
├── frontend/              # Next.js storefront + admin UI (built in Phase 2 & 4)
│   └── .env.example
├── backend/
│   ├── prisma/
│   │   └── schema.prisma  # Full database schema (users, products, orders, etc.)
│   ├── src/
│   │   ├── config/        # Prisma client, future 3rd-party configs
│   │   ├── controllers/   # Request handlers (business logic)
│   │   ├── middleware/    # Auth, validation, rate limiting
│   │   ├── routes/        # Express route definitions
│   │   └── server.js      # App entry point
│   └── .env.example
└── docs/                  # Deployment + API docs (added each phase)
```

## Build Phases

- [x] **Phase 1 — Foundation** (this delivery): repo structure, database schema, JWT auth (register/login/logout/me/forgot-password/reset-password) with security middleware (helmet, rate limiting, XSS sanitization, bcrypt hashing)
- [ ] **Phase 2 — Storefront core**: product catalog, category browsing, search/filter, cart, wishlist
- [ ] **Phase 3 — Checkout + Razorpay**: guided Razorpay dashboard setup, secure order creation, payment verification, digital unlock, invoicing, webhooks
- [ ] **Phase 4 — Admin dashboard**: no-code product/category/banner/blog/order management
- [ ] **Phase 5 — SEO layer**: sitemap, schema markup, meta generation, blog frontend
- [ ] **Phase 6 — Hardening + Hostinger deployment**: backups, CSRF, deployment checklist

## Local Setup (Phase 1)

### Backend

```bash
cd backend
cp .env.example .env      # fill in your MySQL DATABASE_URL and JWT_SECRET
npm install
npm run prisma:migrate    # creates tables from schema.prisma
npm run dev                # starts API on http://localhost:5000
```

Test it:
```bash
curl http://localhost:5000/api/health
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev                # starts Next.js on http://localhost:3000
```

> Frontend pages (home, shop, product detail, auth forms, dashboard) are built in **Phase 2** — this delivery sets up the project so those phases can be added without restructuring anything.

## Security (implemented in Phase 1)

- Passwords hashed with bcrypt (12 rounds)
- JWT stored in httpOnly, sameSite cookies (not accessible to JS — mitigates XSS token theft)
- `helmet` for secure HTTP headers
- `xss-clean` sanitizes request input
- Per-route rate limiting on auth endpoints (brute-force protection)
- Input validation via `express-validator` on every auth route
- Generic error messages on login/forgot-password so responses don't reveal which emails are registered

## Database Schema Highlights

See `backend/prisma/schema.prisma` for the full schema. Covers:
- Users & roles (customer/admin/support), password resets
- Categories (self-referencing for sub-categories like Loops → Punjabi Loops)
- Products with type enum (loop, sample, vocal, preset, mix template, mastering preset — plus **AI_TOOL, COURSE, PLUGIN, TEMPLATE, BUNDLE** reserved for your future expansion)
- Orders, order items, invoices, coupons — with Razorpay fields already reserved on `Order` for Phase 3
- Wishlist, download logs, support tickets
- Blog posts, banners, and a generic `SiteSetting` key-value table for admin-editable site settings

## Next Step

Once you've reviewed this and can run `npm run prisma:migrate` successfully against your MySQL database, we move to **Phase 2: storefront core**.
