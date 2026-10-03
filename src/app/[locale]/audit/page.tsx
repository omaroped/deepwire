import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AuditProbeClient from "./AuditProbeClient";

/* OPT-W1 — belt-and-braces noindex: vercel.json's X-Robots-Tag targets the
 * legacy /audit path only; the canonical audit URLs are /ar/audit + /en/audit
 * since locale routes (Q5.5). Metadata makes the noindex route-independent. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/* ============================================================
   M15 / Phase F — Deterministic audit probe (TEST-ONLY ROUTE)

   S231 — THE GATE (server-side; a client component cannot read
   request headers):
     · AUDIT_TOKEN unset (dev/CI/sandbox)  → route OPEN  (the
       runners need it; the surface is not public anyway)
     · AUDIT_TOKEN set (production)        → route answers ONLY
       to requests carrying x-audit-token: <same value>; every
       other request → 404 (indistinguishable from a missing page)
   A QA surface that leaks is an attacker's state-freeze oracle —
   and a 404, not a 403, so the probe's existence stays invisible.
   Sitemap/robots keep crawlers away regardless (S194/S236).
   ============================================================ */

export const dynamic = "force-dynamic";

export default async function AuditGate(): Promise<React.ReactNode> {
  const token = process.env.AUDIT_TOKEN;
  if (token) {
    const h = await headers();
    const provided = h.get("x-audit-token");
    if (provided !== token) notFound();
  }
  return <AuditProbeClient />;
}
