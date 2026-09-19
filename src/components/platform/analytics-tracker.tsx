"use client";

/* ============================================================
   M82 — Analytics tracker (client, mounted once on the page)
   Ticks active time every 10s while the tab is VISIBLE and
   attributes it to the learner's current module: the module of
   an open concept > open lab > the active module tab. Honest by
   construction: a hidden tab accrues zero time.
   ============================================================ */

import React, { useEffect, useRef } from "react";
import { useAnalyticsStore } from "@/stores/analytics";
import type { ModuleId } from "@/stores/platform";
import { moduleOfConcept } from "@/content/modules";

const TICK_MS = 10_000;

export function AnalyticsTracker({
  activeModule,
  conceptId,
  labModule,
}: {
  activeModule: ModuleId;
  conceptId?: string;
  labModule?: ModuleId;
}) {
  const addModuleSeconds = useAnalyticsStore((s) => s.addModuleSeconds);
  /* keep the latest context in a ref so the interval is installed once */
  const ctxRef = useRef<ModuleId>(activeModule);
  useEffect(() => {
    /* concept wins over lab wins over the tab */
    const fromConcept = conceptId ? moduleOfConcept(conceptId)?.id : undefined;
    ctxRef.current = fromConcept ?? labModule ?? activeModule;
  }, [activeModule, conceptId, labModule]);

  useEffect(() => {
    const tick = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        addModuleSeconds(ctxRef.current, TICK_MS / 1000);
      }
    };
    const id = window.setInterval(tick, TICK_MS);
    return () => window.clearInterval(id);
  }, [addModuleSeconds]);

  return null;
}
