# GadgetGo — Client

Next.js 16 (App Router) frontend for the GadgetGo equipment rental marketplace.

> Planning docs live in [`docs/`](./docs): [`ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
> and [`DESIGN-SYSTEM.md`](./docs/DESIGN-SYSTEM.md).

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16.4 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (`base-nova` style, Base UI primitives) |
| Motion | Framer Motion |
| Auth client | `better-auth/react` |
| Icons | lucide-react |
| Toasts | sonner |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Runs on <http://localhost:3000>. The API must be running separately —
see the `GadgetGo-server` repository.

### Environment

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

Both are inlined at build time, so a redeploy is required after changing them.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Architecture notes

**Auth.** BetterAuth runs inside the Express API. After a successful sign-in the
client calls `POST /api/session/token`, which sets an `httpOnly` JWT cookie
(`gg_token`). Every subsequent request relies on that cookie — which is why a
refresh on a private route never bounces you back to `/login`.

**Route protection.** `proxy.ts` (Next.js 16 renamed `middleware.ts` to `proxy.ts`)
performs an *optimistic* check: it decodes the role from the cookie to redirect
early. It does not verify the signature, because the secret never reaches the
Edge runtime. Express verifies the token on every protected endpoint.

**Server components** forward the incoming cookie to the API via
`apiServer()` in `lib/api.ts`. Without that, every server-rendered request would
look anonymous.

**Filtering** on `/equipment` lives in the URL, so filters survive refresh and
are shareable. All filtering, sorting, and pagination happen on the server.

## Routes

```
/                              Home
/equipment                     All equipment (search, filter, sort)
/equipment/[id]                Details + booking (requires sign-in)
/about  /contact  /how-it-works
/login  /register  /auth/callback
/payment/success  /payment/cancel
/dashboard/customer/{rentals,favorites,profile}
/dashboard/owner/{add-equipment,equipment,rentals,profile}
/dashboard/owner/equipment/[id]/edit
/dashboard/admin/{users,equipment,rentals,profile}
```

## Deployment

Deploy to Vercel and set both `NEXT_PUBLIC_*` variables in the project settings.
Point them at the deployed API origin, then update the API's `CLIENT_URL` to the
Vercel domain and redeploy the server.
