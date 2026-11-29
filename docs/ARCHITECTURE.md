# GadgetGo — Architecture & Build Plan

> Equipment rental marketplace. Owners list gear, customers browse, book a date
> range, and pay through Stripe.

## 0. Decisions (locked)

| Area | Decision |
| --- | --- |
| UI library | shadcn/ui (Radix + Tailwind), copy-in components |
| Visual direction | "Industrial Spec Sheet" — see `DESIGN-SYSTEM.md` |
| Auth | BetterAuth inside Express + JWT in an httpOnly cookie |
| Backend | Express 5 + TypeScript + Mongoose |
| Payments | Stripe Checkout Session + webhook |
| Repos | `GadgetGo-client` (Next.js) and `GadgetGo-server` (Express), separate |

Two repos is a hard requirement: the brief asks for 20 client commits and 12
server commits.

## 1. System diagram

```
Browser
  │
  ├── Next.js 15 App Router (Vercel)
  │     · server components for public pages (SEO)
  │     · no DB access, no secrets
  │
  └── fetch(credentials: 'include') ──────► Express 5 (Render)
                                              │
                                 ┌────────────┼────────────┐
                            BetterAuth     Mongoose     Stripe SDK
                                 │            │              │
                            MongoDB Atlas ────┘        Stripe webhook
```

Express is the only service that talks to MongoDB. The client is a pure consumer
of the REST API.

## 2. Authentication & authorization

### Flow

1. BetterAuth is mounted in Express at `/api/auth/*` using `toNodeHandler`.
2. `databaseHooks.user.create.before` forces `role: "customer"` on every signup,
   including Google sign-ups.
3. After any successful auth (email/password or Google), the client calls
   `POST /api/session/token` (custom, mounted before the BetterAuth catch-all —
   `/api/auth/token` is already taken by BetterAuth itself).
4. That endpoint mints a JWT — `{ sub, email, name, role }` — and sets it as the
   `gg_token` cookie: `httpOnly`, `secure` in production, `sameSite: "none"` in
   production (cross-site Vercel ↔ Render), `sameSite: "lax"` locally.
5. Every protected Express route runs `verifyToken`, reading the cookie first and
   falling back to `Authorization: Bearer <jwt>`.
6. `verifyOwner`, `verifyAdmin`, `verifyCustomer` wrap `verifyToken`. A
   `verifyRenter` alias exists because the brief names it explicitly.
7. `proxy.ts` (Next.js 16 renamed `middleware.ts`) checks for the **presence** of
   `gg_token` only. The Edge runtime cannot verify the signature without shipping
   the secret. Real authorization always happens on Express.

### Why a cookie and not localStorage

The brief fails projects where a logged-in user is bounced to `/login` on refresh.
A cookie survives refresh, survives SSR, and is readable by Next.js middleware.
localStorage forces a client-side loading flash and breaks server rendering of
private pages.

### BetterAuth configuration notes

- `emailAndPassword.enabled: true`, `requireEmailVerification: false`
- No password reset flow (explicitly excluded by the brief)
- `socialProviders.google` enabled
- `trustedOrigins: [CLIENT_URL]`
- `jwt` plugin enabled so tokens are standards-compliant and revocable via JWKS

## 3. Data model

| Collection | Fields |
| --- | --- |
| `user` | BetterAuth base + `role`, `phone`, `address`, `image` |
| `equipment` | `ownerId`, `name`, `slug`, `description`, `category`, `location`, `price`, `rentalType`, `quantity`, `condition`, `brand`, `model`, `images[]`, `terms`, `status`, `ratingAvg`, `createdAt` |
| `booking` | `customerId`, `ownerId`, `equipmentId`, `startDate`, `endDate`, `quantity`, `contactNumber`, `deliveryAddress`, `notes`, `unitPrice`, `durationUnits`, `subtotal`, `serviceFee`, `total`, `paymentStatus`, `bookingStatus`, `createdAt` |
| `payment` | `bookingId`, `customerId`, `ownerId`, `amount`, `currency`, `stripeSessionId`, `stripePaymentIntentId`, `status`, `receiptUrl`, `createdAt` |
| `favorite` | `userId`, `equipmentId`, `createdAt` |
| `review` | `userId`, `rating`, `comment`, `featured`, `createdAt` |

