"use client";

/* ============================================================
   Py-loops scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680, rendered ≈ 358 px): title, a ≤3-line
   hint lane, the step's code band + geometry in y 110..430, a
   full-width card at y 446..636 carrying the step's readout —
   the §8 teaching structure stacked (code line = data-dw-code
   LTR island up top; card = the variables-table / printed-
   output home: current-item binding, count ticks, print rows).
   Nothing under 16 u (≈ 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the desktop
   steps re-stacked at phone coordinates; the SAME typed labels
   (PyLoopsLabels) and texts module (WORDS, T1, X2) ride through,
   Arabic data values (تمر…) as authored. One importer:
   py-loops-scene.tsx (useNarrowViewport(640), the SSR-safe D4l
   pattern — server and first client render stay desktop).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyLoopsLabels } from "./py-loops-labels";
import { WORDS, PY_LOOPS_SCENE_T1, PY_LOOPS_SCENE_X2 } from "./py-loops-scene-texts";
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

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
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
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a code row band: full width, LTR island under data-dw-code (Q3.5) — tokens ride ONE anchor-middle Lbl as tspans, so natural flow never overlaps (the desktop CodeRow pattern at 16 u) */
function MCode({ y = 118, children }: { y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={y} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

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
  return (
    <Scene title={L.title} dwg="DWG PY-05 · LOOPS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFor labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepRange labels={L} /> : null}
      {step === 2 ? <StepWhile labels={L} /> : null}
      {step === 3 ? <StepLevers labels={L} /> : null}
      {step === 4 ? <StepElse labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: walking bead by bead (stepT-driven) ---------- */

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
      <MCode>
        <Lbl x={195} y={146} size={16} fill="var(--stage-ink)"><tspan fill={AMBER} fontWeight={700}>for </tspan><tspan fill={VIOLET} fontWeight={700}>item</tspan><tspan fill={AMBER} fontWeight={700}> in </tspan><tspan fill={CYAN} fontWeight={700}>basket</tspan><tspan fill={INK2}>:</tspan></Lbl>
      </MCode>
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

/* ---------- step 2: the number factory ---------- */

const SOCKETS = [166, 213, 260, 307, 354];

function StepRange({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <MCode>
        <Lbl x={195} y={146} size={16} weight={700} fill={CYAN}>range(5)</Lbl>
      </MCode>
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
        <g data-dw-code="true">
          <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>range(5)</Lbl>
        </g>
        {wrapLines(L.rangeYields).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={512 + i * 26} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: as long as the condition holds ---------- */

function StepWhile({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      <MCode>
        <Lbl x={195} y={146} size={16} fill="var(--stage-ink)"><tspan fill={AMBER} fontWeight={700}>while </tspan><tspan fill={CYAN} fontWeight={700}>count &gt; 0</tspan><tspan fill={INK2}>:</tspan></Lbl>
      </MCode>
      {/* the count card ticks 3 → 2 → 1 → 0 on one clock */}
      <rect x={282} y={178} width={92} height={76} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <Lbl x={328} y={198} size={16} fill={INK2}>count</Lbl>
      {([["3", VIOLET, [1, 1, 0, 0], [0, 0.52, 0.54, 1]], ["2", VIOLET, [0, 0, 1, 0], [0, 0.52, 0.54, 1]], ["1", VIOLET, [0, 0, 1, 0], [0, 0.69, 0.71, 1]], ["0", DANGER, [0, 0, 1], [0, 0.86, 0.88]]] as const).map(([v, c, keys, times]) => (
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
      <Lbl x={80} y={344} size={16} fill={GREEN}>{L.condLamp}</Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 4, times: [0, 0.86, 0.88, 1], ease: "linear" }}>
        <line x1={80} y1={280} x2={80} y2={262} stroke={DANGER} strokeWidth={2} />
        <circle cx={80} cy={302} r={20} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} />
        <circle cx={80} cy={302} r={9} fill={DANGER} opacity={0.8} />
      </motion.g>
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 4, times: [0, 0.86, 0.88, 1], ease: "linear" }}>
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

/* ---------- step 4: the two control levers ---------- */

function StepLevers({ labels: L }: { labels: PyLoopsLabels }) {
  const track = ["a", "b", "c", "d", "e"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the continue chip above the leap arc it names */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <Chip x={175} y={130} label={L.continueChip} color={AMBER} fontSize={16} h={28} />
      </motion.g>
      <rect x={20} y={150} width={350} height={112} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      <line x1={40} y1={212} x2={350} y2={212} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
      {track.map((t, i) => (
        <g key={t} opacity={i === 4 ? 0.55 : 1}>
          <circle cx={55 + i * 60} cy={212} r={16} fill={i === 2 ? AMBER : "var(--card)"} opacity={i === 2 ? 0.15 : 1} />
          <circle cx={55 + i * 60} cy={212} r={16} fill="none" stroke={i === 2 ? AMBER : "var(--ink-3)"} strokeWidth={1.8} strokeDasharray={i === 4 ? "4 4" : undefined} />
          <Lbl x={55 + i * 60} y={213} size={16} weight={700} fill={i === 4 ? "var(--ink-3)" : "var(--stage-ink)"}>{t}</Lbl>
        </g>
      ))}
      {/* the continue leap arc draws over c */}
      <motion.path d="M 122 192 C 158 148 192 148 228 192" fill="none" stroke={AMBER} strokeWidth={2.4} strokeDasharray="6 4" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.7, ease: "linear" }} />
      {/* the break chip + the wall that shakes on impact */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <Chip x={261} y={158} label={L.breakChip} color={DANGER} fontSize={16} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, ...EASE }} style={{ transformOrigin: "261px 212px" }}>
        <motion.g initial={{ x: 0 }} animate={{ x: [0, 3, -3, 2, 0] }} transition={{ delay: 1.9, duration: 0.3, times: [0, 0.25, 0.5, 0.75, 1] }}>
          <rect x={253} y={178} width={16} height={64} rx={4} fill="var(--panel)" stroke={DANGER} strokeWidth={2.2} />
          {[188, 204, 220].map((ry) => <line key={ry} x1={257} y1={ry} x2={265} y2={ry} stroke={DANGER} strokeWidth={1.6} />)}
        </motion.g>
      </motion.g>
      {/* the runner: a→b, LEAPS c, slams the wall at d, stops — e is never reached */}
      <g transform="translate(0 212)">
        <motion.g initial={{ opacity: 0, x: 36 }} animate={{ opacity: [0, 1, 1, 1], x: [36, 55, 115, 175, 235, 238, 222], y: [0, 0, 0, -28, 0, 0, 0] }}
          transition={{ delay: 0.5, duration: 2.4, times: [0, 0.08, 0.28, 0.5, 0.68, 0.8, 1], ease: "linear", opacity: { delay: 0.5, duration: 0.25 } }}>
          <circle r={9} fill={VIOLET} className="dw-glow-python" />
          <circle r={15} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0.5} />
        </motion.g>
      </g>
      {/* the output lane: kept / skipped / break / never reached */}
      <MCard>
        {[
          { t: "a", s: L.kept, c: GREEN, d: 0.9 },
          { t: "c", s: L.skipped, c: AMBER, d: 1.5 },
          { t: "d", s: L.breakChip, c: DANGER, d: 2.3 },
          { t: "e", s: L.neverReached, c: "var(--ink-3)", d: 2.7 },
        ].map((r, i) => (
          <motion.g key={r.t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: r.d, ...EASE }}>
            <g data-dw-code="true"><Lbl x={36} y={478 + i * 32} size={16} anchor="start" fill={i === 3 ? "var(--ink-3)" : INK2}>{r.t}</Lbl></g>
            <Lbl x={354} y={478 + i * 32} size={16} anchor="end" fill={r.c}>{r.s}</Lbl>
          </motion.g>
        ))}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the safe-failure branch ---------- */

function StepElse({ labels: L }: { labels: PyLoopsLabels }) {
  const items = PY_LOOPS_SCENE_T1;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <MCode>
        <Lbl x={195} y={146} size={16} fill="var(--stage-ink)"><tspan fill={AMBER} fontWeight={700}>for </tspan><tspan fill={VIOLET} fontWeight={700}>item</tspan><tspan fill={AMBER} fontWeight={700}> in </tspan><tspan fill={CYAN} fontWeight={700}>box</tspan><tspan fill={VIOLET} fontWeight={700}> …</tspan></Lbl>
      </MCode>
      <MCode y={172}>
        <Lbl x={195} y={200} size={16} fill="var(--stage-ink)"><tspan fill={AMBER}>else</tspan><tspan fill={INK2}>: </tspan><tspan fill={CYAN}>print(</tspan><tspan fill={GREEN}><CodeTspan text={PY_LOOPS_SCENE_X2} /></tspan><tspan fill={CYAN}>)</tspan></Lbl>
      </MCode>
      {/* the else line glows when the hunt ends without break */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.5 }}>
        <rect x={16} y={172} width={358} height={48} rx={10} fill={GREEN} opacity={0.12} />
        <rect x={16} y={172} width={358} height={48} rx={10} fill="none" stroke={GREEN} strokeWidth={1.3} opacity={0.55} />
      </motion.g>
      {/* the inspected items — each gets its Cross stamp in sequence */}
      {items.map((it, i) => (
        <motion.g key={it} initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...EASE, delay: 0.4 + i * 0.15 }} style={{ transformOrigin: `${51 + i * 88}px 308px` }}>
          <rect x={13 + i * 88} y={280} width={76} height={56} rx={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <Lbl x={51 + i * 88} y={308} size={16} fill={INK2}>{it}</Lbl>
        </motion.g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <motion.g key={`x-${i}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 + i * 0.38, duration: 0.3, ...EASE }} style={{ transformOrigin: `${69 + i * 88}px 292px` }}>
          <Cross x={69 + i * 88} y={292} size={16} />
        </motion.g>
      ))}
      {/* the magnifier hunts along the lane below the cells */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [51, 139, 227, 315], y: [372, 372, 372, 372] }}
        transition={{ delay: 0.7, duration: 1.7, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.7, duration: 1.7, times: [0, 0.1, 0.9, 1] } }}>
        <circle r={24} fill={ACC} opacity={0.08} />
        <circle r={24} fill="none" stroke={ACC} strokeWidth={2.2} />
        <line x1={17} y1={17} x2={30} y2={30} stroke={ACC} strokeWidth={2.6} strokeLinecap="round" />
      </motion.g>
      <MCard>
        {/* the verdict: noBreak → else runs, then the else body's printed output */}
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.2, ...EASE }}>
          <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={AMBER}>{L.noBreak}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.45, duration: 0.3 }}>
          <line x1={163} y1={478} x2={197} y2={478} stroke={GREEN} strokeWidth={2} strokeLinecap="round" />
          <polygon points="209 478 195 471 195 485" fill={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.6, ...EASE }}>
          <Lbl x={221} y={478} size={16} weight={700} anchor="start" fill={GREEN}>{L.elseRuns}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.9, duration: 0.3, ...EASE }} style={{ transformOrigin: "330px 478px" }}>
          <Check x={330} y={478} size={18} color={GREEN} />
        </motion.g>
        <g data-dw-code="true"><Lbl x={36} y={516} size={16} anchor="start" fill="var(--stage-ink)"><tspan fill={GREEN}>print(</tspan><tspan fill={GREEN}><CodeTspan text={PY_LOOPS_SCENE_X2} /></tspan><tspan fill={GREEN}>)</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}
