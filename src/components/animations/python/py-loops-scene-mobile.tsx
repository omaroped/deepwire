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
import { Hint, HintC, MCard, StepLevers, StepElse } from "./py-loops-scene-mobile-parts";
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
  /* D15 ovf: steps 2, 4, 5 are authored on the 390x230 BOUNDED stage frame
     (the .dw-stage-frame scrolls a taller drawing inside itself — the lower
     half never showed); steps 1 and 3 keep the 390x680 canvas */
  if (step === 1 || step === 3 || step === 4) {
    return (
      <Scene title={L.title} dwg="DWG PY-05 · LOOPS" accentVar={ACC} w={390} h={230}>
        {step === 1 ? <StepRange labels={L} /> : null}
        {step === 3 ? <StepLevers labels={L} /> : null}
        {step === 4 ? <StepElse labels={L} /> : null}
      </Scene>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG PY-05 · LOOPS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFor labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepWhile labels={L} /> : null}
    </Scene>
  );
}


function StepFor({ labels: L, stepT }: { labels: PyLoopsLabels; stepT: number }) {
  const idx = Math.min(2, Math.floor(stepT * 3));
  const sub = stepT * 3 - idx;
  const lift = -14 * Math.sin(Math.min(1, sub * 2.2) * Math.PI);
  const flash = sub > 0.12 && sub < 0.55 ? 0.9 : 0;
  const stateOf = (i: number): "idle" | "visited" | "active" => (i < idx ? "visited" : i === idx ? "active" : "idle");
  const opsOf = (i: number): [number, number, number] => {
    if (i < idx) return [1, 1, 1];
    if (i > idx) return [0, 0, 0];
    const p = win(sub, 0.25, 0.8);
    return [p > 0.1 ? 1 : 0, p > 0.5 ? 1 : 0, p > 0.85 ? 1 : 0];
  };
  const hx = 78 + idx * 117;
  const hy = 252 + lift;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the for line runs (the bar ON it) + the item table —
          the value rides the grip, the fresh edge on the flash (the
          desktop live binding) */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={0}
        lines={[[["for ", AMBER], ["item", VIOLET], [" in ", AMBER], ["basket", CYAN], [":", INK2]]]} />
      <PyVarsTable x={246} y={110} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: L.loopVar, value: WORDS[idx], fresh: flash > 0.5 }]} />
      {/* the bead wire + the item hand — grips, lifts, drops (pure fn of stepT) */}
      <line x1={30} y1={310} x2={360} y2={310} stroke="var(--ink-3)" strokeWidth={2} />
      {WORDS.map((w, i) => <g key={w} transform={`translate(${78 + i * 117} 310)`}><MBead word={w} state={stateOf(i)} /></g>)}
      <g>
        <rect x={hx - 34} y={hy - 46} width={68} height={24} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={hx} y={hy - 33} size={16} weight={700} fill={VIOLET}>{L.loopVar}</Lbl>
        <line x1={hx} y1={hy - 22} x2={hx} y2={hy - 4} stroke={VIOLET} strokeWidth={2} />
        <path d={`M ${hx - 16} ${hy} C ${hx - 10} ${hy + 12} ${hx + 10} ${hy + 12} ${hx + 16} ${hy}`} fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
      </g>
      <MCard>
        {/* the current-item readout flashes green on each grip */}
        <Lbl x={36} y={478} size={16} anchor="start" fill={INK2}>{L.current}</Lbl>
        <rect x={232} y={458} width={132} height={40} rx={10} fill="none" stroke={GREEN} strokeWidth={2} opacity={flash} />
        <Lbl x={298} y={478} size={18} weight={800} fill={ACC}>{WORDS[idx]}</Lbl>
        {/* the output console — print(word) types per visited bead */}
        <g data-dw-code="true">
          {WORDS.map((w, i) => (
            <motion.g key={w} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.3 }}>
              <Lbl x={36} y={516 + i * 32} size={16} anchor="start" fill="var(--stage-ink)"><tspan fill={GREEN} opacity={opsOf(i)[0]}>print(</tspan><tspan fill={VIOLET} opacity={opsOf(i)[1]}>{w}</tspan><tspan fill={GREEN} opacity={opsOf(i)[2]}>)</tspan></Lbl>
            </motion.g>
          ))}
        </g>
      </MCard>
    </motion.g>
  );
}


/* ---------- step 2 (compact 390x230): the number factory ---------- */

const SOCKETS = [150, 192, 234, 276, 318];
const RAIL_Y = 136;
const BALL_Y = 150;

