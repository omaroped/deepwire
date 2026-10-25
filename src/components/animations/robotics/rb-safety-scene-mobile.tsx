"use client";

/* ============================================================
   Rb-safety scene — MOBILE composition (D13 phone, 390).
   Below 640 px the 960×540 stage fell under the 11-px rendered
   law; authored AT the phone width (viewBox 390×680, rendered
   ≈ 358 px — the accepted D8 pattern). Same truth, zero copied
   math: the arm swings through the zones module's interpKeys on
   the kit ArmGlyph, the rings are the module's metre radii
   through this file's own fitView derivations (no second scale
   of the desktop views — one fitView per phone box), the person
   walks the module's walkX and the rover's speed IS the module's
   speedAtT (the law test pins the ring crossings to that walk).
   Nothing authored under 16 u (the 17:25 fix lane: 16 u renders
   ≈12.7 px @360 / ≈13.9 px @390). One importer:
   rb-safety-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check } from "../shared";
import type { RbSafetyLabels } from "./rb-safety-scene-labels";
import { WorkerGlyph, ScaleGlyph, arcPath } from "./rb-safety-kit";
import { ArmGlyph, MobileRobotGlyph, fitView, makeView, q2, fmtLen, type View } from "./rb-kit";
import {
  ARM_WARN_M, ARM_STOP_M, ROVER_WARN_M, ROVER_STOP_M,
  ARM_AT_M, ROVER_HOME, ARM_LINKS,
  SWING_T, SWING_Q1, SWING_Q2, DECEL_T, DECEL_Q1, DECEL_Q2, interpKeys,
  walkX, separation, speedAtT, stateIndexAtT, SLOW_MPS,
} from "./rb-safety-zones";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* greedy wrap at 42 chars — at 16 u a 42-char line is ≈345 px,
   inside the 390 lane with margins (the 16-u law) */
const wrapLines = (s: string): string[] => {
  if (s.length <= 42) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 42 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  const ys = lines.length >= 3 ? [53, 74, 95] : lines.length === 2 ? [59, 81] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

function NoteLines({ text, y }: { text: string; y: number }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 21} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the phone arm views: the SAME zones-module links, scaled by ONE
   fitView derivation, then PLACED by makeView at the chosen base
   point (the view carries the placement — a translate group around
   an origin-carrying view would double it, the bug the law test
   forbids; the M_ARM_AT twin shares the yard's scale, the desktop
   ARM_AT pattern). */
const M_ARM_FIT = (() => {
  const r = ARM_LINKS[0] + ARM_LINKS[1];
  return fitView({ minX: -r - 0.06, minY: -0.02, maxX: r + 0.06, maxY: r + 0.14 }, 190, 130, 8);
})();
const M_ARM_PX = M_ARM_FIT.pxPerM;
const M_ARM_VIEW_CAGED: View = makeView({ x: 150, y: 282 }, M_ARM_PX);
const M_ARM_VIEW_COBOT: View = makeView({ x: 178, y: 372 }, M_ARM_PX);

/* the phone yard view: the SAME world bounds as the desktop yard */
const M_YARD_FIT = fitView({ minX: -0.2, minY: -0.2, maxX: 3.4, maxY: 2.4 }, 350, 196, 10);
const M_YARD: View = makeView({ x: M_YARD_FIT.origin.x, y: M_YARD_FIT.origin.y + 108 }, M_YARD_FIT.pxPerM);

const M_HINTS = (L: RbSafetyLabels) => [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];

export function RbSafetyMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: RbSafetyLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG RBT-14 · SAFETY" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      <Hint text={M_HINTS(L)[step] ?? L.s1Hint} />
      {step === 0 ? <MCaged labels={L} stepT={stepT} /> : null}
      {step === 1 ? <MCobot labels={L} stepT={stepT} /> : null}
      {step === 2 ? <MStandards labels={L} /> : null}
      {step === 3 ? <MSss labels={L} stepT={stepT} /> : null}
      {step === 4 ? <MEthics labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: caged — the giant behind the fence ---------- */

function MCaged({ labels: L, stepT }: { labels: RbSafetyLabels; stepT: number }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the fence zone (dashed + hatch), posts on the top rail */}
      <defs>
        <pattern id="rb-safety-m-hatch" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={10} height={10} fill={AMBER} opacity={0.05} />
          <line x1={0} y1={0} x2={0} y2={10} stroke={AMBER} strokeWidth={1.5} opacity={0.28} />
        </pattern>
      </defs>
      <rect x={24} y={124} width={244} height={206} fill="url(#rb-safety-m-hatch)" stroke={AMBER} strokeWidth={2} strokeDasharray="8 5" />
      {[44, 84, 124, 164, 204, 244].map((px) => (
        <line key={px} x1={px} y1={124} x2={px} y2={108} stroke={AMBER} strokeWidth={3} strokeLinecap="round" />
      ))}
      <Chip x={146} y={110} label={L.dangerChip} color={DANGER} fontSize={16} h={28} />

      {/* the arm: the kit fk swinging on the step clock — the view
          carries the placement (no translate group: it would double) */}
      <path d={arcPath(150, 282, q2(1.0 * M_ARM_PX), -118, -62)} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.5} />
      <ArmGlyph q={[interpKeys(SWING_T, SWING_Q1, stepT), interpKeys(SWING_T, SWING_Q2, stepT)]}
        links={ARM_LINKS as unknown as number[]} view={M_ARM_VIEW_CAGED} lang={L.lang} />

      {/* the worker — safely outside the fence */}
      <g transform="translate(330 262)">
        <WorkerGlyph x={0} y={0} color={ACC} />
      </g>

      <Lbl x={195} y={452} size={16} fill={INK2}>{L.armCap}</Lbl>
      <NoteLines text={L.cagedNote} y={486} />
    </motion.g>
  );
}

