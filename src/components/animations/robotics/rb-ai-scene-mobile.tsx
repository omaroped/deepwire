"use client";

/* ============================================================
   Rb-ai scene — MOBILE composition (D13 phone, 390).
   Below 640 px the 960×540 stage fell under the 11-px rendered
   law; authored AT the phone width (viewBox 390×680, rendered
   ≈ 358 px — the accepted D8 pattern). Same truth, zero copied
   math: the arms draw from the poses module's metre poses
   through THIS file's own fitView derivations (one per phone
   box), the RL path rides the kit's pointAt, the timeline keeps
   the desktop's milestones. Nothing authored under 12.5 u.
   One importer: rb-ai-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Check, Cross } from "../shared";
import type { RbAiLabels } from "./rb-ai-scene-labels";
import { EyeGlyph, FlowDot, pathD, pointAt, ScriptArm, PickBox, Cookie, FlagGlyph, SimGrid, SkillGlyph, arrowHead } from "./rb-ai-kit";
import { ARM_LINKS, METAL_Q, VLA_Q } from "./rb-ai-poses";
import { ArmGlyph, fitView, makeView, type View } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* greedy wrap at 46 chars — the phone hint lane (y 48..90, ≤ 3 lines) */
const wrapLines = (s: string): string[] => {
  if (s.length <= 46) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 46 && cur) {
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
  const ys = lines.length >= 3 ? [48, 69, 90] : lines.length === 2 ? [54, 76] : [58];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={13.5} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

function NoteLines({ text, y }: { text: string; y: number }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 19} size={13} fill={INK2}>{ln}</Lbl>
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
      <Lbl x={40} y={396} size={12.5} anchor="start" fill={INK2}>{L.beltLabel}</Lbl>
      <Lbl x={350} y={396} size={12.5} anchor="end" fill={INK2}>{L.binLabel}</Lbl>

      {/* one scripted rep runs its written angles (the kit's keyframes) */}
      <g transform={`translate(${M_ARM_TX} ${M_ARM_TY}) scale(${M_ARM_SCALE})`}>
        <ScriptArm delay={0.6} />
      </g>

      {/* the pick box waiting, the miss on the fourth */}
      <PickBox delay={0.4} cx={pickX} cy={pickY} />
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.6, ...EASE }}
        style={{ transformOrigin: `${pickX}px ${pickY}px` }}>
        <Cross x={pickX} y={pickY} size={18} color={DANGER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8, ...EASE }}>
        <Chip x={195} y={430} label={L.brittleness} color={DANGER} fontSize={12.5} h={27} />
      </motion.g>
      <NoteLines text={L.scriptNote} y={486} />
    </motion.g>
  );
}

/* ---------- step 2: training by reward (stepT owns the clock) ---------- */

function MRl({ labels: L, stepT }: { labels: RbAiLabels; stepT: number }) {
  const pathT = Math.max(0, Math.min(1, (stepT - 0.2) / 0.65));
  const score = Math.floor(Math.max(0, Math.min(1, stepT)) * 100);
  const path: Array<[number, number]> = [[70, 330], [140, 285], [230, 255], [300, 235], [350, 222]];
  const tip = pointAt(path, pathT);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Chip x={195} y={122} label={L.simCard} color={CYAN} fontSize={12.5} h={26} />
      {/* failed attempts, crossed at their ends */}
      {[[[70, 330], [150, 372], [230, 366]], [[70, 330], [110, 240], [80, 190]]].map((pts, k) => (
        <g key={k} opacity={0.45}>
          <path d={pathD(pts as Array<[number, number]>)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="4 5" />
          <Cross x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1]} size={14} color={DANGER} />
        </g>
      ))}
      {/* reward cookies along the winning route */}
      {[0.2, 0.4, 0.6, 0.8].map((u) => {
        const p = pointAt(path, u);
        return <Cookie key={u} x={p[0]} y={p[1]} op={pathT <= u ? 1 : Math.max(0, 1 - (pathT - u) * 14)} />;
      })}
      {/* the policy path draws on the player clock */}
      <motion.path d={pathD(path)} fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round" pathLength={pathT} />
      {pathT > 0 ? (
        <g transform={`translate(${tip[0]} ${tip[1]})`}>
          <Aura x={0} y={0} r={13} color={GREEN} pulse={false} peak={0.8} />
          <circle r={5} fill={GREEN} />
        </g>
      ) : null}
      <circle cx={70} cy={330} r={7} fill={ACC} />
      <FlagGlyph x={350} y={218} />

      {/* the policy panel — the score ticks with stepT */}
      <Lbl x={36} y={396} size={13.5} anchor="start" fill={INK2}>{L.policyLabel}</Lbl>
      <Lbl x={354} y={398} size={17} weight={800} anchor="end" fill={GREEN}>{`${score}`}</Lbl>
      <NoteLines text={L.rlNote} y={440} />
    </motion.g>
  );
}