function StepRange({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <HintC text={L.s2Hint} />
      {/* D15-line: the range line runs (the bar ON it) + the i table */}
      <PyCodePanel x={16} y={58} w={218} lineNumbers={false} size={16} active={0}
        lines={[[["for ", AMBER], ["i", VIOLET], [" in ", AMBER], ["range", CYAN], ["(5)", INK2], [":", INK2]]]} />
      <PyVarsTable x={246} y={58} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "i", value: "4", fresh: true }]} />
      {/* the factory body + faucet + rail (all below the table, inside the frame) */}
      <rect x={16} y={102} width={84} height={72} rx={12} fill="var(--panel)" stroke={CYAN} strokeWidth={2} />
      <Chip x={58} y={138} label={L.rangeChip} color={CYAN} fontSize={16} h={26} w={76} />
      <circle cx={114} cy={138} r={11} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
      <line x1={114} y1={138} x2={123} y2={130} stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={128} y1={RAIL_Y} x2={346} y2={RAIL_Y} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
      {/* the empty sockets */}
      {SOCKETS.map((sx, i) => <motion.g key={sx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.1, duration: 0.3 }}><circle cx={sx} cy={BALL_Y} r={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 4" /></motion.g>)}
      {/* the drip: 0..4 fall and roll to their sockets */}
      {[0, 1, 2, 3, 4].map((n, i) => (
        <motion.g key={n} initial={{ opacity: 0, x: 114, y: 112 }} animate={{ opacity: 1, x: [114, 114, SOCKETS[i]], y: [112, BALL_Y, BALL_Y - 8, BALL_Y] }}
          transition={{ delay: 0.55 + i * 0.25, duration: 0.85, ease: "linear", x: { times: [0, 0.44, 1] }, y: { times: [0, 0.32, 0.44, 0.58] }, opacity: { delay: 0.55 + i * 0.25, duration: 0.12 } }}>
          <MBall n={n} color={CYAN} />
        </motion.g>
      ))}
      {/* the gate: the 5 rolls in and is thrown back — bound excluded */}
      <motion.g initial={{ opacity: 0, x: 114, y: 112 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [114, 114, 350, 334, 338], y: [112, BALL_Y, BALL_Y, BALL_Y, BALL_Y] }}
        transition={{ delay: 2.95, duration: 1.05, ease: "linear", x: { times: [0, 0.1, 0.55, 0.78, 1] }, y: { times: [0, 0.18, 1] }, opacity: { delay: 2.95, duration: 1.05, times: [0, 0.08, 0.6, 0.82, 1] } }}>
        <MBall n={5} color={DANGER} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.55, duration: 0.35 }}>
        <line x1={358} y1={126} x2={358} y2={168} stroke={DANGER} strokeWidth={2.2} strokeDasharray="5 4" />
        <path d="M 350 140 L 366 160 M 366 140 L 350 160" stroke={DANGER} strokeWidth={2} strokeLinecap="round" fill="none" />
      </motion.g>
      <Lbl x={252} y={168} size={16} fill={DANGER}>{L.exclusive}</Lbl>
    </motion.g>
  );
}

/* ---------- step 3: as long as the condition holds ---------- */

