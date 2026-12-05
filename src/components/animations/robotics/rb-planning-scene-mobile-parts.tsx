"use client";

/* ============================================================
   Rb-planning MOBILE scene parts — file-size ratchet split (the
   accepted py-oop barrel shape): the shared phone-stage helpers
   + the first two MStep* compositions live here; the mobile
   scene file imports them back. One importer:
   rb-planning-scene-mobile.tsx.

   FL65 follow-up (ORDERS 21:58 class 1, born RED
   rb-planning-phone-fit): the old 390×680 portrait svg rendered
   ~592.8/540.5 css tall inside the ~240/184 px bounded
   .dw-stage-frame window — svgOver 352.8 @390 / 356.5 @360, the
   grid's bottom row (start cell A) cut. REBUILT on the ACCEPTED
   rb-fsm/rb-frames/rb-ai phone pattern:

   - the stage keeps the DESKTOP 960×540 box (the SAME kit VIEW
     from rb-planning-scene-parts — one world→screen map, the
     desktop geometry verbatim) rendered full-width (≈ 340 px at
     390 → scale ≈ 0.352, ≈ 312 px at 360 → ≈ 0.325): the svg is
     ~191/173 css tall and OWNS the first-view band at rest;
   - the teaching panel is a real HTML card (MPanel, the shared
     rb-mobile-stage primitive) that PORTALS to the end of the
     overlay's narration card — outside the bounded window, so
     nothing inside the frame scrolls (the law's no-rest-overflow
     clause) and the readouts keep their 12–16 px HTML sizes;
   - in-svg text is authored ≥ 38 u (M_TXT_U) so it renders
     ≥ 12 css px at BOTH widths (12/0.325 = 36.9 → 38) — layout,
     never a text shrink. The only stage text is the A/B badges;
     every chip/readout/note moved to the panel;
   - the phone stage IS the desktop stage: the OccupancyGrid,
     CellRect tints and WorldPath polylines ride the same
     VIEW-bound primitives (the desktop parts file closes over
     VIEW — zero copied geometry), the same scenario reads (one
     shared run) and the same stepT clocks the old composition
     used. Same story, phone-shaped.
   ============================================================ */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import type { RbPlanningLabels } from "./rb-planning-scene-labels";
import { OccupancyGrid, q2 } from "./rb-kit";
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
  AMBER, GREEN, VIOLET, DANGER, INK3, VIEW,
  CellRect, GRID_CELLS,
  lerp, smooth, fillTpl, fmtCount,
} from "./rb-planning-scene-parts";
import { MStage, StageBg, MPanel, MHint, MRow, MSwatch, MPill } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- the authored text floor (the 12 px law at the 360 scale) ---------- */

/** stage labels ride 38 u (≥ 12 css px at the 0.325 render scale of
 *  the 360 width; the rb-ai/frames M_TXT_U floor) */
export const M_TXT_U = 38;

/* ---------- the shared run (memoized inside scenario — one build) ----------
   Mirrors of the desktop scene's module constants: one story, two
   canvases — the numbers MUST stay identical (determinism law). */
const R = buildAstarRun();
const GR = buildGreedyRun();
export const COST = R.cost; /* 24 steps on the shipped layout (CI-pinned) */
export const MANH = manhattan(START, GOAL); /* the straight-line fantasy */
export const N = R.path.length; /* path cells (cost + 1) */
export const START_W = cellToWorld(START.c, START.r);
export const GOAL_W = cellToWorld(GOAL.c, GOAL.r);
export const HIT_W = GR.hit ? cellToWorld(GR.hit.c, GR.hit.r) : null;
export const TOTAL_M = (N - 1) * RES; /* the path's length in metres */

export const mPathCenter = (i: number) => cellToWorld(R.path[i].c, R.path[i].r);

/* the drawn portion of the path polyline: `upto` whole segments + a
   partial one — the desktop drawnPath, pure function of the clock */
