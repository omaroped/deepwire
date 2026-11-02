"use client";

/* ============================================================
   Rb-see-think-act scene — MOBILE steps (D13 390 redo v2, per
   the 12:20 verdict: sta REJECTED on clip + overlap + tiny
   bodies). Measured at 390×844: the 960 u stage renders 338 px
   wide (scale ≈ 0.352, STA_MOBILE_SCALE_390), so text needs
   ≥ 34 u for 12 px — every in-svg label/chip here is 36–40 u.

   Fixes the verdict item by item:
   - s1: the node glyphs were drawn at their DESKTOP module
     coords (EYE 480/THINK 700/ACT 260) INSIDE the per-node
     translate — the eye landed at x ≈ 1008 (the clipped node
     circle at the right edge), the think box fully off-stage.
     Each glyph is now re-centred on its ring: translate(
     NODE_X − G.x·s, y − G.y·s) scale(s). The feedback label no
     longer clips at the left: it splits on " — " into two 36 u
     lines on a small plate inside the return bow's concavity.
   - s2/s3/s5: the metre worlds are shown through ZOOM windows
     (fitView over a sub-bounds of the module's world) so the
     0.40 m rover renders ≥ 24 px (blind 275 px/m → 38.8 px,
     converge 182 px/m → 25.6 px, trio 195 px/m → 27.5 px) and
     the 0.35 m box 33.9 px. The live error bar becomes a fixed
     stage HUD so it can never clip at the path end.
   - s4: the clock rows' labels anchor middle at x 180 — the
     longest string spans 18..342 u, inside the stage (they were
     anchored end at x 140 and clipped to "ome robot"…).
   - s5: the three body labels sit on separate rows — one row per
     body, every bbox ≥ 8 px clear of every glyph (the 14:22
     verdict: +50 u rows sat on the bodies and the AR rover label
     ran into the arm's ground line) — pairwise ∅.
   - s1 (14:22 verdict): the feedback plate moved LEFT of the dashed
     return bow (rows 404..526, right edge 338 — the bow's lowest
     stretch passes x ≥ 348 there; the act ring's left 422 is 84 u
     away), so it can no longer touch a node ring.
   Every number comes from src/lib/sta/sta.ts; the metre worlds
   stay metre through fitView derivations (the d13 law).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura } from "../shared";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";
import {
  BEAT, BLIND_POSE, CLOCK_ROWS, EYE, THINK, ACT,
  CONVERGE_PATH, DRIVE_Y, LANE, OBSTACLE, TRIO_POSES,
  ARM_ENVELOPE, ARM_Q, ARM_LINKS, bezPts, blindPose, clamp01,
  convergeControls, convergeErr, convergePose,
} from "@/lib/sta/sta";
import { ActMotorIcon, EyeGlyph, ThinkGlyph } from "./rb-see-think-act-kit";
import { ArmGlyph, MobileRobotGlyph, fitView, makeView, type Bounds, type View } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useMeasuredWidths } from "../scene-text";
import { MStage, MPanel, MHint, MRow, MSwatch, StageBg } from "./rb-mobile-stage";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK3 = "var(--ink-3)";

interface MStepProps<L> {
  labels: L;
  stepT?: number;
}

/* ---------- the caption card's head row (RB-STA-BAND class A) ----------
   The scene title + DWG tag live HERE, in the teaching panel, after
   the stage-band fix moved them out of the section: the frame's
   visible band (240 px @390 / 184 px @360) is fully owned by the
   svg now — a visible header inside the section clipped the svg's
   bottom at rest (the plate read as unsized). h3 under the overlay
   h1/narration h2 keeps the axe heading order. */
export function MCapHead({ labels: L }: { labels: RbSeeThinkActLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[11px] text-[var(--ink-3)]">DWG RBT-07 · SEE THINK ACT</span>
    </div>
  );
}

/* ---------- the mobile zoom views (fitView over module sub-bounds) ----------
   The stage IS the band: 960×540 at pad 12 — the phone svg has no
   header/footer lanes inside it (title + panel are HTML around it). */
export const STA_MOBILE_SCALE_390 = 0.352; /* measured: 960 u → 338 px at 390 */
const mFit = (win: Bounds): View => fitView(win, 960, 540, 12);

/* s2 — the strike zone: 3.4 m of the corridor centred on the hit,
   1.1 m tall (lane + box + impact mark) → 275 px/m, width-bound
   (rover 38.8 px, box 33.9 px at 390) */
