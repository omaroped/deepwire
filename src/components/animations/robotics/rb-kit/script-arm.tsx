"use client";

/* rb-kit/script-arm.tsx — MOVED here from rb-ai-kit.tsx (LAW §8: the rb-kit
 * is the only robot drawing code). Verbatim JSX + keyframes: the scripted
 * 2-link arm with gripper that plays one pick-place rep. Pixel anchors
 * (480/218 base, 580 elbow, 668 wrist) are the rb-ai stage's documented
 * construction; the pick/place poses are precomputed constants. */

import { motion } from "framer-motion";

const ARM_ACC = "var(--mod-robotics)";
const ARM_AMBER = "var(--net-amber)";
const ARM_INK2 = "var(--ink-2)";

/* the two poses, precomputed: pick (a1 118°, a2 46°) puts the gripper
   on the scripted box at (349, 335); place (a1 62°, a2 −46°) drops it
   into the bin at (611, 335) — the rep dwells at both ends */
const A1 = [118, 118, 90, 62, 90, 118];
const A2 = [46, 46, 0, -46, 0, 46];
const TIMES = [0, 0.12, 0.35, 0.6, 0.8, 1];

export function ScriptArm({ delay, dim = false, carry = true }: { delay: number; dim?: boolean; carry?: boolean }) {
  const full = dim ? 0.4 : 1;
  const swing = { delay, duration: 1.15, times: TIMES, ease: "linear" as const };
  return (
    <motion.g
      initial={{ opacity: 0, rotate: A1[0] }}
      animate={{ opacity: [0, full, full, 0], rotate: A1 }}
      transition={{
        rotate: swing,
        opacity: { delay, duration: 1.3, times: [0, 0.05, 0.92, 1], ease: "linear" },
      }}
      style={{ transformOrigin: "480px 218px" }}
    >
      <line x1={480} y1={218} x2={580} y2={218} stroke={ARM_ACC} strokeWidth={11} strokeLinecap="round" />
      <line x1={480} y1={218} x2={580} y2={218} stroke="var(--card)" strokeWidth={5} strokeLinecap="round" />
      <circle cx={580} cy={218} r={7.5} fill="var(--card)" stroke={ARM_INK2} strokeWidth={2} />
      <motion.g initial={{ rotate: A2[0] }} animate={{ rotate: A2 }} transition={swing} style={{ transformOrigin: "580px 218px" }}>
        <line x1={580} y1={218} x2={668} y2={218} stroke={ARM_ACC} strokeWidth={9} strokeLinecap="round" />
        <line x1={580} y1={218} x2={668} y2={218} stroke="var(--card)" strokeWidth={4} strokeLinecap="round" />
        <line x1={668} y1={218} x2={684} y2={209} stroke={ARM_INK2} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={668} y1={218} x2={684} y2={227} stroke={ARM_INK2} strokeWidth={3.5} strokeLinecap="round" />
        {carry ? (
          <motion.rect x={652} y={206} width={32} height={24} rx={3} fill="var(--panel)" stroke={ARM_AMBER} strokeWidth={1.6}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }}
            transition={{ delay, duration: 1.15, times: [0, 0.1, 0.62, 0.72, 1], ease: "linear" }} />
        ) : null}
      </motion.g>
    </motion.g>
  );
}