### Enums

- `role`: `customer` | `owner` | `admin`
- `category`: `construction` | `photography` | `vehicles` | `agriculture` | `electronics` | `event`
- `rentalType`: `daily` | `weekly` | `monthly`
- `equipment.status`: `pending` | `approved` | `rejected`
- `booking.bookingStatus`: `pending` | `confirmed` | `active` | `completed` | `cancelled`
- `booking.paymentStatus` / `payment.status`: `unpaid` | `paid` | `refunded` | `failed`

### Indexes

```
equipment { status: 1, category: 1, price: 1, createdAt: -1 }
equipment { ownerId: 1 }
booking   { equipmentId: 1, startDate: 1, endDate: 1 }
booking   { customerId: 1, createdAt: -1 }
booking   { ownerId: 1, createdAt: -1 }
favorite  { userId: 1, equipmentId: 1 }  unique
payment   { stripeSessionId: 1 }         unique   ← webhook idempotency
```

## 4. API surface

```
AUTH
  /api/auth/*                        BetterAuth handler
  POST /api/session/token            mint JWT cookie
  GET  /api/session/me               current user
  POST /api/session/logout           clear cookie

USERS
  GET    /api/users/me               any authenticated
  PATCH  /api/users/me               any authenticated
  GET    /api/users                  admin
  PATCH  /api/users/:id/role         admin
  DELETE /api/users/:id              admin

EQUIPMENT
  GET    /api/equipment              public — search, filter, sort, paginate
  GET    /api/equipment/featured     public — 6 approved items
  GET    /api/equipment/:id          public
  GET    /api/equipment/mine         owner
  POST   /api/equipment              owner
  PATCH  /api/equipment/:id          owner (own) | admin
  DELETE /api/equipment/:id          owner (own) | admin
  PATCH  /api/equipment/:id/status   admin — approve / reject

FAVORITES
  GET    /api/favorites              customer
  POST   /api/favorites/:equipmentId customer
  DELETE /api/favorites/:equipmentId customer

BOOKINGS
  POST   /api/bookings/quote         customer — price + availability preview
  POST   /api/bookings/checkout      customer — create booking + Stripe session
  GET    /api/bookings/mine          customer
  GET    /api/bookings/owner         owner
  GET    /api/bookings               admin
  PATCH  /api/bookings/:id/status    owner | admin

PAYMENTS
  POST   /api/payments/webhook       Stripe (raw body, signature verified)
  GET    /api/payments/verify        customer — success-page fallback
  GET    /api/payments/mine          customer

ANALYTICS
  GET    /api/analytics/admin        admin
  GET    /api/analytics/owner        owner

UPLOADS
  POST   /api/uploads                authenticated — proxies imgbb
```

### Query contract for `GET /api/equipment`

| Param | Type | Notes |
| --- | --- | --- |
| `search` | string | regex on `name` and `location` |
| `category` | enum | exact |
| `rentalType` | enum | exact |
| `minPrice` / `maxPrice` | number | inclusive |
| `available` | boolean | `quantity > 0` |
| `sort` | `price_asc` \| `price_desc` \| `newest` | default `newest` |
| `page` / `limit` | number | default 1 / 12 |

Only `status: approved` is ever returned by the public endpoints.

## 5. Booking, pricing, availability

### Pricing

```
durationUnits = ceil(days / { daily:1, weekly:7, monthly:30 })
subtotal      = unitPrice × durationUnits × quantity
serviceFee    = round(subtotal × 0.05)
total         = subtotal + serviceFee
```

The server recomputes every number. Client-side totals are display-only.

### Availability

Date-overlap aggregation, not a simple quantity counter:

```
reserved = SUM(quantity) over bookings WHERE
             equipmentId = X
         AND bookingStatus IN (pending, confirmed, active)
         AND startDate <= requestedEnd
         AND endDate   >= requestedStart

available if (reserved + requestedQuantity) <= equipment.quantity
```

This correctly allows two non-overlapping bookings of the same item.

## 6. Stripe flow

