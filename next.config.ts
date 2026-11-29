import type { NextConfig } from "next";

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
};

export default nextConfig;
