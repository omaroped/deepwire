"use client";

/* ============================================================
   Py-lists scene — MOBILE composition (D14-py phone lane).
   Below 640 px the 960×540 stage scaled the labels to ~4.6 px —
   the P1 reject; authored AT the phone width instead: Scene
   390×680 (rendered ≈ 358 px) = title, a ≤3-line hint lane
   (wrap 40 chars), the step's geometry in y 110..430, a
   full-width note/readout card y 446..636, and nothing under
   16 u (≈ 14.7 px @390 / 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the five
   desktop steps re-stacked, animations at phone coords; the
   SAME typed labels ride through (PyListsLabels) + the Arabic
   item strings by reference from py-lists-scene-texts. Index
   badges stamp at 16 u (the desktop kit cells/tags render 14 u
   — under the phone floor, so the shelf glyphs are phone-local);
   code lines stay LTR islands under data-dw-code (Q3.5 — the
   fruits row keeps its CodeTspan islands exactly like desktop,
   so ", " between two RTL runs cannot flip the list order,
   UAX#9 N1); the slice window still glides + gates on stepT;
   no interactive step on desktop → no touch targets. One
   importer: py-lists-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server + first client render stay desktop).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import { Pop, Fade, QueryFlight, DrawPath, Rotor, ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01 } from "./py-lists-kit";
import type { PyListsLabels } from "./py-lists-labels";
import { FRUITS, PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5, PY_LISTS_SCENE_T6, PY_LISTS_SCENE_T9, PY_LISTS_SCENE_T10, PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12, PY_LISTS_SCENE_T13, PY_LISTS_SCENE_X7, PY_LISTS_SCENE_X8 } from "./py-lists-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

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
  return (<>
    {lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}
  </>);
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

function MNote({ title, text, color = ACC }: { title: string; text: string; color?: string }) {
  const lines = wrapLines(text).slice(0, 3);
  return (<>
    <Lbl x={195} y={478} size={16} weight={700} fill={color}>{title}</Lbl>
    {lines.map((ln, i) => (<Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>))}
  </>);
}

/* a code row band: full width, LTR island under data-dw-code */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* phone-local shelf cell — 16 u label (the kit Cell renders 14 u) */
function ShelfCell({ x, y, label, hot = false, w = 86, h = 56 }: { x: number; y: number; label?: string; hot?: boolean; w?: number; h?: number }) {
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
    {label ? <Lbl x={x + w / 2} y={y + h / 2 + 1} size={16} weight={hot ? 800 : 600} fill={hot ? ACC : "var(--ink-2)"}>{label}</Lbl> : null}
  </g>);
}

/* dashed copy cell — the slice ghost (16 u label) */
function GhostBox({ x, y, label, w = 76, h = 40 }: { x: number; y: number; label: string; w?: number; h?: number }) {
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" opacity={0.9} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4" />
    <Lbl x={x + w / 2} y={y + h / 2 + 1} size={16} weight={600} fill="var(--ink-2)">{label}</Lbl>
  </g>);
}

/* conveyor bead (16 u digit) */
function Bead({ x, y, n, color }: { x: number; y: number; n: number; color: string }) {
  return (<g>
    <circle cx={x} cy={y} r={17} fill="var(--card)" stroke={color} strokeWidth={1.8} />
    <Lbl x={x} y={y + 0.5} size={16} weight={700} fill={color}>{n}</Lbl>
  </g>);
}

