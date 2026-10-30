"use client";

/* ============================================================
   Rb-ai scene — MOBILE composition (D13 phone, 390).
   Below 640 px the 960×540 stage fell under the 11-px rendered
   law; authored AT the phone width (viewBox 390×680, rendered
   ≈ 358 px — the accepted D8 pattern). Same truth, zero copied
   math: the arms draw from the poses module's metre poses
   through THIS file's own fitView derivations (one per phone
   box), the RL path rides the kit's pointAt, the timeline keeps
   the desktop's milestones. Nothing authored under 16 u: the vt
   stage scale lands 16 u at ≈12.7 px @360 / ≈13.9 px @390 — the
   lead's 14:25Z per-file law (≥12 px at BOTH 360 AND 390).
   One importer: rb-ai-scene.tsx (useNarrowViewport(640)).
   D18 law: NO scale() on a group that carries text — the audit
   reads fs × getScreenCTM().a, and a pre-pop scale ancestor
   rendered 16 u at 8.37 px (16 × svg scale × 0.6) at the capture.
   Pops ride GLYPHS ONLY (circles/rects); text groups fade or lift.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Check, Cross } from "../shared";
import type { RbAiLabels } from "./rb-ai-scene-labels";
import { EyeGlyph, FlowDot, pathD, pointAt, ScriptArm, PickBox, Cookie, FlagGlyph, SimGrid, SkillGlyph, arrowHead, useDrawnAttempts } from "./rb-ai-kit";
import { ATTEMPT_DELAYS } from "./rb-ai-clock";
import { ARM_LINKS, METAL_Q, VLA_Q } from "./rb-ai-poses";
import { ArmGlyph, fitView, makeView, fk, type View } from "./rb-kit";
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
  /* the 3-line block starts at 53: the 18-u title's rendered bbox
     grazed a short first line at 48 (the s1 overlap, ORDERS round
     12:24's all-checks gate) — 5 u clear of it now */
  const ys = lines.length >= 3 ? [53, 74, 95] : lines.length === 2 ? [54, 76] : [58];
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

const M_HINTS = (L: RbAiLabels) => [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];

export function RbAiMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: RbAiLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG RBT-13 · ROBOT AI" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      <Hint text={M_HINTS(L)[step] ?? L.s1Hint} />
      {step === 0 ? <MScripted labels={L} /> : null}
      {step === 1 ? <MRl labels={L} stepT={stepT} /> : null}
      {step === 2 ? <MSim2Real labels={L} /> : null}
      {step === 3 ? <MVla labels={L} /> : null}
      {step === 4 ? <MToday labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the scripted rep (the kit's deterministic chain) ---------- */

function MScripted({ labels: L }: { labels: RbAiLabels }) {
  /* the kit's ScriptArm is authored at the desktop base (480, 218):
     the phone maps it with ONE translate·scale (base → 130, 240) —
     the pick spot maps through the SAME transform (no hand placement) */
  const M_ARM_SCALE = 0.72;
  const M_ARM_TX = 130 - 480 * M_ARM_SCALE;
  const M_ARM_TY = 240 - 218 * M_ARM_SCALE;
  const pickX = M_ARM_TX + M_ARM_SCALE * 349;
  const pickY = M_ARM_TY + M_ARM_SCALE * 335;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the production line + the scripted world */}
      <line x1={40} y1={372} x2={350} y2={372} stroke="var(--ink-3)" strokeWidth={2} />
      {[70, 130, 190, 250, 310].map((x) => (
        <circle key={x} cx={x} cy={377} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
      ))}
      <Lbl x={40} y={396} size={16} anchor="start" fill={INK2}>{L.beltLabel}</Lbl>
      <Lbl x={350} y={396} size={16} anchor="end" fill={INK2}>{L.binLabel}</Lbl>

      {/* the scripted story: three clean reps, then the fourth grabs
          air — the arm is VISIBLE mid-story at any shot moment */}
      <g transform={`translate(${M_ARM_TX} ${M_ARM_TY}) scale(${M_ARM_SCALE})`}>
        {[0.8, 2.0, 3.2].map((d) => <ScriptArm key={d} delay={d} />)}
        <ScriptArm delay={4.4} dim carry={false} />
      </g>

      {/* a box waits on the pick spot per rep; the fourth box sits ELSEWHERE */}
      {[0.6, 1.8, 3.0].map((d) => <PickBox key={d} delay={d} cx={pickX} cy={pickY} />)}
      <PickBox delay={4.2} cx={pickX + 52} cy={pickY + 4} off />
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 4.9, ...EASE }}
        style={{ transformOrigin: `${pickX}px ${pickY}px` }}>
        <Cross x={pickX} y={pickY} size={18} color={DANGER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 5.2, ...EASE }}>
        <Chip x={195} y={430} label={L.brittleness} color={DANGER} fontSize={16} h={28} />
      </motion.g>
      <NoteLines text={L.scriptNote} y={496} />
    </motion.g>
  );
}

