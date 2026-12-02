"use client";

/* ============================================================
   Py-oop scene — MOBILE composition (D14-py phone lane, order
   17-a). Below 640 px the 960×540 stage scaled labels to ~4.6 px
   — the P1 reject; authored AT the phone width. Same truth, zero
   copied data (TEAM §12): the SAME typed labels (PyOopLabels) ride
   through and the Arabic name literal comes from py-oop-scene-texts
   inside data-dw-code LTR islands (Q3.5). One importer:
   py-oop-scene.tsx (the SSR-safe useNarrowViewport(640) flip).

   PHONE FIT (the py-dicts FL52 bounded-fit pattern): the 390x680
   canvas rendered ~610 css tall inside the 240 px stage frame (184 px
   at 360) — the class card's wings sat under the fold. ALL five steps
   now ride COMPACT 390x230 redraws (310 x 230 / 390 = 183 px at 360 —
   the whole scene inside the frame at both widths): hint lane, the
   running PyCodePanel line (bar on it), the §8 binding rows (VarsRows,
   data-dw-vars — the PyVarsTable's 40 u chrome cannot fit), then the
   step's geometry above the DWG plate (top 186). Every Lbl/Chip >= 16 u.
   Disclosed retires (the old MCard readout and duplicate rows; each
   truth stays on stage in another form or rides the hint/narration):
   s1 the attributes/methods headers (violet names vs green method
   boxes) + "blueprint · no instances" (the hint: the class is a
   blueprint, nothing runs yet); s2 the MCard (code row + r1 rows);
   s3 the wing's name/battery rows (the r1 rows above carry them) +
   privateNote (the locked _battery row + narration); s4 the inheritance label (the bridge arrow + the hint) + inheritedKit /
   droneInherits / ownAdd (the copied chips + the fly() stamp show it);
   s5 superChip + the parentRuns / thenChild texts (the ① / ② badges on
   the two init boxes + the s5 hint: the parent's init runs first).
   Steps 3–5 + the shared pieces live in py-oop-scene-mobile-parts.tsx
   (the ≤400-line split).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyOopLabels } from "./py-oop-labels";
import { PY_OOP_SCENE_X1 } from "./py-oop-scene-texts";
import { ACC, GREEN, AMBER, CYAN, VIOLET, arrowHead, Pop, Fade, RobotGlyph } from "./py-oop-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel } from "./py-code-panel";
import { Hint, VarsRows, NAME_V, StepCard, StepInherit, StepSuper } from "./py-oop-scene-mobile-parts";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const CARD = "var(--card)";

export function PyOopMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyOopLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-11 · OOP" accentVar={ACC} w={390} h={230}>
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
      <Hint text={L.s1Hint} wrap={/[؀-ۿ]/.test(L.s1Hint) ? 34 : 40} />
      {/* the class statement RUNS (bar on it) + the class OBJECT binding */}
      <PyCodePanel x={16} y={66} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["class ", AMBER], ["Robot", CYAN], [":", INK2]],
      ]} />
      <VarsRows y0={111} rows={[{ name: "Robot", value: "<class '__main__.Robot'>" }]} />
      {/* the drafting-paper frame draws itself */}
      <motion.rect x={16} y={125} width={358} height={57} rx={12} fill={CARD} stroke={ACC} strokeWidth={2.2}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "linear", opacity: { delay: 0.3, duration: 0.3 } }} />
      {/* row 1: the class tab stamps | the constructor slot waits */}
      <motion.g initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, ...EASE }} style={{ transformOrigin: "88px 141px" }}>
        <rect x={26} y={130} width={124} height={22} rx={7} fill={ACC} />
        <g data-dw-code="true"><Lbl x={88} y={141.5} size={16} weight={800} fill={CARD}>{L.className}</Lbl></g>
      </motion.g>
      <Fade delay={2.1}>
        <rect x={194} y={131} width={170} height={20} rx={7} fill={ACC} fillOpacity={0.1} stroke={ACC} strokeWidth={1.4} />
        <g data-dw-code="true"><Lbl x={279} y={141.5} size={16} weight={700} fill={ACC}>__init__(self)</Lbl></g>
      </Fade>
      {/* row 2: attribute names (violet, no values — no instances) | method boxes (green) */}
      <Fade delay={1.15}>
        <g data-dw-code="true"><Lbl x={100} y={166} size={16} weight={600} fill={VIOLET}>name · battery</Lbl></g>
      </Fade>
      <Fade delay={1.4}>
        <rect x={206} y={156} width={74} height={20} rx={7} fill="var(--panel)" stroke={GREEN} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={243} y={166.5} size={16} weight={600} fill={GREEN}>move()</Lbl></g>
        <rect x={286} y={156} width={82} height={20} rx={7} fill="var(--panel)" stroke={GREEN} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={327} y={166.5} size={16} weight={600} fill={GREEN}>charge()</Lbl></g>
      </Fade>
      {/* a dust shimmer crossing the idle blueprint */}
      <motion.rect x={20} y={129} width={56} height={49} fill={ACC} initial={{ opacity: 0, x: 0 }} animate={{ opacity: [0, 0.07, 0.07, 0], x: [0, 294] }}
        transition={{ delay: 2.4, duration: 1.2, ease: "linear", opacity: { delay: 2.4, duration: 1.2, times: [0, 0.12, 0.88, 1] } }} />
    </motion.g>
  );
}

