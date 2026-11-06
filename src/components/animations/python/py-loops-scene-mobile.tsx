"use client";

/* ============================================================
   Py-loops scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680, rendered ≈ 358 px): title, a ≤3-line
   hint lane, the step's code band + geometry in y 110..430, a
   full-width card at y 446..636 carrying the step's readout —
   the §8 teaching structure stacked. Nothing under 16 u
   (≈ 13.5 px @360 — the ≥12 px law at BOTH widths). Same truth,
   zero copied data (TEAM §12): the desktop steps re-stacked at
   phone coordinates; the SAME typed labels (PyLoopsLabels) and
   texts module (WORDS, T1, X2) ride through, Arabic data values
   (تمر…) as authored. One importer: py-loops-scene.tsx
   (useNarrowViewport(640), the SSR-safe D4l pattern — server and
   first client render stay desktop).

   D15-line (FINISH-LINE 20, w1i round 7): every step RUNS its
   line and rides the SHARED machinery — PyCodePanel (bar on the
   running statement) + PyVarsTable (size 16) — the accepted
   py-operators/py-types/py-variables/py-conditions phone
   pattern. s1: the for line runs (bar on it) + the item table
   (the value rides the grip, fresh on the flash — the desktop
   live binding). s2: the range line runs + the i table (i=4).
   s3: the 3-row while program (bar on `while count > 0:`) + the
   count table (0, fresh, lands with the exit beat). The fake
   MCode bands retire — disclosed, never a shrink: the
   information moves into the machine-readable surface. Steps
   4–5 live in py-loops-scene-mobile-parts.tsx (W6-P6.1 barrel).
   File budget ≤ 400.
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip } from "../shared";
import type { PyLoopsLabels } from "./py-loops-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { WORDS } from "./py-loops-scene-texts";
import { PyLoopsForFit, PyLoopsWhileFit } from "./py-loops-scene-mobile-steps";
import { Hint, MCard, wrapLines, StepLevers, StepElse } from "./py-loops-scene-mobile-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a)); /* 0→1 across [a,b] of the step clock */

/* one ball on the factory rail */
function MBall({ n, color }: { n: number; color: string }) {
  return (
    <g>
      <circle r={14} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <Lbl x={0} y={1} size={16} weight={800} fill={color}>{`${n}`}</Lbl>
    </g>
  );
}

/* one bead on the wire (idle · visited · active) */
function MBead({ word, state }: { word: string; state: "idle" | "visited" | "active" }) {
  const r = state === "active" ? 30 : 24;
  const ring = state === "active" ? ACC : state === "visited" ? GREEN : "var(--ink-3)";
  return (
    <g>
      <circle r={r} fill={state === "active" ? ACC : "var(--card)"} opacity={state === "active" ? 0.16 : 1} />
      <circle r={r} fill="none" stroke={ring} strokeWidth={state === "active" ? 2.4 : 1.7} strokeDasharray={state === "visited" ? "4 3" : undefined}
        className={state === "active" ? "dw-glow-python" : undefined} />
      <Lbl x={0} y={1} size={16} weight={state === "active" ? 800 : 600} fill={state === "active" ? ACC : INK2}>{word}</Lbl>
    </g>
  );
}

export function PyLoopsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyLoopsLabels;
}) {
  /* FL65-w8b: the census-red steps s1 + s3 ride the compact
     390x230 bounded-fit redraws (the FL27/w7c pattern) — the
     680 canvas keeps the uncensus'd s2/s4/s5 until their own order. */
  if (step === 0) return <PyLoopsForFit labels={L} stepT={stepT} />;
  if (step === 2) return <PyLoopsWhileFit labels={L} />;
  return (
    <Scene title={L.title} dwg="DWG PY-05 · LOOPS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 1 ? <StepRange labels={L} /> : null}
      {step === 3 ? <StepLevers labels={L} /> : null}
      {step === 4 ? <StepElse labels={L} /> : null}
    </Scene>
  );
}


const SOCKETS = [166, 213, 260, 307, 354];

function StepRange({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the range line runs (the bar ON it) + the i table */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={0}
        lines={[[["for ", AMBER], ["i", VIOLET], [" in ", AMBER], ["range", CYAN], ["(5)", INK2], [":", INK2]]]} />
      <PyVarsTable x={246} y={110} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "i", value: "4", fresh: true }]} />
      {/* the factory body + faucet + rail */}
      <rect x={36} y={196} width={100} height={88} rx={12} fill="var(--panel)" stroke={CYAN} strokeWidth={2} />
      <Chip x={86} y={240} label={L.rangeChip} color={CYAN} fontSize={16} h={28} w={92} />
      <circle cx={152} cy={240} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
      <line x1={152} y1={240} x2={164} y2={229} stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={166} y1={240} x2={372} y2={240} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
      {/* the empty sockets */}
      {SOCKETS.map((sx, i) => <motion.g key={sx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.1, duration: 0.3 }}><circle cx={sx} cy={256} r={15} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 4" /></motion.g>)}
      {/* the drip: 0..4 fall and roll to their sockets */}
      {[0, 1, 2, 3, 4].map((n, i) => (
        <motion.g key={n} initial={{ opacity: 0, x: 152, y: 214 }} animate={{ opacity: 1, x: [152, 152, SOCKETS[i]], y: [214, 256, 248, 256] }}
          transition={{ delay: 0.55 + i * 0.25, duration: 0.85, ease: "linear", x: { times: [0, 0.44, 1] }, y: { times: [0, 0.32, 0.44, 0.58] }, opacity: { delay: 0.55 + i * 0.25, duration: 0.12 } }}>
          <MBall n={n} color={CYAN} />
        </motion.g>
      ))}
      {/* the gate: the 5 rolls in and is thrown back — bound excluded */}
      <motion.g initial={{ opacity: 0, x: 152, y: 214 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [152, 152, 366, 344, 350], y: [214, 256, 256, 256, 256] }}
        transition={{ delay: 2.95, duration: 1.05, ease: "linear", x: { times: [0, 0.1, 0.55, 0.78, 1] }, y: { times: [0, 0.18, 1] }, opacity: { delay: 2.95, duration: 1.05, times: [0, 0.08, 0.6, 0.82, 1] } }}>
        <MBall n={5} color={DANGER} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.55, duration: 0.35 }}>
        <line x1={372} y1={222} x2={372} y2={292} stroke={DANGER} strokeWidth={2.2} strokeDasharray="5 4" />
        <path d="M 360 236 L 384 262 M 384 236 L 360 262" stroke={DANGER} strokeWidth={2} strokeLinecap="round" fill="none" />
      </motion.g>
      <Lbl x={282} y={316} size={16} fill={DANGER}>{L.exclusive}</Lbl>
      <MCard>
        {wrapLines(L.rangeYields).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={478 + i * 26} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}
