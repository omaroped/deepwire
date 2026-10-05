"use client";

/* ============================================================
   useAmbientSuspension — subscribe an ambient loop's <svg> root
   to the shared offscreen-suspension engine (lib/ambient-visibility).

   Called once from the Amb mount (animations/ambient/shared.tsx),
   which every 480×270 SMIL loop renders through — so every loop
   (journey card previews, home hero, concept-overlay loop mode)
   is covered with zero per-loop code. Effects are the only side
   channel: register on mount, release on unmount (io.unobserve +
   entry drop). No re-renders, no timers.
   ============================================================ */

import { useEffect, type RefObject } from "react";
import { registerAmbientSvg, releaseAmbientSvg } from "@/lib/ambient-visibility";

export function useAmbientSuspension(svgRef: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const entry = registerAmbientSvg(svg);
    return () => releaseAmbientSvg(entry);
  }, [svgRef]);
}
