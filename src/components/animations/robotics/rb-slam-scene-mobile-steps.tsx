"use client";

/* split from rb-slam-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import { motion } from "framer-motion";
import { Aura, Check, Chip, Lbl } from "../shared";
import type { RbSlamLabels } from "./rb-slam-scene-labels";
import { pullRamp } from "./rb-slam-pull";
import {
  MobileRobotGlyph,
  OccupancyGrid,
  Room,
  fmtAngle,
  fmtLen,
} from "./rb-kit";
import {
  DRIFT_MAX_M,
  GRAPH_EDGES,
  GRAPH_NODES_RELAXED,
  GRID,
  GRID_STAGES,
  LOOP_ERROR_M,
  PATH_LEN_M,
  RAYS_PER_SCAN,
  RANGE_M,
  STATIONS,
  TRAIL_DRIFTED,
  TRAIL_TRUE,
  WALLS,
  driftAt,
  driftedPoseAlongPath,
  graphPoseAt,
  mapCoverage,
  poseAlongPath,
  relaxError,
  scanHits,
} from "@/lib/slam/slam";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  ACC,
  AMBER,
  CYAN,
  GREEN,
  VIOLET,
  VIEW,
  PX_M,
  FOV_RAD,
  RAY_HALF,
  MOBILE_STAGES,
  MOBILE_DRIFTED,
  numIn,
  ptsOf,
  MStage,
  StageBg,
  MHint,
  MRow,
  MSwatch,
  MPill,
  Outline,
  type MStepProps,
} from "./rb-slam-scene-mobile-chrome";
/* FL65 condition (ORDERS a60918a4, 19:00 review): the slam-local MPanel
   rendered INLINE under the stage svg, so the accepted shared band rule
   `.dw-stage-frame svg ~ *` hid it at 360x740 (census: the ONLY
   un-docked matches fleet-wide, 10/450 rows — hint + readouts + pill
   visible NOWHERE else on screen). This file adopts the SHARED robotics
   MPanel (rb-mobile-stage): same card chrome, same motion intro, but it
   cap-occlusion-docks to the overlay's narration card, so the teaching
   content stays on screen at every phone width and the stage svg keeps
   owning the band. Layout docking only — the panel's 12-16 px type and
   every authored string are untouched. */
import { MPanel } from "./rb-mobile-stage";

/* ---------- s0 — the chicken-and-egg puzzle ---------- */

export function MStepPuzzle({ labels: L }: MStepProps) {
  const p0 = VIEW.toScreen(STATIONS[0]);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the all-unknown sheet — the world before any scan */}
        <OccupancyGrid cells={MOBILE_STAGES[0].cells} cols={MOBILE_STAGES[0].cols} rows={MOBILE_STAGES[0].rows} res={MOBILE_STAGES[0].res} origin={GRID.origin} view={VIEW} />
        {/* the rover at S0, its pose a question mark */}
        <MobileRobotGlyph pose={STATIONS[0]} view={VIEW} />
        <g>
          <circle cx={p0.x} cy={p0.y - 90} r={30} fill="var(--card)" stroke={ACC} strokeWidth={3} />
          <Lbl x={p0.x} y={p0.y - 88} size={44} weight={800} fill={ACC}>
            ?
          </Lbl>
        </g>
        {/* the knot: map ↔ pose, arrows both ways */}
        <Chip x={250} y={64} label={L.mapQ} color={CYAN} fontSize={38} h={52} />
        <Chip x={742} y={64} label={L.poseQ} color={VIOLET} fontSize={38} h={52} />
        <g fill="none" strokeWidth={3}>
          <path d="M 348 48 C 430 22 545 22 622 48" stroke={CYAN} />
          <path d="M 622 82 C 545 106 430 106 348 82" stroke={VIOLET} />
        </g>
        <polygon points="634,50 616,40 620,56" fill={CYAN} />
        <polygon points="338,84 354,74 350,90" fill={VIOLET} />
      </MStage>
      <MPanel>
        <MHint text={L.s1Hint} />
        <p dir="ltr" className="mb-1 font-mono text-[12.5px] tracking-tight text-[var(--ink-3)]">
          {numIn(L.lang, `${GRID.cols}×${GRID.rows} = ${GRID.cols * GRID.rows}`)}
          {" · "}
          {fmtLen(GRID.res, L.lang)}
          {" · "}
          {fmtLen(PATH_LEN_M, L.lang)}
        </p>
        <div className="mt-1">
          <MPill label={L.bothAtOnce} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s1 — the fan paints, live ---------- */

