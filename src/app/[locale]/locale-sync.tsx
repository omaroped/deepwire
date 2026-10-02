"use client";

import { useEffect } from "react";
import { useLangStore } from "@/stores/platform";
import { isLocale } from "@/lib/i18n/locale-path";

/* ============================================================
   Q5.5 (ADR-0015 D5) — URL wins: the lang store is a client
   MIRROR of the [locale] segment. When the two disagree (first
   visit to the other locale, old localStorage state), the URL
   locale is pushed into the store, which syncs <html lang/dir>,
   the catalog-driven chrome, the lang cookie and localStorage.

   One-time legacy migration (Q5.7 finding): a pre-Q5.5 user has
   a stored lang but no cookie yet, so the middleware served the
   AR-first default and URL-wins would silently rewrite their
   preference. If no cookie exists AND the store holds an explicit
   persisted choice (hasHydrated), the STORE wins exactly once
   via client redirect, which then also plants the cookie.
   ============================================================ */

function hasLangCookie(): boolean {
  if (typeof document === "undefined") return true;
  return document.cookie.split(";").some((c) => c.trim().startsWith("lang="));
}

export function LocaleSync({ locale }: { locale: string }) {
  const setLang = useLangStore((s) => s.setLang);
  const hasHydrated = useLangStore((s) => s.hasHydrated);
  useEffect(() => {
    if (!isLocale(locale)) return;
    if (!hasHydrated) return; /* wait — never override an un-read preference */
    const store = useLangStore.getState();
    if (store.lang === locale) {
      /* first render on the matching locale: plant the cookie if a
         legacy user has none yet, so middleware stops guessing */
      if (!hasLangCookie()) {
        document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
      }
      return;
    }
    /* URL wins after hydration (ADR-0015 D5): store mirrors the URL */
    setLang(locale);
  }, [locale, setLang, hasHydrated]);
  return null;
}
