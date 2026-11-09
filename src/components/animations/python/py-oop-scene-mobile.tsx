"use client";

/* ============================================================
   Py-oop scene — MOBILE composition (D14-py phone lane, order
   17-a). Below 640 px the 960×540 stage scaled labels to ~4.6 px
   — the P1 reject; authored AT the phone width (390×680): title,
   a ≤3-line hint lane, the step's geometry in y 110..440, a
   readout card y 446..636; nothing under 16 u (≈ 13.5 px @360 —
   the ≥12 px law at BOTH widths). Same truth, zero copied data
   (TEAM §12): the five desktop steps re-stacked vertically; the
   SAME typed labels (PyOopLabels) ride through and the Arabic
   name literal comes from py-oop-scene-texts inside data-dw-code
   LTR islands (Q3.5). D15-line: every step now carries the shared
   PyCodePanel (one highlighted line) + a PyVarsTable at 16 u. One importer:
   py-oop-scene.tsx (the SSR-safe useNarrowViewport(640) flip).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura, MotionTrail } from "../shared";
import { CodeTspan } from "../scene-text";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the running line + bar + the bindings table */
import type { PyOopLabels } from "./py-oop-labels";
import { PY_OOP_SCENE_X1 } from "./py-oop-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, clamp01, win, routeAt, arrowHead, Pop, Fade, GhostSlot, RobotGlyph } from "./py-oop-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const NAME_V = `\u2066${PY_OOP_SCENE_X1}\u2069`; /* LTR isolate, same as the desktop vars cell */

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
  /* ORDERS 20:58 title-card air: the 3-line lane lifts so line 3 clears
     the code surface (y 106/118) by >= 4 px — was [54, 76, 98] */
  const ys = lines.length >= 3 ? [50, 70, 90] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children, y = 446, h = 190, dy = 0 }: { children: React.ReactNode; y?: number; h?: number; dy?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={y} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <g transform={`translate(0 ${dy})`}>{children}</g>
    </motion.g>
  );
}

/* phone-local class run box (the kit ClassBox renders 12 u text — under
   the phone floor, so s5 redraws it at 16 u with the same tint/rowGlow) */
function MClassBox({ x, y, w, h, color, title, sub, tint = 0, rowGlow = 0 }: {
  x: number; y: number; w: number; h: number; color: string; title: string; sub: string; tint?: number; rowGlow?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      {tint > 0 ? <rect x={x} y={y} width={w} height={h} rx={12} fill={color} opacity={tint * 0.16} /> : null}
      <g data-dw-code="true"><Lbl x={x + w / 2} y={y + 24} size={16} weight={700} fill={color}>{title}</Lbl></g>
      {rowGlow > 0 ? <rect x={x + 20} y={y + 38} width={w - 40} height={24} rx={6} fill={GREEN} opacity={rowGlow * 0.14} /> : null}
      <g data-dw-code="true"><Lbl x={x + w / 2} y={y + 50} size={16} fill={INK2} opacity={0.55 + 0.45 * rowGlow}>{sub}</Lbl></g>
    </g>
  );
}

