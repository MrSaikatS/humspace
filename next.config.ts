import type { NextConfig } from "next";
// Validate environment variables whenever Next.js loads this config.
import "./src/lib/env/clientEnv";
import "./src/lib/env/serverEnv";

const securityHeaders = [
  // Other sites cannot show the app in a frame, and the login form can only be
  // sent to the app itself. There are no rules for scripts, because those need
  // a nonce, and pages that are built ahead of time cannot have one.
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; form-action 'self'; base-uri 'self'; object-src 'none'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Browsers ignore this one on http, so it does not affect development.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/(.*)", headers: securityHeaders }],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  typedRoutes: true,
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