export function MStepFan({ labels: L, stepT }: MStepProps) {
  const t = stepT ?? 0;
  const stage = Math.min(10, Math.max(0, Math.ceil(t * 10)));
  const mg = MOBILE_STAGES[stage];
  const pose = poseAlongPath(t);
  const cov = Math.round(mapCoverage(GRID_STAGES[stage]) * 100);
  const robot = VIEW.toScreen(pose);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the sheet fills as the rover scans (module snapshots) */}
        <OccupancyGrid cells={mg.cells} cols={mg.cols} rows={mg.rows} res={mg.res} origin={GRID.origin} view={VIEW} />
        {/* the module's own scan beams — the exact rays that stamp the grid */}
        <g>
          {scanHits(pose).map((h, i) => {
            const a = pose.th - RAY_HALF + (2 * RAY_HALF * i) / (RAYS_PER_SCAN - 1);
            const far = h ?? { x: pose.x + RANGE_M * Math.cos(a), y: pose.y + RANGE_M * Math.sin(a) };
            const s1 = VIEW.toScreen(far);
            return (
              <g key={i}>
                <line x1={robot.x} y1={robot.y} x2={s1.x} y2={s1.y} stroke={CYAN} strokeWidth={2} opacity={0.55} />
                {h ? <circle cx={s1.x} cy={s1.y} r={5} fill={CYAN} opacity={0.9} /> : null}
              </g>
            );
          })}
        </g>
        <MobileRobotGlyph pose={pose} view={VIEW} />
      </MStage>
      <MPanel>
        <MHint text={L.s2Hint} />
        <MRow label={L.fanChip} value={`${RAYS_PER_SCAN} × ${fmtAngle(FOV_RAD, L.lang)} · ${fmtLen(RANGE_M, L.lang)}`} color={CYAN} />
        <MRow label={L.coverage} value={`${numIn(L.lang, String(cov))}%`} color={GREEN} />
        <MRow label={L.station} value={numIn(L.lang, `${stage}/10`)} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s2 — drift creeps in ---------- */

export function MStepDrift({ labels: L, stepT }: MStepProps) {
  const t = stepT ?? 0;
  const truth = poseAlongPath(t);
  const believed = driftedPoseAlongPath(t);
  const ts = VIEW.toScreen(truth);
  const bs = VIEW.toScreen(believed);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the map as odometry builds it — the bent ink sheet */}
        <OccupancyGrid cells={MOBILE_DRIFTED.cells} cols={MOBILE_DRIFTED.cols} rows={MOBILE_DRIFTED.rows} res={MOBILE_DRIFTED.res} origin={GRID.origin} view={VIEW} />
        {/* truth stays faint underneath */}
        <g opacity={0.4}>
          <Room walls={WALLS} view={VIEW} />
        </g>
        {/* the two memories: believed ink vs faint true trail */}
        <polyline points={ptsOf(TRAIL_DRIFTED)} fill="none" stroke={AMBER} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />
        <polyline points={ptsOf(TRAIL_TRUE)} fill="none" stroke={GREEN} strokeWidth={3} strokeDasharray="7 8" opacity={0.55} />
        {/* believed vs truth, diverging live with the step clock */}
        <line x1={ts.x} y1={ts.y} x2={bs.x} y2={bs.y} stroke={AMBER} strokeWidth={2.5} />
        <circle cx={bs.x} cy={bs.y} r={14} fill="none" stroke={VIOLET} strokeWidth={3} strokeDasharray="5 4" />
        <MobileRobotGlyph pose={truth} view={VIEW} />
      </MStage>
      <MPanel>
        <MHint text={L.s3Hint} />
        <div className="mb-1 flex items-center gap-5">
          <MSwatch color={VIOLET} label={L.believed} />
          <MSwatch color={GREEN} label={L.truth} />
        </div>
        <MRow label={L.driftChip} value={fmtLen(DRIFT_MAX_M * Math.pow(t, 1.6), L.lang)} color={AMBER} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s3 — closing the loop (the pull-tight) ---------- */

