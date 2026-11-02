/* ============================================================
   Py-libraries scene -- MOBILE STEPS -- FL27 s1 COMPACT REDRAW
   (ORDERS 09:17 + the s1-stage truth law): the narration draws a
   lone coder at the bottom, a 3-card staircase of shoulders and
   a dot climbing them to the high shelf -- but the D14 680u
   canvas put the coder at y384 and two cards at y282/336 outside
   the bounded stage frame (the disclosed 08:05 finding). w7c
   pattern (py-variables FL52, accepted): s1 re-authored at
   390x230 so the WHOLE body fits the bounded frame with no inner
   scroll -- hint <= 3 lines, geometry y 18..180 above the DWG
   plate, every Lbl size / Chip fontSize >= 16 u, labels by
   reference (PyLibrariesLabels; no inline catalog). Steps 2-5
   stay on the 680 composition until their own compact redraws.
   R2 (ORDERS 16:20 rejection of 8348b2e3): the tag re-seated
   beside the shelf (283,79) with >= 4 u air to every card and
   painted AFTER the cards; the coder card 14,122 98x56 with the
   label at y 164 (inside, >= 4 u air, clear of the plate top
   186); stair cards h 24 at y 100/128/156 so the lowest bottom
   (180) keeps >= 4 u to the plate. Law rows F1-F4 born RED
   (law-red-r2.txt) -> GREEN (law-after-py-libraries-r2.txt).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { PyLibrariesLabels } from "./py-libraries-labels";
import { Dot, CoderGlyph, clamp01, routeAt } from "./py-libraries-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* greedy wrap at 40 chars -- <= 3 lines above the geometry band */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length === 3 ? [18, 36, 54] : lines.length === 2 ? [27, 45] : [36];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

/* the compact s1 scene: the whole narration drawing, bounded 390x230 */
export function PyLibrariesMobileStepsScene({ labels: L, stepT = 0 }: {
  labels: PyLibrariesLabels; stepT?: number;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-15 LIBRARIES" accentVar={ACC} w={390} h={230}>
      <StepShoulders labels={L} stepT={stepT} />
    </Scene>
  );
}

/* ---------- the shoulders step, redrawn at the bounded 230 canvas ---------- */

/* the climber's route: coder shoulders -> card tops -> the high shelf */
const ROUTE: Array<[number, number]> = [[63, 116], [193, 152], [261, 124], [329, 96], [332, 79]];

/* the staircase of shoulder-cards (top-left corners; w 86, h 24) */
const STAIR_CARDS: Array<[number, number]> = [[150, 156], [218, 128], [286, 100]];

function StepShoulders({ labels: L, stepT }: { labels: PyLibrariesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const [dx, dy] = routeAt(ROUTE, u);
  const landed = u >= 0.97;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* the high shelf (destination): panel + book spines */}
      <rect x={288} y={66} width={88} height={26} rx={7} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      {[300, 318, 336].map((bx) => (
        <rect key={bx} x={bx} y={73} width={10} height={12} rx={2} fill={ACC} opacity={0.35} />
      ))}
      {/* the lone coder at the bottom */}
      <rect x={14} y={122} width={98} height={56} rx={11} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <g transform="translate(63 142) scale(0.9)"><CoderGlyph /></g>
      <Lbl x={63} y={164} size={16} fill={INK2}>{L.loneCard}</Lbl>
      {/* the staircase of shoulder-cards draws itself upward */}
      {STAIR_CARDS.map(([cx, cy], i) => (
        <g key={i}>
          <motion.rect x={cx} y={cy} width={86} height={24} rx={8} fill="var(--card)" stroke={INK3} strokeWidth={1.6}
            initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.3 + i * 0.25, duration: 0.55, ease: "linear" }} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
            <rect x={cx + 10} y={cy + 8} width={48} height={3.5} rx={1.75} fill={INK3} opacity={0.4} />
            <rect x={cx + 10} y={cy + 15} width={64} height={3.5} rx={1.75} fill={INK3} opacity={0.4} />
          </motion.g>
        </g>
      ))}
      {/* the shoulders tag: beside the shelf, painted AFTER every card (law F4) */}
      <Lbl x={283} y={79} size={16} weight={700} anchor="end" fill={ACC}>{L.shouldersTag}</Lbl>
      {/* the climber dot, the landing verdict, the few-lines chip */}
      {landed ? <Aura x={332} y={79} r={16} color={ACC} pulse={false} /> : null}
      <g transform={`translate(${dx} ${dy})`}><Dot /></g>
      {landed ? <Check x={364} y={79} size={16} color={GREEN} /> : null}
      <g opacity={landed ? 1 : 0}><Chip x={140} y={105} label={L.reachCap} color={ACC} fontSize={16} h={26} /></g>
    </motion.g>
  );
}
