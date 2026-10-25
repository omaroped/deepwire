"use client";

/* ============================================================
   Rb-slam scene — MOBILE composition (D7, < 640 px).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width
   (≈ 366 px at 390 → scale ≈ 0.381), and the teaching panel is
   a real HTML card stacked UNDER the stage.

   The hero is the occupancy grid. At 366 px the full 52×32
   sheet renders ≈ 6.2 px/cell, so the mobile stage draws a
   COARSER derived map: 26×16 blocks (res 0.2 m) downsampled
   from the SAME cells arrays (a block is occupied if ANY cell
   is occupied, free if ANY is free and none occupied, else
   unknown) → blocks render ≈ 12.3 px at 390. The rover rides
   the SAME view as the grid/room, so it scales with the room
   (≈ 25 px chassis — bigger relative to the stage, which is
   correct at phone width).

   Text law: in-SVG labels are ≥ 32 u (≈ 12.2 px rendered at
   390); all prose lives in the HTML panel at 12–16 CSS px
   (body 13, titles 16 — the rb-ik mobile pattern). The steps
   are READ-ONLY (the stepper is app chrome): no interactive
   targets here, so the 44 px tap law has no surface.

   Deterministic from stepT only; every number comes from the
   slam module via fmtLen/fmtAngle/arDigits. One importer:
   rb-slam-scene.tsx (useNarrowViewport(640)):

     <MSlamStage labels={L}>
       {step === 0 ? <MStepPuzzle labels={L} /> : null}
       {step === 1 ? <MStepFan labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepDrift labels={L} stepT={stepT} /> : null}
       {step === 3 ? <MStepClosure labels={L} stepT={stepT} /> : null}
       {step === 4 ? <MStepEverywhere labels={L} /> : null}
     </MSlamStage>
   ============================================================ */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Aura, Chip, Check, Lbl, modTextSafe } from "../shared";
import type { RbSlamLabels } from "./rb-slam-scene-labels";
import {
  MobileRobotGlyph,
  OccupancyGrid,
  Room,
  arDigits,
  fitView,
  fmtAngle,
  fmtLen,
  type WorldPt,
} from "./rb-kit";
import {
  DRIFTED_GRID,
  DRIFT_MAX_M,
  GRAPH_EDGES,
  GRAPH_NODES_RELAXED,
  GRID,
  GRID_STAGES,
  LOOP_ERROR_M,
  PATH_LEN_M,
  RAYS_PER_SCAN,
  RANGE_M,
  SCAN_FOV_DEG,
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
  type Cell,
} from "@/lib/slam/slam";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- palette (module tokens only) ---------- */

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* ---------- the shared mobile stage: one view for everything ---------- */

const STAGE_W = 960;
const STAGE_H = 540;
const STAGE_PAD = 12;

/* the apartment bounds straight from the grid spec (single source) */
const BOUNDS = {
  minX: GRID.origin.x,
  minY: GRID.origin.y,
  maxX: GRID.origin.x + GRID.cols * GRID.res,
  maxY: GRID.origin.y + GRID.rows * GRID.res,
};

const VIEW = fitView(BOUNDS, STAGE_W, STAGE_H, STAGE_PAD);
const PX_M = VIEW.pxPerM;
const FOV_RAD = (SCAN_FOV_DEG * Math.PI) / 180;
const RAY_HALF = FOV_RAD / 2;

/* ---------- the 2×2 downsample (the mobile grid) ----------
   Pure + deterministic. cols 52→26, rows 32→16: a block is
   occupied if ANY of its 4 cells is occupied, free if ANY is
   free and none occupied, else unknown — the honest union
   read at phone scale (blocks ≈ 12.3 px at 390). */
function downsample2x2(cells: readonly Cell[], cols: number, rows: number) {
  const bc = Math.floor(cols / 2);
  const br = Math.floor(rows / 2);
  const out: Cell[] = new Array<Cell>(bc * br).fill(0);
  for (let r = 0; r < br; r++) {
    for (let c = 0; c < bc; c++) {
      let occ = false;
      let free = false;
      for (let dr = 0; dr < 2; dr++) {
        for (let dc = 0; dc < 2; dc++) {
          const v = cells[(r * 2 + dr) * cols + (c * 2 + dc)] ?? 0;
          if (v === 2) occ = true;
          else if (v === 1) free = true;
        }
      }
      out[r * bc + c] = occ ? 2 : free ? 1 : 0;
    }
  }
  return { cells: out, cols: bc, rows: br, res: GRID.res * 2 };
}

/* the 11 patrol snapshots + the drifted map, pre-merged once (pure) */
const MOBILE_STAGES = GRID_STAGES.map((g) => downsample2x2(g, GRID.cols, GRID.rows));
const MOBILE_DRIFTED = downsample2x2(DRIFTED_GRID, GRID.cols, GRID.rows);

/* digits at the display boundary (R6): Arabic-Indic in AR, Latin in EN */
const numIn = (lang: "ar" | "en", s: string): string => (lang === "ar" ? arDigits(s) : s);

/* a trail as a screen-space polyline points string */
const ptsOf = (trail: readonly WorldPt[]): string =>
  trail
    .map((w) => {
      const s = VIEW.toScreen(w);
      return `${s.x},${s.y}`;
    })
    .join(" ");

