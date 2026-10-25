"use client";

/* ============================================================
   Ambient loop engine (480×270, pure SMIL)
   All five SMIL critical rules enforced by construction:
   1. keyTimes span [0,1], strictly monotonic, clamped
   2. per-property transitions each carry their own repeat
   3. end-of-phase fades occupy ~3% of the cycle
   4. position by explicit index — never charCodeAt math
   5. nested rotate composes as a true FK chain (shared dur, begin at document time 0)
   Zero JS per frame — 15 loops run simultaneously on cards.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { useMeasuredTextWidth, MixedLbl } from "../scene-text";
import { modTextSafe, Lbl } from "../shared";
import { useSettingsStore } from "@/stores/platform";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useAmbientSuspension } from "@/hooks/useAmbientSuspension";
import { SUSPENDED_ATTR } from "@/lib/ambient-visibility";

export const AMB_W = 480;
export const AMB_H = 270;

/* ============================================================
   THE LOOP TEXT SHELL (ORDERS 17:25 — one fix clears the loop
   textsize debt). Every authored label/chip in every ambient
   loop routes through ALbl/AChip below; at phone widths the
   480-wide stage renders ≈ 340 px (scale ≈ 0.706), so a label
   needs ≥ 17 u to RENDER ≥ 12 px — the vt textsize threshold.
   The shell clamps the size at the render boundary, so no loop
   can leak a sub-12 px label again and no caller duplicates the
   narrow-viewport dance (the 9 local fs() copies are gone).
   LOOP_FLOOR_U is the ONLY floor: labels already ≥ 17 u render
   exactly as authored (the accepted ≥16 u laws are untouched).
   ============================================================ */

/** Below this viewport width the 480 u stage is phone-scaled. */
export const LOOP_NARROW_MAX = 520;
/** The authored-size floor that guarantees a ≥ 12 px RENDER at 390. */
export const LOOP_FLOOR_U = 17;

/* One shared matchMedia for every ambient label on the page (15
   loops × ~10 labels — a listener per ALbl would be 150 listeners
   on the same query). Same SSR contract as useNarrowViewport:
   false on the server AND on the first client render, so the SSR
   HTML and the hydrating tree agree; the effect flips it after. */
let loopNarrowMq: MediaQueryList | null = null;
const loopNarrowSubs = new Set<() => void>();
function getLoopNarrowMq(): MediaQueryList | null {
  if (typeof window === "undefined") return null;
  if (!loopNarrowMq) {
    loopNarrowMq = window.matchMedia(`(max-width: ${LOOP_NARROW_MAX}px)`);
    loopNarrowMq.addEventListener("change", () => loopNarrowSubs.forEach((fn) => fn()));
  }
  return loopNarrowMq;
}

/** The shell's one narrow flag — loops that need it for POSITION
    tweaks (rb-ik chip offsets) use this instead of importing
    useNarrowViewport themselves. */
export function useLoopNarrow(): boolean {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = getLoopNarrowMq();
    if (!mq) return;
    const fn = () => setNarrow(mq.matches);
    loopNarrowSubs.add(fn);
    fn();
    return () => {
      loopNarrowSubs.delete(fn);
    };
  }, []);
  return narrow;
}

/* ---------- bilingual caption picker (law: loops localize prose) ----------
   DELETED in (ADR-0015 D4): the ambText(lang, ar, en) helper carried
   bilingual literals at every call site. Loops now carry typed labels trees
   (X_LOOP_LABELS, AR truth + EN mirror) picked once per mount —
   `const L = X_LOOP_LABELS[lang ?? "ar"]` — and eslint's no-inline-bilingual
   keeps the grave sealed. Code tokens stay Latin by convention and never
   enter labels. */

/* ---------- keyframe sanitizer ---------- */

/** Clamp a value into [0,1] */
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Sanitize a keyTimes list: dedupe, sort, clamp into [0,1],
 * force-include endpoints 0 and 1, guarantee strict monotonicity.
 */
export function sanitizeKeyTimes(times: number[]): number[] {
  const t = Array.from(new Set(times.map(cl01))).sort((a, b) => a - b);
  if (t.length === 0) return [0, 1];
  const out: number[] = [0];
  for (const v of t) {
    if (v > 0 && v < 1 && v - out[out.length - 1] > 0.001) out.push(v);
  }
  out.push(1);
  return out;
}