/* ---------- step 2: training by reward (ONE clock: drawn state) ---------- */

/* the failed attempts' trails — drawn one by one on the mount clock
   at ATTEMPT_DELAYS; the counter renders the same drawn state
   (ORDERS 12:24: counter == attempts drawn, > 0 by the shot settle) */
const M_GHOST_PATHS: Array<Array<[number, number]>> = [
  [[70, 330], [150, 372], [230, 366]],
  [[70, 330], [110, 240], [80, 190]],
  [[70, 330], [190, 300], [250, 290]],
];

function MRl({ labels: L, stepT }: { labels: RbAiLabels; stepT: number }) {
  const drawn = useDrawnAttempts(ATTEMPT_DELAYS);
  const pathT = Math.max(0, Math.min(1, (stepT - 0.2) / 0.65));
  const path: Array<[number, number]> = [[70, 330], [140, 285], [230, 255], [300, 235], [350, 222]];
  const tip = pointAt(path, pathT);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Chip x={195} y={122} label={L.simCard} color={CYAN} fontSize={16} h={28} />
      {/* failed attempts, crossed at their ends — each appears with
          its cross exactly when the drawn state increments */}
      {M_GHOST_PATHS.map((pts, i) =>
        i < drawn ? (
          <g key={i}>
            <motion.path d={pathD(pts)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="4 5"
              initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ duration: 0.25 }} />
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25, ...EASE }}
              style={{ transformOrigin: `${pts[pts.length - 1][0]}px ${pts[pts.length - 1][1]}px` }}>
              <Cross x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1]} size={16} color={DANGER} />
            </motion.g>
          </g>
        ) : null,
      )}
      {/* reward cookies along the winning route */}
      {[0.2, 0.4, 0.6, 0.8].map((u) => {
        const p = pointAt(path, u);
        return <Cookie key={u} x={p[0]} y={p[1]} op={pathT <= u ? 1 : Math.max(0, 1 - (pathT - u) * 14)} />;
      })}
      {/* the policy path is stepT-OWNED: pathLength=1 normalises the
          path and the dash draws EXACTLY pathT of it — one clock with
          the counter (a framer tween raced it; the L15 defect class) */}
      <path d={pathD(path)} fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round"
        pathLength={1} strokeDasharray={`${pathT} 1`} />
      {pathT > 0 ? (
        <g transform={`translate(${tip[0]} ${tip[1]})`}>
          <Aura x={0} y={0} r={13} color={GREEN} pulse={false} peak={0.8} />
          <circle r={5} fill={GREEN} />
        </g>
      ) : null}
      <circle cx={70} cy={330} r={7} fill={ACC} />
      <FlagGlyph x={350} y={218} />

      {/* the attempts panel — the counter IS the drawn state
          (ORDERS 12:24: counter == attempts drawn, > 0 by the shot) */}
      <Lbl x={36} y={396} size={16} anchor="start" fill={INK2}>{L.attemptsLabel}</Lbl>
      <Lbl x={354} y={398} size={17} weight={800} anchor="end" fill={GREEN}>{`${drawn}`}</Lbl>
      <NoteLines text={L.rlNote} y={440} />
    </motion.g>
  );
}

/* ---------- step 3: from fake to real (the module's metre poses) ---------- */