export function PyListsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyListsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-07 · LISTS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepShelf labels={L} /> : null}
      {step === 1 ? <StepAddressing labels={L} /> : null}
      {step === 2 ? <StepGrowShrink labels={L} /> : null}
      {step === 3 ? <StepSlice labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the shelf assembles, numbered from zero ---------- */

function StepShelf({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* Q3.5 data-dw-code: Python source reads LTR; each Arabic literal is
          a CodeTspan LTR island (UAX#9 N1 guard) — same structure as desktop */}
      <MCode>
        <text x={36} y={144} className="svg-lbl" fontSize={16} textAnchor="start" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>fruits</tspan>
          <tspan fill={INK2}> = [</tspan>
          <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T1} />, <CodeTspan text={PY_LISTS_SCENE_T2} />, <CodeTspan text={PY_LISTS_SCENE_T3} /></tspan>
          <tspan fill={INK2}>]</tspan>
        </text>
      </MCode>
      {/* the cells slide in left-to-right (stagger 0.25 law) */}
      {FRUITS.map((it, i) => (
        <motion.g key={it} initial={{ opacity: 0, x: 42 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <ShelfCell x={57 + i * 96} y={228} label={it} />
        </motion.g>
      ))}
      {/* index badges stamp in at 16 u */}
      {[0, 1, 2].map((i) => (
        <Pop key={i} x={100 + i * 96} y={314} delay={1.15 + i * 0.25}><Lbl x={100 + i * 96} y={314} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
      ))}
      {/* the zero-origin bracket draws itself under the badges */}
      <DrawPath d="M 57 338 H 335" color={CYAN} delay={1.75} dur={0.6} />
      <Pop x={46} y={362} delay={2.3}><Lbl x={46} y={362} size={16} weight={700} fill={CYAN}>0</Lbl></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.indexFromZero}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={516} size={17} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>len</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>fruits</tspan><tspan fill={INK2}>) → </tspan><tspan fill={CYAN}>3</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: direct & negative addressing ---------- */

function StepAddressing({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* the two query chips + their captions */}
      <Fade delay={0.2}>
        <Chip x={110} y={146} label="fruits[0]" color={CYAN} fontSize={16} h={28} />
        <Lbl x={110} y={176} size={16} fill={CYAN}>{L.directJump}</Lbl>
      </Fade>
      <Fade delay={0.35}>
        <Chip x={290} y={146} label="fruits[-1]" color={AMBER} fontSize={16} h={28} />
        <Lbl x={290} y={176} size={16} fill={AMBER}>{L.reverseJump}</Lbl>
      </Fade>
      {/* the shelf with dual numbering: 0,1,2 above / -3,-2,-1 below */}
      <Fade delay={0.25} y={14}>
        {FRUITS.map((it, i) => (<ShelfCell key={it} x={57 + i * 96} y={222} label={it} />))}
        {[0, 1, 2].map((i) => (
          <Pop key={`p${i}`} x={100 + i * 96} y={204} delay={0.6 + i * 0.25}><Lbl x={100 + i * 96} y={204} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
        ))}
        {[-3, -2, -1].map((v, i) => (
          <Pop key={`n${i}`} x={100 + i * 96} y={308} delay={0.9 + i * 0.25}><Lbl x={100 + i * 96} y={308} size={16} weight={700} fill={AMBER}>{v}</Lbl></Pop>
        ))}
      </Fade>
      {/* jump 1: the [0] query dot flies straight into cell 0 */}
      <QueryFlight color={CYAN} xs={[110, 95, 95, 95]} ys={[152, 238, 244, 244]} times={[0, 0.5, 0.9, 1]} opKeys={[0, 1, 1, 0]} delay={1.2} dur={0.9} flashX={57} flashY={222} flashDelay={1.5} />
      <Pop x={100} y={348} delay={2.05}><Lbl x={100} y={348} size={16} weight={800} fill={CYAN}>{PY_LISTS_SCENE_T1}</Lbl></Pop>
      {/* jump 2: the [-1] dot hops backward cell by cell to the far end */}
      <QueryFlight color={AMBER} xs={[340, 316, 292, 292, 292]} ys={[340, 314, 288, 282, 282]} times={[0, 0.3, 0.62, 0.88, 1]} opKeys={[0, 1, 1, 1, 0]} delay={1.9} dur={1.2} flashX={249} flashY={222} flashDelay={2.5} />
      <Pop x={292} y={348} delay={3.0}><Lbl x={292} y={348} size={16} weight={800} fill={AMBER}>{PY_LISTS_SCENE_T5}</Lbl></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.positiveIndex}</Lbl>
        <Lbl x={195} y={546} size={16} weight={700} fill={AMBER}>{L.negativeIndex}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={INK2}>[0] → </tspan><tspan fill={GREEN}>{PY_LISTS_SCENE_T4}</tspan>
          </Lbl>
          <Lbl x={195} y={580} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={INK2}>[-1] → </tspan><tspan fill={GREEN}>{PY_LISTS_SCENE_T5}</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: growing & shrinking in place ---------- */

function StepGrowShrink({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      <Fade delay={0.85}>
        <Chip x={195} y={170} label={`${L.appendChip}${PY_LISTS_SCENE_T11}`} color={GREEN} fontSize={16} h={28} />
      </Fade>
      <motion.path d="M 262 180 L 348 242" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
      {/* ONE shelf row, four slots — the shelf itself never moves */}
      <Fade delay={0.25}>
        {FRUITS.map((it, i) => (<ShelfCell key={it} x={63 + i * 76} y={246} w={68} h={40} label={it} />))}
      </Fade>
      {/* len swaps: DISCRETE — the outgoing count reaches 0 before the next rises */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.25, duration: 1.4, times: [0, 0.15, 0.9, 1] }}>
        <Lbl x={54} y={266} size={16} weight={700} fill={INK2} anchor="end">len 3</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 1.75, duration: 1.15, times: [0, 0.09, 0.85, 1] }}>
        <Lbl x={54} y={266} size={16} weight={800} fill={GREEN} anchor="end">len 4</Lbl>
      </motion.g>
      <Pop x={54} y={266} delay={3.0}><Lbl x={54} y={266} size={16} weight={800} fill={AMBER} anchor="end">len 3</Lbl></Pop>
      {/* the empty dock slot fades as the append cell slides in */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 1.5, times: [0, 0.77, 1] }}>
        <rect x={291} y={246} width={68} height={40} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.6} />
      </motion.g>
      {/* append: the new cell slides in and docks hot */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: [0, 1, 1, 0], x: [40, 0, 0, 0] }}
        transition={{ delay: 1.2, duration: 1.3, times: [0, 0.15, 0.8, 1] }}>
        <ShelfCell x={291} y={246} w={68} h={40} label={PY_LISTS_SCENE_T12} hot />
      </motion.g>
      {/* pop: the last cell lifts out and fades — the shelf stays put */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 14, 28], y: [0, 0, -30, -60] }}
        transition={{ delay: 2.55, duration: 1.3, times: [0, 0.08, 0.5, 1] }}>
        <ShelfCell x={291} y={246} w={68} h={40} label={PY_LISTS_SCENE_T12} />
      </motion.g>
      <Fade delay={1.6}>
        <Chip x={195} y={334} label={`${L.popChip}${PY_LISTS_SCENE_T13}`} color={AMBER} fontSize={16} h={28} />
      </Fade>
      <MCard><MNote title={L.inPlace} text={L.originalStays} /></MCard>
    </motion.g>
  );
}