const BLIND_WIN: Bounds = { minX: BLIND_POSE.x - 1.7, maxX: BLIND_POSE.x + 1.7, minY: 0, maxY: 1.1 };
/* s3 — the converge floor: the module's path span + footprint margin */
const CONV_WIN: Bounds = { minX: 0.2, maxX: 5.35, minY: 0.1, maxY: 2.15 };
/* s5 — the trio platform: both bodies + the arm's envelope */
const TRIO_WIN: Bounds = { minX: -0.3, maxX: 4.5, minY: -0.1, maxY: 2.2 };

const M_BLIND_VIEW = mFit(BLIND_WIN);
const M_CONV_VIEW = mFit(CONV_WIN);
const M_TRIO_VIEW = mFit(TRIO_WIN);
/* law-facing exports: the real views the pixels draw (CI reads these) */
export const STA_MOBILE_VIEWS = { blind: M_BLIND_VIEW, conv: M_CONV_VIEW, trio: M_TRIO_VIEW };

/* the cobot arm rides the TRIO platform scale (one scale for all
   three bodies): its fit envelope centred on the arm spot */
const ARM_SPOT = { x: 3.6, y: 1.15 }; /* the kit's card slot, mobile */
const M_ARM_VIEW = (() => {
  const px = M_TRIO_VIEW.pxPerM;
  const cx = (ARM_ENVELOPE.minX + ARM_ENVELOPE.maxX) / 2;
  const cy = (ARM_ENVELOPE.minY + ARM_ENVELOPE.maxY) / 2;
  const s = M_TRIO_VIEW.toScreen(ARM_SPOT);
  return makeView({ x: s.x - cx * px, y: s.y + cy * px }, px);
})();
/* law-facing: the arm's own view — the s5 label rows derive from it */
export const STA_MOBILE_ARM_VIEW = M_ARM_VIEW;

/* the vertical cycle: the desktop triangle laid onto one centreline —
   see (top) → think (middle) → act (bottom); the module's EYE/THINK/
   ACT coords are the GLYPH anchors, re-centred per node here. */
const NODE_X = 480;
const NODE_S = 1.1;
const NODE_R = 58;
const NODE_YS = { see: 130, think: 280, act: 430 };

function CycleNodes({ labels: L, pulse }: { labels: RbSeeThinkActLabels; pulse: boolean }) {
  return (
    <g>
      {([
        { y: NODE_YS.see, G: EYE, Glyph: EyeGlyph, label: L.see, color: CYAN },
        { y: NODE_YS.think, G: THINK, Glyph: ThinkGlyph, label: L.think, color: VIOLET },
        { y: NODE_YS.act, G: ACT, Glyph: () => <ActMotorIcon ACT={ACT} />, label: L.act, color: GREEN },
      ] as const).map(({ y, G, Glyph, label, color }) => (
        <g key={label}>
          <circle cx={NODE_X} cy={y} r={NODE_R} fill="var(--card)" stroke={color} strokeWidth={3} />
          {/* re-centre the module-coord glyph on this ring */}
          <g transform={`translate(${NODE_X - G.x * NODE_S} ${y - G.y * NODE_S}) scale(${NODE_S})`}><Glyph /></g>
          <Lbl x={NODE_X + 110} y={y + 2} size={38} weight={700} fill={color}>{label}</Lbl>
        </g>
      ))}
      {pulse ? <Aura x={NODE_X} y={NODE_YS.see} r={62} color={CYAN} pulse peak={0.5} /> : null}
    </g>
  );
}

/* ---------- M-step 1: the pure cycle — vertical, on the beat ---------- */