const M_SIM_ARM_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.62 }, 110, 70, 4);
const M_SIM_ARM_VIEW: View = makeView({ x: 101, y: 330 }, M_SIM_ARM_FIT.pxPerM);
const M_METAL_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.62 }, 130, 96, 6);
/* the view origin IS the arm's base screen point (the card's floor
   line) — the kit draws the pedestal + links up from there */
const M_METAL_VIEW: View = makeView({ x: 289, y: 330 }, M_METAL_FIT.pxPerM);

function MSim2Real({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* SIM: the grid world + THE SAME ARM learning inside it */}
      <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={16} y={126} width={170} height={220} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={101} y={150} size={16} weight={700} fill={CYAN}>{L.colSim}</Lbl>
        <SimGrid x={56} y={162} cell={24} cols={3} rows={3} />
        {/* the legend moves BELOW the transfer (y 458, full stage
            width): at 16 u the three conditions line is ≈205 px —
            wider than the 170-u card it used to sit in (the 16-u
            law; it still names exactly what the cells draw) */}
        <g opacity={0.85}>
          <ArmGlyph q={METAL_Q} links={ARM_LINKS} view={M_SIM_ARM_VIEW} lang={L.lang} />
        </g>
      </motion.g>
      {/* METAL: the real floor + the real arm at the module's waiting pose */}
      <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={204} y={126} width={170} height={220} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={289} y={150} size={16} weight={700} fill={AMBER}>{L.colReal}</Lbl>
        <line x1={222} y1={330} x2={356} y2={330} stroke="var(--ink-3)" strokeWidth={2} />
        <ArmGlyph q={METAL_Q} links={ARM_LINKS} view={M_METAL_VIEW} lang={L.lang} />
      </motion.g>

      {/* the transfer runs BELOW the cards — the skill chip rides it,
          clear of every box border (ORDERS 11:41 s3) */}
      <motion.path d="M 101 350 C 150 405 240 405 289 350" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.6, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.3 }}>
        <Chip x={195} y={412} label={L.skillChip} color={VIOLET} fontSize={16} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 101, y: 350 }} animate={{ opacity: [0, 1, 1], x: [101, 195, 289], y: [350, 392, 350] }}
        transition={{ x: { delay: 1.7, duration: 1.2, times: [0, 0.5, 1], ease: "linear" }, y: { delay: 1.7, duration: 1.2, times: [0, 0.5, 1], ease: "linear" }, opacity: { delay: 1.6, duration: 0.3, times: [0, 0.5, 1] } }}>
        <SkillGlyph />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.95, duration: 0.35 }}>
        <Aura x={289} y={350} r={14} color={GREEN} pulse={false} />
        <Check x={316} y={352} size={16} color={GREEN} />
      </motion.g>
      {/* the sim-grid legend: light · shadow · friction (see the card
          comment — moved here for the 16-u width) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.35 }}>
        <Lbl x={195} y={458} size={16} fill={VIOLET}>{`${L.texLight} · ${L.texShadow} · ${L.texFriction}`}</Lbl>
      </motion.g>
      <NoteLines text={L.drNote} y={486} />
    </motion.g>
  );
}

/* ---------- step 4: eye, tongue, hand — three streams, one model ---------- */

const M_VLA_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.6 }, 120, 90, 6);
/* the base sits right of the model card; the motion stream flows out */
const M_VLA_VIEW: View = makeView({ x: 322, y: 306 }, M_VLA_FIT.pxPerM);

