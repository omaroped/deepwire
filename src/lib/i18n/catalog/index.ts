/* ============================================================
   ADR-0015 — i18n catalog entry point (CLIENT-SAFE)
   One catalog tree, AR source of truth, EN compile-checked.
   `t()` is the zero-dependency ICU-style interpolator
   (placeholders `{name}`; plural machinery deliberately deferred
   — see ADR-0015 D2).
   ------------------------------------------------------------
   W3-P3.1-A — AR/EN split (S129 initial-route budget):
   the eager client graph ships AR ONLY. en.ts is a lazy dynamic
   import (loadEn) — Arabic-first users never download the EN
   mirror, and the deprecated dictionaries shim aside, no eager
   chunk pulls it statically. Laws of this module:
   · getCatalog(lang) stays SYNC: "ar" → the AR source; "en" →
     the mirror once loadEn() has resolved, AR before that.
     Render-path client components must NOT rely on getCatalog
     for EN — they read the provider context instead
     (components/platform/catalog-provider.tsx), so /en routes
     render exact EN strings (no hydration mismatch) while /ar
     never fetches this chunk.
   · Post-hydration effects (document.title in the lang store,
     query-param-driven review/audit routes) call loadEn()
     explicitly and consume the resolved catalog.
   · Server code (layouts, generateMetadata, route handlers)
     imports the always-correct sync twin: catalog/server.
   ============================================================ */
import { ar, type Catalog } from "./ar";

export { ar } from "./ar";
export type { Catalog } from "./ar";

export type Lang = "ar" | "en";
export type UiDict = Catalog["ui"];

/* EN mirror — lazy: the chunk is fetched by the first loadEn()
   call only (provider /en mount, post-hydration EN effects). */
let enCache: Catalog | null = null;

export async function loadEn(): Promise<Catalog> {
  if (!enCache) enCache = (await import("./en")).en;
  return enCache;
}

export function getCatalog(lang: Lang): Catalog {
  return lang === "ar" || !enCache ? ar : enCache;
}

export function t(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
