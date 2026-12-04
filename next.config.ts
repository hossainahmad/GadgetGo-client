import type { NextConfig } from "next";

/**
 * The Express API is proxied under the app's own origin. This keeps the JWT
 * cookie first-party: a cookie set by `api.example.com` is never sent to
 * `app.example.com`, so a cross-origin API would break `proxy.ts` and every
 * server component after a refresh in production. `API_ORIGIN` is server-only
 * (no NEXT_PUBLIC_ prefix) and is read at build time.
 */
const apiOrigin = (
  process.env.API_ORIGIN ?? "https://gadget-go-server.vercel.app"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Kept off deliberately: this app is almost entirely request-dependent
  // (cookies + searchParams on nearly every route). Cache Components would
  // force a Suspense boundary around every one of them for no benefit here.
  cacheComponents: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "thumbs.dreamstime.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
