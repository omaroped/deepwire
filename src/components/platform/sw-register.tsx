"use client";

/* ============================================================
   M83 — service worker registration
   Registers /sw.js in production builds only (dev caching
   would fight Turbopack HMR). Fires after first paint so it
   never competes with the LCP path.
   ============================================================ */

import { useEffect } from "react";

export function SwRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* registration failure is non-fatal — the platform simply stays online-only */
      });
    };
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
      return () => window.removeEventListener("load", register);
    }
  }, []);
  return null;
}