/**
 * Build a windowed travel window [start, end] with arrival hold and
 * a 3%-of-cycle fade — clamped so late starts can never exceed 1
 * (the freeze-at-path-start bug).
 */
export function windowKeyTimes(start: number, travel: number): { keyTimes: string; keyPoints: string } {
  const s = cl01(start);
  const e = Math.min(1, s + Math.max(0.05, travel));
  const fade = 0.03;
  // keyPoints: hold at 0 → travel 0→1 → hold at 1 (fade handled by opacity)
  const kts = sanitizeKeyTimes([0, s, e, Math.min(1, e + fade)]);
  const kps = kts.map((t) => (t <= s ? 0 : t >= e ? 1 : cl01((t - s) / Math.max(0.001, e - s))));
  return { keyTimes: kts.join(";"), keyPoints: kps.map((p) => p.toFixed(3)).join(";") };
}

/**
 * Lawful opacity pulse inside a time window (rules 1–3).
 * Hand-rolled `keyTimes` lists like "0.52;0.58;0.72" are ILLEGAL:
 * linear calcMode requires the first keyTime to be 0 and the last
 * to be 1. This helper returns a full [0,1]-spanning, strictly
 * monotonic values/keyTimes pair: opacity rests at `rest` before
 * `start`, rises linearly to `peak` over `rise`, falls back over
 * `fall`, then rests until the cycle ends.
 *
 * Fix: the value at keyTime `e` is REST (the fall COMPLETES at e). The previous mapping held `peak` through `e` and faded
 * across [e, 1] — every pulse left a half-cycle afterglow tail
 * (stray parked dots / lingering captions at wrong phases). The
 * values list [rest, rest, peak, rest, rest] over keyTimes
 * [0, s, p, e, 1] gives exactly the documented shape.
 */