export function PyOopMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyOopLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-11 · OOP" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepBlueprint labels={L} /> : null}
      {step === 1 ? <StepBirth labels={L} /> : null}
      {step === 2 ? <StepCard labels={L} /> : null}
      {step === 3 ? <StepInherit labels={L} /> : null}
      {step === 4 ? <StepSuper labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the class is a blueprint (nothing runs) ---------- */
function StepBlueprint({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: nothing runs yet beyond the class statement */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["class ", AMBER], ["Robot", CYAN], [":", INK2]],
      ]} />
      <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "Robot", value: "<class '__main__.Robot'>", fresh: true }]} />
      <g transform="translate(0 98)">
      {/* the drafting-paper frame draws itself; the class tab stamps */}
      <motion.rect x={36} y={122} width={318} height={246} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "linear", opacity: { delay: 0.3, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, ...EASE }} style={{ transformOrigin: "195px 122px" }}>
        <rect x={110} y={108} width={170} height={28} rx={9} fill={ACC} />
        <g data-dw-code="true"><Lbl x={195} y={122} size={16} weight={800} fill="var(--card)">{L.className}</Lbl></g>
      </motion.g>
      {/* attributes drawn on paper — names only, no values (no instances) */}
      <Fade delay={1.15}>
        <Lbl x={120} y={190} size={16} weight={700} fill={VIOLET}>{L.attributes}</Lbl>
        <g data-dw-code="true"><Lbl x={80} y={224} size={16} weight={600} fill={VIOLET}>name</Lbl></g>
        <line x1={56} y1={238} x2={184} y2={238} stroke={VIOLET} strokeWidth={1.3} opacity={0.55} />
        <g data-dw-code="true"><Lbl x={80} y={266} size={16} weight={600} fill={VIOLET}>battery</Lbl></g>
        <line x1={56} y1={280} x2={184} y2={280} stroke={VIOLET} strokeWidth={1.3} opacity={0.55} />
      </Fade>
      {/* methods drawn as boxes */}
      <Fade delay={1.4}>
        <Lbl x={272} y={190} size={16} weight={700} fill={GREEN}>{L.methods}</Lbl>
        <rect x={222} y={206} width={100} height={36} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={272} y={224} size={16} weight={600} fill={GREEN}>move()</Lbl></g>
        <rect x={222} y={252} width={100} height={36} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={272} y={270} size={16} weight={600} fill={GREEN}>charge()</Lbl></g>
      </Fade>
      {/* the constructor slot waits */}
      <Fade delay={2.1}>
        <rect x={66} y={316} width={258} height={38} rx={9} fill={ACC} fillOpacity={0.1} stroke={ACC} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={195} y={335} size={16} weight={700} fill={ACC}>__init__(self)</Lbl></g>
      </Fade>
      {/* a dust shimmer crossing the idle blueprint */}
      <motion.rect x={40} y={132} width={56} height={226} fill={ACC} initial={{ opacity: 0, x: 0 }} animate={{ opacity: [0, 0.07, 0.07, 0], x: [0, 254] }}
        transition={{ delay: 2.4, duration: 1.2, ease: "linear", opacity: { delay: 2.4, duration: 1.2, times: [0, 0.12, 0.88, 1] } }} />
      <Fade delay={2.7}><Lbl x={195} y={404} size={16} fill={INK3}>{L.blueprint} · {L.noInstances}</Lbl></Fade>
      </g>
      <MCard y={514} h={122} dy={0}>
        <Lbl x={195} y={538} size={16} weight={700} fill={ACC}>{L.blueprint}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={566} size={16} weight={700} fill={VIOLET}>{L.className}</Lbl></g>
        <Lbl x={195} y={594} size={16} fill={INK2}>{L.noInstances}</Lbl>
        <Lbl x={195} y={622} size={16} fill={INK3}>{L.attributes} · {L.methods}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: birth through __init__ ---------- */