export function mDrawnPath(upto: number, frac: number) {
  /* LABELX: the two END cells pull back 34 u toward the interior — the
     badge rings (r 30 + stroke) own their centres, the route ink stops
     at the ring edge instead of passing under the 33 u badge letters */
  const TRIM = 34;
  const trim = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const dx = to.x - from.x, dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: q2(from.x + (dx * Math.min(TRIM, len * 0.4)) / len), y: q2(from.y + (dy * Math.min(TRIM, len * 0.4)) / len) };
  };
  const pts: Array<{ x: number; y: number }> = [];
  const last = Math.min(upto, N - 1);
  for (let i = 0; i <= last; i++) pts.push(mPathCenter(i));
  if (pts.length >= 2) pts[0] = trim(pts[0], pts[1]);
  if (pts.length >= 2 && upto >= N - 1) pts[pts.length - 1] = trim(pts[pts.length - 1], pts[pts.length - 2]);
  if (upto < N - 1 && frac > 0) {
    const a = mPathCenter(upto);
    const b = mPathCenter(upto + 1);
    pts.push({ x: q2(lerp(a.x, b.x, frac)), y: q2(lerp(a.y, b.y, frac)) });
  }
  return pts;
}

/* ---------- the persistent phone board every step shares ----------
   The kit occupancy grid (KNOWN map) + frame + the A/B cell rings
   and 38 u badges — the ONLY stage text (renders ≥ 12 css px). The
   desktop's side margin names have no lane at this scale — the
   badges carry start/goal alone (the old mobile's drop, kept). */
export function MStageGrid({ labels: L }: { labels: RbPlanningLabels }) {
  const tl = VIEW.toScreen({ x: 0, y: ROWS * RES });
  const sa = VIEW.toScreen(START_W);
  const ga = VIEW.toScreen(GOAL_W);
  return (
    <g>
      <OccupancyGrid cells={GRID_CELLS} cols={COLS} rows={ROWS} res={RES} origin={{ x: 0, y: 0 }} view={VIEW} />
      <rect
        x={tl.x}
        y={tl.y}
        width={Math.round(COLS * RES * VIEW.pxPerM * 100) / 100}
        height={Math.round(ROWS * RES * VIEW.pxPerM * 100) / 100}
        fill="none"
        stroke={INK3}
        strokeWidth={3}
        opacity={0.8}
      />
      {/* the A/B badges ride MStageBadges — rendered AFTER the step's
          ink by every step composition (paint-order occlusion; the
          LABELX phone classes: the ring/ghost/route/robot all crossed
          the bare letter box) */}
    </g>
  );
}

/* ---------- MStageBadges — the A/B markers, rendered LAST ----------
   LABELX fix (the probe's first phone measurements): the bare 33 u
   letter sat low in the r-30 ring (the ring's bottom arc crossed its
   box), and the ghost line, the route polyline and the parked robot
   all drew across it. Each badge now carries an OPAQUE CARD DISC (a
   64x64 rx-32 rect — the probe's occluder class) and the group renders
   AFTER every stroke; the ring grows to r 32 so its ink clears the
   centred letter's box by ~2 u (the old y+11 letter put the ring's
   bottom arc INSIDE the box). The disc replaces the 0.22 tint's
   map-show-through with the card fill (the tint rides ON the disc). */
export function MStageBadges({ labels: L }: { labels: RbPlanningLabels }) {
  const sa = VIEW.toScreen(START_W);
  const ga = VIEW.toScreen(GOAL_W);
  return (
    <g>
      {[{ c: sa, col: GREEN, mark: L.startMark }, { c: ga, col: VIOLET, mark: L.goalMark }].map((b, i) => (
        <g key={`b${i}`}>
          <rect x={b.c.x - 40} y={b.c.y - 40} width={80} height={80} rx={40} fill="var(--card)" />
          <circle cx={b.c.x} cy={b.c.y} r={40} fill={b.col} opacity={0.22} />
          <circle cx={b.c.x} cy={b.c.y} r={40} fill="none" stroke={b.col} strokeWidth={3} />
          <Lbl x={b.c.x} y={b.c.y} size={38} weight={800} fill="var(--ink)">{b.mark}</Lbl>
        </g>
      ))}
    </g>
  );
}

/* ---------- the teaching panel's head row (the accepted ACapHead pattern) ----------
   Title + DWG tag: the caption-card chrome the stage band no longer
   carries (the svg owns the band, the panel owns the head). */
export function PCapHead({ labels: L }: { labels: RbPlanningLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-11 · PLANNING</span>
    </div>
  );
}

/* a muted note pair in the panel (the desktop Note card's content) */
export function PNote({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-2">
      <p dir="auto" className="text-[13px] font-bold leading-snug text-[var(--ink)]">{title}</p>
      <p dir="auto" className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-2)]">{body}</p>
    </div>
  );
}

/* ---------- step 1 — the map is known: why not walk straight? ---------- */