/* ---------- step 3: from fake to real (the module's metre poses) ---------- */

const M_METAL_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.62 }, 130, 96, 6);
/* the view origin IS the arm's base screen point (the card's floor
   line) — the kit draws the pedestal + links up from there */
const M_METAL_VIEW: View = makeView({ x: 289, y: 330 }, M_METAL_FIT.pxPerM);

function MSim2Real({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* SIM: the grid world + randomization chips */}
      <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={16} y={126} width={170} height={220} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={101} y={150} size={14} weight={700} fill={CYAN}>{L.colSim}</Lbl>
        <SimGrid x={41} y={168} cell={27} cols={4} rows={4} />
        <Chip x={101} y={300} label={L.texLight} color={VIOLET} fontSize={12.5} h={24} />
      </motion.g>
      {/* METAL: the real floor + the real arm at the module's waiting pose */}
      <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={204} y={126} width={170} height={220} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={289} y={150} size={14} weight={700} fill={AMBER}>{L.colReal}</Lbl>
        <line x1={222} y1={330} x2={356} y2={330} stroke="var(--ink-3)" strokeWidth={2} />
        <ArmGlyph q={METAL_Q} links={ARM_LINKS} view={M_METAL_VIEW} lang={L.lang} />
      </motion.g>

      {/* the dashed transfer arc + the skill spark flying it */}
      <motion.path d="M 186 220 C 240 150 320 150 350 216" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.6, ease: "linear" }} />
      <Lbl x={186} y={252} size={12.5} fill={VIOLET}>{L.skillChip}</Lbl>
      <motion.g initial={{ opacity: 0, x: 186, y: 220 }} animate={{ opacity: [0, 1, 1], x: [186, 260, 350], y: [220, 168, 216] }}
        transition={{ x: { delay: 1.7, duration: 1.2, times: [0, 0.5, 1], ease: "linear" }, y: { delay: 1.7, duration: 1.2, times: [0, 0.5, 1], ease: "linear" }, opacity: { delay: 1.6, duration: 0.3, times: [0, 0.5, 1] } }}>
        <SkillGlyph />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.95, duration: 0.35 }}>
        <Aura x={350} y={216} r={16} color={GREEN} pulse={false} />
        <Check x={350} y={190} size={15} color={GREEN} />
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
      {/* one model card, centre */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, ...EASE }}
        style={{ transformOrigin: "195px 230px" }}>
        <rect x={105} y={172} width={180} height={116} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={195} y={206} size={14} weight={700} fill={VIOLET}>{L.vlaModel}</Lbl>
        <Chip x={195} y={248} label="VLA" color={VIOLET} fontSize={13} h={28} />
      </motion.g>

      {/* image + language in, motion out (the kit arm at the module's pose) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
        <EyeGlyph x={60} y={210} />
        <Lbl x={60} y={244} size={12.5} fill={INK2}>{L.imageCap}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={60} y={300} label={L.command} color={AMBER} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.45 }}>
        <ArmGlyph q={VLA_Q} links={ARM_LINKS} view={M_VLA_VIEW} lang={L.lang} />
        <Lbl x={328} y={396} size={12.5} fill={INK2}>{L.motionCap}</Lbl>
      </motion.g>

      {/* flowing dots: two streams in, motion out */}
      <FlowDot delay={0.9} from={[76, 214]} to={[150, 226]} color={CYAN} />
      <FlowDot delay={1.15} from={[76, 296]} to={[150, 262]} color={AMBER} />
      <FlowDot delay={1.5} from={[240, 260]} to={[300, 300]} color={GREEN} />

      <NoteLines text={L.vlaNote} y={486} />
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
        <motion.g key={tag} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55 + i * 0.3, ...EASE }} style={{ transformOrigin: `70px ${150 + i * 72}px` }}>
          <circle cx={70} cy={150 + i * 72} r={12} fill="var(--card)" stroke={colors[i]} strokeWidth={2.2} />
          <circle cx={70} cy={150 + i * 72} r={4} fill={colors[i]} />
          <Lbl x={94} y={145 + i * 72} size={14} weight={700} anchor="start" fill={colors[i]}>{tag}</Lbl>
          <Lbl x={94} y={165 + i * 72} size={12.5} anchor="start" fill={INK2}>{caps[i]}</Lbl>
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={70} y={430} r={17} color={ACC} pulse={false} peak={0.7} />
        <circle cx={70} cy={430} r={5.5} fill={ACC} />
        <Chip x={195} y={430} label={L.todayLabel} color={ACC} fontSize={12.5} h={26} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, ...EASE }}>
        <Chip x={195} y={496} label={L.summaryChip} color={ACC} fontSize={12.5} />
      </motion.g>
    </motion.g>
  );
}
