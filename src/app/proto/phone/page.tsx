import { headers } from "next/headers";
import { notFound } from "next/navigation";
import ProtoPhoneClient from "./proto-client";

/* ============================================================
   Q4.1 — the phone-strategy PROTOTYPE route (TEST-ONLY), gated
   with the same S231 pattern as /audit and /glyph-ruler:
     · AUDIT_TOKEN unset (dev/CI/sandbox)  → route OPEN
     · AUDIT_TOKEN set (production)        → only requests with
       x-audit-token: <same value>; everything else → 404.
   Not in the sitemap; Omar reviews the two prototypes here.
   ============================================================ */

export const dynamic = "force-dynamic";

export default async function ProtoPhoneGate(): Promise<React.ReactNode> {
  const token = process.env.AUDIT_TOKEN;
  if (token) {
    const h = await headers();
    const provided = h.get("x-audit-token");
    if (provided !== token) notFound();
  }
  return <ProtoPhoneClient />;
}
