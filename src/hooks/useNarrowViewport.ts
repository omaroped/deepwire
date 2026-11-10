"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe narrow-viewport flag (D4l, the §390 readability pass).
 * Renders false on the server and on the first client render (so the
 * SSR HTML and the hydrating tree agree), then flips via matchMedia.
 * The brief desktop-first paint on a phone is the same trade
 * usePrefersReducedMotion already makes.
 */
export function useNarrowViewport(maxWidth: number): boolean {
  const [narrow, setNarrow] = useState<boolean>(
    () => typeof window !== "undefined" && window.matchMedia(`(max-width: ${maxWidth}px)`).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxWidth}px)`);
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [maxWidth]);
  return narrow;
}
