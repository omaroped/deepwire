/* ============================================================
   ADR-0015 — i18n catalog entry point
   One catalog tree, AR source of truth, EN compile-checked.
   `t()` is the zero-dependency ICU-style interpolator
   (placeholders `{name}`; plural machinery deliberately deferred
   — see ADR-0015 D2).
   ============================================================ */
import { ar, type Catalog } from "./ar";
import { en } from "./en";

export { ar } from "./ar";
export { en } from "./en";
export type { Catalog } from "./ar";

export type Lang = "ar" | "en";
export type UiDict = Catalog["ui"];

export function getCatalog(lang: Lang): Catalog {
  return lang === "ar" ? ar : en;
}

export function t(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
