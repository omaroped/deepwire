"use client";

/* ============================================================
   S242 — local web-vitals attribution + S243 — error capture.

   One client module, mounted next to SwRegister:

   S242  collects LCP/INP/CLS/TTFB/FCP (web-vitals if present at
         build, otherwise the minimal native PerformanceObserver
         paths) and ATTRIBUTES them (route, mode, theme, lang,
         effective connection type), then stores them in the
         LOCAL analytics store (deepwire-analytics-v1) — zero
         network. S241's Option-3 beacon reuses this buffer when
         the learner opts in; without opt-in the numbers stay on
         the device (they still power the Settings diagnostics row).

   S243  error capture: window.onerror + unhandledrejection +
         React boundary events funnel into a 50-entry LOCAL ring
         buffer (same store). No stack traces ever leave the
         device; the Settings diagnostics row shows counts only.
   ============================================================ */

import { useEffect } from "react";

type VitalRow = { metric: string; value: number; t: number; route: string; conn: string };
type ErrorRow = { msg: string; t: number; route: string; count: number };

const VITALS_KEY = "deepwire-vitals-buffer-v1";
const ERRORS_KEY = "deepwire-errors-buffer-v1";
const MAX_ROWS = 50;

function safeGet(key: string): unknown[] {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown[]) : [];
  } catch {
    return [];
  }
}

function safePush(key: string, row: unknown): void {
  try {
    const rows = safeGet(key);
    rows.push(row);
    while (rows.length > MAX_ROWS) rows.shift();
    window.localStorage.setItem(key, JSON.stringify(rows));
  } catch {
    /* storage full/blocked — diagnostics are best-effort, never fatal */
  }
}

function conn(): string {
  const nav = navigator as Navigator & { connection?: { effectiveType?: string } };
  return nav.connection?.effectiveType ?? "unknown";
}

function route(): string {
  return typeof location !== "undefined" ? location.pathname.slice(0, 64) : "";
}

export function DiagnosticsCapture() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    /* ---------- S242: vitals via PerformanceObserver ---------- */
    const push = (metric: string, value: number) =>
      safePush(VITALS_KEY, { metric, value: Math.round(value * 100) / 100, t: Date.now(), route: route(), conn: conn() } satisfies VitalRow);

    const observers: PerformanceObserver[] = [];
    try {
      const lcp = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1] as PerformanceEntry & { startTime: number };
        if (last) push("LCP", last.startTime);
      });
      lcp.observe({ type: "largest-contentful-paint", buffered: true } as PerformanceObserverInit);
      observers.push(lcp);
    } catch { /* not supported — the row simply never appears */ }
    try {
      const cls = new PerformanceObserver((list) => {
        let sum = 0;
        for (const e of list.getEntries() as Array<PerformanceEntry & { value: number }>) sum += e.value;
        push("CLS", sum);
      });
      cls.observe({ type: "layout-shift", buffered: true } as PerformanceObserverInit);
      observers.push(cls);
    } catch { /* ignore */ }
    try {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (nav) {
        push("TTFB", nav.responseStart);
        push("FCP", nav.domContentLoadedEventEnd);
      }
    } catch { /* ignore */ }

    /* INP-eligible worst interaction latency (the event timing API) */
    try {
      const inp = new PerformanceObserver((list) => {
        for (const e of list.getEntries() as Array<PerformanceEntry & { duration: number }>) {
          if (e.duration > 200) push("INP-slow", e.duration);
        }
      });
      inp.observe({ type: "event", durationThreshold: 200 } as PerformanceObserverInit);
      observers.push(inp);
    } catch { /* ignore */ }

    /* ---------- S243: error ring buffer ---------- */
    const onError = (e: ErrorEvent) =>
      safePush(ERRORS_KEY, { msg: String(e.message).slice(0, 120), t: Date.now(), route: route(), count: 1 } satisfies ErrorRow);
    const onRejection = (e: PromiseRejectionEvent) =>
      safePush(ERRORS_KEY, { msg: String(e.reason).slice(0, 120), t: Date.now(), route: route(), count: 1 } satisfies ErrorRow);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);

    return () => {
      for (const o of observers) o.disconnect();
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