export function pulseAnim(
  start: number,
  rise: number,
  fall: number,
  peak = 0.9,
  rest = 0
): { values: string; keyTimes: string } {
  const s = cl01(start);
  const p = Math.min(1, s + Math.max(0.01, rise));
  const e = Math.min(1, p + Math.max(0.01, fall));
  const kts = sanitizeKeyTimes([0, s, p, e, 1]);
  const vals = kts.map((t) => {
    if (t <= s) return rest;
    if (t <= p) return peak;
    return rest;
  });
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/* ---------- Amb stage ---------- */

export function Amb({
  children,
  title,
  className,
}: {
  children: React.ReactNode;
  title?: string;
  className?: string;
}) {
  /* Engine-level motion gates on the loop's own SVG clock.
     Both holds freeze the SMIL timeline via pauseAnimations() (the static composed frame wherever the clock sits is the reduce state); releasing either hold unpauses live:
     - prefers-reduced-motion: the OS preference (media query, live-listened — flipping it off re-renders/resumes);
     - the global user pause (the same store that drives <html data-paused>). PauseProvider pauses document-wide on
       mount AND for late-mounted SVGs; this per-engine effect keeps
       each loop lawful even if it renders outside that tree.
     The unpause branch skips a loop whose clock the visibility
     engine has suspended offscreen (SUSPENDED_ATTR latch) — an
     offscreen loop stays stopped across hold releases and its
     owner resumes it when it re-enters the viewport.
     Where SVG pause is unavailable (non-SMIL svg), the try/catch
     makes this a no-op — there is no clock to stop. */
  const svgRef = useRef<SVGSVGElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const paused = useSettingsStore((s) => s.paused);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    try {
      if (reduced || paused) svg.pauseAnimations();
      else if (!svg.hasAttribute(SUSPENDED_ATTR)) svg.unpauseAnimations();
    } catch {
      /* no SMIL clock on this svg — nothing to freeze */
    }
  }, [reduced, paused]);
  /* Offscreen suspension — runs second (engine holds first, then the
     visibility engine subscribes this loop's clock). */
  useAmbientSuspension(svgRef);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${AMB_W} ${AMB_H}`}
            className={`amb-anim dw-stage-svg ${className ?? ""}`}
      role="img"
      aria-label={title}
      style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}
    >
      <rect x={0} y={0} width={AMB_W} height={AMB_H} fill="var(--stage-bg)" />
      <defs>
        <pattern id="amb-dots" width={20} height={20} patternUnits="userSpaceOnUse">
          <circle cx={1.2} cy={1.2} r={1} fill="var(--stage-grid)" />
        </pattern>
      </defs>
      <rect x={0} y={0} width={AMB_W} height={AMB_H} fill="url(#amb-dots)" />
      {children}
    </svg>
  );
}

/* ---------- Labels & chips ---------- */

export function ALbl({
  x,
  y,
  children,
  size = 14,
  fill = "var(--stage-ink)",
  weight = 500,
  anchor = "middle",
  code,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  /** CODE line — forwarded to MixedLbl's Q3.5 data-dw-code contract
   * (Director 17:21): the run reads LTR, Arabic fragments inside stay
   * rtl islands. Every code-line label in the py-*-loop files carries
   * this (pinned by tests/ci/py-code-ltr.test.mjs). */
  code?: boolean;
}) {
  /* Q3.8 — same migration the guided scenes took in Q3.7: pure-string
     children route through MixedLbl, which enforces the three text
     laws on ambient captions — per-string direction (any strong
     Arabic character → rtl, matching the Q2.6 bidi detector),
     unicode-bidi: isolate per node, and Q3.5 code-token islands
     (dotted/protocol Latin stays a mono LTR tspan inside Arabic
     prose). Geometry is unchanged: MixedLbl keeps physical x/y and
     the middle anchor every ambient caller uses (grep: zero
     anchor=start|end call sites), and dominant-baseline stays
     middle.
     Children carrying ELEMENTS (SMIL keyframe animation tags,
     two-tone tspan rows) must NOT flatten into a string — their
     animation/tone structure is load-bearing (py-variables' discrete
     5→7 swap). Those route through Lbl, which renders children
     verbatim while still deriving per-string direction from the
     string parts. */
  /* THE SHELL FLOOR: at phone widths no ambient label may render
     below 12 px (vt textsize). Clamp here, at the render boundary —
     the one place every loop label passes — instead of trusting
     every caller. Labels ≥ 17 u pass through untouched. */
  const narrow = useLoopNarrow();
  const sizeU = narrow ? Math.max(size, LOOP_FLOOR_U) : size;
  const parts = Array.isArray(children) ? children : [children];
  const s = parts.filter((c): c is string => typeof c === "string").join("");
  const hasElements = parts.some((c) => React.isValidElement(c));
  if (!hasElements && s.length > 0) {
    return (
      <MixedLbl
        x={x}
        y={y}
        text={s}
        size={sizeU}
        fill={fill}
        weight={weight}
        anchor={anchor}
        baseline="middle"
        code={code}
      />
    );
  }
  return (
    <Lbl x={x} y={y} size={sizeU} fill={fill} weight={weight} anchor={anchor} baseline="middle">
      {children}
    </Lbl>
  );
}

export function AChip({
  x,
  y,
  label,
  color = "var(--net-cyan)",
  fontSize = 13,
}: {
  x: number;
  y: number;
  label: string;
  color?: string;
  fontSize?: number;
}) {
  /* THE SHELL FLOOR — same law as ALbl: no ambient chip renders
     below 12 px at phone widths; ≥ 17 u chips pass through. */
  const narrow = useLoopNarrow();
  const fs = narrow ? Math.max(fontSize, LOOP_FLOOR_U) : fontSize;
  /* Q3.6 — measured width, same law as the guided Chip (no char-count
     guesses across scripts) — measured at the FLOORED size so the
     pill grows with the label it carries */
  const [measured, measureEl] = useMeasuredTextWidth(label, fs, 500, true);
  const w = measured != null ? Math.max(40, measured + 18) : 40;
  const h = 24;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="var(--card)" stroke={color} strokeWidth={1.4} />
      {/* Q3.8 — label through MixedLbl: per-string direction + isolate;
          protocol-token chips (192.168.1.10, .com) get the Q3.5 mono
          LTR islands inside Arabic labels. */}
      <MixedLbl
        x={x}
        y={y + 0.5}
        text={label}
        size={fs}
        fill={modTextSafe(color)}
        weight={500}
        anchor="middle"
        baseline="middle"
      />
      {measureEl}
    </g>
  );
}

/* ---------- Wire2: flowing dashes ---------- */

export function Wire2({
  d,
  color = "var(--ink-3)",
  width = 1.6,
  dur = 9,
  opacity = 1,
  halo = true,
}: {
  d: string;
  color?: string;
  width?: number;
  dur?: number;
  opacity?: number;
  /** Step 8 — soft travel halo under the dashes (wide, very
      low-opacity stroke — NO CSS filter: ambient loops run 15
      at a time on the journey grid, filters are a guided-scene
      luxury only). */
  halo?: boolean;
}) {
  return (
    <g>
      {halo ? (
        <path d={d} fill="none" stroke={color} strokeWidth={width + 3.5} opacity={opacity * 0.1} strokeLinecap="round" />
      ) : null}
      <path d={d} fill="none" stroke={color} strokeWidth={width} opacity={opacity * 0.3} />
      <path d={d} fill="none" stroke={color} strokeWidth={width + 0.6} strokeLinecap="round" strokeDasharray="6 10" opacity={opacity}>
        <animate attributeName="stroke-dashoffset" values="0;-32" dur={`${dur}s`} repeatCount="indefinite" />
      </path>
    </g>
  );
}

/* ---------- FlowDot: staggered convoy on a path ---------- */

export function FlowDot({
  path,
  dur = 9,
  index = 0,
  count = 5,
  color = "var(--accent)",
  r = 3.2,
  opacityValues = "0;1;1;0",
  opacityTimes = "0;.08;.9;1",
  trail = true,
}: {
  path: string;
  dur?: number;
  index?: number; // explicit index law — never charCodeAt
  count?: number;
  color?: string;
  r?: number;
  opacityValues?: string;
  opacityTimes?: string;
  /** Step 8 — comet afterimages: two shrinking ghosts lag the
      head by fixed cycle fractions (pure SMIL, no filters). */
  trail?: boolean;
}) {
  const begin = -(index * (dur / count));
  const lag1 = begin - dur * 0.045;
  const lag2 = begin - dur * 0.09;
  return (
    <g>
      {trail ? (
        <circle r={r * 0.58} fill={color} cx={0} cy={0} opacity={0.32}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={path} begin={`${lag2}s`} />
        </circle>
      ) : null}
      {trail ? (
        <circle r={r * 0.78} fill={color} cx={0} cy={0} opacity={0.55}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={path} begin={`${lag1}s`} />
        </circle>
      ) : null}
      <circle r={r} fill={color} cx={0} cy={0}>
        <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={path} begin={`${begin}s`} />
        <animate
          attributeName="opacity"
          values={opacityValues}
          keyTimes={opacityTimes}
          dur={`${dur}s`}
          repeatCount="indefinite"
          begin={`${begin}s`}
        />
      </circle>
    </g>
  );
}

export { GlowNode } from "./shared-glow";

/* ---------- PhaseDot: windowed travel (rules 1 & 4) ---------- */

export function PhaseDot({
  path,
  start,
  travel,
  dur = 12,
  color = "var(--net-green)",
  r = 4,
  trail = false,
}: {
  path: string;
  /** phase window start, 0–1 */
  start: number;
  /** travel duration as cycle fraction */
  travel: number;
  dur?: number;
  color?: string;
  r?: number;
  /** Step 8 — afterimage ghost leading the head into its window */
  trail?: boolean;
}) {
  const { keyTimes, keyPoints } = windowKeyTimes(start, travel);
  /* Step 8 — eased departures/arrivals: spline interpolation
     between keyPoints (calcMode spline). keySplines count must
     equal keyTimes-1 dynamically — windows can clamp. */
  const splines = keyTimes
    .split(";")
    .slice(1)
    .map(() => "0.32 0 0.25 1")
    .join(" ");
  const s = cl01(start);
  const e = Math.min(1, s + Math.max(0.05, travel));
  const fade = 0.03;
  const ots = sanitizeKeyTimes([0, s, e, Math.min(1, e + fade)]);
  // visible only inside its window (with 3% exit fade)
  const ovs = ots.map((t) => (t <= s ? 0 : t >= e + fade ? 0 : t >= e ? 1 : 1));
  const ghost = trail ? windowKeyTimes(cl01(start - 0.022), travel) : null;
  const ghostOts = trail ? sanitizeKeyTimes([0, cl01(start - 0.022), e, Math.min(1, e + fade)]) : [];
  const ghostOvs = ghostOts.map((t) => (t <= cl01(start - 0.022) ? 0 : t >= e + fade ? 0 : t >= e ? 0.5 : 0.5));
  return (
    <g>
      {ghost && trail ? (
        <circle r={r * 0.62} fill={color} opacity={0}>
          <animateMotion
            dur={`${dur}s`}
            repeatCount="indefinite"
            path={path}
            keyPoints={ghost.keyPoints}
            keyTimes={ghost.keyTimes}
            calcMode="spline"
            keySplines={ghost.keyTimes
              .split(";")
              .slice(1)
              .map(() => "0.32 0 0.25 1")
              .join(" ")}
          />
          <animate
            attributeName="opacity"
            values={ghostOvs.join(";")}
            keyTimes={ghostOts.join(";")}
            dur={`${dur}s`}
            repeatCount="indefinite"
          />
        </circle>
      ) : null}
      <circle r={r} fill={color}>
        <animateMotion
          dur={`${dur}s`}
          repeatCount="indefinite"
          path={path}
          keyPoints={keyPoints}
          keyTimes={keyTimes}
          calcMode="spline"
          keySplines={splines}
        />
        <animate
          attributeName="opacity"
          values={ovs.join(";")}
          keyTimes={ots.join(";")}
          dur={`${dur}s`}
          repeatCount="indefinite"
        />
      </circle>
    </g>
  );
}

/* ---------- Timed: phase group with 3% fade (rule 3) ---------- */

export function Timed({
  start,
  end,
  dur = 12,
  children,
  motionMap,
}: {
  /** window [start, end] as cycle fractions */
  start: number;
  end: number;
  dur?: number;
  children: React.ReactNode;
  /** motion-map claim "elementId:ideaId" (S300) — emitted as data-motion-map. */
  motionMap?: string;
}) {
  const s = cl01(start);
  const e = cl01(end);
  const fade = 0.03;
  // fade in at s over 3%, hold, fade out across the last 3% before e
  const tIn = Math.min(1, s + fade);
  const tOutStart = Math.max(0, e - fade);
  const kts = sanitizeKeyTimes([0, s, tIn, tOutStart, e, 1]);
  const ovs = kts.map((t) => (t <= s ? 0 : t < tIn ? 1 : t <= tOutStart ? 1 : t < e ? 0 : 0));
  return (
    <g {...(motionMap ? { "data-motion-map": motionMap } : {})}>
      <animate
        attributeName="opacity"
        values={ovs.join(";")}
        keyTimes={kts.join(";")}
        dur={`${dur}s`}
        repeatCount="indefinite"
      />
      {children}
    </g>
  );
}

/* ---------- Ripple: broadcast moment ---------- */

export function Ripple({
  x,
  y,
  start,
  dur = 12,
  color = "var(--net-cyan)",
  maxR = 60,
  motionMap,
}: {
  x: number;
  y: number;
  start: number;
  dur?: number;
  color?: string;
  maxR?: number;
  /** motion-map claim "elementId:ideaId" (S300) — emitted as data-motion-map. */
  motionMap?: string;
}) {
  /* Step 8 — REAL BUG FIX: the r animation previously carried 2
     values against 4 keyTimes; per SMIL, a mismatched keyTimes
     list is IGNORED — the radius grew linearly across the WHOLE
     cycle while opacity gated the window, so every ripple
     appeared mid-growth instead of expanding from center.
     Values and keyTimes now match count-for-count: r rests at 0
     until `start`, expands 0→maxR across the window, and the
     stroke fades linearly while expanding (classic sonar). */
  const s = cl01(start);
  const e = Math.min(1, s + 0.25);
  const kts = sanitizeKeyTimes([0, s, e]);
  const ovs = kts.map((t) => (t <= s ? 0 : t < e ? 0.85 : 0));
  const rvs = kts.map((t) => (t <= s ? 0 : t < e ? maxR : maxR));
  return (
    <g {...(motionMap ? { "data-motion-map": motionMap } : {})}>
    <circle cx={x} cy={y} r={0} fill="none" stroke={color} strokeWidth={1.6}>
      <animate attributeName="r" values={rvs.join(";")} keyTimes={kts.join(";")} dur={`${dur}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values={ovs.join(";")} keyTimes={kts.join(";")} dur={`${dur}s`} repeatCount="indefinite" />
    </circle>
    </g>
  );
}