1. **Book Now** → `POST /bookings/quote` → server validates + returns breakdown.
2. `POST /bookings/checkout` → re-validate → insert `booking`
   (`pending` / `unpaid`) → create Checkout Session with
   `metadata.bookingId` → return `session.url`.
3. Browser redirects to Stripe.
4. Webhook `checkout.session.completed`:
   - verify signature
   - upsert `payment` (unique `stripeSessionId` = idempotent)
   - set `booking.paymentStatus = paid`, `bookingStatus = confirmed`
5. Success page calls `GET /payments/verify?session_id=…` as a fallback. In local
   development the webhook has not fired yet when the redirect lands; without
   this fallback the success page shows "unpaid" and looks broken.

> `express.raw({ type: "application/json" })` must be mounted on the webhook
> route **before** `express.json()`, or every signature check fails.

## 7. Frontend structure

```
app/
  (public)/     page.tsx · equipment/ · equipment/[id]/ · about/ · contact/ · how-it-works/
  (auth)/       login/ · register/
  (dashboard)/dashboard/
                layout.tsx                 role-aware shell
                customer/  rentals/ · favorites/ · profile/
                owner/     add-equipment/ · equipment/ · rentals/ · profile/
                admin/     users/ · equipment/ · rentals/ · profile/
  payment/      success/ · cancel/
  loading.tsx · error.tsx · not-found.tsx · global-error.tsx
```

- Public pages are server components.
- Dashboard data uses TanStack Query for mutations and cache invalidation.
- `/equipment` filter state lives in the URL, so it survives refresh and is
  shareable — which is also what the server-side filtering challenge expects.
- `View Details` when logged out → `/login?redirect=/equipment/[id]`, and the
  login page honours `redirect` after success.

## 8. Build phases

| Phase | Deliverable |
| --- | --- |
| 0 | Two repos, TS strict, env scaffolding, Atlas cluster |
| 1 | Express + Mongoose + BetterAuth + JWT + RBAC + admin seed |
| 2 | Design system, navbar/footer, login/register, middleware |
| 3 | Equipment CRUD, admin approval, public search/filter/sort |
| 4 | Details page, favorites, booking, Stripe, webhook, success page |
| 5 | Customer / Owner / Admin dashboards + analytics charts |
| 6 | Loading & error pages, responsiveness, deploy, README |

- `CURRENCY` in `src/constants.ts` on the server is `usd` because Stripe does
  not settle BDT. Prices are stored and displayed in USD so the amount on the
  card matches the amount charged.

## 9. Deployment risks

| Risk | Mitigation |
| --- | --- |
| Cookie dropped cross-site | The app proxies `/api/*` to Express (see `next.config.ts`), so the JWT cookie is set on the app's own origin. `SameSite=None; Secure` is still used in production. |
| CORS failure | Browser calls are same-origin via the rewrite; the API still allows `CLIENT_URL` with credentials for any direct call |
| Webhook never fires | Register the deployed URL in the Stripe dashboard; keep the success-page fallback |
| Google OAuth mismatch | Redirect URI must be `BETTER_AUTH_URL/api/auth/callback/google`, where `BETTER_AUTH_URL` is the deployed **client** URL |
| BetterAuth origin rejection | `trustedOrigins` includes the Vercel URL |
| Session lost on refresh | Cookie-based JWT, verified by middleware |

> **Why the rewrite matters:** cookies are scoped by host, not port. On
> `localhost` a cookie set by port 5000 is also sent to port 3000, which hides
> the problem in development. On `app.vercel.app` ↔ `api.onrender.com` it is
> not, so `proxy.ts` and server components would see an anonymous request. The
> rewrite makes the API first-party in both environments.

## 10. Environment variables

**client `.env.local`**

```
# Relative: browser calls are proxied by the Next.js rewrite
NEXT_PUBLIC_API_URL=/api
# Public origin of this app
NEXT_PUBLIC_AUTH_URL=http://localhost:3000
# Server-only Express origin used by the rewrite and server components
API_ORIGIN=http://localhost:5000
```

**server `.env`**

```
PORT=5000
NODE_ENV=development
MONGODB_URI=
BETTER_AUTH_SECRET=
# The client app URL: /api/auth/* is proxied from there to this server
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
CLIENT_URL=http://localhost:3000
IMGBB_API_KEY=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```