/* ---------- mobile chrome (the rb-ik stacked pattern) ---------- */

interface MStepProps {
  labels: RbSlamLabels;
  /** 0–1 progress inside the step — only the animated steps read it */
  stepT?: number;
}

/** the stage SVG: desktop viewBox, phone render (≈ 0.381 at 390) */
function MStage({ ariaLabel, children }: { ariaLabel: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="block h-auto w-full" role="img" aria-label={ariaLabel}>
      {children}
    </svg>
  );
}

/** the stage backdrop: blank sheet + hairline frame */
function StageBg() {
  return (
    <g>
      <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={STAGE_W - 3} height={STAGE_H - 3} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
    </g>
  );
}

/** the teaching panel card, stacked under the stage (HTML, 12–16 px) */
function MPanel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, ...EASE }}
      className="px-3 pb-3"
    >
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">{children}</div>
    </motion.div>
  );
}

/** the step hint — body text at 13 px (Law 2 at phone width) */
function MHint({ text }: { text: string }) {
  return (
    <p dir="auto" className="mb-3 text-[13px] leading-relaxed text-[var(--ink-2)]">
      {text}
    </p>
  );
}

/** one readout row: 12 px label / 14 px value */
function MRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--hairline)] py-1.5 last:border-b-0">
      <span dir="auto" className="shrink-0 text-[12px] text-[var(--ink-3)]">
        {label}
      </span>
      <span dir="auto" className="font-mono text-[14px] font-bold" style={{ color: color ?? "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

/** a colour-keyed legend swatch (names live here, not over the map) */
function MSwatch({ color, label }: { color: string; label: string }) {
  return (
    <span dir="auto" className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--ink-2)]">
      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

/** a token pill in HTML (the Chip, for the panel lane) */
function MPill({ label, color, className }: { label: string; color: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[12.5px] font-medium ${className ?? ""}`}
      style={{ borderColor: color, color: modTextSafe(color) }}
    >
      {label}
    </span>
  );
}

/** an outline pass over the walls (ghost copy of the room, s3) */
function Outline({ color, width, dash }: { color: string; width: number; dash: string }) {
  return (
    <g>
      {WALLS.map((w, i) => {
        const a = VIEW.toScreen(w.a);
        const b = VIEW.toScreen(w.b);
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="square" />;
      })}
    </g>
  );
}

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
        <Chip x={250} y={64} label={L.mapQ} color={CYAN} fontSize={36} h={52} />
        <Chip x={710} y={64} label={L.poseQ} color={VIOLET} fontSize={36} h={52} />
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
  /* pullT = eased stepT — the 1.2 s pull-tight rides the step clock */
  const pullT = t * t * (3 - 2 * t);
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
        <Chip x={300} y={486} label={L.startNode} color={GREEN} fontSize={36} h={50} />
      </MStage>
      <MPanel>
        <MHint text={L.s4Hint} />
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
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the finished map + the true room + the rover home (relaxed = true) */}
        <OccupancyGrid cells={mg.cells} cols={mg.cols} rows={mg.rows} res={mg.res} origin={GRID.origin} view={VIEW} />
        <Room walls={WALLS} view={VIEW} />
        <MobileRobotGlyph pose={GRAPH_NODES_RELAXED[0]} view={VIEW} />
        <Check x={home.x + 52} y={home.y - 40} size={44} color={GREEN} />
        <Chip x={856} y={64} label={`${numIn(L.lang, String(cov))}%`} color={GREEN} fontSize={36} h={52} />
      </MStage>
      <MPanel>
        <MHint text={L.s5Hint} />
        {/* the 3-column mini table: one line each, SLAM carries both */}
        <div dir="auto" className="mb-3 grid grid-cols-3 overflow-hidden rounded-lg border border-[var(--hairline)] text-center">
          <div dir="auto" className="border-b border-[var(--hairline)] bg-[var(--panel)] px-1 py-1.5 text-[12px] text-[var(--ink-3)]">
            {L.colLoc}
          </div>
          <div dir="auto" className="border-b border-l border-[var(--hairline)] bg-[var(--panel)] px-1 py-1.5 text-[12px] text-[var(--ink-3)]">
            {L.colMap}
          </div>
          <div dir="auto" className="border-b border-l border-[var(--hairline)] bg-[var(--panel)] px-1 py-1.5 text-[12px] font-bold" style={{ color: ACC }}>
            {L.colSlam}
          </div>
          <div dir="auto" className="px-1 py-2 text-[12.5px] text-[var(--ink-2)]">
            {L.poseQ}
          </div>
          <div dir="auto" className="border-l border-[var(--hairline)] px-1 py-2 text-[12.5px] text-[var(--ink-2)]">
            {L.mapQ}
          </div>
          <div dir="auto" className="border-l border-[var(--hairline)] px-1 py-2 text-[12.5px] font-bold" style={{ color: ACC }}>
            {L.bothAtOnce}
          </div>
        </div>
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

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-slam scene: 16 px title header + DWG tag,
 *  then the active M-step (stage SVG over teaching panel). */
export function MSlamStage({ labels: L, children }: { labels: RbSlamLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-10 · SLAM</span>
      </header>
      {children}
    </section>
  );
}
