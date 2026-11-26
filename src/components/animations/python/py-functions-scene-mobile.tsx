"use client";

/* ============================================================
   Py-functions scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject (py-functions' worst
   node: the docFace line «واجهة الدالة أمام العالم» at ~4.3 u).
   Authored AT the phone width (viewBox 390×680, rendered
   ≈ 358 px): title, a ≤3-line hint lane, the step's machine
   story in the y 110..430 band, and a full-width note/readout
   card at y 446..636. Nothing under 16 u (≈ 14.7 px @390 /
   13.5 px @360 — ≥ 12 px at BOTH widths). Same truth, zero
   copied data (TEAM §12): the desktop steps re-stacked, the
   SAME typed labels ride through (PyFunctionsLabels) + the
   verbatim Arabic code constants (py-functions-scene-texts);
   code lines stay LTR islands under data-dw-code (Q3.5).
   The 5 desktop beats: def builds the named machine IDLE →
   the call flies the argument chip into the funnel and a
   fresh frame pops open → return throws the result ribbon
   to the call-site dock (stepT-driven) → a default fills the
   missing-argument gap and locals die with the frame → the
   docstring + the help() lens. Importer:
   py-functions-scene.tsx (useNarrowViewport(640), the SSR-safe
   D4l pattern — server and first client render stay desktop).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFunctionsLabels } from "./py-functions-labels";
import { PY_FUNCTIONS_SCENE_X1, PY_FUNCTIONS_SCENE_T2, PY_FUNCTIONS_SCENE_X4, PY_FUNCTIONS_SCENE_X5, PY_FUNCTIONS_SCENE_X6, PY_FUNCTIONS_SCENE_X7 } from "./py-functions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, Fade, Pop, CodeText, Gear, funnelD, routeAt, arrowHead, clamp01 } from "./py-functions-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";

/* trimmed views of the verbatim Arabic code constants (rendering hygiene) */
const RESULT = PY_FUNCTIONS_SCENE_X5.trim();
const DOC = PY_FUNCTIONS_SCENE_X6.trim();
const PRINT_LN = PY_FUNCTIONS_SCENE_X4.trim();

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

/* note-card foot row y: below the wrapped prose lines */
const noteFootY = (text: string): number => 508 + wrapLines(text).slice(0, 3).length * 24;

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [57, 79, 101] : lines.length === 2 ? [58, 80] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

function MNote({ title, text, color = ACC, foot }: { title: string; text: string; color?: string; foot?: React.ReactNode }) {
  const lines = wrapLines(text).slice(0, 3);
  return (
    <>
      <Lbl x={195} y={478} size={16} weight={700} fill={color}>{title}</Lbl>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
      ))}
      {foot ? <g>{foot}</g> : null}
    </>
  );
}

function MCode({ h = 48, children }: { h?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={h} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* the name plate — phone-scale stamp (16 u law) */
function MPlate({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 70} y={y - 15} width={140} height={30} rx={9} fill={ACC} />
      <Lbl x={x} y={y + 1} size={16} weight={800} fill="var(--card)">{label}</Lbl>
    </g>
  );
}

/* the full machine, phone-scale: chassis + funnel + slot + gear + plate */
function MMachine({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      <path d={funnelD(x, y, w)} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      <rect x={x + w / 2 - 4} y={y - 14} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
      <Gear x={x - 60} y={y} />
      <MPlate x={x} y={y - h / 2} label={label} />
    </g>
  );
}

export function PyFunctionsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyFunctionsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-06 · FUNCTIONS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepDef labels={L} /> : null}
      {step === 1 ? <StepCall labels={L} /> : null}
      {step === 2 ? <StepReturn labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepScope labels={L} /> : null}
      {step === 4 ? <StepDoc labels={L} /> : null}
    </Scene>
  );
}