export function MStepPure({ labels: L }: MStepProps<RbSeeThinkActLabels>) {
  /* the chip spawns BELOW the think label's row (258..306 u) so the
     two never share a sample instant — it materialises beside the
     t2a arrow and rides its last stretch to the midpoint (355) */
  const cmd = { x: 620, y: 355 };
  const cmdY0 = 324;
  /* the feedback label splits on " — " (both langs carry it) so the
     two 36 u lines fit the bow's concavity — the single long line
     clipped at the stage's left edge (the 12:20 defect). NOTE: no
     member-?? here — an SWC temp-var leak (_fb_ undefined) fires
     when `arr[i] ?? x` sits inside JSX (the rb-kit comment) */
  const fb = L.feedback.split(" — ");
  const fb1 = fb.length > 0 ? fb[0] : "";
  const fb2 = fb.length > 1 ? fb[1] : "";
  /* RB-STA-BAND class A (w2c5, ORDERS 16:00): the plate is SIZED TO
     ITS TEXT — the two lines are measured in a hidden svg layer
     (webfont-safe, same svg-lbl stack as Lbl), plate width = max
     line + 2×14 u air (14 u = 4.9 px @390 / 4.5 px @360 — the old
     fixed 322 u plate left 1.5–3.6 px air and its bottom sat below
     the frame's visible band). The right edge stays 338 (the 14:22
     verdict: clear of the return bow, 84 u off the act ring); rows
     444/498 with the plate 402..538 keep every em box ≥ 12.2 u inside
     (the text layout box rides ~29.8 u above / ~21.3 u below its
     anchor — the first measured air was 3.6 px, this nudge puts the
     tightest side at ≥ 4 px at both scales) and the plate 2 u clear
     of the stage hairline. SSR fallback =
     the measured EN width — deterministic paint. NOTE: no member-??
     here — an SWC temp-var leak (_fb_ undefined) fires when
     `arr[i] ?? x` sits inside JSX (the rb-kit comment) */
  const [fbw, fbMeasure] = useMeasuredWidths([fb1, fb2], 38, 700);
  const fbMax = Math.max(fbw[0], fbw[1]) > 0 ? Math.max(fbw[0], fbw[1]) : 287;
  const plateW = fbMax + 28;
  const plateR = 338;
  const plateL = plateR - plateW;
  const plateCx = plateR - plateW / 2;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <CycleNodes labels={L} pulse />
        {/* the forward arrows: see→think, think→act (module beat windows) */}
        {([["s2t", NODE_YS.see, NODE_YS.think, CYAN], ["t2a", NODE_YS.think, NODE_YS.act, VIOLET]] as const).map(([id, y1, y2, color]) => (
          <g key={id}>
            <line x1={NODE_X} y1={y1 + 62} x2={NODE_X} y2={y2 - 62} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
            <polygon points={`${NODE_X},${y2 - 52} ${NODE_X - 9},${y2 - 68} ${NODE_X + 9},${y2 - 68}`} fill={color} />
          </g>
        ))}
        {/* the feedback return: one big left bow act→see (the module's a2e) */}
        <path d={`M ${NODE_X - 40} ${NODE_YS.act} C 150 ${NODE_YS.act - 40}, 150 ${NODE_YS.see + 40}, ${NODE_X - 40} ${NODE_YS.see + 10}`}
          fill="none" stroke={INK3} strokeWidth={3.5} strokeDasharray="10 9" strokeLinecap="round" />
        <polygon points={`${NODE_X - 44},${NODE_YS.see + 6} ${NODE_X - 62},${NODE_YS.see + 18} ${NODE_X - 56},${NODE_YS.see - 2}`} fill={INK3} />
        {/* the label plate RIGHT-ALIGNED to 338, width from the text —
            rows 402..538 fully inside the VISIBLE band (the section
            no longer carries a header — see MStaStage) */}
        <rect x={plateL} y={402} width={plateW} height={136} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={plateCx} y={444} size={38} weight={700} fill={INK3}>{fb1}</Lbl>
        <Lbl x={plateCx} y={498} size={38} weight={700} fill={INK3}>{fb2}</Lbl>
        {fbMeasure}
        {/* the command chip rides think→act on the module's beat window */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], y: [cmdY0, cmdY0, cmd.y, cmd.y] }}
          transition={{ delay: BEAT.t2a.headAt, duration: 1.4, times: [0, 0.12, 0.9, 1], ease: "linear" }}
        >
          <Chip x={cmd.x} y={0} label={L.motionCmd} color={GREEN} fontSize={38} h={44} />
        </motion.g>
      </MStage>
      <MPanel>
        <MCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <div className="mb-1 flex flex-wrap items-center gap-4">
          <MSwatch color={CYAN} label={L.see} />
          <MSwatch color={VIOLET} label={L.think} />
          <MSwatch color={GREEN} label={L.act} />
        </div>
        <MRow label={L.world} value={L.feedback} color={INK3} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 2: the confident blind — the strike zone ---------- */