function StepWhile({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the 3-row while program runs (the bar ON the while
          line) + the count table — lands with the exit beat (0, fresh) */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={0} lines={[
        [["while ", AMBER], ["count > 0", CYAN], [":", INK2]],
        [["    print", CYAN], ["(count)", INK2]],
        [["    count", VIOLET], [" -= ", INK2], ["1", AMBER]],
      ]} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 0.35 }}>
        <PyVarsTable x={246} y={110} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "count", value: "0", fresh: true }]} />
      </motion.g>
      {/* the count ticks 3→2→1→0 — DISCRETE swaps (never co-visible ≥ audit floor) */}
      <rect x={282} y={178} width={92} height={76} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <Lbl x={328} y={198} size={16} fill={INK2}>count</Lbl>
      {([["3", VIOLET, [1, 1, 0, 0], [0, 0.52, 0.535, 1]],
        ["2", VIOLET, [0, 0, 1, 1, 0, 0], [0, 0.535, 0.55, 0.69, 0.705, 1]],
        ["1", VIOLET, [0, 0, 1, 1, 0, 0], [0, 0.705, 0.72, 0.86, 0.875, 1]],
        ["0", DANGER, [0, 0, 1, 1], [0, 0.875, 0.89, 1]]] as const).map(([v, c, keys, times]) => (
        <motion.g key={v} initial={{ opacity: keys[0] }} animate={{ opacity: [...keys] }} transition={{ duration: 4, times: [...times], ease: "linear" }}>
          <Lbl x={328} y={232} size={20} weight={800} fill={c}>{v}</Lbl>
        </motion.g>
      ))}
      {/* the lamp — checked FIRST (two pulses), then flips danger at zero */}
      <Lbl x={80} y={246} size={16} fill={INK2}>{L.checkedFirst}</Lbl>
      <motion.g initial={{ scale: 1 }} animate={{ scale: [1, 1.18, 1, 1.18, 1] }} transition={{ delay: 0.25, duration: 0.9, times: [0, 0.25, 0.5, 0.75, 1] }} style={{ transformOrigin: "80px 302px" }}>
        <line x1={80} y1={280} x2={80} y2={262} stroke={GREEN} strokeWidth={2} />
        <circle cx={80} cy={302} r={20} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <circle cx={80} cy={302} r={9} fill={GREEN} opacity={0.8} />
      </motion.g>
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 4, times: [0, 0.86, 0.875, 1], ease: "linear" }}>
        <Lbl x={80} y={344} size={16} fill={GREEN}>{L.condLamp}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 4, times: [0, 0.875, 0.89, 1], ease: "linear" }}>
        <line x1={80} y1={280} x2={80} y2={262} stroke={DANGER} strokeWidth={2} />
        <circle cx={80} cy={302} r={20} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} />
        <circle cx={80} cy={302} r={9} fill={DANGER} opacity={0.8} />
        <Lbl x={80} y={344} size={16} fill={DANGER}>{L.condLamp}</Lbl>
      </motion.g>
      {/* the body box */}
      <rect x={158} y={272} width={214} height={64} rx={12} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
      <Lbl x={265} y={296} size={16} weight={700} fill={VIOLET}>{L.bodyRuns}</Lbl>
      <g data-dw-code="true"><Lbl x={265} y={322} size={16} fill="var(--stage-ink)">print(count) · count -= 1</Lbl></g>
      {/* the flow: lamp → body, and the return arc that draws itself */}
      <path d="M 104 302 L 148 302" stroke={GREEN} strokeWidth={2.2} />
      <path d="M 160 302 L 146 295 L 146 309 Z" fill={GREEN} />
      <motion.path d="M 265 340 C 265 396 80 396 80 336" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="6 5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.8, ease: "linear" }} />
      {/* the execution dot: three laps lamp↔body on one clock */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 1, 1, 1, 0], x: [80, 265, 80, 265, 80, 265, 80, 80], y: [302, 302, 302, 302, 302, 302, 302, 302] }}
        transition={{ delay: 0.9, duration: 3.0, times: [0, 0.06, 0.16, 0.27, 0.38, 0.49, 0.6, 1], ease: "linear", opacity: { delay: 0.9, duration: 3.0, times: [0, 0.03, 0.6, 0.97, 1] } }}>
        <circle r={10} fill={VIOLET} opacity={0.25} />
        <circle r={6} fill={VIOLET} className="dw-glow-python" />
      </motion.g>
      {[0.35, 1.2, 2.05].map((d, i) => (
        <motion.rect key={i} x={158} y={272} width={214} height={64} rx={12} fill={VIOLET}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: d, duration: 0.45, times: [0, 0.35, 1] }} />
      ))}
      {[0.55, 1.4, 2.25].map((d, i) => (
        <motion.g key={`ret-${i}`} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [230, 205, 135, 80], y: [342, 388, 388, 342] }}
          transition={{ delay: d, duration: 0.8, times: [0, 0.3, 0.7, 1], ease: "linear", opacity: { delay: d, duration: 0.8, times: [0, 0.15, 0.85, 1] } }}>
          <circle r={5} fill={AMBER} opacity={0.8} />
        </motion.g>
      ))}
      {/* the exit beat */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [80, 150, 240, 240], y: [302, 352, 400, 400] }}
        transition={{ delay: 3.7, duration: 0.9, times: [0, 0.3, 0.85, 1], ease: "linear", opacity: { delay: 3.7, duration: 0.9, times: [0, 0.1, 0.8, 1] } }}>
        <circle r={10} fill={DANGER} opacity={0.25} />
        <circle r={6} fill={DANGER} />
      </motion.g>
      <MCard>
        <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={DANGER}>{L.exitLoop}</Lbl>
        <g data-dw-code="true"><Lbl x={36} y={512} size={16} anchor="start" fill="var(--stage-ink)"><tspan fill={VIOLET}>count: 3 → 2 → 1 → </tspan><tspan fill={DANGER}>0</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}