function StepDef({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <MCode>
        <CodeText x={195} y={146} size={16} anchor="middle">
          <tspan fill={AMBER}>def</tspan><tspan fill={CYAN}> greet</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>name</tspan><tspan fill={INK2}>):</tspan>
        </CodeText>
      </MCode>
      {/* the chassis draws itself, piece by piece (pathLength) */}
      <motion.rect x={70} y={240} width={250} height={140} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.85, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 1.35, duration: 0.35 } }} />
      <motion.path d={funnelD(195, 310, 250)} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.55, duration: 0.45, ease: "linear" }, fillOpacity: { delay: 1.8, duration: 0.3 } }} />
      <motion.rect x={316} y={296} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.8, duration: 0.35, ease: "linear" }, fillOpacity: { delay: 2.0, duration: 0.25 } }} />
      <Fade delay={2.05}><Gear x={135} y={310} /></Fade>
      {/* the name plate stamps */}
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.3, ...EASE }} style={{ transformOrigin: "195px 240px" }}>
        <MPlate x={195} y={240} label={L.machineName} />
      </motion.g>
      <Pop x={195} y={405} delay={2.6}>
        <Chip x={195} y={405} label={L.param} color={VIOLET} fontSize={16} h={28} />
      </Pop>
      {/* IDLE — only a dust shimmer crosses the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.9, 0], x: [100, 160, 225, 285], y: [352, 340, 356, 346] }}
        transition={{ delay: 2.9, duration: 1.5, times: [0, 0.35, 0.7, 1], ease: "linear" }}>
        <circle r={2.6} fill="var(--ink-3)" />
        <circle cx={10} cy={-7} r={1.8} fill="var(--ink-3)" opacity={0.7} />
      </motion.g>
      <MCard>
        <MNote title={L.defBadge} text={L.idleCaption} />
      </MCard>
    </motion.g>
  );
}


function StepCall({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <MCode>
        <CodeText x={195} y={146} size={16} anchor="middle">
          <tspan fill={CYAN}>greet</tspan><tspan fill={INK2}>(</tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan><tspan fill={INK2}>)</tspan>
        </CodeText>
      </MCode>
      <Fade delay={0.4} y={14}>
        <MMachine x={195} y={305} w={250} h={130} label={L.machineName} />
      </Fade>
      {/* the argument chip rides into the funnel (linear + times) */}
      <motion.g initial={{ opacity: 0, x: 219, y: 146 }}
        animate={{ opacity: [0, 1, 1, 0], x: [219, 160, 105, 70], y: [146, 225, 275, 305] }}
        transition={{ delay: 0.75, duration: 1.15, times: [0, 0.4, 0.75, 1], ease: "linear", opacity: { delay: 0.75, duration: 1.15, times: [0, 0.06, 0.9, 1] } }}>
        <Chip x={0} y={0} label={PY_FUNCTIONS_SCENE_T2} color={GREEN} fontSize={16} h={28} lift />
      </motion.g>
      {/* the call arrow draws itself into the funnel */}
      <motion.path d="M 219 154 C 185 205 130 260 78 295" fill="none" stroke={GREEN} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.55, ease: "linear" }} />
      <Pop x={78} y={295} delay={1.72}>{arrowHead(78, 295, 135, GREEN)}</Pop>
      {/* the machine flashes as the call lands */}
      <motion.rect x={70} y={240} width={250} height={130} rx={14} fill={ACC}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.4, 1] }} />
      {/* a fresh stack frame pops open under the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={195} y={407} r={48} color={VIOLET} pulse={false} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, ...EASE }} style={{ transformOrigin: "195px 407px" }}>
        <rect x={70} y={378} width={250} height={58} rx={10} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={195} y={396} size={16} fill={VIOLET}>{L.frame}</Lbl>
        <CodeText x={195} y={420} size={16} anchor="middle">
          <tspan fill={VIOLET}>name</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan>
        </CodeText>
      </motion.g>
      <Pop x={330} y={226} delay={2.9}><Check x={330} y={226} size={18} color={GREEN} /></Pop>
      <MCard>
        <MNote title={L.frame} color={VIOLET} text={L.frameOpens} />
        <CodeText x={195} y={532} size={16} anchor="middle">
          <tspan fill={VIOLET}>name</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan>
        </CodeText>
        <Lbl x={195} y={556} size={16} fill={INK2}>{L.argument}{L.flowArrow}{L.param}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: return ends execution (stepT drives the ribbon) ---------- */

const RIBBON_ROUTE: Array<[number, number]> = [[272, 350], [292, 318], [296, 284], [295, 256]];

function StepReturn({ labels: L, stepT }: { labels: PyFunctionsLabels; stepT: number }) {
  const s = clamp01(stepT);
  const u = clamp01((s - 0.08) / 0.26);
  const pos = routeAt(RIBBON_ROUTE, u);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* the body: return — then a line that is never reached */}
      <MCode h={84}>
        <rect x={24} y={128} width={342} height={28} rx={6} fill={GREEN} opacity={clamp01((s - 0.04) / 0.05) * 0.13} />
        <CodeText x={195} y={142} size={16} anchor="middle">
          <tspan fill={AMBER}>return</tspan><tspan fill={CYAN}> greeting</tspan>
        </CodeText>
        <g opacity={1 - 0.65 * clamp01((s - 0.32) / 0.04)}>
          <CodeText x={195} y={180} size={16} anchor="middle" fill={INK2}><CodeTspan text={PRINT_LN} /></CodeText>
        </g>
      </MCode>
      {/* the call-site dock, waiting for the result */}
      <Fade delay={0.35}>
        <Lbl x={295} y={212} size={16} fill={INK2}>{L.callNow}</Lbl>
        <rect x={225} y={225} width={140} height={48} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.7} />
      </Fade>
      <Fade delay={0.5} y={14}>
        <MMachine x={155} y={350} w={230} h={120} label={L.machineName} />
      </Fade>
      {/* return shuts the machine down on the spot */}
      <motion.rect x={40} y={290} width={230} height={120} rx={14} fill={AMBER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 0.9, duration: 0.5, times: [0, 0.4, 1] }} />
      {/* the result ribbon flies OUT to the dock (pure function of stepT) */}
      <g opacity={clamp01(u / 0.05)}>
        <rect x={pos[0] - 59} y={pos[1] - 18} width={118} height={36} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-glow-green" />
        <CodeText x={pos[0]} y={pos[1] + 1} size={16} anchor="middle" fill={GREEN}><CodeTspan text={RESULT} /></CodeText>
      </g>
      <g opacity={clamp01((s - 0.36) / 0.06)}>
        <Lbl x={295} y={290} size={16} fill={GREEN}>{L.result}</Lbl>
        <Check x={372} y={220} size={16} color={GREEN} />
      </g>
      <g opacity={clamp01((s - 0.44) / 0.06)}><Chip x={105} y={426} label={L.returnEnds} color={AMBER} fontSize={16} h={28} /></g>
      <g opacity={clamp01((s - 0.5) / 0.06)}><Chip x={272} y={426} label={L.linesAfter} color={DANGER} fontSize={16} h={28} /></g>
      <MCard>
        <MNote title={L.result} color={GREEN} text={L.returnEnds} />
        <Lbl x={195} y={532} size={16} fill={INK2}>{L.linesAfter}</Lbl>
        <CodeText x={195} y={560} size={16} anchor="middle" fill={GREEN}><CodeTspan text={RESULT} /></CodeText>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: a default & the local scope ---------- */