function StepBirth({ labels: L }: { labels: PyOopLabels }) {
  const ANG = (Math.atan2(-10, 18) * 180) / Math.PI;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the birth call RUNS (bar); the Arabic literal keeps its CodeTspan island */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        <text key="birth-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>r1</tspan><tspan fill={INK2}> = Robot(</tspan>
          <CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /><tspan fill={INK2}>)</tspan>
        </text>,
      ]} />
      <Fade delay={2.8}>
        <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100", fresh: true }]} />
      </Fade>
      <g transform="translate(0 44)">
      {/* the blueprint (left) + the ghost instance that will be born (right) */}
      <motion.rect x={16} y={200} width={170} height={170} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      <Fade delay={0.6}>
        <rect x={26} y={186} width={150} height={26} rx={8} fill={ACC} />
        <g data-dw-code="true"><Lbl x={101} y={199} size={16} weight={800} fill="var(--card)">{L.className}</Lbl></g>
        <rect x={30} y={288} width={142} height={38} rx={9} fill={ACC} fillOpacity={0.1} stroke={ACC} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={101} y={307} size={16} weight={700} fill={ACC}>__init__(self)</Lbl></g>
      </Fade>
      <Fade delay={0.7}>
        <rect x={204} y={200} width={170} height={170} rx={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="6 5" opacity={0.55} />
        <rect x={229} y={186} width={120} height={26} rx={9} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" opacity={0.5} />
        <GhostSlot x={216} y={288} w={146} h={34} /><GhostSlot x={216} y={328} w={146} h={34} />
      </Fade>
      {/* the constructor call chip flies into __init__ */}
      <motion.g initial={{ opacity: 0, x: 195, y: 146 }} animate={{ opacity: [0, 1, 1, 0], x: [195, 150, 101], y: [146, 230, 307] }}
        transition={{ delay: 0.9, duration: 0.75, times: [0, 0.3, 0.55, 1], ease: "linear", opacity: { delay: 0.9, duration: 0.75, times: [0, 0.08, 0.88, 1] } }}>
        <Chip x={0} y={0} label={L.initChip} color={ACC} fontSize={16} h={28} glow lift />
      </motion.g>
      <motion.rect x={30} y={288} width={142} height={38} rx={9} fill={ACC} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ delay: 1.7, duration: 0.5, times: [0, 0.35, 1] }} />
      {/* the stamping arrow blueprint → instance, then the card STAMPS out */}
      <motion.path d="M 186 288 L 204 278" fill="none" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 0.4, ease: "linear" }} />
      <Fade delay={2.2}><g>{arrowHead(204, 278, ANG, ACC)}</g></Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.55] }} transition={{ delay: 2.35, duration: 0.8, times: [0, 0.35, 1] }}>
        <Aura x={289} y={285} r={60} color={ACC} pulse={false} /></motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.3, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "289px 285px" }}>
        <rect x={204} y={200} width={170} height={170} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
        <rect x={229} y={186} width={120} height={26} rx={9} fill={GREEN} />
        <Lbl x={289} y={199} size={16} weight={800} fill="var(--card)">r1</Lbl>
        <RobotGlyph x={289} y={248} />
      </motion.g>
      {/* attribute fields fill one-by-one */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.8, ...EASE }} style={{ transformOrigin: "289px 292px" }}>
        <rect x={212} y={277} width={154} height={30} rx={8} fill="var(--panel)" />
        <g data-dw-code="true"><Lbl x={289} y={292} size={16}><tspan fill={VIOLET} fontWeight={600}>name</tspan><tspan fill={INK2}> = </tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /></Lbl></g>
      </motion.g>
      <motion.rect x={212} y={277} width={154} height={30} rx={8} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.8, duration: 0.5, times: [0, 0.35, 1] }} />
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.05, ...EASE }} style={{ transformOrigin: "289px 338px" }}>
        <rect x={212} y={323} width={154} height={30} rx={8} fill="var(--panel)" />
        <g data-dw-code="true"><Lbl x={289} y={338} size={16}><tspan fill={VIOLET} fontWeight={600}>battery</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>100</tspan></Lbl></g>
      </motion.g>
      <motion.rect x={212} y={323} width={154} height={30} rx={8} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 3.05, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={352} y={196} delay={3.35}><Check x={352} y={196} size={16} color={GREEN} /></Pop>
      </g>
      <MCard y={470} h={166} dy={24}>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.birth}</Lbl>
        <Check x={330} y={478} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={516} size={16}><tspan fill={VIOLET} fontWeight={700}>r1</tspan><tspan fill={INK2}> = Robot(</tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /><tspan fill={INK2}>)</tspan></Lbl></g>
        <g data-dw-code="true">
          <Lbl x={195} y={556} size={16}><tspan fill={VIOLET} fontWeight={600}>name</tspan><tspan fill={INK2}> = </tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /><tspan fill={INK3}> · </tspan><tspan fill={VIOLET} fontWeight={600}>battery</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>100</tspan></Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: attributes & methods — a call rides to move() ---------- */
