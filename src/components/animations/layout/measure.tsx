"use client";

/* ============================================================
   Q4.2 — Layout measurement layer: the Note approach, shared.

   Law (M15): geometry is measured in a layout effect (after DOM
   commit, before paint) and RE-measured once webfonts finish, so
   wrapped/wrapped-derived geometry is deterministic for SSR
   paint and the audit runner. Every layout primitive measures
   through this module — never through its own font timing.

   The hidden measurement elements live offscreen (-2000) at
   opacity 0: never painted, never audited (same as Note).
   ============================================================ */

import { useEffect, useState } from "react";

/** Increments once after `document.fonts.ready` resolves. Pass it
 * into measurement effect deps so text metrics re-run after the
 * real fonts (Plex Sans / Plex Sans Arabic / mono) swap in.
 *
 * Single implementation for the whole text/layout system:
 * scene-text.tsx and the Q4.2 primitives all consume this tick —
 * no primitive may keep a private font timer. */
export function useFontsTick(): number {
  const [fontsTick, setFontsTick] = useState(0);
  useEffect(() => {
    let alive = true;
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        if (alive) setFontsTick((n) => n + 1);
      });
    }
    return () => {
      alive = false;
    };
  }, []);
  return fontsTick;
}