/* ---------- step 2: cobot — the colleague without a fence ---------- */

const M_COBOT_DUR = 3.4;
/* the s2 collaboration arc IS the module's warning ring at the cobot
   base — the same metre→px scale as every drawn ring (ORDERS 10:32
   check) — and the person stops exactly ON it, never inside */
export const M_COBOT_RING_PX = q2(ARM_WARN_M * M_ARM_PX);
export const M_COBOT_STOP_X = 178 + M_COBOT_RING_PX;

function MCobot({ labels: L, stepT }: { labels: RbSafetyLabels; stepT: number }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the collaborative zone — the cobot's TRUE warning ring from the
          module (one scale with the arm), on the shared floor line */}
      <path d={`M ${q2(178 - M_COBOT_RING_PX)} 396 A ${M_COBOT_RING_PX} ${M_COBOT_RING_PX} 0 0 1 ${q2(178 + M_COBOT_RING_PX)} 396`}
        fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="7 6" opacity={0.75} />
      <Chip x={195} y={218} label={L.cobotChip} color={GREEN} fontSize={16} h={28} />

      {/* the speed arcs shrink as the hand nears (the kit arm decays) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.4 }}>
        <path d={arcPath(178, 372, q2(1.0 * M_ARM_PX), -118, -62)} fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 6" opacity={0.75} />
        <path d={arcPath(178, 372, q2(0.82 * M_ARM_PX), -114, -66)} fill="none" stroke={GREEN} strokeWidth={1.5} strokeDasharray="4 7" opacity={0.55} />
      </motion.g>
      <ArmGlyph q={[interpKeys(DECEL_T, DECEL_Q1, stepT), interpKeys(DECEL_T, DECEL_Q2, stepT)]}
        links={ARM_LINKS as unknown as number[]} view={M_ARM_VIEW_COBOT} lang={L.lang} />

      {/* the worker walks in and stops exactly ON the warning ring */}
      <motion.g initial={{ opacity: 0, x: 350 }} animate={{ opacity: [0, 1, 1, 1], x: [350, 330, M_COBOT_STOP_X + 24, M_COBOT_STOP_X] }}
        transition={{ duration: M_COBOT_DUR, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { duration: 0.3 } }}>
        <WorkerGlyph x={0} y={396} color={ACC} />
      </motion.g>

      <NoteLines text={L.cobotNote} y={486} />
    </motion.g>
  );
}

/* ---------- step 3: standards — the certificate goes to the application ---------- */

function MStandards({ labels: L }: { labels: RbSafetyLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, ...EASE }}>
        <rect x={40} y={126} width={310} height={252} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-elev" />
        <rect x={52} y={138} width={286} height={228} rx={9} fill="none" stroke="var(--hairline)" strokeWidth={1.2} />
        <Lbl x={195} y={170} size={16} weight={700} fill={ACC}>{L.certTitle}</Lbl>
        <Chip x={195} y={214} label="ISO 10218" color={ACC} fontSize={16} h={30} />
        <Chip x={195} y={260} label="TS 15066" color={CYAN} fontSize={16} h={30} />
        {/* the edition line wraps inside the certificate card at 16 u
            (88 AR chars ≈ 634 px on one line — two lines at 288/309) */}
        {L.editionLine.split(": ").flatMap(wrapLines).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={288 + i * 21} size={16} fill={INK2}>{ln}</Lbl>
        ))}
        <line x1={90} y1={322} x2={300} y2={322} stroke="var(--hairline)" strokeWidth={1.2} />
      </motion.g>

      {/* the seal pops in with the house ease */}
      <motion.g initial={{ opacity: 0, scale: 0.5, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 1.05, ...EASE }} style={{ transformOrigin: "300px 348px" }}>
        <circle cx={300} cy={348} r={22} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <circle cx={300} cy={348} r={16.5} fill="none" stroke={AMBER} strokeWidth={1} strokeDasharray="2.5 3" />
        <Check x={300} y={348} size={24} color={AMBER} />
      </motion.g>
      <Lbl x={252} y={348} size={16} fill={AMBER} anchor="end">{L.stampCap}</Lbl>

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, ...EASE }}>
        <Chip x={195} y={430} label={L.certChip} color={GREEN} fontSize={16} h={30} />
      </motion.g>
      <NoteLines text={L.standardsNote} y={486} />
    </motion.g>
  );
}

