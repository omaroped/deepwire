"use client";

/* ============================================================
   Rb-ik scene parts (D4b) — the world⇄screen map, the drawn arm,
   the drag handle, the annulus, the readouts, the formatters and
   the step-5 tracking data. One importer: rb-ik-scene.tsx.
   The maths is the KIT's real solver (rb-kit solveIK2) in metres.
   ============================================================ */

import React, { useRef } from "react";
import { Lbl, Chip, Aura, DimLine } from "../shared";
import { fk2Points, solveIK2, arDigits, type IkBranch, type IkSolution, type IkStatus, type WorldPt } from "./rb-kit";
import type { RbIkLabels } from "./rb-ik-scene-labels";

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";
export const INK3 = "var(--ink-3)";

/* the lesson arm — metres (unequal links so the |l1−l2| hole is real) */
export const ARM = { l1: 0.5, l2: 0.4 };
export const BASE: WorldPt = { x: 0, y: 0 };

/* ---------- world ⇄ screen — DERIVED from the reach (fix 1) ----------
   The whole annulus (base ± (l1+l2) + label margin) must sit inside
   960×540 on every step, with the right column reserved for panels.
   s5 shifts the ring up so the three live plots own the bottom strip. */
const OUTER = ARM.l1 + ARM.l2;
const MARGIN = 0.14;
export const wbx = {
  minX: -OUTER - MARGIN,
  maxX: OUTER + MARGIN + 1.36, /* right panel reserve */
  minY: -OUTER - MARGIN,
  maxY: OUTER + MARGIN,
};
const W = 960;
const H = 540;
const PAD = 30;
/* FIX 1 (Law 2): reserve the header band (title + hint, y ≤ 140) — the
   reach view fits in the area BELOW it and left of the readout column */
const HEADER = 140;
const AREA_Y = HEADER + 12;
const AREA_H = H - AREA_Y - 12;
const S = Math.min((W - 2 * PAD) / (wbx.maxX - wbx.minX), AREA_H / (wbx.maxY - wbx.minY));
export const BX = W / 2 - ((wbx.minX + wbx.maxX) / 2) * S;
export const BY = AREA_Y + AREA_H / 2 + ((wbx.minY + wbx.maxY) / 2) * S;
/* s5: a touch smaller so ring + plot strip both clear the header — and
   (00:24 #5) the lifted plot row's labels keep ~12 px off the ring bottom */
export const S5 = 144;
export const BY5 = AREA_Y + S5 * (ARM.l1 + ARM.l2) + 6;

export const w2s = (w: WorldPt, oy = BY, sc = S, ox = BX) => ({ x: ox + w.x * sc, y: oy - w.y * sc });
export const s2w = (x: number, y: number, oy = BY, sc = S, ox = BX): WorldPt => ({ x: (x - ox) / sc, y: (oy - y) / sc });

/* FIX 4 (superseded 17:25): the LTR isolate used to be a tspan wrapper
   component — but an Lbl fed an element child computed NO string, so the
   node never declared rtl and the bidi detector flagged every formula.
   The isolates now ride INSIDE the strings (\u2066…\u2069): the math
   reads LTR, the node declares rtl, the detector passes. */

/* the drag clamp: keep the handle on the visible stage; xMax (FL65-RBFIT,
   mobile only — the desktop default keeps the panel reserve) bounds the
   right drag extent for the centred 228-u band */
export const clampTgt = (w: WorldPt, xMax = wbx.maxX - 0.05): WorldPt => ({
  x: Math.max(wbx.minX + 0.05, Math.min(xMax, w.x)),
  y: Math.max(wbx.minY + 0.05, Math.min(wbx.maxY - 0.05, w.y)),
});


type Pose = IkSolution;

/* 00:24 #6: the honest fallback — a stretched arm for an OUTER target,
   a fully FOLDED arm for an INNER target (the closest the tip can get:
   parked at |l1−l2| from the base, on the base→target ray) */
export const fallbackPose = (st: IkStatus): IkSolution =>
  st.reason === "inner" ? st.folded : st.stretched;

/* the outward normal of link a→b (away from c), as a unit world vector —
   the s2 label-offset law (desktop + mobile) */
