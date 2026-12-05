"use client";

/* ============================================================
   Rb-pid scene — MOBILE composition (FL65 re-author, w6d).
   The D12 portrait composition (viewBox 390×680) rendered ~2.5×
   the phone's bounded first view (592.8 css tall @390 / 541 @360
   inside the 240/184 .dw-stage-frame band — the w0b FL65 census's
   353–357 px clip on every phone surface), and every teaching
   text scrolled WITH it. RE-AUTHORED at the accepted rb-fsm /
   rb-see-think-act / rb-actuators phone pattern (layout, never a
   shrink): the stage keeps the DESKTOP 960×540 viewBox rendered
   full-width (≈ 338 css px at 390 → the svg is ≈ 190 css tall;
   ≈ 308 at 360 → ≈ 173) — the svg OWNS the first-view band at
   both widths; in-svg text is authored ≥ 40 u (MFONT = 12.9 px
   rendered at 360 — the 12 px floor held, no scaled-down drawing);
   the teaching prose (hint, the four edge captions, the live
   error %, the controller chip, the notes) is HTML in the shared
   MPanel, which docks into the narration card — on the first view,
   never inside the stage band. Same plant (rb-pid-plant), same
   ring grammar, one lesson, two canvases.

   This module: the stage wrapper (MPidStage), the shared phone
   furniture (MCapHead / MNote — the scene's own DWG tag), the ring
   step (MStepRing) and the gauge step (MStepError). The three
   plot steps (MStepLanes / MStepRace / MStepEverywhere) live in
   rb-pid-mobile-panels.tsx (the W6-P6.1 barrel split) and are
   re-exported below — one importer surface: rb-pid-scene.tsx
   (useNarrowViewport(640), the SSR-safe D4l pattern).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lbl, MotionTrail } from "../shared";
import type { RbPidLabels } from "./rb-pid-scene-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { RUN_PID, SETPOINT, tickIndex } from "./rb-pid-plant";
import { ACC, AMBER, CYAN, GREEN, DANGER, fmtPct } from "./rb-pid-scene-steps";
import { MStage, MPanel, MHint, MSwatch, MPill } from "./rb-mobile-stage";

/* the phone stage's in-svg text floor: 40 u at the 960×540
   full-width render (≈ 0.323 scale @360) = 12.9 px — never lower */
export const MFONT = 40;

/* the teaching panel's head row: the scene title + DWG tag
   (15 px / 12 px) — the caption-card chrome the stage band no
   longer carries (the accepted FCapHead/MCapHead pattern) */
export function MCapHead({ title }: { title: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-02 · PID LOOP</span>
    </div>
  );
}

/* one muted teaching line: optional bold title + 12.5 px body */
export function MNote({ title, body, color }: { title?: string; body: string; color?: string }) {
  return (
    <div className="mt-1 border-t border-[var(--hairline)] pt-1.5">
      {title ? (
        <span dir="auto" className="me-2 text-[12.5px] font-bold" style={{ color: color ?? "var(--ink)" }}>
          {title}
        </span>
      ) : null}
      <span dir="auto" className="text-[12.5px] leading-relaxed text-[var(--ink-2)]">{body}</span>
    </div>
  );
}

/* the scene's own arrowhead primitive (the desktop twin stays
   unexported in rb-pid-scene.tsx): small filled triangle pointing
   along `angleDeg` (0 = +x, y down) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 12) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} />;
}

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-pid scene: the stage svg OWNS the
 *  first-view band (FL65 — the D12 portrait 390×680 composition
 *  clipped 353–357 px on every phone surface). sr-only heading keeps
 *  the stage landmark; the visible title + DWG tag live in the panel
 *  head (MCapHead — the accepted FCapHead pattern). */