function MVla({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* one model card, centre — the card FADES in; a scale pop here
          would carry the vlaModel label + VLA chip through
          getScreenCTM at 0.85 (≈11.9 px < 12 at the capture, D18) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, ...EASE }}>
        <rect x={105} y={172} width={180} height={116} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={195} y={206} size={16} weight={700} fill={VIOLET}>{L.vlaModel}</Lbl>
        <Chip x={195} y={248} label="VLA" color={VIOLET} fontSize={16} h={28} />
      </motion.g>

      {/* image + language in, motion out (the kit arm at the module's pose) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
        <EyeGlyph x={60} y={210} />
        <Lbl x={60} y={244} size={16} fill={INK2}>{L.imageCap}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={118} y={318} label={L.command} color={AMBER} fontSize={16} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.45 }}>
        <ArmGlyph q={VLA_Q} links={ARM_LINKS} view={M_VLA_VIEW} lang={L.lang} />
        <Lbl x={328} y={396} size={16} fill={INK2}>{L.motionCap}</Lbl>
      </motion.g>

      {/* the cup — the motion's TARGET, at the arm's reaching tip
          (the module's fk through the phone view) */}
      <MCup x={M_VLA_TIP_PX.x + 7} y={M_VLA_TIP_PX.y - 4} />

      {/* flowing dots: two streams in, motion out to the cup */}
      <FlowDot delay={0.9} from={[76, 214]} to={[150, 226]} color={CYAN} />
      <FlowDot delay={1.15} from={[76, 314]} to={[150, 262]} color={AMBER} />
      <FlowDot delay={1.5} from={[240, 260]} to={[330, 244]} color={GREEN} />

      <NoteLines text={L.vlaNote} y={486} />
    </motion.g>
  );
}

/* the blue cup: the VLA motion's target — the module's fk tip through
   the phone view lands the gripper exactly at its rim */
const M_VLA_TIP_PX = (() => {
  const tip = fk(VLA_Q, ARM_LINKS).joints[2];
  return { x: Math.round(322 + tip.x * M_VLA_FIT.pxPerM), y: Math.round(306 - tip.y * M_VLA_FIT.pxPerM) };
})();

function MCup({ x, y }: { x: number; y: number }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M ${x - 9} ${y - 10} L ${x - 9} ${y + 6} Q ${x} ${y + 13} ${x + 9} ${y + 6} L ${x + 9} ${y - 10} Z`}
        fill="var(--net-cyan)" fillOpacity={0.25} stroke={CYAN} strokeWidth={2} />
      <path d={`M ${x + 9} ${y - 6} Q ${x + 17} ${y - 4} ${x + 9} ${y + 3}`} fill="none" stroke={CYAN} strokeWidth={1.8} />
    </motion.g>
  );
}

/* ---------- step 5: where we are now (the timeline, vertical) ---------- */

function MToday({ labels: L }: { labels: RbAiLabels }) {
  const caps = [L.nodeScripted, L.nodeRL, L.nodeSim, L.nodeVLA];
  const tags = ["1961", "RL", "sim2real", "VLA"];
  const colors = [AMBER, CYAN, VIOLET, GREEN];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <motion.line x1={70} y1={132} x2={70} y2={430} stroke="var(--ink-3)" strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 0.7, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.3 }}>
        {arrowHead(70, 436, 90, "var(--ink-3)")}
      </motion.g>
      {tags.map((tag, i) => (
        <motion.g key={tag} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.55 + i * 0.3, ...EASE }}>
          {/* the pop rides the node GLYPH only (D18: a scale on this
              group shrank its tag + caption through getScreenCTM —
              16 u × svg scale × 0.6 = 8.37 px at the capture) */}
          <motion.g initial={{ scale: 0.6 }} animate={{ scale: 1 }}
            transition={{ delay: 0.55 + i * 0.3, ...EASE }}
            style={{ transformOrigin: `70px ${150 + i * 72}px` }}>
            <circle cx={70} cy={150 + i * 72} r={12} fill="var(--card)" stroke={colors[i]} strokeWidth={2.2} />
            <circle cx={70} cy={150 + i * 72} r={4} fill={colors[i]} />
          </motion.g>
          <Lbl x={94} y={145 + i * 72} size={16} weight={700} anchor="start" fill={colors[i]}>{tag}</Lbl>
          <Lbl x={94} y={165 + i * 72} size={16} anchor="start" fill={INK2}>{caps[i]}</Lbl>
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={70} y={430} r={17} color={ACC} pulse={false} peak={0.7} />
        <circle cx={70} cy={430} r={5.5} fill={ACC} />
        <Chip x={195} y={430} label={L.todayLabel} color={ACC} fontSize={16} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, ...EASE }}>
        <Chip x={195} y={496} label={L.summaryChip} color={ACC} fontSize={16} />
      </motion.g>
    </motion.g>
  );
}