/* ---------- step 4: a slice with an excluded bound (stepT-driven) ---------- */

/* pure functions of stepT — every frame a deterministic scrub */
const sliceWin = (u: number) => ({ x: 51 + clamp01(u / 0.45) * 84, w: 84 + clamp01((u - 0.45) / 0.25) * 84 });

function StepSlice({ labels: L, stepT }: { labels: PyListsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const win = sliceWin(u);
  const gateL = clamp01((u - 0.5) / 0.15);
  const gateR = clamp01((u - 0.72) / 0.12);
  const ghosts = clamp01((u - 0.58) / 0.16);
  const connectors = clamp01((u - 0.62) / 0.2);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* code + verdict — Q3.5 data-dw-code */}
      <MCode>
        <text x={36} y={144} className="svg-lbl" fontSize={16} textAnchor="start" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>fruits</tspan>
          <tspan fill={CYAN}>[1:3]</tspan>
          <tspan fill={INK2}> = [</tspan>
          <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T9} />, <CodeTspan text={PY_LISTS_SCENE_T10} /></tspan>
          <tspan fill={INK2}>]</tspan>
        </text>
      </MCode>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.25 }} style={{ transformOrigin: "352px 144px" }}>
        <Check x={352} y={144} size={18} color={GREEN} />
      </motion.g>
      {/* ghost copies rise to the newborn shelf */}
      <g opacity={ghosts}>
        <GhostBox x={139} y={182} label={PY_LISTS_SCENE_T9} />
        <GhostBox x={223} y={182} label={PY_LISTS_SCENE_T10} />
      </g>
      <Lbl x={177} y={242} size={16} weight={700} fill={GREEN} opacity={clamp01((u - 0.82) / 0.1)}>0</Lbl>
      <Lbl x={261} y={242} size={16} weight={700} fill={GREEN} opacity={clamp01((u - 0.9) / 0.1)}>1</Lbl>
      <motion.path d="M 170 262 C 152 246 158 234 176 224" fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      <motion.path d="M 260 262 C 278 246 272 234 262 224" fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      {/* the shelf — cells flash hot as the window passes over them */}
      {PY_LISTS_SCENE_T6.map((it, i) => {
        const a = 51 + i * 84;
        const hot = win.x < a + 76 && win.x + win.w > a && u < 0.9;
        return <ShelfCell key={it} x={a} y={264} w={76} h={48} label={it} hot={hot} />;
      })}
      {/* the gliding selection window */}
      <rect x={win.x} y={258} width={win.w} height={60} rx={10} fill={GREEN} opacity={0.12} />
      <rect x={win.x} y={258} width={win.w} height={60} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} opacity={0.9} />
      {/* index badges — the kept ones go green */}
      {PY_LISTS_SCENE_T6.map((_, i) => (
        <Pop key={`t${i}`} x={89 + i * 84} y={344} delay={0.35 + i * 0.15}><Lbl x={89 + i * 84} y={344} size={16} weight={700} fill={i === 1 || i === 2 ? GREEN : INK3}>{i}</Lbl></Pop>
      ))}
      {/* the included left gate draws itself; the right gate stays EXCLUDED */}
      <motion.path d="M 131 246 V 330" fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: gateL }} transition={{ duration: 0 }} />
      <g opacity={gateR}>
        <line x1={299} y1={246} x2={299} y2={330} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 4" />
        <Cross x={341} y={246} size={18} />
        <Lbl x={341} y={276} size={16} fill={DANGER}>{L.excluded}</Lbl>
      </g>
      <Lbl x={131} y={384} size={16} fill={GREEN} opacity={gateL}>{PY_LISTS_SCENE_X7}</Lbl>
      <Lbl x={299} y={384} size={16} fill={DANGER} opacity={gateR}>{PY_LISTS_SCENE_X8}</Lbl>
      <Fade delay={0.4}><Chip x={195} y={416} label={L.sliceSyntax} color={GREEN} fontSize={16} h={28} /></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.sliceSyntax}</Lbl>
        <Lbl x={195} y={514} size={16} fill={DANGER}>{L.excluded}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: a list born in one line ---------- */