export function MStepBlind({ labels: L, stepT }: MStepProps<RbSeeThinkActLabels>) {
  const t = clamp01(stepT ?? 0);
  const pose = blindPose(t); /* the module's 4-keyframe recoil ride */
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the strike-zone window: floor + lane + box (module metres) */}
        <rect x={M_BLIND_VIEW.toScreen({ x: BLIND_WIN.minX, y: 0 }).x} y={M_BLIND_VIEW.toScreen({ x: 0, y: BLIND_WIN.maxY }).y}
          width={(BLIND_WIN.maxX - BLIND_WIN.minX) * M_BLIND_VIEW.pxPerM} height={(BLIND_WIN.maxY - BLIND_WIN.minY) * M_BLIND_VIEW.pxPerM}
          fill="var(--panel)" />
        <line x1={M_BLIND_VIEW.toScreen({ x: LANE.x0, y: DRIVE_Y }).x} y1={M_BLIND_VIEW.toScreen({ x: LANE.x0, y: DRIVE_Y }).y}
          x2={M_BLIND_VIEW.toScreen({ x: LANE.x1, y: DRIVE_Y }).x} y2={M_BLIND_VIEW.toScreen({ x: LANE.x1, y: DRIVE_Y }).y}
          stroke={INK3} strokeWidth={2.4} strokeDasharray="9 9" opacity={0.7} />
        <rect x={M_BLIND_VIEW.toScreen({ x: OBSTACLE.x0, y: OBSTACLE.y1 }).x} y={M_BLIND_VIEW.toScreen({ x: OBSTACLE.x0, y: OBSTACLE.y1 }).y}
          width={(OBSTACLE.x1 - OBSTACLE.x0) * M_BLIND_VIEW.pxPerM} height={(OBSTACLE.y1 - OBSTACLE.y0) * M_BLIND_VIEW.pxPerM}
          fill={DANGER} opacity={0.75} rx={4} />
        {/* the blind rover rides the module's metre keyframes through
            the zoom view (a pure function of stepT — one clock) */}
        <MobileRobotGlyph pose={pose} view={M_BLIND_VIEW} />
        {/* the impact mark where the box gets slammed */}
        <Lbl x={M_BLIND_VIEW.toScreen({ x: BLIND_POSE.x, y: OBSTACLE.y0 - 0.25 }).x}
          y={M_BLIND_VIEW.toScreen({ x: BLIND_POSE.x, y: OBSTACLE.y0 - 0.25 }).y} size={40} weight={800} fill={DANGER}>!</Lbl>
      </MStage>
      <MPanel>
        <MCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <MRow label={L.programmedPath} value={L.openLoop} color={CYAN} />
        <MRow label={L.collision} value="!" color={DANGER} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 3: closing the loop — converge floor ---------- */

