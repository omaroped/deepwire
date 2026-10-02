"use client";

/* ============================================================
   M84 — concept route bootstrapper
   /{locale}/concept/{id} pages statically carry a crawler brief;
   for JS visitors we normalize the URL into the platform's query
   state (/{locale}/?m=..&c=..) exactly once, on mount — the
   platform's useSyncExternalStore route then opens the
   interactive overlay. Q5.5: the [locale] segment survives the
   normalization (the URL is the source of truth for language).
   ============================================================ */

import { useEffect } from "react";
import type { ModuleId } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n/locale-path";

export function ConceptBoot({
  conceptId,
  moduleId,
  locale,
}: {
  conceptId: string;
  moduleId: ModuleId;
  locale: Locale;
}) {
  useEffect(() => {
    const q = new URLSearchParams({ m: moduleId, c: conceptId, mode: "guided" });
    const home = localePath(locale, "/");
    const target = `${home}?${q.toString()}`;
    if (window.location.pathname !== home) {
      window.history.replaceState({}, "", target);
      /* pushState/replaceState don't fire popstate — notify the route store */
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [conceptId, moduleId, locale]);
  return null;
}