function StepCard({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the method call RUNS (bar) */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["r1", VIOLET], [".move()", CYAN]],
      ]} />
      <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100" }]} />
      <g transform="translate(0 62)">
      {/* attributes wing (left) — 16 u rows (the kit FieldRow renders 12.5 u) */}
      <Fade delay={0.5} y={12}>
        <rect x={16} y={166} width={129} height={190} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={80} y={188} size={16} weight={700} fill={VIOLET}>{L.attributes}</Lbl>
        <g data-dw-code="true"><Lbl x={80} y={224} size={16}><tspan fill={VIOLET} fontWeight={600}>name</tspan><tspan fill={INK2}> = </tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /></Lbl></g>
        <line x1={26} y1={238} x2={134} y2={238} stroke={VIOLET} strokeWidth={1.2} opacity={0.5} />
        <g data-dw-code="true"><Lbl x={80} y={262} size={16}><tspan fill={VIOLET} fontWeight={600}>battery</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>100</tspan></Lbl></g>
        <line x1={26} y1={276} x2={134} y2={276} stroke={VIOLET} strokeWidth={1.2} opacity={0.5} />
        <g data-dw-code="true"><Lbl x={68} y={300} size={16} fill={INK3}>_battery</Lbl></g>
        <g stroke="var(--danger)" strokeWidth={1.5} fill="none">
          <rect x={112} y={297} width={11} height={9} rx={2} /><path d="M 114.5 297 v -3.2 a 3.5 3.5 0 0 1 7 0 v 3.2" />
        </g>
      </Fade>
      {/* the object core */}
      <Fade delay={0.25}>
        <rect x={153} y={196} width={84} height={100} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <rect x={161} y={182} width={68} height={26} rx={9} fill={ACC} />
        <Lbl x={195} y={195} size={16} weight={800} fill="var(--card)">r1</Lbl>
      </Fade>
      <Fade delay={0.4}>
        <RobotGlyph x={195} y={252} lamp={false} />
        <motion.circle cx={195} cy={220} r={3.6} fill={AMBER} initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 1, 0.2, 1, 0.35] }} transition={{ delay: 2.75, duration: 1.0, times: [0, 0.25, 0.5, 0.75, 1] }} />
      </Fade>
      {/* methods wing (right) */}
      <Fade delay={0.75} y={12}>
        <rect x={245} y={166} width={129} height={190} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={310} y={188} size={16} weight={700} fill={GREEN}>{L.methods}</Lbl>
        <rect x={251} y={220} width={118} height={36} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={310} y={238} size={16} weight={600} fill={GREEN}>charge()</Lbl></g>
        <rect x={251} y={284} width={118} height={36} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={310} y={302} size={16} weight={600} fill={GREEN}>move()</Lbl></g>
      </Fade>
      {/* the call: route draws, the dot rides, the button glows */}
      <motion.path d="M 195 430 C 240 424 296 330 310 292" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.55} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.8, duration: 0.4, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 195, y: 430 }} animate={{ opacity: [0, 1, 1, 0], x: [195, 258, 310], y: [430, 350, 292] }}
        transition={{ delay: 2.25, duration: 0.45, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 2.25, duration: 0.45, times: [0, 0.1, 0.85, 1] } }}>
        <circle r={7} fill={CYAN} className="dw-glow-python" />
      </motion.g>
      <motion.rect x={251} y={284} width={118} height={36} rx={9} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.07, 0.16] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      <motion.rect x={251} y={284} width={118} height={36} rx={9} fill="none" stroke={GREEN} strokeWidth={2.4} className="dw-glow-python" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.75, 1] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      <Pop x={120} y={400} delay={3.3}><Chip x={120} y={400} label={L.moveResult} color={GREEN} fontSize={16} h={28} /></Pop>
      <Pop x={232} y={400} delay={3.5}><Check x={232} y={400} size={16} color={GREEN} /></Pop>
      </g>
      <MCard y={488} h={148} dy={26}>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.moveResult}</Lbl>
        <Check x={330} y={478} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={516} size={16}><tspan fill={VIOLET} fontWeight={700}>r1</tspan><tspan fill={CYAN} fontWeight={600}>.move()</tspan></Lbl></g>
        <Lbl x={195} y={554} size={16} fill={INK2}>{L.privateNote}</Lbl>
        <Lbl x={195} y={592} size={16} fill={INK3}>{L.attributes} · {L.methods}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: inheritance bridges across ---------- */
