"use client";

/* ============================================================
   Rb-localization scene parts (D6 rebuild) — the world⇄screen
   view, the particle-tick renderer, the range-ray lanes, the
   belief ellipse, the mini error plot and the label-template
   helpers. One importer: rb-localization-scene.tsx.
   The numbers are the SCENARIO's real run (src/lib/localization,
   unit-tested) in metres; every screen coordinate goes through
   the kit view (q2 hydration law). All strings arrive via props
   from the labels tree — zero literals here.
   ============================================================ */

import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import { covarianceToEllipse, fitView, q2, arDigits, type View, type WorldPt } from "./rb-kit";
import { ROOM_BOUNDS } from "@/lib/localization/scenario";

/* ---------- palette (the kit's dark tokens) ---------- */
export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK3 = "var(--ink-3)";

/* ---------- the ONE world→screen map (R4) ----------
   The 8×6 m room + hatch margin fitted into 960×540 with a
   24 px pad — enough for the kit's wall hatches to fit. The
   right column (~x 780..950) stays free for the step panels,
   the left column for the repeat step's error plot. */
export const VIEW: View = fitView({ minX: -0.4, minY: -0.4, maxX: 8.4, maxY: 6.4 }, 960, 540, 24);

/** heading-tick length in WORLD metres (≈13 px through the view) */
export const TICK_LEN = 0.18;

/* ---------- pure player-clock math (deterministic — no clock reads) ---------- */
export const clamp01 = (t: number): number => Math.max(0, Math.min(1, t));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** smoothstep — the guided glide (the old scene's `smooth`) */
export const smooth = (t: number): number => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};

/* ---------- Tick: one hypothesis, ready to draw ---------- */

export interface Tick {
  /** metres, y-up world */
  x: number;
  y: number;
  /** heading, rad CCW */
  th: number;
  /** stroke opacity 0..1 (the sensed weight reads here) */
  op: number;
  /** stroke width px (weight again — heavy ticks thicken) */
  w: number;
}

/* ---------- TickCloud — the 200 heading ticks ----------
   Plain <line> elements recomputed per render — NO per-particle
   framer-motion; the whole cloud fades in as ONE motion.g. Every
   endpoint passes through the kit view (q2). */
export function TickCloud({ view, ticks, color = VIOLET, delay = 0, clipTo = ROOM_BOUNDS }: {
  view: View;
  ticks: readonly Tick[];
  color?: string;
  delay?: number;
  /** LABELX: the world-space clip every tick must live inside (default
      ROOM_BOUNDS — the belief cloud IS a map belief, ORDERS 07:18 item
      2: a particle drawn outside the room walls teaches "the robot
      believes itself outside the map", so the POSITION clamps too, not
      only the tick length). Both cuts keep the drawn heading exact:
      the tip is SHORTENED ALONG ITS OWN HEADING (the ray-box exit
      scale, ORDERS d6476521 — the old clamp moved x and y
      independently, which bends the drawn heading whenever one axis
      hits the wall and the other does not, the tick lied about the
      measured angle), and the base SLIDES ALONG THE BOX EDGE to the
      nearest inside point (a min/max on each world axis — the heading
      angle t.th is never recomputed from the clamped offset). */
  clipTo?: { minX: number; minY: number; maxX: number; maxY: number };
}) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.5 }}>
      {ticks.map((t, i) => {
        const bx = clipTo ? Math.min(Math.max(t.x, clipTo.minX), clipTo.maxX) : t.x;
        const by = clipTo ? Math.min(Math.max(t.y, clipTo.minY), clipTo.maxY) : t.y;
        const c = view.toScreen({ x: bx, y: by });
        const dx = Math.cos(t.th) * TICK_LEN;
        const dy = Math.sin(t.th) * TICK_LEN;
        /* the ray-box exit parameter s in [0, 1]: the largest fraction of
           the full tick length that still fits the box — scaling the
           LENGTH keeps the heading exact (an axis-wise clamp does not) */
        let s = 1;
        if (clipTo) {
          if (dx > 0) s = Math.min(s, (clipTo.maxX - bx) / dx);
          else if (dx < 0) s = Math.min(s, (clipTo.minX - bx) / dx);
          if (dy > 0) s = Math.min(s, (clipTo.maxY - by) / dy);
          else if (dy < 0) s = Math.min(s, (clipTo.minY - by) / dy);
          s = Math.max(0, Math.min(1, s));
        }
        const tip = view.toScreen({ x: q2(bx + dx * s), y: q2(by + dy * s) });
        return (
          <line key={i} x1={c.x} y1={c.y} x2={tip.x} y2={tip.y} stroke={color} strokeWidth={t.w} strokeLinecap="round" opacity={t.op} />
        );
      })}
    </motion.g>
  );
}

