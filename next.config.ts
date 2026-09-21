import type { NextConfig } from "next";

/* S192 — the deploy guard: NEXT_PUBLIC_SITE_URL is INLINED AT BUILD TIME.
 * A Vercel build (VERCEL=1) without a real URL would bake localhost into
 * every metadataBase/canonical/sitemap — wrong share cards everywhere.
 * Local/sandbox builds (no VERCEL) keep the dev fallback but warn loudly. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
if (process.env.VERCEL) {
  if (!SITE_URL) throw new Error("S192: NEXT_PUBLIC_SITE_URL must be set before the first Vercel build — it is inlined at build time (see .env.example, the env catalog).");
  if (/localhost|127\.0\.0\.1/.test(SITE_URL)) throw new Error(`S192: NEXT_PUBLIC_SITE_URL="${SITE_URL}" is localhost — a Vercel build would bake it into every canonical URL.`);
} else if (!SITE_URL) {
  console.warn("S192: NEXT_PUBLIC_SITE_URL unset — dev fallback http://localhost:3000 inlined (fine locally, FORBIDDEN on Vercel — the deploy guard will fail it).");
}

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