export function outwardNormal(a: WorldPt, b: WorldPt, c: WorldPt): WorldPt {
  const ux = b.x - a.x, uy = b.y - a.y;
  const len = Math.hypot(ux, uy) || 1;
  let nx = -uy / len, ny = ux / len;
  /* point away from c: the midpoint→c direction against the normal */
  const mx = (a.x + b.x) / 2 - c.x, my = (a.y + b.y) / 2 - c.y;
  if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
  return { x: nx, y: ny };
}

/* ---------- the drawn arm — one object, every step ---------- */
export function Arm2({ pose, color, opacity = 1, ghost = false, oy, sc, ox }: { pose: Pose; color: string; opacity?: number; ghost?: boolean; oy?: number; sc?: number; ox?: number }) {
  const { elbow, tip } = fk2Points(BASE, pose, ARM);
  const e = w2s(elbow, oy, sc, ox);
  const t = w2s(tip, oy, sc, ox);
  const b = w2s(BASE, oy, sc, ox);
  const w1 = ghost ? 8 : 11;
  const w2 = ghost ? 5 : 8;
  /* the fold nit (01:45, with #7): at |rel2| = π link 2 lies exactly on
     link 1 and the student sees ONE stick. Offset link 2's elbow-end by
     10 px along link 1's screen normal so both capsules read; the TIP end
     stays exactly on the fk tip (Law 1 — the drawn tip never moves). */
  const foldedNow = Math.abs(Math.abs(pose.rel2) - Math.PI) < 0.02;
  let l2x1 = e.x, l2y1 = e.y;
  if (foldedNow) {
    const dx = e.x - b.x, dy = e.y - b.y;
    const len = Math.hypot(dx, dy) || 1;
    l2x1 = e.x + (-dy / len) * 10;
    l2y1 = e.y + (dx / len) * 10;
  }
  return (
    <g opacity={opacity}>
      <line x1={b.x} y1={b.y} x2={e.x} y2={e.y} stroke={color} strokeWidth={w1} strokeLinecap="round" />
      <line x1={b.x} y1={b.y} x2={e.x} y2={e.y} stroke="var(--card)" strokeWidth={w1 - 5} strokeLinecap="round" />
      <line x1={l2x1} y1={l2y1} x2={t.x} y2={t.y} stroke={color} strokeWidth={w2} strokeLinecap="round" />
      <line x1={l2x1} y1={l2y1} x2={t.x} y2={t.y} stroke="var(--card)" strokeWidth={w2 - 4} strokeLinecap="round" />
      <circle cx={b.x} cy={b.y} r={9} fill="var(--panel)" stroke={INK3} strokeWidth={1.8} />
      <circle cx={b.x} cy={b.y} r={3} fill={INK3} />
      <circle cx={e.x} cy={e.y} r={6} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      {!ghost ? <circle cx={t.x} cy={t.y} r={3.5} fill={color} /> : null}
    </g>
  );
}

/* the draggable target handle (world state lives in the step);
   vw/vh/oy/ox parameterise the world↔page mapping for the mobile view;
   labelClamp (FL65-RBFIT, mobile only — the desktop never passes it)
   caps the drag-me label's baseline so the short 228-u band keeps the
   label inside the viewBox at the clamp's bottom reach */