/* ---------- RangeRays — the true robot ranges each landmark ----------
   Dashed rays + the MEASURED range as a CARD PILL in a lane OFF the
   ray: the chip sits at the ray midpoint, offset along the
   perpendicular side that faces AWAY from the room centre — a lane no
   ray, wall or sibling label enters (NOTES seed convention).

   The pill is the ray-label law's FIX (born RED at e72a5e15): the
   sensed cloud's 200 ticks cross a BARE text's glyph box (8 FL18
   sites @1440); the opaque var(--card) pill paints AFTER TickCloud
   (paint-order occlusion) so no stroke reads through the range, and
   the pill's own footprint keeps the law's >= 4 px air from its own
   ray at every offset lane: 46 px gives lm1 14.5 / lm2 21.5 /
   lm3 18.5 / lm4 12.7 px max-axis air (36 px + a 26 u pill + the
   text+22 width would pinch lm4 to ~2.7). */
const RAY_LABEL_T = 0.5; /* along-ray fraction for the label anchor */
const RAY_LABEL_OFF = 46; /* perpendicular offset, px — the pill's air lane (law table above) */

export function RangeRays({ view, from, landmarks, ranges, fmt, color = AMBER, delay = 0 }: {
  view: View;
  from: WorldPt;
  landmarks: ReadonlyArray<WorldPt & { id: number }>;
  ranges: readonly number[];
  /** kit fmtLen bound to the label language */
  fmt: (m: number) => string;
  color?: string;
  delay?: number;
}) {
  const o = view.toScreen(from);
  const roomC = view.toScreen({ x: 4, y: 3 });
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.5 }}>
      {landmarks.map((lm, i) => {
        const s = view.toScreen(lm);
        const mx = o.x + (s.x - o.x) * RAY_LABEL_T;
        const my = o.y + (s.y - o.y) * RAY_LABEL_T;
        const dx = s.x - o.x;
        const dy = s.y - o.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        /* the two perpendicular sides: pA = left of the ray; if the room
           centre also sits on the pA side, label on the pB side instead */
        let px = -uy;
        let py = ux;
        const cross = ux * (roomC.y - my) - uy * (roomC.x - mx);
        if (cross > 0) {
          px = -px;
          py = -py;
        }
        /* LABELX fix (the probe's first real measurements): the ray ran
           ALL THE WAY to the landmark centre — the last ~11 px crossed
           the landmark's own id-digit box (16 u mono ≈ 10×19, corner
           radius 10.7). The ray now STOPS at the halo's edge (r 12),
           trimmed ALONG ITS OWN HEADING — a length trim, never a bend —
           so the drawn range line still reads "to the beacon" and the
           digit stays legible. */
        const RAY_STOP = 13;
        return (
          <g key={lm.id}>
            <line x1={o.x} y1={o.y} x2={q2(s.x - ux * RAY_STOP)} y2={q2(s.y - uy * RAY_STOP)} stroke={color} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.8} />
            <Chip x={q2(mx + px * RAY_LABEL_OFF)} y={q2(my + py * RAY_LABEL_OFF)} label={fmt(ranges[i])} color={color} fontSize={16} h={26} />
          </g>
        );
      })}
    </motion.g>
  );
}

/* ---------- LandmarkPulse — a framer ring over the kit's static beacon
   (keyframes, not SMIL — the guided-scene law) ---------- */