/* ---------- step 2: birth through __init__ ---------- */
function StepBirth({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* the birth call RUNS (bar on it); the r1 rows: battery fresh */}
      <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
        <text key="birth-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET} fontWeight={700}>r1</tspan>
          <tspan fill={INK2}> = Robot(</tspan>
          <CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} />
          <tspan fill={INK2}>)</tspan>
        </text>,
      ]} />
      <VarsRows y0={96} pitch={19} rows={[
        { name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100", fresh: true },
      ]} />
      {/* the blueprint (left) + the ghost instance that will be born (right) */}
      <motion.rect x={16} y={128} width={170} height={54} rx={10} fill={CARD} stroke={ACC} strokeWidth={2.2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      <Fade delay={0.6}>
        <rect x={26} y={132} width={150} height={20} rx={7} fill={ACC} />
        <g data-dw-code="true"><Lbl x={101} y={142.5} size={16} weight={800} fill={CARD}>{L.className}</Lbl></g>
        <rect x={30} y={156} width={142} height={22} rx={7} fill={ACC} fillOpacity={0.1} stroke={ACC} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={101} y={167.5} size={16} weight={700} fill={ACC}>__init__(self)</Lbl></g>
      </Fade>
      <Fade delay={0.7}>
        <rect x={204} y={128} width={170} height={54} rx={10} fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="6 5" opacity={0.55} />
      </Fade>
      {/* the constructor call chip flies into __init__ */}
      <motion.g initial={{ opacity: 0, x: 195, y: 68 }} animate={{ opacity: [0, 1, 1, 0], x: [195, 150, 101], y: [68, 120, 167] }}
        transition={{ delay: 0.9, duration: 0.75, times: [0, 0.3, 0.55, 1], ease: "linear", opacity: { delay: 0.9, duration: 0.75, times: [0, 0.08, 0.88, 1] } }}>
        <Chip x={0} y={0} label={L.initChip} color={ACC} fontSize={16} h={24} glow lift />
      </motion.g>
      <motion.rect x={30} y={156} width={142} height={22} rx={7} fill={ACC} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ delay: 1.7, duration: 0.5, times: [0, 0.35, 1] }} />
      {/* the stamping arrow blueprint → instance, then the card STAMPS out */}
      <motion.path d="M 186 167 L 200 167" fill="none" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 0.4, ease: "linear" }} />
      <Fade delay={2.2}><g>{arrowHead(203, 167, 0, ACC, 7)}</g></Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.55] }} transition={{ delay: 2.35, duration: 0.8, times: [0, 0.35, 1] }}>
        <Aura x={330} y={158} r={30} color={ACC} pulse={false} /></motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.3, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "289px 155px" }}>
        <rect x={204} y={128} width={170} height={54} rx={10} fill={CARD} stroke={GREEN} strokeWidth={2.4} />
        <rect x={212} y={132} width={56} height={20} rx={7} fill={GREEN} />
        <Lbl x={240} y={142.5} size={16} weight={800} fill={CARD}>r1</Lbl>
        <Lbl x={240} y={167} size={16} weight={700} fill={GREEN}>{L.birth}</Lbl>
        <RobotGlyph x={328} y={157} lamp={false} />
      </motion.g>
      <Pop x={283} y={167} delay={3.35}><Check x={283} y={167} size={16} color={GREEN} /></Pop>
    </motion.g>
  );
}
