"use client";

/* ============================================================
   Rb-planning scene — MOBILE composition (FL65 follow-up,
   ORDERS 21:58 class 1; the born-RED rb-planning-phone-fit
   law's fix). The old 390×680 portrait svg overflowed the
   bounded .dw-stage-frame window (svgOver 352.8 @390 / 356.5
   @360 — the grid bottom + start cell A cut). REBUILT on the
   ACCEPTED rb-fsm/rb-frames/rb-ai phone pattern: the stage svg
   keeps the DESKTOP 960×540 box and OWNS the first-view band at
   rest, and the teaching panel is a real HTML card that PORTALS
   to the end of the overlay's narration card (rb-mobile-stage
   MPanel). The shared helpers + steps 1–2 live in
   rb-planning-scene-mobile-parts.tsx (the py-oop barrel split);
   this file carries the chrome + steps 3–5. Same kit, same
   scenario reads, same stepT clocks — same beat-for-beat
   story, phone-shaped. One importer: rb-planning-scene.tsx
   (useNarrowViewport(640)).
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { RbPlanningLabels } from "./rb-planning-scene-labels";
import { MobileRobotGlyph, fmtLen, q2 } from "./rb-kit";
import {
  ACC, AMBER, INK3, VIEW, VIOLET, DANGER,
  CellRect, WorldPath,
  clamp01, smooth, fillTpl, fmtCount,
  WALL_HIT_W, WALL_HIT_SCREEN,
} from "./rb-planning-scene-parts";
import { MStage, StageBg, MPanel, MHint, MRow, MPill } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  COST, MANH, N, START_W, HIT_W, TOTAL_M,
  mPathCenter, mDrawnPath, MStageGrid, MStageBadges, PCapHead, PNote,
} from "./rb-planning-scene-mobile-parts";
import { buildAstarRun, buildGreedyRun } from "@/lib/planning/scenario";

export { MStepMap, MStepExpand } from "./rb-planning-scene-mobile-parts";

/* ---------- the shared runs (memoized inside scenario — one build) ---------- */
const R = buildAstarRun();
const GR = buildGreedyRun();

/* ---------- the phone chrome (the accepted rb-ai section shape) ---------- */

/** Phone chrome for the rb-planning scene: the stage svg OWNS the
 *  first-view band (rb-planning-phone-fit); the title is sr-only for
 *  a11y and the DWG tag moved into the teaching panel head
 *  (PCapHead, authored in -mobile-parts — the accepted ACapHead
 *  pattern). */
export function RbPlanningMobileScene({ labels: L, children }: { labels: RbPlanningLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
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
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageGrid labels={L} />
        {R.path.slice(0, lit).map((c, i) => (
          <CellRect key={`p${i}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.4} kind="path-cell" />
        ))}
        <WorldPath pts={mDrawnPath(upto, frac)} color={VIOLET} width={8} opacity={0.9} kind="found-path" />
        <MStageBadges labels={L} />
      </MStage>
      <MPanel>
        <PCapHead labels={L} />
        <MHint text={L.s3Hint} />
        {/* the honest readout: cost vs manhattan — both computed */}
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <MPill label={cost} color={VIOLET} />
          <MPill label={straight} color={INK3} />
        </div>
        <PNote title={L.pathNote} body={L.pathNoteBody} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4 — the robot drives the answer ---------- */

export function MStepDrive({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* constant speed along the path, world metres (segment-to-segment) */
  const s = clamp01(stepT) * TOTAL_M;
  const i = Math.min(N - 2, Math.floor(s / 0.5));
  const u = clamp01(s / 0.5 - i);
  const a = mPathCenter(i);
  const b = mPathCenter(i + 1);
  const pose = {
    x: q2(a.x + (b.x - a.x) * u),
    y: q2(a.y + (b.y - a.y) * u),
    th: q2(Math.atan2(b.y - a.y, b.x - a.x)),
  };
  const trail: Array<{ x: number; y: number }> = [];
  for (let j = 0; j <= i; j++) trail.push(mPathCenter(j));
  trail.push({ x: pose.x, y: pose.y });
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageGrid labels={L} />
        {/* the answer, ghosted under the wheels */}
        {R.path.map((c, j) => (
          <CellRect key={`g${j}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.14} />
        ))}
        <WorldPath pts={R.path.map((_, j) => mPathCenter(j))} color={VIOLET} width={7} opacity={0.32} />
        <MobileRobotGlyph pose={pose} view={VIEW} trail={trail} />
        <MStageBadges labels={L} />
      </MStage>
      <MPanel>
        <PCapHead labels={L} />
        <MHint text={L.s4Hint} />
        <p dir="auto" className="text-[13px] font-bold leading-snug text-[var(--ink)]">{L.mTripTitle}</p>
        {/* the live travelled readout — kit fmtLen, real metres (R4) */}
        <p dir="auto" className="mt-1 font-mono text-[14px] font-bold" style={{ color: ACC }}>
          {fillTpl(L.travelledLbl, { d: fmtLen(s, L.lang) })}
        </p>
        <MRow label={L.mTotal} value={fmtLen(TOTAL_M, L.lang)} />
        <MRow label={L.mRemaining} value={fmtLen(TOTAL_M - s, L.lang)} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5 — greedy fails, A* went around ---------- */

export function MStepGreedy({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* the straight line draws, then slams: it stops at the wall surface */
  const drawT = smooth(clamp01(stepT / 0.45));
  const end = WALL_HIT_W
    ? { x: q2(START_W.x + (WALL_HIT_W.x - START_W.x) * drawT), y: q2(START_W.y + (WALL_HIT_W.y - START_W.y) * drawT) }
    : { x: START_W.x, y: START_W.y };
  const a = VIEW.toScreen(START_W);
  const e = VIEW.toScreen(end);
  const hs = WALL_HIT_SCREEN;
  const xOp = clamp01((stepT - 0.5) / 0.15);
  const astar = fillTpl(L.astarChip, { n: fmtCount(COST, L.lang) });
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageGrid labels={L} />
        {/* A*'s answer, ghosted — the way around */}
        {R.path.map((c, j) => (
          <CellRect key={`g${j}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.15} />
        ))}
        <WorldPath pts={R.path.map((_, j) => mPathCenter(j))} color={VIOLET} width={7} opacity={0.34} />
        {/* the greedy line — it stops at the wall, it never reaches B */}
        <line data-kind="greedy-line" data-target-x={WALL_HIT_SCREEN.x} x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={DANGER} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
        <polyline data-kind="greedy-polyline" points={`${a.x},${a.y} ${e.x},${e.y}`} stroke={DANGER} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
        {hs ? (
          <g opacity={xOp} data-kind="greedy-hit">
            <circle cx={hs.x} cy={hs.y} r={24} fill="var(--card)" stroke={DANGER} strokeWidth={2.5} />
            <line x1={hs.x - 13} y1={hs.y - 13} x2={hs.x + 13} y2={hs.y + 13} stroke={DANGER} strokeWidth={6} strokeLinecap="round" />
            <line x1={hs.x + 13} y1={hs.y - 13} x2={hs.x - 13} y2={hs.y + 13} stroke={DANGER} strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : null}
        <MStageBadges labels={L} />
      </MStage>
      <MPanel>
        <PCapHead labels={L} />
        <MHint text={L.s5Hint} />
        {/* the comparison — failure vs the computed cost */}
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <MPill label={L.greedyChip} color={DANGER} />
          <MPill label={astar} color={AMBER} />
        </div>
        <PNote title={L.nav2Title} body={L.nav2Body} />
      </MPanel>
    </motion.div>
  );
}
