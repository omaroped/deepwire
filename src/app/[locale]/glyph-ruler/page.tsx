import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import GlyphRulerClient from "./glyph-ruler-client";

/* ============================================================
   S102 — the glyph-ruler (TEST-ONLY ROUTE), gated per Q1.8 with
   the same S231 pattern as /audit (server-side; a client page
   cannot read request headers):
     · AUDIT_TOKEN unset (dev/CI/sandbox)  → route OPEN  (the
       glyph harness and visual gates need it)
     · AUDIT_TOKEN set (production)        → route answers ONLY
       to requests carrying x-audit-token: <same value>; every
       other request → 404 (indistinguishable from a missing page)
   The page's own header calls it a TEST-ONLY route; shipping it
   publicly is template leftover, not product. Sitemap/robots keep
   crawlers away regardless (S194/S236).

   W1-P1.1-C: noindex/nofollow now also declared in-page (same
   pattern as /offline's metadata; mirrors the X-Robots-Tag header
   vercel.json sets for the sibling /audit route) so the
   directive travels with the route, not just the CDN config.
   ============================================================ */

export const dynamic = "force-dynamic";

/* TEST-ONLY route — keep every crawler out (S194/S236). */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function GlyphRulerGate(): Promise<React.ReactNode> {
  const token = process.env.AUDIT_TOKEN;
  if (token) {
    const h = await headers();
    const provided = h.get("x-audit-token");
    if (provided !== token) notFound();
  }
  return <GlyphRulerClient />;
}