export function TargetHandle({
  tgt, setTgt, color, labels, sc, oy, ox, vw = 960, vh = 540, labelClamp, labelDy = 34, clampXMax,
  labelSide = "below",
}: {
  tgt: WorldPt;
  setTgt: (w: WorldPt) => void;
  color: string;
  labels: RbIkLabels;
  sc?: number;
  oy?: number;
  ox?: number;
  vw?: number;
  vh?: number;
  labelClamp?: number;
  /** the drag-me label's offset below the handle (the small mobile ring
   *  passes 46 so the label clears the base dot and link at rest) */
  labelDy?: number;
  /** "below" (default — the s1 idiom) or "right": beside-below the handle
   *  (anchor start at x+26, baseline y+34) — the s4 rest target sits past
   *  the ring's rightmost point, so the below label crossed the outer
   *  arc; the right-below seat clears it by ~36 u (ORDERS 04:17 debt) */
  labelSide?: "below" | "right";
  /** the right drag extent in world metres (the centred mobile band passes
   *  1.12 so the handle can ride the reach edge yet never leave the band) */
  clampXMax?: number;
}) {
  const drag = useRef(false);
  const p = w2s(tgt, oy, sc, ox);
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const svg = (e.currentTarget as SVGGElement).ownerSVGElement;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    const sx = ((e.clientX - r.left) / r.width) * vw;
    const sy = ((e.clientY - r.top) / r.height) * vh;
    setTgt(clampTgt(s2w(sx, sy, oy, sc, ox), clampXMax));
  };
  return (
    <g
      style={{ cursor: "grab", touchAction: "none" }}
      onPointerDown={(e) => {
        drag.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={move}
      onPointerUp={() => { drag.current = false; }}
      onPointerCancel={() => { drag.current = false; }}
    >
      {/* generous invisible hit area */}
      <circle cx={p.x} cy={p.y} r={22} fill="transparent" />
      <circle cx={p.x} cy={p.y} r={16} fill="none" stroke={color} strokeWidth={1.6} strokeDasharray="3 4" opacity={0.9} />
      <circle cx={p.x} cy={p.y} r={6.5} fill={color} className="dw-glow-robotics" />
      {labelSide === "right" ? (
        <Lbl x={p.x + 26} y={Math.min(p.y + 34, labelClamp ?? Number.POSITIVE_INFINITY)} size={16} anchor="start" fill="var(--ink-3)">{labels.dragMe}</Lbl>
      ) : (
        <Lbl x={p.x} y={Math.min(p.y + labelDy, labelClamp ?? Number.POSITIVE_INFINITY)} size={16} anchor="middle" fill="var(--ink-3)">{labels.dragMe}</Lbl>
      )}
    </g>
  );
}

/* the workspace annulus: outer l1+l2, inner |l1−l2| — red on breach */
export function Annulus({ breachOuter, breachInner, oy, sc, ox }: { breachOuter: boolean; breachInner: boolean; oy?: number; sc?: number; ox?: number }) {
  const outer = ARM.l1 + ARM.l2;
  const inner = Math.abs(ARM.l1 - ARM.l2);
  const c = w2s(BASE, oy, sc, ox);
  return (
    <g>
      <circle cx={c.x} cy={c.y} r={outer * (sc ?? S)} fill="none" stroke={breachOuter ? DANGER : INK3} strokeWidth={breachOuter ? 2.6 : 1.8} strokeDasharray="7 9" opacity={breachOuter ? 1 : 0.9} />
      <circle cx={c.x} cy={c.y} r={inner * (sc ?? S)} fill="none" stroke={breachInner ? DANGER : INK3} strokeWidth={breachInner ? 2.6 : 1.8} strokeDasharray="4 6" opacity={breachInner ? 1 : 0.8} />
    </g>
  );
}

/* a readout row: label + value in the fixed-language panel */
export function Readout({ x, y, label, value, color }: { x: number; y: number; label: string; value: string; color?: string }) {
  return (
    <g>
      <Lbl x={x} y={y} size={16} anchor="start" fill="var(--ink-3)">{label}</Lbl>
      <Lbl x={x + 104} y={y} size={16} weight={700} anchor="start" fill={color ?? "var(--ink)"}>{value}</Lbl>
    </g>
  );
}


export const deg = (rad: number, lang: "ar" | "en"): string => {
  /* U+2212 everywhere (01:36 nit): the panels' literal minuses are −, the
     computed ones must match — never mix ASCII hyphen and true minus */
  const v = `${((rad * 180) / Math.PI).toFixed(1)}°`.replace("-", "−");
  return lang === "ar" ? arDigits(v) : v;
};

/* metres with 2 decimals — the spec's "display the target in metres";
   fmtLen switches to cm below a metre, which the readouts must not */
export const fmtM = (v: number, lang: "ar" | "en", unit: string): string => {
  const s = `${v.toFixed(2)} ${unit}`;
  return lang === "ar" ? arDigits(s) : s;
};

/* localize a pre-formatted numeric string */
export const num = (s: string, lang: "ar" | "en"): string => (lang === "ar" ? arDigits(s) : s);


/* ---------- Step 2: the geometry — triangle + law of cosines ---------- */

export const GEO_TGT: WorldPt = { x: 0.36, y: 0.2 };
/* the three law lines, computed ONCE from the real solver (deterministic) */
export const GEO = (() => {
  const st = solveIK2(BASE, GEO_TGT, ARM);
  const d = st.d;
  const cosG = (ARM.l1 * ARM.l1 + ARM.l2 * ARM.l2 - d * d) / (2 * ARM.l1 * ARM.l2);
  const gam = (Math.acos(Math.max(-1, Math.min(1, cosG))) * 180) / Math.PI;
  const up = st.solutions.find((s) => s.branch === 1)!;
  return {
    d,
    cosG,
    gam,
    th2: 180 - gam,
    th1: (up.a1 * 180) / Math.PI,
  };
})();


/* ---------- Step 5: IK in motion — the ب stroke + three live plots ---------- */

/* the ب stroke: one cubic chain, sampled deterministically (48 points) */
/* the ب stroke in WORLD metres — inside the annulus, y-up */
export const P0 = { x: -0.6, y: 0.28 };
export const P1 = { x: -0.45, y: 0.62 };
export const P2 = { x: -0.1, y: 0.66 };
export const P3 = { x: 0.15, y: 0.42 };
export const P4 = { x: 0.4, y: 0.3 };
export const P5 = { x: 0.52, y: 0.22 };
export const P6 = { x: 0.58, y: 0.02 };
const bez = (a: number, b: number, c: number, d: number, t: number): number =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;

export const N = 48;
export const TRACK: WorldPt[] = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  /* two cubic segments sharing P3: ب's bowl, then its tail */
  const [q0, c1, c2, end, tt] =
    t < 0.5 ? [P0, P1, P2, P3, 2 * t] : [P3, P4, P5, P6, 2 * t - 1];
  return { x: bez(q0.x, c1.x, c2.x, end.x, tt), y: bez(q0.y, c1.y, c2.y, end.y, tt) };
});

