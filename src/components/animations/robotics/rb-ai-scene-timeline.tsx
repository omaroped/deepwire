"use client";

/* ============================================================
   Rb-ai guided scene — the timeline steps (VLA + today), split
   from rb-ai-scene.tsx before the D13 phone branch (the 400-line
   ratchet, ORDERS 08:38). Same streams, same truth: the VLA arm
   is the rb-kit ArmGlyph at the poses module's metre pose through
   the scene's ONE fitView-derived view; the timeline keeps the
   desktop's milestone geometry. Importers:
   rb-ai-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura } from "../shared";
import type { RbAiLabels } from "./rb-ai-scene-labels";
import { arrowHead, EyeGlyph, FlowDot } from "./rb-ai-kit";
import { ARM_LINKS, VLA_Q } from "./rb-ai-poses";
import { ArmGlyph, fitView, makeView } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";

const VLA_BOX = { x: 700, y: 186, w: 180, h: 150 };
const VLA_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.6 }, VLA_BOX.w, VLA_BOX.h, 12);
const VLA_VIEW = makeView(
  { x: VLA_BOX.x + VLA_FIT.origin.x, y: VLA_BOX.y + VLA_FIT.origin.y },
  VLA_FIT.pxPerM,
);

/* step 5 — the milestones (Latin identifiers are terminology) */
const MILESTONES = [
  { x: 180, tag: "1961", color: AMBER },
  { x: 390, tag: "RL", color: CYAN },
  { x: 600, tag: "sim2real", color: VIOLET },
  { x: 790, tag: "VLA", color: GREEN },
];

/* ---------- Step 4: eye, tongue, hand — three streams, one model ---------- */

export function StepVla({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s4Hint}</Lbl>

      {/* the three stream guides */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 0.45, duration: 0.5 }}>
        <line x1={208} y1={230} x2={384} y2={248} stroke="var(--ink-3)" strokeWidth={1.5} strokeDasharray="3 5" />
        <line x1={266} y1={336} x2={384} y2={292} stroke="var(--ink-3)" strokeWidth={1.5} strokeDasharray="3 5" />
        <line x1={576} y1={266} x2={720} y2={298} stroke="var(--ink-3)" strokeWidth={1.5} strokeDasharray="3 5" />
      </motion.g>

      {/* one model card, center */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, ...EASE }}
        style={{ transformOrigin: "480px 266px" }}>
        <rect x={390} y={208} width={180} height={116} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={480} y={242} size={14} weight={700} fill={VIOLET}>{L.vlaModel}</Lbl>
        <Chip x={480} y={284} label="VLA" color={VIOLET} fontSize={13} h={28} />
      </motion.g>

      {/* image stream (the eye) + language stream (the command chip) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
        <EyeGlyph x={185} y={226} />
        <Lbl x={185} y={278} size={12} fill={INK2}>{L.imageCap}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={185} y={340} label={L.command} color={AMBER} fontSize={12.5} h={30} />
        <Lbl x={185} y={388} size={12} fill={INK2}>{L.langCap}</Lbl>
      </motion.g>

      {/* motion stream out (the arm) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.45 }}>
        <ArmGlyph q={VLA_Q} links={ARM_LINKS} view={VLA_VIEW} lang={L.lang} />
        <Lbl x={788} y={374} size={12} fill={INK2}>{L.motionCap}</Lbl>
      </motion.g>

      {/* flowing dots: two streams in, motion out */}
      {[0.7, 1.05, 1.4].map((d) => (
        <FlowDot key={`i${d}`} delay={d} from={[212, 228]} to={[384, 248]} color={CYAN} />
      ))}
      {[0.85, 1.2, 1.55].map((d) => (
        <FlowDot key={`l${d}`} delay={d} from={[266, 336]} to={[384, 292]} color={AMBER} />
      ))}
      {[1.7, 2.05, 2.4].map((d) => (
        <FlowDot key={`o${d}`} delay={d} from={[576, 266]} to={[720, 298]} color={GREEN} />
      ))}

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.4 }}>
        <Lbl x={480} y={478} size={12.5} fill={INK2}>{L.vlaNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: where we are now ---------- */

export function StepToday({ labels: L }: { labels: RbAiLabels }) {
  const caps = [L.nodeScripted, L.nodeRL, L.nodeSim, L.nodeVLA];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s5Hint}</Lbl>

      {/* the axis draws, then the milestones pop onto it */}
      <motion.path d="M 130 290 L 870 290" fill="none" stroke="var(--ink-3)" strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 0.7, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.3 }}>
        {arrowHead(876, 290, 0, "var(--ink-3)")}
      </motion.g>

      {MILESTONES.map((m, i) => (
        <motion.g key={m.tag} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55 + i * 0.3, ...EASE }} style={{ transformOrigin: `${m.x}px 290px` }}>
          <circle cx={m.x} cy={290} r={13} fill="var(--card)" stroke={m.color} strokeWidth={2.2} />
          <circle cx={m.x} cy={290} r={4.5} fill={m.color} />
          <Lbl x={m.x} y={254} size={14.5} weight={700} fill={m.color}>{m.tag}</Lbl>
          <Lbl x={m.x} y={328} size={12.5} fill={INK2}>{caps[i]}</Lbl>
        </motion.g>
      ))}

      {/* today: the marker that glows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={850} y={290} r={20} color={ACC} pulse={false} peak={0.7} />
        <circle cx={850} cy={290} r={6} fill={ACC} className="dw-glow-robotics" />
        <Chip x={850} y={250} label={L.todayLabel} color={ACC} fontSize={12} h={26} />
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, ...EASE }}>
        <Chip x={480} y={474} label={L.summaryChip} color={ACC} fontSize={13} />
      </motion.g>
    </motion.g>
  );
}