function StepScope({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      <MCode h={84}>
        <CodeText x={195} y={142} size={16} anchor="middle">
          <tspan fill={AMBER}>def</tspan><tspan fill={CYAN}> tea</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>count</tspan><tspan fill={INK2}>, </tspan><tspan fill={VIOLET}>cups</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>3</tspan><tspan fill={INK2}>):</tspan>
        </CodeText>
        <CodeText x={195} y={180} size={16} anchor="middle">
          <tspan fill={CYAN}>tea</tspan><tspan fill={INK2}>(</tspan><tspan fill={CYAN}>2</tspan><tspan fill={INK2}>)</tspan><tspan fill={GREEN}>   # cups = 3</tspan>
        </CodeText>
      </MCode>
      <Fade delay={0.65}>
        <Lbl x={195} y={222} size={16} fill={AMBER}>{L.gapEmpty}</Lbl>
      </Fade>
      {/* global scope — no trace of the inner names | local frame */}
      <Fade delay={0.7} y={12}>
        <rect x={16} y={238} width={172} height={150} rx={14} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <Lbl x={102} y={258} size={16} fill={INK2}>{L.globalScope}</Lbl>
        <rect x={202} y={238} width={172} height={150} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
        <Lbl x={288} y={258} size={16} fill={VIOLET}>{L.localScope}</Lbl>
        <line x1={195} y1={238} x2={195} y2={388} stroke="var(--hairline)" strokeWidth={2} strokeDasharray="6 6" />
      </Fade>
      <Pop x={102} y={292} delay={0.95}>
        <Chip x={102} y={292} label="tea" color={ACC} fontSize={16} h={26} />
      </Pop>
      <Fade delay={1.1}>
        <rect x={28} y={316} width={148} height={30} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" opacity={0.7} />
        <CodeText x={94} y={331} size={16} anchor="middle" fill={INK2}>count = 2</CodeText>
        <Cross x={166} y={331} size={16} />
      </Fade>
      <Fade delay={0.85}>
        <rect x={210} y={286} width={156} height={30} rx={8} fill="var(--panel)" />
        <CodeText x={288} y={301} size={16} anchor="middle">
          <tspan fill={VIOLET}>count</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>2</tspan>
        </CodeText>
      </Fade>
      {/* the missing-argument gap glows */}
      <motion.rect x={210} y={324} width={156} height={30} rx={8} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ opacity: 0.25 }} animate={{ opacity: [0.25, 0.7, 0.25] }} transition={{ delay: 1.0, duration: 1.2, repeat: Infinity, ease: "linear" }} />
      {/* the default cup slides in from the def line and fills the gap */}
      <motion.g initial={{ opacity: 0, x: 278, y: 184 }} animate={{ opacity: [0, 1, 1, 1], x: [278, 284, 288, 288], y: [184, 260, 310, 339] }}
        transition={{ delay: 1.7, duration: 0.9, times: [0, 0.45, 0.75, 1], ease: "linear", opacity: { delay: 1.7, duration: 0.2 } }}>
        <Chip x={0} y={0} label="cups = 3" color={GREEN} fontSize={16} h={26} lift />
      </motion.g>
      <motion.rect x={210} y={324} width={156} height={30} rx={8} fill="none" stroke={GREEN} strokeWidth={2}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.75, duration: 0.3 }} />
      <Pop x={352} y={339} delay={2.85}><Check x={352} y={339} size={16} color={GREEN} /></Pop>
      {/* a local total is born inside the frame… and ghosts away at close */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.45] }} transition={{ delay: 2.9, duration: 1.0, times: [0, 0.3, 0.65, 1] }}>
        <rect x={210} y={362} width={156} height={22} rx={8} fill="var(--panel)" />
        <CodeText x={288} y={373} size={16} anchor="middle">
          <tspan fill={GREEN}>total</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>5</tspan>
        </CodeText>
      </motion.g>
      <MCard>
        <MNote title={L.defaultValue} color={GREEN} text={L.diesWithFrame} foot={
          <Lbl x={195} y={noteFootY(L.diesWithFrame)} size={16} fill={GREEN}>cups = 3</Lbl>
        } />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the docstring ---------- */

