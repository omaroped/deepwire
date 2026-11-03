"use client";

/* ============================================================
   Py-oop scene — MOBILE composition (D14-py phone lane, order
   17-a). Below 640 px the 960×540 stage scaled labels to ~4.6 px
   — the P1 reject; authored AT the phone width (390×680): title,
   a ≤3-line hint lane, the step's geometry band, a readout card
   y 446..636; nothing under 16 u (≈ 13.5 px @360 — the ≥12 px
   law at BOTH widths). Same truth, zero copied data (TEAM §12):
   the five desktop steps re-stacked vertically; the SAME typed
   labels (PyOopLabels) ride through and the Arabic name literal
   comes from py-oop-scene-texts inside data-dw-code LTR islands
   (Q3.5). One importer: py-oop-scene.tsx (the SSR-safe
   useNarrowViewport(640) flip).

   D15-line round 13 (FINISH-LINE 20, ORDERS 21:00): steps 1–2
   run the SHARED PyCodePanel (bar on the running statement, size
   16) + PyVarsTable (rowH 22, size 16, titleSize 16) at the
   accepted py-dicts/py-sets phone idiom — panel y110, table
   below, the geometry band re-stacked under the cell; the
   hand-drawn MCode band retires. s1 the blueprint drafts under
   the class panel + the class OBJECT table (Robot → <class
   '__main__.Robot'>, the desktop's own truth — the §8 table on
   a step whose binding IS the class object); s2 the birth call
   runs with the bar on it and the r1.name/r1.battery table
   GROWS with the card stamp (fresh on battery, the desktop
   ReturnVars flag), the blueprint/ghost pair shifts +46 u under
   the 2-row table. Steps 3–5 + the shared primitives live in
   py-oop-scene-mobile-parts.tsx (the ≤400-line split).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyOopLabels } from "./py-oop-labels";
import { PY_OOP_SCENE_X1 } from "./py-oop-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, arrowHead, Pop, Fade, GhostSlot, RobotGlyph } from "./py-oop-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { Hint, MCard, StepCard, StepInherit, StepSuper } from "./py-oop-scene-mobile-parts";

const INK2 = "var(--ink-2)";

/* the quoted instance name as the vars-cell CODE-ORDER literal (the
   desktop's own NAME_V derivation over the shared texts constant) */