export function MPidStage({ labels: L, children }: { labels: RbPidLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 dir="auto" className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

/* ---------- step 1 (idx 0) — the ring, read out ----------
   The desktop ring grammar verbatim (edges, riding dots), the four
   stations enlarged for the 960 stage with 40 u labels; the four
   edge captions, which the desktop rides ON the edges at 12 u,
   become the panel's four swatch rows — the loop grammar reads at
   HTML size under the stage. */

export function MStepRing({ labels: L }: { labels: RbPidLabels }) {
  const dot = (delay: number, pts: number[][], color: string) => (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0], x: pts.map((p) => p[0]), y: pts.map((p) => p[1]) }}
      transition={{
        duration: 0.7, delay, times: [0, 0.12, 0.8, 1], ease: "linear",
        x: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
        y: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
      }}
    >
      <circle r={5} fill={color} className="dw-glow-robotics" />
    </motion.g>
  );
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        {/* the four edges (clockwise ring — the desktop paths verbatim) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.7 }}>
          {/* the setpoint edge ends 12 u BEFORE the controller box (the old
              end (682,168) sat inside the box/label — the born-RED s1 en
              row, a borderline sample on the box's left edge) */}
          <path d="M 280 172 C 400 128 540 128 598 162" fill="none" stroke={CYAN} strokeWidth={2.4} />
          {arrowHead(604, 163, 20, CYAN)}
          {/* the command edge starts 6 u below the grown box's bottom (234) */}
          <path d="M 810 240 C 862 268 856 318 796 356" fill="none" stroke={ACC} strokeWidth={2.4} />
          {arrowHead(794, 357, 148, ACC)}
          <path d="M 688 384 C 560 428 400 428 244 388" fill="none" stroke={ACC} strokeWidth={2.4} />
          {arrowHead(242, 387, 194, ACC)}
          <path d="M 190 330 C 130 292 130 232 178 196" fill="none" stroke={GREEN} strokeWidth={2.4} />
          {arrowHead(180, 194, -37, GREEN)}
        </motion.g>

        {/* target card (top-left) */}
        {/* the target card grows to 300 u so the AR name's 258.8 u box fits
            FULLY inside (the old 250 u card let the box poke out past the
            card's opaque cover, unoccluding the setpoint edge's samples
            under it — the born-RED s1 ar+en rows); the flag slides left so
            it stays clear of the name; the name centres on the card */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, ...EASE }}>
          {/* 330 u (was 300): the AR name (≈ 259 u) centred at 240 started under the flag (ends x 142); the card grows right and the name centres on the space right of the flag (phone sweep 2026-12-05) */}
          <rect x={90} y={104} width={330} height={110} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.6} />
          <line x1={104} y1={128} x2={104} y2={186} stroke={GREEN} strokeWidth={3.4} strokeLinecap="round" />
          <path d="M 104 128 L 142 143 L 104 158 Z" fill={GREEN} />
          <Lbl x={283} y={172} size={MFONT} weight={700} fill={GREEN}>{L.stTarget}</Lbl>
        </motion.g>

        {/* controller box (top-right) */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
          {/* the box grows to 130 u and the two lines pitch 46 -> 64: the AR
              em boxes (53 u) overlapped 7.2 u at 46 (the born-RED ar@360
              «المتحكم»/«PID» pair) */}
          {/* 320 u wide, grown to the RIGHT only (the setpoint arrow ends at
              x 604 on the left edge): the EN «the controller» at 40 u bold is
              ≈ 300 u and overflowed the old 250 u box */}
          <rect x={610} y={104} width={320} height={130} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
          <Lbl x={770} y={142} size={MFONT} weight={700} fill={ACC}>{L.stController}</Lbl>
          <Lbl x={770} y={206} size={MFONT} fill="var(--ink-2)">PID</Lbl>
        </motion.g>

        {/* rover (right) — nudges right on every command arrival */}
        <motion.g
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: [0, 0, 24, 24, 38, 38] }}
          transition={{
            delay: 0.1, duration: 4, times: [0, 0.25, 0.35, 0.5, 0.65, 1], ease: "linear",
            opacity: { delay: 0.6, duration: 0.4 },
          }}
        >
          <MotionTrail x={688} y={346} dir="right" len={20} color={ACC} width={4} />
          <rect x={700} y={318} width={92} height={56} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
          <circle cx={726} cy={380} r={13} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
          <circle cx={766} cy={380} r={13} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
          <circle cx={782} cy={336} r={4.5} fill={CYAN} />
          <Lbl x={746} y={452} size={MFONT} weight={700} fill={ACC}>{L.stRobot}</Lbl>
        </motion.g>

        {/* sensor disc (left) — clear of the left edge curve's start */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
          <circle cx={168} cy={378} r={48} fill="var(--card)" stroke={CYAN} strokeWidth={3} />
          <circle cx={168} cy={378} r={7} fill={CYAN} />
          <path d="M 192 352 A 36 36 0 0 1 192 404" fill="none" stroke={CYAN} strokeWidth={2} opacity={0.7} />
          <Lbl x={168} y={486} size={MFONT} weight={700} fill={CYAN}>{L.stSensor}</Lbl>
        </motion.g>

        {/* two loop cycles on the same path: command out, measurement home */}
        {dot(0.3, [[280, 172], [480, 140], [598, 162]], CYAN)}
        {dot(1.4, [[195, 332], [440, 252], [686, 206]], GREEN)}
        {dot(2.3, [[280, 172], [480, 140], [598, 162]], CYAN)}
        {dot(3.4, [[195, 332], [440, 252], [686, 206]], GREEN)}
      </MStage>
      <MPanel>
        <MCapHead title={L.title} />
        <MHint text={L.s1Hint} />
        <div className="flex flex-col gap-1">
          <MSwatch color={CYAN} label={L.edgeSetpoint} />
          <MSwatch color={ACC} label={L.edgeCommand} />
          <MSwatch color={ACC} label={L.edgeMotion} />
          <MSwatch color={GREEN} label={L.edgeMeasure} />
        </div>
        <MNote body={L.loopNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 2 (idx 1) — error is the fuel, the gauge ----------
   The desktop gauge law rebased on the 960 stage: the measured bar's
   top still tracks the REAL y(t) of the PID run (err = r − y,
   pxPerM 90), the bracket IS the error (labelled at 40 u), and the
   big live percent + the controller chip — the teaching point —
   read in the panel under the stage. */

const MGAUGE = { x: 170, w: 520, spY: 280, pxPerM: 90, barH: 20 };
/* pxPerM 90 is derived from the card, not hand-placed: one metre of
   error lands the bar top at spY+90 = 370, the bar (20) ends at 390 —
   inside the gauge card (130..390) with pad to spare. */

export function MStepError({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const yNow = RUN_PID.y[tickIndex(stepT)];
  const err = SETPOINT - yNow; /* the REAL signed error, m */
  const barY = MGAUGE.spY + err * MGAUGE.pxPerM;
  const midY = (MGAUGE.spY + barY + MGAUGE.barH / 2) / 2;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <rect x={90} y={130} width={780} height={260} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={2} />

        {/* the gauge: setpoint line above, the measured bar tracking y(t) */}
        <line x1={MGAUGE.x} y1={MGAUGE.spY} x2={MGAUGE.x + MGAUGE.w} y2={MGAUGE.spY} stroke={GREEN} strokeWidth={3} strokeDasharray="10 8" />
        <rect x={MGAUGE.x} y={barY} width={MGAUGE.w} height={MGAUGE.barH} rx={10} fill={CYAN} opacity={0.85} />

        {/* the bracketed gap — the error itself. The label leaves the
            bracket's side (any 40 u label centred near x=730 crosses the
            bracket's own vertical line — the born-RED s2 rows at all three
            widths) for a static seat ABOVE the setpoint line at the
            bracket's x: the bracket hangs DOWN from spY for every stepT,
            so 244 clears it for both langs */}
        <g stroke={DANGER} strokeWidth={2}>
          <line x1={730} y1={MGAUGE.spY} x2={730} y2={barY + MGAUGE.barH / 2} />
          <line x1={722} y1={MGAUGE.spY} x2={738} y2={MGAUGE.spY} />
          <line x1={722} y1={barY + MGAUGE.barH / 2} x2={738} y2={barY + MGAUGE.barH / 2} />
        </g>
        <Lbl x={730} y={244} size={MFONT} weight={600} fill={DANGER}>{L.gapLabel}</Lbl>
      </MStage>
      <MPanel>
        <MCapHead title={L.title} />
        <MHint text={L.s2Hint} />
        <div className="flex flex-col gap-1">
          <MSwatch color={GREEN} label={L.setpointLabel} />
          <MSwatch color={CYAN} label={L.measuredLabel} />
        </div>
        {/* the REAL error number: big, live, beside the controller chip */}
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-[var(--hairline)] pt-2">
          <span
            dir="auto"
            className="font-mono text-3xl font-extrabold"
            style={{ color: err > 0.45 ? DANGER : AMBER }}
          >
            {fmtPct(err * 100, L.lang)}
          </span>
          <MPill label={L.controllerChip} color={ACC} />
        </div>
        <MNote body={L.gaugeNote} />
      </MPanel>
    </motion.div>
  );
}

/* barrel: the three plot steps (file-size ratchet, W6-P6.1) */
export {
  MStepLanes, MStepRace, MStepEverywhere,
} from "./rb-pid-mobile-panels";
