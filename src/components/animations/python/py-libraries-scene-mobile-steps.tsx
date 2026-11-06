/* ============================================================
   Py-libraries scene -- MOBILE STEPS -- FL27 s1 COMPACT REDRAW
   (ORDERS 09:17 + the s1-stage truth law): the narration draws a
   lone coder at the bottom, a 3-card staircase of shoulders and
   a dot climbing them to the high shelf -- but the D14 680u
   canvas put the coder at y384 and two cards at y282/336 outside
   the bounded stage frame (the disclosed 08:05 finding). w7c
   pattern (py-variables FL52, accepted): s1 re-authored at
   390x230 so the WHOLE body fits the bounded frame with no inner
   scroll -- hint <= 2 lines, geometry above the DWG plate,
   every Lbl size / Chip fontSize >= 16 u, labels by reference
   (PyLibrariesLabels; no inline catalog).
   R2 (ORDERS 16:20 rejection of 8348b2e3): the tag re-seated
   beside the shelf with air to every card, painted AFTER the
   cards. Law rows F1-F4 born RED (law-red-r2.txt) -> GREEN.

   D15-LINE (Director 00:22 on red map 89bc6901 — the line+vars
   half, py-libraries): s1 runs the SHARED PyCodePanel (bar on
   the census line import requests) + PyVarsTable (requests =
   module, fresh) at the py-conditions-fit grid — panel y46,
   table y84 (rowH 20); the shoulders drawing compresses into
   the y130..182 strip (coder card, the 3-card staircase, the
   high shelf, the climbing dot, the landed check, the reachCap
   chip, the shouldersTag) — every element the s1-stage law
   pins stays on stage; nothing shrinks below 16 u, nothing
   hides. The law's after-signature air rows keep their verdicts.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { PyLibrariesLabels } from "./py-libraries-labels";
import { Dot, CoderGlyph, clamp01, routeAt } from "./py-libraries-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* greedy wrap at 40 chars -- <= 2 lines above the machinery */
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
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18, 36] : [26];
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
const ROUTE: Array<[number, number]> = [[69, 148], [110, 170], [146, 162], [182, 154], [218, 146], [300, 112]];

/* the staircase of shoulder-cards (top-left corners; w 36, h 12) */
const STAIR_CARDS: Array<[number, number]> = [[100, 172], [134, 164], [168, 156]];

function StepShoulders({ labels: L, stepT }: { labels: PyLibrariesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const [dx, dy] = routeAt(ROUTE, u);
  const landed = u >= 0.97;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line machinery: the running import + the bindings table */}
      <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["import ", "var(--net-amber)"], ["requests", ACC]],
      ]} />
      <PyVarsTable x={16} y={84} w={140} rowH={20} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "requests", value: "module", fresh: true }]} />
      {/* the high shelf (destination): the landing bar beside the table,
          the reachCap chip rides it as the shelf's own label */}
      <rect x={164} y={96} width={210} height={34} rx={7} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <g opacity={landed ? 1 : 0}><Chip x={264} y={113} label={L.reachCap} color={ACC} fontSize={16} h={24} /></g>
      {/* the lone coder at the bottom (glyph beside the label, law F2 seat) */}
      <rect x={14} y={152} width={110} height={30} rx={11} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <g transform="translate(30 167) scale(0.5)"><CoderGlyph /></g>
      <Lbl x={74} y={167} size={16} fill={INK2}>{L.loneCard}</Lbl>
      {/* the staircase of shoulder-cards draws itself upward */}
      {STAIR_CARDS.map(([cx, cy], i) => (
        <g key={i}>
          <motion.rect x={cx} y={cy} width={32} height={10} rx={5} fill="var(--card)" stroke={INK3} strokeWidth={1.6}
            initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.3 + i * 0.25, duration: 0.55, ease: "linear" }} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
            <rect x={cx + 5} y={cy + 3.5} width={18} height={3} rx={1.5} fill={INK3} opacity={0.4} />
          </motion.g>
        </g>
      ))}
      {/* the shoulders tag: above the shelf, painted AFTER every card (law F4) */}
      <Lbl x={374} y={143} size={16} weight={700} anchor="end" fill={ACC}>{L.shouldersTag}</Lbl>
      {/* the climber dot, the landing verdict, the few-lines chip */}
      {landed ? <Aura x={300} y={112} r={14} color={ACC} pulse={false} /> : null}
      <g transform={`translate(${dx} ${dy})`}><Dot /></g>
      {landed ? <Check x={366} y={112} size={16} color={GREEN} /> : null}
    </motion.g>
  );
}