function StepDoc({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <MCode h={120}>
        <CodeText x={195} y={138} size={16} anchor="middle">
          <tspan fill={AMBER}>def</tspan><tspan fill={CYAN}> greet</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>name</tspan><tspan fill={INK2}>):</tspan>
        </CodeText>
        {/* the docstring line glows */}
        <motion.rect x={24} y={154} width={342} height={24} rx={6} fill={GREEN}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.13, 0.13] }} transition={{ delay: 0.9, duration: 1.2, times: [0, 0.4, 1] }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
          <Aura x={110} y={166} r={28} color={GREEN} />
        </motion.g>
        <CodeText x={195} y={166} size={16} anchor="middle" fill={GREEN}><CodeTspan text={DOC} /></CodeText>
        <CodeText x={195} y={194} size={16} anchor="middle">
          <tspan fill={VIOLET}>msg</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X7} /></tspan><tspan fill={INK2}> + </tspan><tspan fill={VIOLET}>name</tspan>
        </CodeText>
        <CodeText x={195} y={222} size={16} anchor="middle">
          <tspan fill={AMBER}>return</tspan><tspan fill={VIOLET}> msg</tspan>
        </CodeText>
      </MCode>
      <Pop x={195} y={258} delay={0.5}>
        <Chip x={195} y={258} label={L.docstring} color={GREEN} fontSize={16} h={26} />
      </Pop>
      {/* the help() lens slides in along the doc line */}
      <motion.g initial={{ opacity: 0, x: 352, y: 134 }} animate={{ opacity: [0, 1, 1], x: [352, 340, 330], y: [134, 150, 166] }}
        transition={{ delay: 1.4, duration: 0.9, times: [0, 0.55, 1], ease: "linear", opacity: { delay: 1.4, duration: 0.25 } }}>
        <circle cx={0} cy={0} r={20} fill="none" stroke={GREEN} strokeWidth={2.5} />
        <line x1={14} y1={14} x2={26} y2={26} stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
      </motion.g>
      {/* the magnified text card pops */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.5, duration: 0.5, ease: CURVE.standard }} style={{ transformOrigin: "195px 343px" }}>
        <rect x={80} y={278} width={230} height={130} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-elev" />
        <g data-dw-code="true"><Lbl x={195} y={306} size={16} weight={700} fill={GREEN}>help(greet)</Lbl></g>
        <CodeText x={195} y={340} size={16} anchor="middle" fill={INK2}><CodeTspan text={DOC} /></CodeText>
        <Check x={195} y={374} size={18} color={GREEN} />
      </motion.g>
      <MCard>
        <MNote title={L.docFace} text={L.helpReads} />
        <g data-dw-code="true"><Lbl x={195} y={532} size={16} weight={700} fill={GREEN}>help(greet)</Lbl></g>
      </MCard>
    </motion.g>
  );
}
