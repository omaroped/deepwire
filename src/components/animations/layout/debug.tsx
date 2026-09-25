"use client";

/* ============================================================
   Q4.5 — Dev layout overlay (?debug=layout).

   A DEV-ONLY blueprint x-ray over the layout primitives:
   - semi-transparent bounding boxes for every Box frame and
     its content rect (the band between = the padding margin),
   - container outlines for every Row / Column / Grid,
   - amber dashed rects for every SlotHost zone (the named
     safe zones) plus the host frame (the composition margin),
   - RED warning outlines where Anchor's bestAnchorSide had to
     flip off the preferred side or could not fully clear its
     obstacles.

   Activation law (geometry.ts debugLayoutActive, unit-pinned):
   the URL must carry ?debug=layout AND the build must not be
   production — audit runs against NODE_ENV=production bundles,
   so the overlay can never leak into audit evidence or prod.
   SSR paints without it (state flips after mount, no
   hydration mismatch); when off, the provider is absent and
   every registration hook is a null-context no-op — zero
   render delta on the shipped stage.

   Registry: primitives register rects through context; the
   overlay <g> paints LAST inside the Scene svg (on top of all
   scene content), carries pointerEvents="none" + aria-hidden
   + data-dw-debug-overlay so hit-testing and the Q2.3
   occlusion detector are untouched.
   ============================================================ */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useId,
  type ReactNode,
} from "react";
import { debugLayoutActive, type Rect } from "./geometry";

/* ---------- activation ---------- */

/** Reactive form of the activation law: false during SSR and
 * the first client render ( agreeing with the SSR paint),
 * then flips on post-hydration when the law allows. */
export function useLayoutDebugEnabled(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(debugLayoutActive(window.location.search, process.env.NODE_ENV));
  }, []);
  return on;
}

/* ---------- registry ---------- */

export type DebugKind = "box" | "content" | "stack" | "slot" | "safe" | "anchor-warn";

export interface DebugEntry {
  /** stable per registration site (useId-derived) */
  id: string;
  kind: DebugKind;
  rect: Rect;
  /** short ASCII tag drawn on the mark (zone name, stack kind, warning meta) */
  label?: string;
}

type Register = (entry: DebugEntry) => () => void;

const DebugRegCtx = createContext<Register | null>(null);

/** Register one bounding rect while mounted. Null entry (or no
 * provider — overlay off) is a no-op. `deps` must cover every
 * value the rect depends on; the key summarizes the entry so
 * sub-pixel churn does not re-register. */
export function useDebugRect(entry: DebugEntry | null, deps: unknown[]): void {
  const register = useContext(DebugRegCtx);
  const key = entry
    ? `${entry.id}|${entry.kind}|${entry.label ?? ""}|${Math.round(entry.rect.x)},${Math.round(entry.rect.y)},${Math.round(entry.rect.w)},${Math.round(entry.rect.h)}`
    : "off";
  useEffect(() => {
    if (!entry || !register) return;
    return register(entry);
    /* deps note: `key` summarizes `entry`; the rest are caller-owned
     * (same pattern as useDeclareSize in Box.tsx) */
  }, [key, register, ...deps]);
}

function sameEntry(a: DebugEntry, b: DebugEntry): boolean {
  return (
    a.kind === b.kind &&
    a.label === b.label &&
    Math.round(a.rect.x) === Math.round(b.rect.x) &&
    Math.round(a.rect.y) === Math.round(b.rect.y) &&
    Math.round(a.rect.w) === Math.round(b.rect.w) &&
    Math.round(a.rect.h) === Math.round(b.rect.h)
  );
}

/* ---------- provider + overlay ---------- */

/** Wrap the scene content: collects DebugEntries from the
 * primitives and paints them as the LAST node of the svg so
 * marks sit on top. Renders children unchanged (and provides
 * no registry) when the activation law is false. */
export function LayoutDebugOverlay({ children }: { children: ReactNode }) {
  const on = useLayoutDebugEnabled();
  const [entries, setEntries] = useState<Map<string, DebugEntry>>(new Map());

  const register = useCallback<Register>((entry) => {
    let alive = true;
    setEntries((prev) => {
      const existing = prev.get(entry.id);
      if (existing && sameEntry(existing, entry)) return prev; // bail out — no re-render
      const next = new Map(prev);
      next.set(entry.id, entry);
      return next;
    });
    return () => {
      if (!alive) return;
      alive = false;
      setEntries((prev) => {
        if (!prev.has(entry.id)) return prev;
        const next = new Map(prev);
        next.delete(entry.id);
        return next;
      });
    };
  }, []);

  if (!on) return <>{children}</>;
  return (
    <DebugRegCtx.Provider value={register}>
      {children}
      <g
        data-dw-debug-overlay="true"
        aria-hidden="true"
        style={{ pointerEvents: "none" }}
      >
        {[...entries.values()].map((e) => (
          <DebugMark key={e.id} e={e} />
        ))}
      </g>
    </DebugRegCtx.Provider>
  );
}

/* ---------- marks ---------- */

interface MarkStyle {
  stroke: string;
  fill?: string;
  dash?: string;
  width: number;
}

const MARKS: Record<DebugKind, MarkStyle> = {
  box: { stroke: "#22d3ee", fill: "rgba(34,211,238,0.07)", width: 1.2 },
  content: { stroke: "#22d3ee", dash: "3 3", width: 0.9 },
  stack: { stroke: "#a78bfa", fill: "rgba(167,139,250,0.06)", width: 1.2 },
  slot: { stroke: "#fbbf24", dash: "5 4", width: 1.1 },
  safe: { stroke: "#64748b", dash: "2 4", width: 0.9 },
  "anchor-warn": { stroke: "#ef4444", fill: "rgba(239,68,68,0.10)", width: 1.6 },
};

function DebugMark({ e }: { e: DebugEntry }) {
  const s = MARKS[e.kind] ?? MARKS.box;
  const r = e.rect;
  if (!(r.w > 0 && r.h > 0)) return null;
  const label = e.label ? labelOf(e) : null;
  /* label chip above the rect's reading-start corner, clamped into the stage */
  const lx = Math.max(1, r.x);
  const ly = Math.max(9, r.y - 3);
  return (
    <g data-dw-kind={e.kind}>
      <rect
        x={r.x}
        y={r.y}
        width={r.w}
        height={r.h}
        fill={s.fill ?? "none"}
        stroke={s.stroke}
        strokeWidth={s.width}
        strokeDasharray={s.dash}
        rx={e.kind === "box" || e.kind === "anchor-warn" ? 4 : 2}
      />
      {label ? (
        <g>
          <rect
            x={lx}
            y={ly - 8}
            width={label.length * 5.1 + 6}
            height={10}
            rx={2}
            fill="var(--stage-bg)"
            opacity={0.85}
          />
          <text
            x={lx + 3}
            y={ly}
            fontSize={8.5}
            fill={s.stroke}
            style={{ fontFamily: "ui-monospace, monospace", direction: "ltr" }}
          >
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
}

function labelOf(e: DebugEntry): string {
  if (e.label) return e.label;
  return e.kind;
}

/* ---------- helper: per-zone registration child ---------- */

/** Null-rendering child so SlotHost can register each zone with
 * hooks (hooks cannot loop over entries inside one component). */
export function DebugRectRegister({ entry, deps }: { entry: DebugEntry | null; deps: unknown[] }) {
  useDebugRect(entry, deps);
  return null;
}

/** Convenience: a stable per-instance id prefix for registration sites. */
export function useDebugId(what: string): string {
  const uid = useId();
  return `${uid}#${what}`;
}
