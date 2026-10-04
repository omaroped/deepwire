import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import ProtoArchetypesClient from "./proto-archetypes";

/* ============================================================
   Q7.5 — the archetype EXEMPLAR route (TEST-ONLY), gated with
   the same pattern as /proto/phone and /audit:
     · AUDIT_TOKEN unset (dev/CI/sandbox)  → route OPEN
     · AUDIT_TOKEN set (production)        → only requests with
       x-audit-token: <same value>; everything else → 404.
   Not in the sitemap; keep every crawler out (in-page robots
   metadata + no links from the student flow — this surface
   exists so Omar can review the two archetype exemplars
   side-by-side, AR + EN, and screenshot each beat).
   ============================================================ */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ProtoArchetypesGate(): Promise<React.ReactNode> {
  const token = process.env.AUDIT_TOKEN;
  if (token) {
    const h = await headers();
    const provided = h.get("x-audit-token");
    if (provided !== token) notFound();
  }
  return <ProtoArchetypesClient />;
}