export function MStepMap({ labels: L }: { labels: RbPlanningLabels }) {
  const a = VIEW.toScreen(START_W);
  const b = VIEW.toScreen(GOAL_W);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageGrid labels={L} />
        {/* the greedy question — the straight line, ghosted (phone stroke) */}
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={DANGER} strokeWidth={6} strokeDasharray="18 14" opacity={0.5} />
        <MStageBadges labels={L} />
      </MStage>
      <MPanel>
        <PCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <MPill label={L.ghostQ} color={DANGER} />
        <PNote title={L.knownMapTitle} body={L.knownMapBody} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 2 — A* expands: the frontier floods the walls ---------- */

export function MStepExpand({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* the replay clock: k closes revealed by the player clock (k >= 1 so closed and open both show at rest) */
  const k = Math.max(1, Math.min(COST, Math.floor(smooth(stepT) * COST)));
  const st = expansionAt(k);
  /* the ONE selected cell: the desktop labels ≤ 6 frontier cells with
     g/h text — the first labelledCells(k) cell reads out in the panel
     instead and wears a ring on the map. Computed, never invented. */
  const sel = labelledCells(k)[0] ?? null;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageGrid labels={L} />
        {/* closed green / open amber — plain rects, recomputed per render */}
        {st.closedCells.map((c, i) => (
          <CellRect key={`cl${i}`} c={c.c} r={c.r} fill={GREEN} opacity={0.35} kind="closed-cell" />
        ))}
        {st.openCells.map((o, i) => (
          <CellRect key={`op${i}`} c={o.cell.c} r={o.cell.r} fill={AMBER} opacity={0.45} stroke={AMBER} strokeWidth={1.5} kind="open-cell" />
        ))}
        {sel ? <CellRect c={sel.cell.c} r={sel.cell.r} fill="none" stroke={AMBER} strokeWidth={5} inset={1.5} /> : null}
        {/* on-stage visible legend for open vs closed cells */}
        {/* one row in the free band above the grid (grid top ≈ y 65, the B
            badge starts at x 748): 34 u ≈ 12.2 px at the 0.36 phone scale.
            The old two-row box in the 170 u left margin rendered at 7.75 px.
            AR reads right-to-left, so "closed" (the first item) sits right. */}
        <g data-kind="stage-legend">
          {(() => {
            const items = [
              { kind: "closed-legend-stage", color: GREEN, text: fillTpl(L.closedLegend, { n: fmtCount(st.closedCells.length, L.lang) }) },
              { kind: "open-legend-stage", color: AMBER, text: fillTpl(L.openLegend, { n: fmtCount(st.openCells.length, L.lang) }) },
            ];
            const ordered = L.lang === "ar" ? [items[1], items[0]] : items;
            return ordered.map((it, i) => {
              const x = 180 + i * 240;
              return (
                <g key={it.kind}>
                  <rect data-kind={it.kind} x={x} y={27} width={26} height={26} rx={6} fill={it.color} opacity={0.8} stroke={it.color} strokeWidth={2} />
                  <Lbl x={x + 38} y={40} size={34} weight={700} anchor="start" fill={it.color}>{it.text}</Lbl>
                </g>
              );
            });
          })()}
        </g>
        <MStageBadges labels={L} />
      </MStage>
      <MPanel>
        <PCapHead labels={L} />
        {/* the legend — the replay's LIVE open/closed counts, docked at top of panel */}
        <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span data-kind="closed-legend"><MSwatch color={GREEN} label={fillTpl(L.closedLegend, { n: fmtCount(st.closedCells.length, L.lang) })} /></span>
          <span data-kind="open-legend"><MSwatch color={AMBER} label={fillTpl(L.openLegend, { n: fmtCount(st.openCells.length, L.lang) })} /></span>
        </div>
        <MHint text={L.s2Hint} />
        {/* the ONE selected cell's readout (the desktop's on-cell g/h pair) */}
        <p dir="auto" className="text-[13px] font-bold leading-snug text-[var(--ink)]">{L.mCellTitle}</p>
        <MRow label={L.mRowG} value={sel ? fmtCount(sel.g, L.lang) : "—"} />
        <MRow label={L.mRowH} value={sel ? fmtCount(sel.h, L.lang) : "—"} />
        <MRow label={L.ghLegend} value={sel ? fmtCount(sel.f, L.lang) : "—"} color={AMBER} />
      </MPanel>
    </motion.div>
  );
}
