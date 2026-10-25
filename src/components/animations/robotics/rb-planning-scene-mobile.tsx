"use client";

/* ============================================================
   Rb-planning scene — MOBILE composition (9-d, D18).
   At 390 the 960×540 grid shrank the desktop's 51 px cells to
   ~24 px and every g/h label fell under the 12 px law, so the
   A* story is authored AT the phone width (viewBox 390×680,
   rendered ≈ 1:1 — author sizes ARE rendered sizes, ≥ 12):
   the map fitted to a 390×300 stage band (kit fitView, 12 px
   pad → 53.82 px/m, 26.91 px cells), the step's readouts
   stacked BELOW the map (two lane rows + the panel card) —
   the rb-localization 6-d stacked architecture. Same kit, same
   scenario, same beat-for-beat story, phone-shaped.

   Dropped vs desktop (and why): the per-cell g/h text labels
   (26.9 px cells cannot hold ≥ 12 px text under the tint flood
   — ONE selected cell's g/h/f readout lives in the panel
   instead, computed from the scenario's labelledCells(k)[0],
   with an amber ring on the map); the side margin names (no
   side lanes at this width — the A/B badges carry it); the top
   hint lane (the fitted map reaches the title lane). One
   importer: rb-planning-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lbl, Chip, Note } from "../shared";
import type { RbPlanningLabels } from "./rb-planning-scene-labels";
import { MobileRobotGlyph, OccupancyGrid, fitView, fmtLen, q2, type View, type WorldPt } from "./rb-kit";
import {
  buildAstarRun,
  buildGreedyRun,
  expansionAt,
  labelledCells,
  cellToWorld,
  START,
  GOAL,
  RES,
  COLS,
  ROWS,
} from "@/lib/planning/scenario";
import { manhattan } from "@/lib/planning/astar";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET, DANGER, INK3, GRID_CELLS,
  clamp01, lerp, smooth, fillTpl, fmtCount,
} from "./rb-planning-scene-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- the ONE mobile world→screen map (R4) ----------
   Same bounds as the desktop VIEW, fitted to 390×300 with a
   12 px pad: pxPerM = 53.82, origin (33.54, 257.64) — the cell
   field lands at x 33.54..356.46, y 42.36..257.64 (26.91 px
   cells) inside an empty 0.4 m margin band (x 12..378). */
const MVIEW: View = fitView({ minX: -0.4, minY: -0.4, maxX: 6.4, maxY: 4.4 }, 390, 300, 12);
const MCELL = q2(RES * MVIEW.pxPerM); /* cell edge in screen px */

/* ---------- the stacked bands under the map ---------- */
const LANE1 = 304; /* first lane row under the map: chips / the legend */
const LANE2 = 338; /* second lane row: the step's second chip */
const PANEL_Y = 374; /* the stacked panel card top */
const PANEL_H = 176; /* structured readout card (374..550, clear of DWG 642) */

/* ---------- the shared run (memoized inside scenario — one build) ----------
   Mirrors of the desktop scene's module constants: one story, two
   canvases — the numbers MUST stay identical (determinism law). */
const R = buildAstarRun();
const GR = buildGreedyRun();
const COST = R.cost; /* 24 steps on the shipped layout (CI-pinned) */
const MANH = manhattan(START, GOAL); /* the straight-line fantasy */
const N = R.path.length; /* path cells (cost + 1) */
const START_W = cellToWorld(START.c, START.r);
const GOAL_W = cellToWorld(GOAL.c, GOAL.r);
const HIT_W = GR.hit ? cellToWorld(GR.hit.c, GR.hit.r) : null;
const TOTAL_M = (N - 1) * RES; /* the path's length in metres */

const mPathCenter = (i: number): WorldPt => cellToWorld(R.path[i].c, R.path[i].r);

/* the drawn portion of the path polyline: `upto` whole segments + a
   partial one — the desktop drawnPath, pure function of the clock */
function mDrawnPath(upto: number, frac: number): WorldPt[] {
  const pts: WorldPt[] = [];
  for (let i = 0; i <= Math.min(upto, N - 1); i++) pts.push(mPathCenter(i));
  if (upto < N - 1 && frac > 0) {
    const a = mPathCenter(upto);
    const b = mPathCenter(upto + 1);
    pts.push({ x: q2(lerp(a.x, b.x, frac)), y: q2(lerp(a.y, b.y, frac)) });
  }
  return pts;
}

/* ---------- renderers bound to MVIEW (the parts file closes over
   the desktop VIEW — the phone keeps its own, same geometry laws) ---------- */

