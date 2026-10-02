"use client";

/* ============================================================
   Q6.2 — live-updating prefers-reduced-motion hook.

   Unlike framer-motion's useReducedMotion (which captures the media
   query ONCE per mounted element — VisualElement.shouldReduceMotion
   is read at mount), this hook re-renders on change so IMPERATIVE
   engines can freeze and resume the moment the OS preference flips:
   - the SMIL clock (svg.pauseAnimations()/unpauseAnimations()),
   - setTimeout loops (hero terminal),
   - framer opacity loops that MotionConfig intentionally keeps
     animating under reduce (gated manually, e.g. kit ripples).
   ============================================================ */

import { useEffect, useState } from "react";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
