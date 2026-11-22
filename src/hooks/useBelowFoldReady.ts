"use client";

import { useEffect, useState } from "react";

/**
 * D19 (d19fix) — gate for work that lives BELOW the fold of a phone.
 * On a wide viewport the content is on screen at first paint, so the
 * gate is open from the first render (nothing changes there). On a
 * phone (max-width 767px, the md breakpoint) the lesson stage owns the
 * first screen and the deep-dive / quiz sit 15rem+ under the fold, so
 * mounting them in the same React commit as the scene only lengthens
 * the load-time main-thread task. The gate opens in a later task (idle
 * callback, 1.2 s timeout cap) — the content is identical, only the
 * moment it mounts moves.
 */
export const BELOW_FOLD_PHONE_QUERY = "(max-width: 767px)";

export function useBelowFoldReady(): boolean {
  const [ready, setReady] = useState<boolean>(
    () => typeof window === "undefined" || !window.matchMedia(BELOW_FOLD_PHONE_QUERY).matches
  );
  useEffect(() => {
    if (ready) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (h: number) => void;
    };
    if (w.requestIdleCallback) {
      const h = w.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(h);
    }
    const t = window.setTimeout(() => setReady(true), 200);
    return () => window.clearTimeout(t);
  }, [ready]);
  return ready;
}