/* ---------- step 4: sss — the module law on the phone ---------- */

function MSss({ labels: L, stepT }: { labels: RbSafetyLabels; stepT: number }) {
  const t = Math.max(0, Math.min(1, stepT));
  const speed = speedAtT(t);
  const state = stateIndexAtT(t);
  const stateColor = [GREEN, AMBER, DANGER][state];
  const stateWord = [L.spdFast, L.spdSlow, L.spdStop][state];
  const sep = q2(Math.max(0, separation(t)));
  const toS = (p: { x: number; y: number }) => M_YARD.toScreen(p);
  const armBase = toS(ARM_AT_M);
  const roverC = toS(ROVER_HOME);
  const personS = toS({ x: walkX(t), y: ROVER_HOME.y });
  const ringPx = (m: number) => q2(m * M_YARD.pxPerM);
  /* the arm rides the YARD's own scale at the ring centre — the phone
     twin of the desktop ARM_AT (no translate group: it would double) */
  const M_ARM_AT: View = makeView({ x: armBase.x, y: armBase.y }, M_YARD.pxPerM);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the yard: both machines inside their TRUE module rings */}
      <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_WARN_M)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="7 5" opacity={0.7} />
      <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_STOP_M)} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.7} />
      <ArmGlyph q={[interpKeys(DECEL_T, DECEL_Q1, 0.9), interpKeys(DECEL_T, DECEL_Q2, 0.9)]}
        links={ARM_LINKS as unknown as number[]} view={M_ARM_AT} lang={L.lang} />
      <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_WARN_M)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="7 5" opacity={0.7} />
      <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_STOP_M)} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.7} />
      <MobileRobotGlyph pose={{ x: ROVER_HOME.x, y: ROVER_HOME.y, th: Math.PI }} view={M_YARD} lang={L.lang} />
      <g transform={`translate(${q2(personS.x)} ${q2(personS.y)}) scale(0.72)`}>
        <WorkerGlyph x={0} y={0} color={ACC} />
      </g>

      {/* the zone legend — the radii printed FROM the module (fmtLen) */}
      <Chip x={112} y={130} label={`${L.warnWord} ${fmtLen(ARM_WARN_M, L.lang)} · ${fmtLen(ROVER_WARN_M, L.lang)}`} color={AMBER} fontSize={16} h={28} />
      <Chip x={112} y={162} label={`${L.stopWord} ${fmtLen(ARM_STOP_M, L.lang)} · ${fmtLen(ROVER_STOP_M, L.lang)}`} color={DANGER} fontSize={16} h={28} />

      {/* the speed readout: the module's state, at full phone size */}
      <Lbl x={195} y={352} size={16} fill={INK2}>{L.speedLabel}</Lbl>
      <Lbl x={195} y={384} size={19} weight={800} fill={stateColor}>{stateWord}</Lbl>
      <Chip x={195} y={418} label={`${sep.toFixed(2)} m · ${speed.toFixed(2)} m/s`} color={stateColor} fontSize={16} h={28} />
      <Lbl x={195} y={446} size={16} fill={INK2}>{L.sepLabel}</Lbl>

      <NoteLines text={L.sssNote} y={486} />
    </motion.g>
  );
}

/* ---------- step 5: ethics — and after safety? ---------- */

function MEthics({ labels: L }: { labels: RbSafetyLabels }) {
  const chips = [
    { label: L.qJobs, color: VIOLET, y: 150 },
    { label: L.qAccount, color: AMBER, y: 206 },
    { label: L.qPrivacy, color: CYAN, y: 262 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {chips.map((c, i) => (
        <motion.g key={c.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
          <Chip x={195} y={c.y} label={c.label} color={c.color} fontSize={16} h={30} />
          <line x1={195} y1={c.y + 15} x2={195} y2={c.y + 38} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.55} />
        </motion.g>
      ))}

      {/* the balance weighs them, rocking gently, deciding nothing */}
      <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.85, ...EASE }} style={{ transformOrigin: "195px 360px" }}>
        <ScaleGlyph cx={195} cy={350} color={ACC} />
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <Chip x={195} y={480} label={L.verdict} color={GREEN} fontSize={16} h={30} />
      </motion.g>
    </motion.g>
  );
}