export const TRACKED: {
  pose: Pose;
  th1: number;
  th2: number;
  d: number;
}[] = TRACK.map((w) => {
  const st = solveIK2(BASE, w, ARM);
  const pose = st.reachable ? st.solutions[0] : fallbackPose(st);
  return { pose, th1: pose.a1, th2: pose.rel2, d: st.d };
});

export function plotPath(vals: number[], box: { x: number; y: number; w: number; h: number }): string {
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const span = hi - lo || 1;
  return vals
    .map((v, i) => {
      const x = box.x + (i / (vals.length - 1)) * box.w;
      const y = box.y + box.h - ((v - lo) / span) * box.h;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

/* ---------- the s5 plot strip — pure geometry for the CI law ----------
   D4j2 (01:40 #2/#3): the curves ran THROUGH the in-box unit labels.
   The unit now lives in the TITLE lane above the box («الزاوية θ1 · درجة»),
   a lane the polyline can never enter: plotPath's points are clamped to
   the inner rect below by construction. tests/ci/rb-ik-plots.test.mjs
   pins the law: unit lane ∩ polyline bbox = ∅, points inside the box,
   row clear of the DWG title block. */
export const S5_PLOT_INNER = { padX: 12, padTop: 6, padBottom: 20 }; /* the curve's inner rect insets */
export const S5_PLOT_BOXES = [
  { x: 70, y: 436, w: 240, h: 56 },
  { x: 360, y: 436, w: 240, h: 56 },
  { x: 650, y: 436, w: 240, h: 56 },
];
/* the title lane: the 11–12.5 u title sits on the baseline b.y − 7, so its
   glyph box spans roughly [b.y − 13, b.y] (ascent ≈ 0.75 em ≈ 9.5 px + 3 px
   margin) — ABOVE the box, with the curve starting at b.y + 6 */
export const S5_TITLE_LANE = (b: { x: number; y: number; w: number }) => ({ x: b.x, y: b.y - 13, w: b.w, h: 13 });


export type { IkBranch, IkSolution, WorldPt };