function MCellRect({ c, r, fill, opacity = 1, inset = 2, stroke, strokeWidth }: {
  c: number;
  r: number;
  fill: string;
  opacity?: number;
  inset?: number;
  stroke?: string;
  strokeWidth?: number;
}) {
  /* scenario cell (c, r) spans world x [c·res, (c+1)·res], y [(rows−r−1)·res, (rows−r)·res] */
  const tl = MVIEW.toScreen({ x: c * RES, y: (ROWS - r) * RES });
  return (
    <rect
      x={q2(tl.x + inset)}
      y={q2(tl.y + inset)}
      width={q2(MCELL - 2 * inset)}
      height={q2(MCELL - 2 * inset)}
      rx={4}
      fill={fill}
      opacity={opacity}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
}

function MWorldPath({ pts, color, width, opacity = 1, dash }: {
  pts: ReadonlyArray<WorldPt>;
  color: string;
  width: number;
  opacity?: number;
  dash?: string;
}) {
  const d = pts
    .map((w) => {
      const s = MVIEW.toScreen(w);
      return `${s.x},${s.y}`;
    })
    .join(" ");
  return (
    <polyline
      points={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dash}
      opacity={opacity}
    />
  );
}

/* the persistent board every step shares: the kit occupancy grid
   (KNOWN map: free white, blocked dark), the frame, the A/B cell
   rings + badges. The desktop's side margin names have no lane at
   this width — the badges carry start/goal alone. */
function MStageGrid({ labels: L }: { labels: RbPlanningLabels }) {
  const tl = MVIEW.toScreen({ x: 0, y: ROWS * RES });
  const sa = MVIEW.toScreen(START_W);
  const ga = MVIEW.toScreen(GOAL_W);
  return (
    <g>
      <OccupancyGrid cells={GRID_CELLS} cols={COLS} rows={ROWS} res={RES} origin={{ x: 0, y: 0 }} view={MVIEW} />
      <rect
        x={tl.x}
        y={tl.y}
        width={q2(COLS * RES * MVIEW.pxPerM)}
        height={q2(ROWS * RES * MVIEW.pxPerM)}
        fill="none"
        stroke={INK3}
        strokeWidth={1.2}
        opacity={0.8}
      />
      <MCellRect c={START.c} r={START.r} fill="none" stroke={GREEN} strokeWidth={1.6} />
      <MCellRect c={GOAL.c} r={GOAL.r} fill="none" stroke={VIOLET} strokeWidth={1.6} />
      <circle cx={sa.x} cy={sa.y} r={9} fill={GREEN} opacity={0.22} />
      <circle cx={sa.x} cy={sa.y} r={9} fill="none" stroke={GREEN} strokeWidth={1.6} />
      <Lbl x={sa.x} y={q2(sa.y + 0.5)} size={14.5} weight={800} fill="var(--ink)">{L.startMark}</Lbl>
      <circle cx={ga.x} cy={ga.y} r={9} fill={VIOLET} opacity={0.22} />
      <circle cx={ga.x} cy={ga.y} r={9} fill="none" stroke={VIOLET} strokeWidth={1.6} />
      <Lbl x={ga.x} y={q2(ga.y + 0.5)} size={14.5} weight={800} fill="var(--ink)">{L.goalMark}</Lbl>
    </g>
  );
}

/* ---------- the shared phone furniture (the 6-d pattern) ---------- */

/* a lane chip under the map (measured pill — never overlaps) */
function MLaneChip({ y, label, color, glow = false, delay = 0.5 }: {
  y: number;
  label: string;
  color: string;
  glow?: boolean;
  delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={195} y={y} label={label} color={color} fontSize={14.5} h={30} glow={glow} />
    </motion.g>
  );
}

/* a legend pair: a tint swatch + its LIVE count (the frontier step) */
function MLegendPair({ swatchX, textX, color, swatchOp, label }: {
  swatchX: number;
  textX: number;
  color: string;
  swatchOp: number;
  label: string;
}) {
  return (
    <g>
      <rect x={swatchX} y={q2(LANE1 - 6)} width={12} height={12} rx={3} fill={color} opacity={swatchOp} stroke={color} strokeWidth={1.2} />
      <Lbl x={textX} y={LANE1} size={14.5} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/* the stacked panel card (structured readouts, PANEL_Y..PANEL_Y+PANEL_H) */
function MPanel({ children }: { children: ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={PANEL_Y} width={358} height={PANEL_H} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a readout row: the label's box pinned at the LEFT edge (x 36), the
   value's RIGHT edge pinned at 354 — two fixed columns in both
   languages, overlap impossible */
function MReadout({ y, label, value, color }: { y: number; label: string; value: string; color?: string }) {
  return (
    <g>
      <Lbl x={36} y={y} size={14.5} anchor="start" fill="var(--ink-3)">{label}</Lbl>
      <Lbl x={354} y={y} size={14.5} weight={700} anchor="end" fill={color ?? "var(--ink)"}>{value}</Lbl>
    </g>
  );
}

/* the paragraph card (Note sizes itself — grow-aware exact-metric wrap) */
function MNote({ title, body, color, delay = 0.6 }: { title: string; body: string; color: string; delay?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Note x={16} y={PANEL_Y} w={358} title={title} lines={[body]} color={color} size={14.5} />
    </motion.g>
  );
}

/* ---------- step 1 — the map is known: why not walk straight? ---------- */

export function MStepMap({ labels: L }: { labels: RbPlanningLabels }) {
  const a = MVIEW.toScreen(START_W);
  const b = MVIEW.toScreen(GOAL_W);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStageGrid labels={L} />
      {/* the greedy question — the straight line, ghosted */}
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={DANGER} strokeWidth={2} strokeDasharray="5 5" opacity={0.5} />
      <MLaneChip y={LANE1} label={L.ghostQ} color={DANGER} delay={0.5} />
      <MNote title={L.knownMapTitle} body={L.knownMapBody} color={ACC} delay={0.75} />
    </motion.g>
  );
}

/* ---------- step 2 — A* expands: the frontier floods the walls ---------- */

export function MStepExpand({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* the replay clock: k closes revealed by the player clock (scenario law) */
  const k = Math.max(0, Math.min(COST, Math.floor(smooth(stepT) * COST)));
  const st = expansionAt(k);
  /* the ONE selected cell: the desktop labels ≤ 6 frontier cells with
     g/h text — at 26.91 px cells that text would fall under 12 px, so
     the first labelledCells(k) cell reads out in the panel instead and
     wears a ring on the map. Computed, never invented. */
  const sel = labelledCells(k)[0] ?? null;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStageGrid labels={L} />
      {/* closed green / open amber — plain rects, recomputed per render */}
      {st.closedCells.map((c, i) => (
        <MCellRect key={`cl${i}`} c={c.c} r={c.r} fill={GREEN} opacity={0.18} />
      ))}
      {st.openCells.map((o, i) => (
        <MCellRect key={`op${i}`} c={o.cell.c} r={o.cell.r} fill={AMBER} opacity={0.24} />
      ))}
      {sel ? <MCellRect c={sel.cell.c} r={sel.cell.r} fill="none" stroke={AMBER} strokeWidth={1.8} inset={1.5} /> : null}
      {/* the legend — the replay's LIVE open/closed counts */}
      <MLegendPair swatchX={36} textX={116} color={GREEN} swatchOp={0.35}
        label={fillTpl(L.closedLegend, { n: fmtCount(st.closedCells.length, L.lang) })} />
      <MLegendPair swatchX={208} textX={288} color={AMBER} swatchOp={0.4}
        label={fillTpl(L.openLegend, { n: fmtCount(st.openCells.length, L.lang) })} />
      <MLaneChip y={LANE2} label={L.ghLegend} color={AMBER} delay={0.5} />
      <MPanel>
        <Lbl x={36} y={404} size={14.5} weight={700} anchor="start" fill={AMBER}>{L.mCellTitle}</Lbl>
        <MReadout y={440} label={L.mRowG} value={sel ? fmtCount(sel.g, L.lang) : "—"} />
        <MReadout y={476} label={L.mRowH} value={sel ? fmtCount(sel.h, L.lang) : "—"} />
        <MReadout y={512} label={L.ghLegend} value={sel ? fmtCount(sel.f, L.lang) : "—"} color={AMBER} />
      </MPanel>
    </motion.g>
  );
}

/* ---------- step 3 — the path: the algorithm's own answer ---------- */

export function MStepPath({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  const p = smooth(clamp01(stepT / 0.8));
  const upto = Math.min(N - 1, Math.floor(p * (N - 1)));
  const frac = p * (N - 1) - upto;
  const lit = upto + (frac > 0 ? 1 : 0);
  const cost = fillTpl(L.costChip, { n: fmtCount(COST, L.lang) });
  const straight = fillTpl(L.straightChip, { n: fmtCount(MANH, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStageGrid labels={L} />
      {R.path.slice(0, lit).map((c, i) => (
        <MCellRect key={`p${i}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.4} />
      ))}
      <MWorldPath pts={mDrawnPath(upto, frac)} color={VIOLET} width={2.6} opacity={0.9} />
      {/* the honest readout: cost vs manhattan — both computed */}
      <MLaneChip y={LANE1} label={cost} color={VIOLET} glow delay={0.45} />
      <MLaneChip y={LANE2} label={straight} color={INK3} delay={0.7} />
      <MNote title={L.pathNote} body={L.pathNoteBody} color={VIOLET} delay={0.9} />
    </motion.g>
  );
}

/* ---------- step 4 — the robot drives the answer ---------- */

export function MStepDrive({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* constant speed along the path, world metres (segment-to-segment) */
  const s = clamp01(stepT) * TOTAL_M;
  const i = Math.min(N - 2, Math.floor(s / RES));
  const u = clamp01(s / RES - i);
  const a = mPathCenter(i);
  const b = mPathCenter(i + 1);
  const pose = {
    x: q2(lerp(a.x, b.x, u)),
    y: q2(lerp(a.y, b.y, u)),
    th: q2(Math.atan2(b.y - a.y, b.x - a.x)),
  };
  const trail: WorldPt[] = [];
  for (let j = 0; j <= i; j++) trail.push(mPathCenter(j));
  trail.push({ x: pose.x, y: pose.y });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStageGrid labels={L} />
      {/* the answer, ghosted under the wheels */}
      {R.path.map((c, j) => (
        <MCellRect key={`g${j}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.14} />
      ))}
      <MWorldPath pts={R.path.map((_, j) => mPathCenter(j))} color={VIOLET} width={2.2} opacity={0.32} />
      <MobileRobotGlyph pose={pose} view={MVIEW} trail={trail} />
      <MLaneChip y={LANE1} label={L.driveChip} color={ACC} delay={0.45} />
      {/* the live travelled chip — kit fmtLen, real metres (R4) */}
      <MLaneChip y={LANE2} glow delay={0.6} color={ACC}
        label={fillTpl(L.travelledLbl, { d: fmtLen(s, L.lang) })} />
      <MPanel>
        <Lbl x={36} y={404} size={14.5} weight={700} anchor="start" fill={ACC}>{L.mTripTitle}</Lbl>
        <MReadout y={440} label={L.mTotal} value={fmtLen(TOTAL_M, L.lang)} />
        <MReadout y={476} label={L.mRemaining} value={fmtLen(TOTAL_M - s, L.lang)} color={ACC} />
      </MPanel>
    </motion.g>
  );
}

/* ---------- step 5 — greedy fails, A* went around ---------- */

export function MStepGreedy({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* the straight line draws, then slams: the X lands on the hit cell */
  const drawT = smooth(clamp01(stepT / 0.45));
  const end = HIT_W
    ? { x: q2(lerp(START_W.x, HIT_W.x, drawT)), y: q2(lerp(START_W.y, HIT_W.y, drawT)) }
    : { x: START_W.x, y: START_W.y };
  const a = MVIEW.toScreen(START_W);
  const e = MVIEW.toScreen(end);
  const hs = HIT_W ? MVIEW.toScreen(HIT_W) : null;
  const xOp = clamp01((stepT - 0.5) / 0.15);
  const astar = fillTpl(L.astarChip, { n: fmtCount(COST, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStageGrid labels={L} />
      {/* A*'s answer, ghosted — the way around */}
      {R.path.map((c, j) => (
        <MCellRect key={`g${j}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.15} />
      ))}
      <MWorldPath pts={R.path.map((_, j) => mPathCenter(j))} color={VIOLET} width={2.2} opacity={0.34} />
      {/* the greedy line — it stops at the wall, it never reaches B */}
      <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
      {hs ? (
        <g opacity={xOp}>
          <circle cx={hs.x} cy={hs.y} r={11} fill="var(--card)" stroke={DANGER} strokeWidth={1.2} />
          <line x1={q2(hs.x - 6)} y1={q2(hs.y - 6)} x2={q2(hs.x + 6)} y2={q2(hs.y + 6)} stroke={DANGER} strokeWidth={3} strokeLinecap="round" />
          <line x1={q2(hs.x + 6)} y1={q2(hs.y - 6)} x2={q2(hs.x - 6)} y2={q2(hs.y + 6)} stroke={DANGER} strokeWidth={3} strokeLinecap="round" />
        </g>
      ) : null}
      {/* the comparison — failure vs the computed cost */}
      <MLaneChip y={LANE1} label={L.greedyChip} color={DANGER} delay={0.6} />
      <MLaneChip y={LANE2} label={astar} color={VIOLET} glow delay={0.85} />
      <MNote title={L.nav2Title} body={L.nav2Body} color={CYAN} delay={0.5} />
    </motion.g>
  );
}
