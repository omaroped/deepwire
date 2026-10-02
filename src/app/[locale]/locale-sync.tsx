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
   ============================================================ */

export function LocaleSync({ locale }: { locale: string }) {
  const setLang = useLangStore((s) => s.setLang);
  useEffect(() => {
    if (isLocale(locale) && useLangStore.getState().lang !== locale) {
      setLang(locale);
    }
  }, [locale, setLang]);
  return null;
}