export function MStepClosure({ labels: L, stepT }: MStepProps) {
  const t = stepT ?? 0;
  /* pullT = smoothstep over the SHARED §5 window (rb-slam-pull):
     the snap starts at the recognition beat and completes 1.2 s of
     step time later — the same window the desktop composition rides */
  const r = pullRamp(t);
  const pullT = r * r * (3 - 2 * r);
  const node = (k: number) => VIEW.toScreen(graphPoseAt(k, pullT));
  /* the believed outline sits at the drift envelope and snaps onto the
     true Room across pullT (offset = driftAt(PATH_LEN_M) — the SAME
     rigid final-error model the desktop scene uses, one convention) */
  const g = driftAt(PATH_LEN_M);
  const gx = (1 - pullT) * g.dx * PX_M;
  const gy = (1 - pullT) * -g.dy * PX_M;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* PHONE-FIT (stage-fit-all): the believed outline starts at the
            drift envelope (0.19 m down = 31 u) and its bottom wall ran past
            the stage edge. One uniform frame transform for the whole map
            (room, outline, graph) keeps the drift envelope inside the sheet;
            every element shares it, so the picture stays to scale. */}
        <g transform="translate(480 270) scale(0.94) translate(-480 -285)">
          <Room walls={WALLS} view={VIEW} />
          <g transform={`translate(${gx} ${gy})`} opacity={0.9 - 0.7 * pullT}>
            <Outline color={AMBER} width={4} dash="12 9" />
          </g>
          {/* the pose graph: odom solid, retrace matches dashed cyan,
              the loop edge dashed amber S9→S0 */}
          {GRAPH_EDGES.map((e, i) => {
            const a = node(e.i);
            const b = node(e.j);
            const solid = e.kind === "odom";
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={e.kind === "loop" ? AMBER : e.kind === "match" ? CYAN : "var(--ink-3)"}
                strokeWidth={e.kind === "loop" ? 4 : 3}
                strokeDasharray={solid ? undefined : e.kind === "loop" ? "10 8" : "7 7"}
                opacity={solid ? 0.8 : 1}
              />
            );
          })}
          {/* scan-match highlight at the first recognized place */}
          <Aura x={node(2).x} y={node(2).y} r={34} color={CYAN} pulse={false} peak={0.6} />
          {STATIONS.map((_, k) => {
            const s = node(k);
            const start = k === 0;
            return <circle key={k} cx={s.x} cy={s.y} r={start ? 20 : 16} fill="var(--card)" stroke={start ? GREEN : "var(--ink-2)"} strokeWidth={start ? 3.5 : 2.5} />;
          })}
          {/* FL1-w8 (rb-label-crossing): the start-node chip used to ride the
              map at (300,486) — the apartment plan is dense enough that NO
              wall-free slot exists for a phone-legible chip anywhere on the
              stage (scanned 200×56 down to 120×44), and the bottom room's
              wall crossed the digit bbox (the s4 ar+en@390 birth rows). The
              naming moves to the panel below as a green pill — the stage
              keeps the green-ringed start node; the color ties them. */}
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.s4Hint} />
        <MPill label={L.startNode} color={GREEN} />
        <MRow label={L.closureChip} value={fmtLen(LOOP_ERROR_M, L.lang)} color={AMBER} />
        <MRow label={L.residual} value={`≤ ${fmtLen(relaxError(), L.lang)}`} color={GREEN} />
        {pullT > 0.999 ? (
          <div className="mt-1">
            <MPill label={L.straightChip} color={GREEN} />
          </div>
        ) : null}
      </MPanel>
    </motion.div>
  );
}

/* ---------- s4 — where it serves you ---------- */