function StepComprehension({ labels: L }: { labels: PyListsLabels }) {
  const SRC = [75, 195, 315];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the code + its sweeping glow — Q3.5 data-dw-code */}
      <MCode>
        <text x={36} y={144} className="svg-lbl" fontSize={16} textAnchor="start" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>squares</tspan>
          <tspan fill={INK2}> = [</tspan>
          <tspan fill={CYAN}>n**2</tspan>
          <tspan fill={AMBER}> for</tspan><tspan fill={VIOLET}> n</tspan>
          <tspan fill={AMBER}> in</tspan><tspan fill={CYAN}> (1, 2, 3)</tspan>
          <tspan fill={INK2}>]</tspan>
        </text>
        <motion.rect x={22} y={122} width={64} height={38} rx={8} fill={ACC}
          initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.14, 0.1], x: [0, 145, 286] }}
          transition={{ delay: 0.5, duration: 2.2, times: [0, 0.5, 1], ease: "linear" }} />
      </MCode>
      {/* source beads — each fades OUT the moment its ride copy takes over (discrete) */}
      {SRC.map((sx, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ delay: 0.5 + i * 0.2, duration: 0.65 + i * 0.3, times: [0, 0.15, 0.75, 1] }}>
          <Bead x={sx} y={240} n={i + 1} color={CYAN} />
        </motion.g>
      ))}
      {/* the machine + its spinning rotor */}
      <Fade delay={0.9}>
        <rect x={155} y={292} width={80} height={64} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 1.2, duration: 2, ease: "linear", repeat: Infinity }} style={{ transformOrigin: "195px 314px" }}>
          <Rotor x={195} y={314} spin={0} r={8} />
        </motion.g>
        <Lbl x={195} y={344} size={16} weight={800} fill={ACC}>n**2</Lbl>
      </Fade>
      {/* the ride-in: each bead travels into the machine mouth */}
      {[0, 1, 2].map((i) => (
        <motion.g key={`ride-${i}`} initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: [SRC[i], (SRC[i] + 195) / 2, 195, 195], y: [240, 264, 288, 302] }}
          transition={{ delay: 1.15 + i * 0.5, duration: 0.85, times: [0, 0.15, 0.85, 1], ease: "linear" }}>
          <circle cx={0} cy={0} r={17} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={0} y={0.5} size={16} weight={700} fill={CYAN}>{i + 1}</Lbl>
        </motion.g>
      ))}
      {/* machine flash per arrival */}
      {[0, 1, 2].map((i) => (
        <motion.rect key={`flash-${i}`} x={155} y={292} width={80} height={64} rx={12} fill={ACC}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0] }} transition={{ delay: 1.9 + i * 0.5, duration: 0.5, times: [0, 0.35, 1] }} />
      ))}
      {/* flow + the result shelf */}
      <path d="M 195 360 L 195 376" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.6} />
      {["1", "4", "9"].map((v, i) => (
        <g key={v}>
          <rect x={91 + i * 72} y={382} width={64} height={40} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
          <Pop x={123 + i * 72} y={402} delay={2.0 + i * 0.5}><Lbl x={123 + i * 72} y={402} size={16} weight={800} fill={GREEN}>{v}</Lbl></Pop>
        </g>
      ))}
      <MCard>
        <MNote title={L.comprehension} text={L.bornInOneLine} />
        <g data-dw-code="true">
          <Lbl x={195} y={548} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan><tspan fill={INK2}> → </tspan><tspan fill={GREEN}>[1, 4, 9]</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}
