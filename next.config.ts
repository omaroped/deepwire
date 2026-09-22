import type { NextConfig } from "next";

/* S192 — the deploy guard: NEXT_PUBLIC_SITE_URL is INLINED AT BUILD TIME.
 * A Vercel build (VERCEL=1) without a real URL would bake localhost into
 * every metadataBase/canonical/sitemap — wrong share cards everywhere.
 * Local/sandbox builds (no VERCEL) keep the dev fallback but warn loudly. */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://deepwire.vercel.app");
const SITE_URL = rawSiteUrl.startsWith("http://") || rawSiteUrl.startsWith("https://") ? rawSiteUrl : `https://${rawSiteUrl}`;
if (process.env.VERCEL) {
  if (!SITE_URL) throw new Error("S192: NEXT_PUBLIC_SITE_URL must be set before the first Vercel build — it is inlined at build time (see .env.example, the env catalog).");
  if (/localhost|127\.0\.0\.1/.test(SITE_URL)) throw new Error(`S192: NEXT_PUBLIC_SITE_URL="${SITE_URL}" is localhost — a Vercel build would bake it into every canonical URL.`);
} else if (!SITE_URL) {
  console.warn("S192: NEXT_PUBLIC_SITE_URL unset — dev fallback http://localhost:3000 inlined (fine locally, FORBIDDEN on Vercel — the deploy guard will fail it).");
}

const nextConfig: NextConfig = {
  output: "standalone",
  /* S269 — review fixes:
   * 1. poweredByHeader: false — stop advertising the stack (X-Powered-By is
   *    free recon for an attacker; the security headers already hide the rest).
   * 2. typescript.ignoreBuildErrors: false — a type-blind production build
   *    ships bugs the typecheck already knows about. The gates run tsc, but
   *    the BUILD must not have a backdoor around it.
   * 3. reactStrictMode stays false FOR NOW, recorded as a W3 item: the
   *    animation codebase is effect-heavy; flipping strict mode without a
   *    full dev double-invoke pass would mask (not fix) impurity. Scheduling
   *    the pass beats flipping blind. */
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: false,
};

export default nextConfig;
