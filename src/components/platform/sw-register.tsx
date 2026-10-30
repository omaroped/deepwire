"use client";

/* ============================================================
   Service worker registration
   Registers /sw.js in production builds only (dev caching would fight Turbopack HMR). Fires after first paint so it
   never competes with the LCP path.

   The update strategy: a WAITING worker (new sw.js installed but not activated) surfaces ONE small "update
   available" toast with a reload action; the learner is never
   force-refreshed mid-lesson. Skip-waiting happens on the
   toast's accept (postMessage to the worker), or naturally on
   the next full reload — both paths end on the new version.

   Chunk-load recovery: a failed dynamic import (user on an old tab after a deploy, flaky network) offers ONE reload,
   once per session. Silent retry loops are how SPAs eat batteries.
   ============================================================ */

import { useEffect } from "react";
import { SW_REGISTER_T1, SW_REGISTER_T2, SW_REGISTER_RELOAD } from "./sw-register-texts";

let sessionToastShown = false;

function showUpdateToast(acceptLabel: string, onAccept?: () => void): void {
  if (sessionToastShown) return;
  sessionToastShown = true;
  const el = document.createElement("div");
  el.setAttribute("role", "status");
  el.style.cssText = [
    "position:fixed", "bottom:var(--d18-bar-clearance, 16px)", "inset-inline-start:16px", "z-index:70",
    /* w7 (A11Y lane): --surface was never a defined token (the #fff fallback
       held in dark mode too — 1.23:1); --card/--hairline are themed tokens. */
    "background:var(--card, #fff)", "color:var(--ink, #222)",
    "border:1px solid var(--hairline, #ddd)", "border-radius:12px",
    "padding:10px 14px", "font:inherit", "font-size:14px",
    "display:flex", "gap:10px", "align-items:center",
    "box-shadow:0 4px 16px rgba(0,0,0,.12)",
  ].join(";");
  const msg = document.createElement("span");
  msg.textContent = acceptLabel;
  const btn = document.createElement("button");
  btn.textContent = "↻";
  /* Accessible name for the ↻ glyph (inventory #135, via the sw-register texts file like T1/T2) */
  btn.setAttribute("aria-label", SW_REGISTER_RELOAD);
  btn.style.cssText = "cursor:pointer;font:inherit;border:none;background:var(--cta-bg, #a8452e);color:#fff;border-radius:8px;padding:10px 14px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;"; /* D18 (w7): 44px tap floor */
  btn.addEventListener("click", () => {
    onAccept?.();
    location.reload();
  });
  el.append(msg, btn);
  document.body.append(el);
  setTimeout(() => el.remove(), 15000);
}

export function SwRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("/sw.js").then((reg) => {
        /* Waiting worker = an update exists but the old one still owns the tabs */
        reg.addEventListener("updatefound", () => {
          const next = reg.installing;
          if (!next) return;
          next.addEventListener("statechange", () => {
            if (next.state === "installed" && navigator.serviceWorker.controller) {
              const controller = navigator.serviceWorker.controller;
              showUpdateToast(SW_REGISTER_T1, () => {
                controller?.postMessage({ type: "SKIP_WAITING" });
              });
            }
          });
        });
      }).catch(() => {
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

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    /* Chunk-load recovery: one reload offer per session */
    const offerReload = (what: string) => {
      showUpdateToast(SW_REGISTER_T2);
    };
    const onError = (e: ErrorEvent) => {
      if (/ChunkLoadError|Loading chunk/i.test(e.message)) offerReload(e.message);
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      if (/ChunkLoadError|Loading chunk|dynamically imported module/i.test(String(e.reason))) offerReload(String(e.reason));
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