export function LandmarkPulse({ view, pos, delay = 0, color = AMBER }: {
  view: View;
  pos: WorldPt;
  delay?: number;
  color?: string;
}) {
  const s = view.toScreen(pos);
  return (
    <motion.circle
      cx={s.x}
      cy={s.y}
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      initial={{ r: 8, opacity: 0 }}
      animate={{ r: [8, 26], opacity: [0.75, 0] }}
      transition={{ delay, duration: 1.3, times: [0, 1], ease: "linear", repeat: Infinity, repeatDelay: 1.1 }}
    />
  );
}

/* ---------- BeliefEllipse — the kit's 1σ covariance ellipse ----------
   covarianceToEllipse does the eigen math (rb-kit); this only maps it
   through the view. Scale a covariance by k² and the ellipse radii
   scale by k — the repeat step rides that for its shrinking cycle. */
export function BeliefEllipse({ view, cx, cy, sxx, syy, sxy, color = VIOLET }: {
  view: View;
  cx: number;
  cy: number;
  sxx: number;
  syy: number;
  sxy: number;
  color?: string;
}) {
  const e = covarianceToEllipse({ x: cx, y: cy }, sxx, syy, sxy);
  const c = view.toScreen({ x: e.cx, y: e.cy });
  return (
    <ellipse
      cx={c.x}
      cy={c.y}
      rx={q2(e.a * view.pxPerM)}
      ry={q2(e.b * view.pxPerM)}
      transform={`rotate(${q2(-e.th * (180 / Math.PI))} ${c.x} ${c.y})`}
      fill={color}
      fillOpacity={0.1}
      stroke={color}
      strokeOpacity={0.9}
      strokeWidth={1.8}
      strokeDasharray="4 3"
    />
  );
}

/* ---------- MiniErrorPlot — the D4-style boxed plot ----------
   The unit lives in the TITLE LANE above the box — a lane the
   polyline can never enter (the rb-ik-plots law); the curve is
   clamped inside the inner rect by construction. */
export interface PlotBox { x: number; y: number; w: number; h: number }
export const PLOT_INNER = { padX: 10, padTop: 8, padBottom: 12 };

export function MiniErrorPlot({ box, title, vals, idx, color = CYAN }: {
  box: PlotBox;
  title: string;
  vals: readonly number[];
  idx: number;
  color?: string;
}) {
  const inner = {
    x: box.x + PLOT_INNER.padX,
    y: box.y + PLOT_INNER.padTop,
    w: box.w - 2 * PLOT_INNER.padX,
    h: box.h - PLOT_INNER.padTop - PLOT_INNER.padBottom,
  };
  const hi = Math.max(...vals, 1e-6);
  const yOf = (v: number) => q2(inner.y + inner.h - (v / hi) * inner.h);
  const n = Math.max(1, vals.length - 1);
  const xOf = (i: number) => q2(inner.x + (i / n) * inner.w);
  const path = vals.map((v, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(" ");
  const cur = Math.max(0, Math.min(vals.length - 1, idx));
  return (
    <g>
      <Lbl x={box.x + 2} y={box.y - 8} size={16} anchor="start" fill={color}>{title}</Lbl>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      {/* the 0-line axis */}
      <line x1={inner.x} y1={yOf(0)} x2={inner.x + inner.w} y2={yOf(0)} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
      <path d={path} fill="none" stroke={color} strokeWidth={2} opacity={0.9} />
      <circle cx={xOf(cur)} cy={yOf(vals[cur])} r={3.6} fill={color} className="dw-glow-robotics" />
    </g>
  );
}

/* ---------- label-template helpers (no literals live here) ---------- */

/** fill a labels-tree template: "{e}" placeholders ← scenario numbers */
export function fillTpl(tpl: string, pairs: Record<string, string>): string {
  let out = tpl;
  for (const k of Object.keys(pairs)) out = out.split(`{${k}}`).join(pairs[k]);
  return out;
}

/** a bare count in the label language (R6 — never mix digit systems) */
export const fmtCount = (n: number, lang: "ar" | "en"): string =>
  lang === "ar" ? arDigits(String(n)) : String(n);