const KIT = [
  { label: "name", px: 105, lx: 105, ly: 323, color: VIOLET },
  { label: "battery", px: 195, lx: 255, ly: 323, color: VIOLET },
  { label: "move()", px: 285, lx: 105, ly: 363, color: GREEN },
];
const FLY_D = [1.95, 2.2, 2.45];

function StepInherit({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the child class statement RUNS (bar) */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["class ", AMBER], ["Drone", CYAN], ["(Robot):", INK2]],
      ]} />
      <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "Drone", value: "<class '__main__.Drone'>", fresh: true }]} />
      <g transform="translate(0 74)">
      {/* the parent frame + its toolkit */}
      <motion.rect x={45} y={146} width={300} height={58} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.8, ease: "linear", opacity: { delay: 0.25, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "195px 145px" }}>
        <rect x={110} y={132} width={170} height={26} rx={8} fill={ACC} />
        <g data-dw-code="true"><Lbl x={195} y={145} size={16} weight={800} fill="var(--card)">{L.className}</Lbl></g>
      </motion.g>
      {KIT.map((c, i) => (
        <Fade key={`p-${c.label}`} delay={0.55 + i * 0.25} y={8}>
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ delay: FLY_D[i], duration: 0.25 }}>
            <Chip x={c.px} y={175} label={c.label} color={c.color} fontSize={16} h={28} /></motion.g>
        </Fade>
      ))}
      {/* the bridge draws itself */}
      <motion.path d="M 195 204 L 195 262" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={1.8}>{arrowHead(195, 266, 90, ACC)}</Fade>
      <Fade delay={1.7}>
        <g stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.55}>
          <line x1={155} y1={204} x2={155} y2={252} /><line x1={235} y1={204} x2={235} y2={252} />
          <line x1={155} y1={218} x2={235} y2={218} /><line x1={155} y1={236} x2={235} y2={236} />
        </g>
      </Fade>
      <Fade delay={1.0}><Chip x={330} y={231} label={L.inheritance} color={ACC} fontSize={16} h={28} /></Fade>
      {/* the child frame + landing docks */}
      <motion.rect x={45} y={296} width={300} height={100} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.4} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "linear", opacity: { delay: 0.8, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, ...EASE }} style={{ transformOrigin: "195px 295px" }}>
        <rect x={100} y={282} width={190} height={26} rx={8} fill={AMBER} />
        <g data-dw-code="true"><Lbl x={195} y={295} size={16} weight={800} fill="var(--card)">{L.childClass}</Lbl></g>
      </motion.g>
      <Fade delay={1.0}>
        <GhostSlot x={65} y={308} w={80} h={30} /><GhostSlot x={215} y={308} w={80} h={30} />
        <GhostSlot x={65} y={348} w={80} h={30} />
      </Fade>
      {/* toolkit chips COPY across the bridge, staggered */}
      {KIT.map((c, i) => (
        <g key={`f-${c.label}`}>
          <motion.g initial={{ opacity: 0, x: c.px, y: 175 }} animate={{ opacity: [0, 1, 1, 0], x: [c.px, 195, c.lx], y: [175, 233, c.ly] }}
            transition={{ delay: FLY_D[i], duration: 0.65, times: [0, 0.38, 0.6, 1], ease: "linear", opacity: { delay: FLY_D[i], duration: 0.65, times: [0, 0.08, 0.88, 1] } }}>
            <Chip x={0} y={0} label={c.label} color={c.color} fontSize={16} h={28} lift />
          </motion.g>
          <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: FLY_D[i] + 0.58, ...EASE }} style={{ transformOrigin: `${c.lx}px ${c.ly}px` }}>
            <Chip x={c.lx} y={c.ly} label={c.label} color={c.color} fontSize={16} h={28} />
          </motion.g>
        </g>
      ))}
      {/* the child's own addition stamps in */}
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 3.2, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: "255px 363px" }}>
        <Chip x={255} y={363} label="fly()" color={AMBER} fontSize={16} h={28} />
      </motion.g>
      <Fade delay={3.45}><Chip x={195} y={414} label={L.ownAdd} color={AMBER} fontSize={16} h={26} /></Fade>
      <Pop x={245} y={233} delay={3.55}><Check x={245} y={233} size={16} color={GREEN} /></Pop>
      </g>
      <MCard y={506} h={130} dy={36}>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.inheritedKit}</Lbl>
        <Check x={330} y={478} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} weight={700} fill={AMBER}>{L.childClass}</Lbl></g>
        {wrapLines(L.droneInherits).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={554 + i * 28} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: super() — the stepT-driven dive ---------- */
const DIVE_M: Array<[number, number]> = [[195, 354], [250, 324], [250, 268], [195, 238]];
const BACK_M: Array<[number, number]> = [[195, 266], [195, 322], [195, 378]];

function StepSuper({ labels: L, stepT }: { labels: PyOopLabels; stepT: number }) {
  const u = clamp01(stepT);
  const diveF = win(u, 0.06, 0.22);
  const pFlash = win(u, 0.3, 0.08) * (1 - win(u, 0.44, 0.08));
  const pRow = win(u, 0.34, 0.06);
  const backF = win(u, 0.48, 0.2);
  const cFlash = win(u, 0.68, 0.06) * (1 - win(u, 0.78, 0.06));
  const aRow = win(u, 0.72, 0.06);
  const dive = routeAt(DIVE_M, diveF);
  const back = routeAt(BACK_M, backF);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: super().__init__(name) RUNS (bar); self's attributes appear as each init writes them */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={1} lines={[
        [["def ", AMBER], ["__init__", CYAN], ["(", INK2], ["self, name", VIOLET], ["):", INK2]],
        [["    super()", GREEN], [".__init__", CYAN], ["(", INK2], ["name", VIOLET], [")", INK2]],
      ]} />
      <PyVarsTable x={16} y={176} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        ...(pRow > 0 ? [{ name: "self.name", value: NAME_V }, { name: "self.battery", value: "100", fresh: aRow <= 0 }] : []),
        ...(aRow > 0 ? [{ name: "self.altitude", value: "0", fresh: true }] : []),
      ]} />
      <g transform="translate(0 64)">
      {/* parent runs first, then the child continues (pure fns of stepT) */}
      <Fade delay={0.5} y={10}>
        <MClassBox x={60} y={214} w={270} h={64} color={ACC} title="Robot.__init__" sub="name · battery = 100" tint={pFlash} rowGlow={pRow} />
      </Fade>
      <Fade delay={0.65} y={10}>
        <MClassBox x={60} y={330} w={270} h={64} color={AMBER} title="Drone.__init__" sub="altitude = 0" tint={cFlash} rowGlow={aRow} />
      </Fade>
      <Fade delay={0.9}><Chip x={330} y={304} label={L.superChip} color={GREEN} fontSize={16} h={28} /></Fade>
      {/* the call dot dives child → parent … then returns */}
      {diveF > 0 && diveF < 1 ? (
        <g transform={`translate(${dive[0]} ${dive[1]})`} opacity={Math.min(1, diveF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={ACC} width={4} len={22} /><circle r={7} fill={ACC} className="dw-glow-python" />
        </g>
      ) : null}
      {backF > 0 && backF < 1 ? (
        <g transform={`translate(${back[0]} ${back[1]})`} opacity={Math.min(1, backF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={AMBER} width={4} len={22} /><circle r={7} fill={AMBER} className="dw-glow-python" />
        </g>
      ) : null}
      </g>
      {/* order readout: ① parent · ② child */}
      <MCard y={500} h={136} dy={34}>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.superChip}</Lbl>
        <g opacity={win(u, 0.78, 0.06)}><Chip x={140} y={518} label={`① ${L.parentRuns}`} color={GREEN} fontSize={16} h={30} /></g>
        <g opacity={win(u, 0.86, 0.06)}><Chip x={140} y={558} label={`② ${L.thenChild}`} color={AMBER} fontSize={16} h={30} /></g>
        <g opacity={win(u, 0.92, 0.06)}><Check x={316} y={538} size={16} color={GREEN} /></g>
      </MCard>
    </motion.g>
  );
}
