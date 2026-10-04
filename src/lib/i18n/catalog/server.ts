/* ============================================================
   ADR-0015 — i18n catalog SERVER entry (W3-P3.1-A)
   Layouts, generateMetadata and route handlers run only on the
   server, where shipping BOTH catalogs costs nothing — this
   entry statically imports ar + en and getCatalog is
   sync-correct for both languages. (The client-safe ./index
   returns AR for "en" until loadEn() resolves — the server
   never runs loadEn, so server code MUST use this entry.)

   IMPORT-DIRECTION LAW: `server-only` is deliberately NOT
   installed (no new deps per the wave guardrails) — this banner
   is the law instead. Client components import ./index or the
   provider context (components/platform/catalog-provider.tsx),
   never this file; server files import this file, never ship
   en.ts into a client graph through ./index (whose en is a
   lazy dynamic import).
   ============================================================ */
import { en } from "./en";
import { ar, type Catalog } from "./ar";
import type { Lang } from "./index";

export { ar } from "./ar";
export { en };
export { t } from "./index";
export type { Catalog } from "./ar";
export type { Lang } from "./index";

export function getCatalog(lang: Lang): Catalog {
  return lang === "ar" ? ar : en;
}