export function MStepEverywhere({ labels: L }: MStepProps) {
  const mg = MOBILE_STAGES[10];
  const cov = Math.round(mapCoverage(GRID_STAGES[10]) * 100);
  const home = VIEW.toScreen(GRAPH_NODES_RELAXED[0]);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the strip's line boxes are FIXED (h-4/h-8, leading-4): the Arabic
          webfont's taller metrics inflate leading-tight line boxes by ~2.4 px
          over EN, which tilted the s5 svg top by lang (rb-slam-phone-fit
          parity-s5) — fixed boxes make the strip height lang-independent.
          bothAtOnce is the 2-line cell in BOTH languages (verified strings),
          so h-8 fits it in either; overflow-visible paints, never clips. */}
      {/* PHONE-FIT (stage-fit-all, FINISH-LINE §5): the strip ABOVE a
          full-width map pushed the map 57 px past the 240 css frame (and
          far past the 184 css frame at 360) — the learner saw only its top
          band. Redesigned for the phone, not shrunk: the same §5 table
          becomes a column BESIDE the map (first in source = the inline
          start: right in AR, left in EN), so title + table + the whole
          map sit in the first view at 390 and 360. The column sits beside
          the map, so its height no longer moves the map; the SLAM cell may
          take a third line (EN at 360) instead of overflowing. */}
      <div className="flex items-start gap-1.5">
        <div dir="auto" data-dw-s5-table className="w-[40%] shrink-0 overflow-hidden rounded-lg border border-[var(--hairline)] bg-[var(--card)] text-center">
          <div className="border-b border-[var(--hairline)] px-1 py-1">
            <div className="h-4 text-[12px] font-bold leading-4" style={{ color: CYAN }}>{L.colLoc}</div>
            <div className="h-4 text-[12px] leading-4 text-[var(--ink-2)]">{L.poseQ}</div>
          </div>
          <div className="border-b border-[var(--hairline)] px-1 py-1">
            <div className="h-4 text-[12px] font-bold leading-4" style={{ color: VIOLET }}>{L.colMap}</div>
            <div className="h-4 text-[12px] leading-4 text-[var(--ink-2)]">{L.mapQ}</div>
          </div>
          <div className="px-1 py-1">
            <div className="h-4 text-[12px] font-bold leading-4" style={{ color: ACC }}>{L.colSlam}</div>
            <div className="min-h-8 text-[12px] font-bold leading-4" style={{ color: ACC }}>{L.bothAtOnce}</div>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <MStage ariaLabel={L.title}>
            <StageBg />
            {/* the finished map + the true room + the rover home (relaxed = true) */}
            <OccupancyGrid cells={mg.cells} cols={mg.cols} rows={mg.rows} res={mg.res} origin={GRID.origin} view={VIEW} />
            <Room walls={WALLS} view={VIEW} />
            <MobileRobotGlyph pose={GRAPH_NODES_RELAXED[0]} view={VIEW} />
            <Check x={home.x + 52} y={home.y - 40} size={44} color={GREEN} />
            {/* FL1-w8 (rb-label-crossing birth, s5 en@390/360): the coverage chip
                rode the map's top-right corner and an interior wall (sw 5)
                crossed the digits. The apartment plan is wall-dense everywhere
                (scanned 200x56 down to 120x44 — no legal slot), so the number
                moves to the panel below as an MRow; the stage keeps the clean
                map, the home ring and the green Check. */}
          </MStage>
        </div>
      </div>
      <MPanel>
        <MHint text={L.s5Hint} />
        <MRow label={L.coverage} value={`${numIn(L.lang, String(Math.round(mapCoverage(GRID_STAGES[10]) * 100)))}%`} color={ACC} />
        {/* the §5 mini table lives ABOVE the map now (fold law S5, ORDERS
            18:22) — the panel keeps the hint, coverage, real-world pills */}
        <p dir="auto" className="mb-1.5 text-[12px] text-[var(--ink-3)]">
          {L.realWorld}
        </p>
        <div className="flex flex-wrap gap-2">
          <MPill label={L.vacuum} color={CYAN} />
          <MPill label={L.warehouse} color={AMBER} />
          <MPill label={L.indoor} color={VIOLET} />
        </div>
        <div className="mt-3">
          <MPill label={L.footer} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}
