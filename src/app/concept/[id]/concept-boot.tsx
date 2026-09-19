"use client";

/* ============================================================
   M84 — concept route bootstrapper
   /concept/{id} pages statically carry a crawler brief; for JS
   visitors we normalize the URL into the platform's query state
   (?m=..&c=..) exactly once, on mount — the platform's
   useSyncExternalStore route then opens the interactive overlay.
   ============================================================ */

import { useEffect } from "react";
import type { ModuleId } from "@/content/types";

export function ConceptBoot({ conceptId, moduleId }: { conceptId: string; moduleId: ModuleId }) {
  useEffect(() => {
    const q = new URLSearchParams({ m: moduleId, c: conceptId, mode: "guided" });
    const target = `/?${q.toString()}`;
    if (window.location.pathname !== "/" ) {
      window.history.replaceState({}, "", target);
      /* pushState/replaceState don't fire popstate — notify the route store */
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [conceptId, moduleId]);
  return null;
}