const NAME_V = `\u2066${PY_OOP_SCENE_X1}\u2069`;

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
      {/* D15-line r13: the class statement RUNS (bar on it) + the class
          OBJECT table — the binding a learner can check in any REPL */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["class ", AMBER], ["Robot", CYAN], [":", "var(--ink-2)"]],
      ]} />
      <PyVarsTable x={16} y={152} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "Robot", value: "<class '__main__.Robot'>" },
      ]} />
      {/* the drafting-paper frame draws itself; the class tab stamps */}
      <motion.rect x={36} y={224} width={318} height={180} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "linear", opacity: { delay: 0.3, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, ...EASE }} style={{ transformOrigin: "195px 224px" }}>
        <rect x={110} y={210} width={170} height={28} rx={9} fill={ACC} />
        <g data-dw-code="true"><Lbl x={195} y={224} size={16} weight={800} fill="var(--card)">{L.className}</Lbl></g>
      </motion.g>
      {/* attributes drawn on paper — names only, no values (no instances) */}
      <Fade delay={1.15}>
        <Lbl x={120} y={252} size={16} weight={700} fill={VIOLET}>{L.attributes}</Lbl>
        <g data-dw-code="true"><Lbl x={80} y={276} size={16} weight={600} fill={VIOLET}>name</Lbl></g>
        <line x1={56} y1={290} x2={184} y2={290} stroke={VIOLET} strokeWidth={1.3} opacity={0.55} />
        <g data-dw-code="true"><Lbl x={80} y={314} size={16} weight={600} fill={VIOLET}>battery</Lbl></g>
        <line x1={56} y1={328} x2={184} y2={328} stroke={VIOLET} strokeWidth={1.3} opacity={0.55} />
      </Fade>
      {/* methods drawn as boxes */}
      <Fade delay={1.4}>
        <Lbl x={272} y={252} size={16} weight={700} fill={GREEN}>{L.methods}</Lbl>
        <rect x={222} y={262} width={100} height={32} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={272} y={278} size={16} weight={600} fill={GREEN}>move()</Lbl></g>
        <rect x={222} y={300} width={100} height={32} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={272} y={316} size={16} weight={600} fill={GREEN}>charge()</Lbl></g>
      </Fade>
      {/* the constructor slot waits */}
      <Fade delay={2.1}>
        <rect x={66} y={344} width={258} height={36} rx={9} fill={ACC} fillOpacity={0.1} stroke={ACC} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={195} y={362} size={16} weight={700} fill={ACC}>__init__(self)</Lbl></g>
      </Fade>
      {/* a dust shimmer crossing the idle blueprint */}
      <motion.rect x={40} y={234} width={56} height={160} fill={ACC} initial={{ opacity: 0, x: 0 }} animate={{ opacity: [0, 0.07, 0.07, 0], x: [0, 254] }}
        transition={{ delay: 2.4, duration: 1.2, ease: "linear", opacity: { delay: 2.4, duration: 1.2, times: [0, 0.12, 0.88, 1] } }} />
      <Fade delay={2.7}><Lbl x={195} y={424} size={16} fill="var(--ink-3)">{L.blueprint} · {L.noInstances}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.blueprint}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} weight={700} fill={VIOLET}>{L.className}</Lbl></g>
        <Lbl x={195} y={556} size={16} fill={INK2}>{L.noInstances}</Lbl>
        <Lbl x={195} y={592} size={16} fill="var(--ink-3)">{L.attributes} · {L.methods}</Lbl>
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
      {/* D15-line r13: the birth call RUNS (bar on it) + the r1 table
          GROWS with the card stamp (fresh on battery, the desktop flag) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} lines={[
        <text key="birth-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET} fontWeight={700}>r1</tspan>
          <tspan fill={INK2}> = Robot(</tspan>
          <CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} />
          <tspan fill={INK2}>)</tspan>
        </text>,
      ]} />
      <PyVarsTable x={16} y={152} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100", fresh: true },
      ]} />
      {/* the blueprint (left) + the ghost instance that will be born (right),
          the pair shifted +46 u under the 2-row table */}
      <motion.rect x={16} y={246} width={170} height={170} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      <Fade delay={0.6}>
        <rect x={26} y={232} width={150} height={26} rx={8} fill={ACC} />
        <g data-dw-code="true"><Lbl x={101} y={245} size={16} weight={800} fill="var(--card)">{L.className}</Lbl></g>
        <rect x={30} y={334} width={142} height={38} rx={9} fill={ACC} fillOpacity={0.1} stroke={ACC} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={101} y={353} size={16} weight={700} fill={ACC}>__init__(self)</Lbl></g>
      </Fade>
      <Fade delay={0.7}>
        <rect x={204} y={246} width={170} height={170} rx={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="6 5" opacity={0.55} />
        <rect x={229} y={232} width={120} height={26} rx={9} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" opacity={0.5} />
        <GhostSlot x={216} y={334} w={146} h={34} /><GhostSlot x={216} y={374} w={146} h={34} />
      </Fade>
      {/* the constructor call chip flies into __init__ */}
      <motion.g initial={{ opacity: 0, x: 195, y: 126 }} animate={{ opacity: [0, 1, 1, 0], x: [195, 150, 101], y: [126, 240, 353] }}
        transition={{ delay: 0.9, duration: 0.75, times: [0, 0.3, 0.55, 1], ease: "linear", opacity: { delay: 0.9, duration: 0.75, times: [0, 0.08, 0.88, 1] } }}>
        <Chip x={0} y={0} label={L.initChip} color={ACC} fontSize={16} h={28} glow lift />
      </motion.g>
      <motion.rect x={30} y={334} width={142} height={38} rx={9} fill={ACC} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ delay: 1.7, duration: 0.5, times: [0, 0.35, 1] }} />
      {/* the stamping arrow blueprint → instance, then the card STAMPS out */}
      <motion.path d="M 186 334 L 204 324" fill="none" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 0.4, ease: "linear" }} />
      <Fade delay={2.2}><g>{arrowHead(204, 324, ANG, ACC)}</g></Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.55] }} transition={{ delay: 2.35, duration: 0.8, times: [0, 0.35, 1] }}>
        <Aura x={289} y={331} r={60} color={ACC} pulse={false} /></motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.3, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "289px 331px" }}>
        <rect x={204} y={246} width={170} height={170} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
        <rect x={229} y={232} width={120} height={26} rx={9} fill={GREEN} />
        <Lbl x={289} y={245} size={16} weight={800} fill="var(--card)">r1</Lbl>
        <RobotGlyph x={289} y={294} />
      </motion.g>
      {/* attribute fields fill one-by-one */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.8, ...EASE }} style={{ transformOrigin: "289px 338px" }}>
        <rect x={212} y={323} width={154} height={30} rx={8} fill="var(--panel)" />
        <g data-dw-code="true"><Lbl x={289} y={338} size={16}><tspan fill={VIOLET} fontWeight={600}>name</tspan><tspan fill={INK2}> = </tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /></Lbl></g>
      </motion.g>
      <motion.rect x={212} y={323} width={154} height={30} rx={8} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.8, duration: 0.5, times: [0, 0.35, 1] }} />
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.05, ...EASE }} style={{ transformOrigin: "289px 384px" }}>
        <rect x={212} y={369} width={154} height={30} rx={8} fill="var(--panel)" />
        <g data-dw-code="true"><Lbl x={289} y={384} size={16}><tspan fill={VIOLET} fontWeight={600}>battery</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>100</tspan></Lbl></g>
      </motion.g>
      <motion.rect x={212} y={369} width={154} height={30} rx={8} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 3.05, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={352} y={242} delay={3.35}><Check x={352} y={242} size={16} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.birth}</Lbl>
        <Check x={330} y={478} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={516} size={16}><tspan fill={VIOLET} fontWeight={700}>r1</tspan><tspan fill={INK2}> = Robot(</tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /><tspan fill={INK2}>)</tspan></Lbl></g>
        <g data-dw-code="true">
          <Lbl x={195} y={556} size={16}><tspan fill={VIOLET} fontWeight={600}>name</tspan><tspan fill={INK2}> = </tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /><tspan fill="var(--ink-3)"> · </tspan><tspan fill={VIOLET} fontWeight={600}>battery</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>100</tspan></Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}
