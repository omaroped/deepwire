/* ============================================================
   Q5.5 (ADR-0015 D5, R8.4) — locale routing primitives.
   Exactly two locales: "ar" (source of truth, default) and "en".
   One home for the [locale] segment grammar so no route ever
   concatenates "/concept/" or "/ar/" by hand.
   ============================================================ */

import type { Lang } from "@/lib/i18n/catalog";
import { courseOfConcept } from "@/content/modules";

export const LOCALES = ["ar", "en"] as const;
export type Locale = Lang;
export const DEFAULT_LOCALE: Locale = "ar";

/** The `lang` cookie the platform's lang store writes on setLang;
 *  middleware reads it when the URL carries no explicit locale. */
export const LANG_COOKIE = "lang";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** OpenGraph locale tags per UI locale (og:locale is a
 *  language_TERRITORY tag, not our bare "ar"/"en" Locale). */
export const OG_LOCALE: Record<Locale, "ar_SA" | "en_US"> = {
  ar: "ar_SA",
  en: "en_US",
};

/** Prefix an internal path with the locale segment:
 *  "/" → "/ar", "/concept/dns" → "/ar/concept/dns". */
export function localePath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Q5.6 — canonical concept URL: /<locale>/<course>/<concept>.
 *  The [course] segment is resolved from the catalog (modules.ts,
 *  a client-safe data module — no React, no server-only APIs).
 *  Unknown ids fall back to the pre-Q5.6 /concept/<id> shape,
 *  which the middleware leaves to the 404 page. */
export function localeConceptPath(locale: Locale, conceptId: string): string {
  const course = courseOfConcept(conceptId);
  return course ? `/${locale}/${course}/${conceptId}` : `/${locale}/concept/${conceptId}`;
}

/** Q5.5 — keep the URL honest when the language changes client-side:
 *  swap the leading [locale] segment in place (SPA state and query are
 *  preserved; a no-op when the segment already matches). */
export function replaceLocaleSegment(next: Locale): void {
  if (typeof window === "undefined") return;
  const { pathname, search } = window.location;
  const swapped = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${next}`);
  if (swapped !== pathname) window.history.replaceState({}, "", `${swapped}${search}`);
}