export function MStepClosed({ labels: L, stepT }: MStepProps<RbSeeThinkActLabels>) {
  const t = clamp01(stepT ?? 0);
  const { pose, err } = convergePose(t);
  const ctrl = convergeControls(err);
  const toPts = (pts: ReadonlyArray<[number, number]>) =>
    pts.map(([px, py]) => { const s = M_CONV_VIEW.toScreen({ x: px, y: py }); return `${s.x},${s.y}`; }).join(" ");
  const actual = toPts(bezPts(CONVERGE_PATH.from, ctrl.c1, ctrl.c2, CONVERGE_PATH.to, 32));
  const desired = toPts(bezPts(CONVERGE_PATH.from, CONVERGE_PATH.c1, CONVERGE_PATH.c2, CONVERGE_PATH.to, 32));
  const danger = err >= 0.4;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <polyline points={desired} fill="none" stroke={INK3} strokeWidth={2.6} strokeDasharray="9 9" opacity={0.75} />
        <polyline points={actual} fill="none" stroke={ACC} strokeWidth={3.2} strokeLinecap="round" />
        <MobileRobotGlyph pose={pose} view={M_CONV_VIEW} />
        {/* the live error bar: a fixed stage HUD (never clips at the
            path end), shrinking as the loop closes */}
        <rect x={640} y={40} width={280} height={24} rx={12} fill="none" stroke="var(--hairline)" strokeWidth={2} />
        <rect x={640} y={40} width={280 * clamp01(err / 1.15)} height={24} rx={12}
          fill={danger ? DANGER : ACC} opacity={0.85} />
      </MStage>
      <MPanel>
        <MCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <MRow label={L.desiredPath} value={L.closedLoop} color={INK3} />
        <MRow label={L.actualPath} value={L.correction} color={ACC} />
        <MRow label={L.errorBar} value={err.toFixed(2)} color={danger ? DANGER : ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 4: the loop's clock — Hz bands in-svg, rows in HTML ---------- */

export function MStepClock({ labels: L }: MStepProps<RbSeeThinkActLabels>) {
  const rowY = [170, 300, 430];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {CLOCK_ROWS.map((r, i) => {
          const y = rowY[i];
          const color = [GREEN, CYAN, VIOLET][i];
          const labels = [L.homeRobot, L.selfDriving, L.motorCurrent];
          return (
            <g key={r.hz}>
              {/* anchor middle at 180: the longest label spans 18..342 u —
                  inside the stage (the end-anchored x 140 clipped) */}
              <Lbl x={180} y={y} size={38} fill="var(--ink-2)" anchor="middle">{labels[i]}</Lbl>
              <Chip x={520} y={y} label={r.hz} color={color} fontSize={38} h={46} />
              {/* the tick band: r.ticks sweeps across the 12 s step clock */}
              {Array.from({ length: r.ticks }, (_, k) => (
                <rect key={k} x={640 + (k * 280) / r.ticks} y={y - 14} width={6} height={28} rx={3} fill={color}
                  opacity={0.85} />
              ))}
            </g>
          );
        })}
      </MStage>
      <MPanel>
        <MCapHead labels={L} />
        <MHint text={L.s4Hint} />
        {CLOCK_ROWS.map((r, i) => (
          <MRow key={r.hz} label={[L.homeRobot, L.selfDriving, L.motorCurrent][i]} value={r.hz}
            color={[GREEN, CYAN, VIOLET][i]} />
        ))}
        <MHint text={L.latencyNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 5: every robot, one loop — the trio ---------- */

export function MStepBodies({ labels: L }: MStepProps<RbSeeThinkActLabels>) {
  const home = M_TRIO_VIEW.toScreen(TRIO_POSES.vacuum);
  const roverS = M_TRIO_VIEW.toScreen(TRIO_POSES.rover);
  const armS = M_TRIO_VIEW.toScreen(ARM_SPOT);
  /* the cobot label rides under the arm's GROUND line — the pedestal
     line ArmGlyph draws at base.y + 24 (base = the floor joint's
     screen pos) — on its own row, centred on the base joint's x */
  const armBase = M_ARM_VIEW.toScreen({ x: 0, y: 0 });
  const armBaseX = armBase.x;
  const armGroundY = armBase.y + 24;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* vacuum + rover ride the kit glyph; the cobot is the kit arm
            at the TRIO platform scale (M_ARM_VIEW) */}
        <MobileRobotGlyph pose={TRIO_POSES.vacuum} view={M_TRIO_VIEW} />
        <MobileRobotGlyph pose={TRIO_POSES.rover} view={M_TRIO_VIEW} />
        <ArmGlyph q={ARM_Q} links={ARM_LINKS} view={M_ARM_VIEW} badges={false} lang={L.lang} />
        {/* one label ROW per body (the 14:22 verdict: the +50 u rows put
            the vacuum label 9.75 u INTO its body and the AR rover label
            into the arm's ground line y 347.6 at x 667..790). Measured
            rows against the REAL glyph boxes — the 38 u em renders
            asymmetric (bbox top y−30, bottom y+21) — so every bbox
            clears every glyph by ≥ 8 px (22.7 u at the 0.352 stage
            scale): vacuum +88 (body bottom 329.6 → top 353.4, 8.4 px),
            rover +115 (below the ground line's hatch 356.6 → top 380.4,
            8.4 px; its AR string spans x 480..714), cobot +124 under
            the pedestal line (top 441.6, 10 u under the rover box),
            centred on the arm's base joint x (728.6) */}
        <Lbl x={home.x} y={home.y + 88} size={38} fill="var(--ink-2)">{L.vacuum}</Lbl>
        <Lbl x={roverS.x} y={roverS.y + 115} size={38} fill="var(--ink-2)">{L.rover}</Lbl>
        <Lbl x={armBaseX} y={armGroundY + 124} size={38} fill="var(--ink-2)">{L.cobot}</Lbl>
        {/* one pulse sweeps all three bodies */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ delay: 0.6, duration: 2.2, times: [0, 0.5, 1] }}>
          <Aura x={home.x} y={home.y} r={62} color={ACC} pulse={false} peak={0.5} />
        </motion.g>
      </MStage>
      <MPanel>
        <MCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <MRow label={L.oneLoop} value="1" color={ACC} />
      </MPanel>
    </motion.div>
  );
}
