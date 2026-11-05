"use client";

/* ============================================================
   Py-oop guided scene (960×540) — DWG PY-11 · OOP
   The through-line: the class is a blueprint; objects are cast
   from it; inheritance copies the toolkit; super() dives home.
   1. blueprint — the class frame + method boxes DRAW themselves
      on drafting paper, the name stamps, nothing runs yet
   2. birth — the constructor chip flies into __init__, the
      instance card STAMPS out (1.4→1 + rotate), fields fill
   3. attributes & methods — the object card and its two wings;
      a call dot rides to move(), the button glows, the robot's
      lamp blinks and the body shifts, the result chip pops
   4. inheritance — the Robot→Drone bridge draws itself, three
      toolkit chips COPY across it (staggered), fly() stamps in
   5. super() (stepT-driven) — the call dot dives child→parent,
      the parent init flashes and runs first, the dot returns,
      order readout ① parent · ② child
   PHONE (D14-py): below 640 px PyOopMobileScene re-stacks this
      truth at 390×680 — same five steps and clocks, nothing under
      16 u; code rows stay hand-drawn data-dw-code islands.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Aura, MotionTrail } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyOopLabels } from "./py-oop-labels";
import { PY_OOP_SCENE_X1 } from "./py-oop-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, clamp01, win, routeAt, arrowHead, Pop, Fade, BlueprintFrame, ClassCode, RobotGlyph, FieldRow, MethodBox, MethodLbl, GhostSlot, ClassBox } from "./py-oop-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
/* D15 §8: the instance's attributes ride a PyVarsTable on s2, s3, s5
   (python3: Robot("رفيق") → name "رفيق", battery 100; Drone adds altitude 0). */
const NAME_V = `\u2066${PY_OOP_SCENE_X1}\u2069`;

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyOopMobileScene } from "./py-oop-scene-mobile";

export function PyOopScene({ step, stepT = 0, labels }: GuidedSceneProps<PyOopLabels>) {
  const L = labels;
  const narrow = useNarrowViewport(640);
  if (narrow) { return <PyOopMobileScene step={step} stepT={stepT} labels={L} />; } /* D14-py phone */
  return (
    <Scene title={L.title} dwg="DWG PY-11 · OOP" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepBlueprint labels={L} /> : null}
      {step === 1 ? <StepBirth labels={L} /> : null}
      {step === 2 ? <StepCard labels={L} /> : null}
      {step === 3 ? <StepInherit labels={L} /> : null}
      {step === 4 ? <StepSuper labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the class is a blueprint ---------- */

function StepBlueprint({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <BlueprintFrame x={250} y={150} w={460} h={310} tab={L.className} tabW={170} delay={0.3} grid />
      <Fade delay={0.6}><ClassCode x={14} y={160} w={226} line={[["class ", AMBER], ["Robot", ACC], [":", "var(--ink-2)"]]} name="Robot" title={L.varsTitle} /></Fade>
      {/* attributes drawn on paper — names only, no values (no instances) */}
      <Fade delay={1.15}><Lbl x={370} y={194} size={12.5} weight={700} fill={VIOLET}>{L.attributes}</Lbl></Fade>
      <Fade delay={1.2}><MethodLbl x={310} y={230} label="name" color={VIOLET} anchor="start" /></Fade>
      <motion.line x1={310} y1={244} x2={430} y2={244} stroke={VIOLET} strokeWidth={1.4} opacity={0.6}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 0.35, ease: "linear" }} />
      <Fade delay={1.45}><MethodLbl x={310} y={272} label="battery" color={VIOLET} anchor="start" /></Fade>
      <motion.line x1={310} y1={286} x2={430} y2={286} stroke={VIOLET} strokeWidth={1.4} opacity={0.6}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.55, duration: 0.35, ease: "linear" }} />
      {/* methods drawn as boxes */}
      <Fade delay={1.15}><Lbl x={600} y={194} size={12.5} weight={700} fill={GREEN}>{L.methods}</Lbl></Fade>
      <MethodBox x={505} y={212} w={190} h={40} draw delay={1.5} />
      <Fade delay={1.85}><MethodLbl x={600} y={232} label="move()" color={GREEN} /></Fade>
      <MethodBox x={505} y={264} w={190} h={40} draw delay={1.75} />
      <Fade delay={2.1}><MethodLbl x={600} y={284} label="charge()" color={GREEN} /></Fade>
      {/* the constructor slot waits */}
      <Fade delay={2.2}>
        <rect x={300} y={330} width={360} height={44} rx={9} fill={ACC} opacity={0.1} />
        <rect x={300} y={330} width={360} height={44} rx={9} fill="none" stroke={ACC} strokeWidth={1.6} />
        <MethodLbl x={480} y={352} label="__init__(self)" color={ACC} weight={700} />
      </Fade>
      {/* a dust shimmer crossing the idle blueprint */}
      <motion.rect x={0} y={160} width={90} height={280} fill={ACC}
        initial={{ opacity: 0, x: 255 }} animate={{ opacity: [0, 0.07, 0.07, 0], x: [255, 615] }}
        transition={{ delay: 2.4, duration: 1.2, ease: "linear", opacity: { delay: 2.4, duration: 1.2, times: [0, 0.12, 0.88, 1] } }} />
      <Fade delay={2.7}>
        <Lbl x={480} y={486} size={12.5} fill="var(--ink-3)">{L.blueprint} · {L.noInstances}</Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: birth through __init__ ---------- */

function StepBirth({ labels: L }: { labels: PyOopLabels }) {
  const ANG = (Math.atan2(-12, 84) * 180) / Math.PI;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      {/* the D15 shared panel — the birth call runs */}
      <Fade delay={0.25} y={-8}>
        <PyCodePanel x={280} y={145} w={360} active={0} size={13.5} lines={[
          <text key="birth-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>r1</tspan>
            <tspan fill="var(--ink-2)"> = Robot(</tspan>
            <CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} />
            <tspan fill="var(--ink-2)">)</tspan>
          </text>,
        ]} />
      </Fade>
      {/* the blueprint (left) + the ghost instance that will be born (right) */}
      <BlueprintFrame x={120} y={240} w={280} h={200} tab={L.className} tabW={150} delay={0.45} />
      <Fade delay={0.6}>
        <rect x={580} y={240} width={280} height={170} rx={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="6 5" opacity={0.55} />
        <rect x={660} y={226} width={120} height={28} rx={9} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" opacity={0.5} />
        <GhostSlot x={604} y={326} w={232} h={28} />
        <GhostSlot x={604} y={362} w={232} h={28} />
      </Fade>
      {/* the constructor call chip flies into __init__ */}
      <motion.g initial={{ opacity: 0, x: 443, y: 178 }} animate={{ opacity: [0, 1, 1, 0], x: [443, 395, 370, 260], y: [178, 202, 262, 342] }}
        transition={{ delay: 0.9, duration: 0.75, times: [0, 0.3, 0.55, 1], ease: "linear", opacity: { delay: 0.9, duration: 0.75, times: [0, 0.08, 0.88, 1] } }}>
        <Chip x={0} y={0} label={L.initChip} color={ACC} fontSize={12} h={26} glow lift />
      </motion.g>
      <Fade delay={0.9}>
        <rect x={150} y={320} width={220} height={44} rx={9} fill={ACC} opacity={0.1} />
        <rect x={150} y={320} width={220} height={44} rx={9} fill="none" stroke={ACC} strokeWidth={1.6} />
        <MethodLbl x={260} y={342} label="__init__(self)" color={ACC} weight={700} />
      </Fade>
      <motion.rect x={150} y={320} width={220} height={44} rx={9} fill={ACC}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ delay: 1.7, duration: 0.5, times: [0, 0.35, 1] }} />
      {/* the stamping arrow blueprint → instance */}
      <motion.path d="M 400 352 L 490 352 L 574 340" fill="none" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 0.45, ease: "linear" }} />
      <Fade delay={2.3}><g>{arrowHead(574, 340, ANG, ACC)}</g></Fade>
      {/* birth flash behind the card, then the card STAMPS out of the blueprint */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.55] }} transition={{ delay: 2.35, duration: 0.8, times: [0, 0.35, 1] }}>
        <Aura x={720} y={325} r={70} color={ACC} pulse={false} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.3, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "720px 325px" }}>
        <rect x={580} y={240} width={280} height={170} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
        <rect x={660} y={226} width={120} height={28} rx={9} fill={GREEN} />
        <Lbl x={720} y={240.5} size={12.5} weight={800} anchor="middle" fill="var(--card)">r1</Lbl>
        <RobotGlyph x={720} y={295} />
      </motion.g>
      {/* attribute fields fill one-by-one */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.8, ...EASE }} style={{ transformOrigin: "720px 340px" }}>
        <FieldRow x={604} y={340} w={232} code={`name = ${PY_OOP_SCENE_X1}`} />
      </motion.g>
      <motion.rect x={604} y={326} width={232} height={28} rx={7} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.8, duration: 0.5, times: [0, 0.35, 1] }} />
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.05, ...EASE }} style={{ transformOrigin: "720px 376px" }}>
        <FieldRow x={604} y={376} w={232} code="battery = 100" />
      </motion.g>
      <motion.rect x={604} y={362} width={232} height={28} rx={7} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 3.05, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={876} y={238} delay={3.35}><Check x={876} y={238} size={15} color={GREEN} /></Pop>
      <Fade delay={3.1} y={8}>
        <PyVarsTable x={610} y={424} w={250} title={L.varsTitle} rows={[{ name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100", fresh: true }]} />
      </Fade>
      <Fade delay={3.5} y={8}><Chip x={480} y={482} label={L.birth} color={GREEN} fontSize={12} h={26} /></Fade>
    </motion.g>
  );
}

/* ---------- Step 3: attributes & methods ---------- */

function StepCard({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {/* the object core */}
      <Fade delay={0.25}>
        <rect x={390} y={200} width={180} height={180} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <rect x={444} y={186} width={92} height={28} rx={9} fill={ACC} />
        <Lbl x={490} y={200.5} size={12.5} weight={800} anchor="middle" fill="var(--card)">r1</Lbl>
      </Fade>
      <Fade delay={0.4}>
        <motion.g initial={{ x: 0 }} animate={{ x: [0, 14, 0, 14, 0] }}
          transition={{ delay: 2.75, duration: 1.0, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" }}>
          <RobotGlyph x={480} y={262} lamp={false} />
          <motion.circle cx={480} cy={230} r={3.6} fill={AMBER} initial={{ opacity: 0.35 }}
            animate={{ opacity: [0.35, 1, 0.2, 1, 0.35] }} transition={{ delay: 2.75, duration: 1.0, times: [0, 0.25, 0.5, 0.75, 1] }} />
        </motion.g>
      </Fade>
      {/* attributes wing */}
      <Fade delay={0.5} y={12}>
        <rect x={110} y={200} width={190} height={150} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={205} y={224} size={12.5} weight={700} fill={VIOLET}>{L.attributes}</Lbl>
        <FieldRow x={124} y={254} w={162} code={`name = ${PY_OOP_SCENE_X1}`} />
        <FieldRow x={124} y={290} w={162} code="battery = 100" />
        <FieldRow x={124} y={326} w={162} code="_battery" dim lock />
      </Fade>
      <Fade delay={0.9}><line x1={300} y1={275} x2={390} y2={275} stroke={VIOLET} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.6} /></Fade>
      {/* methods wing */}
      <Fade delay={0.75} y={12}>
        <rect x={660} y={200} width={190} height={150} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={755} y={224} size={12.5} weight={700} fill={GREEN}>{L.methods}</Lbl>
        <MethodBox x={676} y={240} w={158} h={38} />
        <MethodLbl x={755} y={259} label="charge()" color={GREEN} />
        <MethodBox x={676} y={290} w={158} h={38} />
        <MethodLbl x={755} y={309} label="move()" color={GREEN} />
      </Fade>
      <Fade delay={0.9}><line x1={570} y1={275} x2={660} y2={275} stroke={GREEN} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.6} /></Fade>
      {/* the call: route draws, the dot rides, the button glows */}
      <motion.path d="M 630 453 L 720 420 L 755 338" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.55}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.8, duration: 0.4, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 630, y: 453 }} animate={{ opacity: [0, 1, 1, 0], x: [630, 720, 755], y: [453, 420, 338] }}
        transition={{ delay: 2.25, duration: 0.45, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 2.25, duration: 0.45, times: [0, 0.1, 0.85, 1] } }}>
        <circle r={6} fill={CYAN} className="dw-glow-python" />
      </motion.g>
      <motion.rect x={676} y={290} width={158} height={38} rx={9} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.07, 0.16] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      <motion.rect x={676} y={290} width={158} height={38} rx={9} fill="none" stroke={GREEN} strokeWidth={2.4} className="dw-glow-python"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.75, 1] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      {/* the D15 shared panel — the method call runs */}
      <Fade delay={1.4} y={10}>
        <PyCodePanel x={330} y={439} w={300} active={0} size={13.5} lines={[
          <text key="move-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>r1</tspan>
            <tspan fill={CYAN}>.move()</tspan>
          </text>,
        ]} />
      </Fade>
      <Pop x={480} y={403} delay={3.3}><Chip x={480} y={403} label={L.moveResult} color={GREEN} fontSize={12} h={26} /></Pop>
      <Pop x={572} y={403} delay={3.5}><Check x={572} y={403} size={16} color={GREEN} /></Pop>
      <Fade delay={1.0} y={8}>
        <PyVarsTable x={770} y={372} w={176} title={L.varsTitle} rows={[{ name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100" }]} />
      </Fade>
      <Fade delay={3.2}><Chip x={195} y={470} label={L.privateNote} color={AMBER} fontSize={12} h={26} /></Fade>
    </motion.g>
  );
}

/* ---------- Step 4: inheritance bridges across ---------- */

const KIT = [
  { label: "name", px: 365, sx: 325, color: VIOLET },
  { label: "battery", px: 455, sx: 415, color: VIOLET },
  { label: "move()", px: 545, sx: 505, color: GREEN },
];
const FLY_D = [1.95, 2.2, 2.45];

function StepInherit({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      <BlueprintFrame x={300} y={140} w={360} h={110} tab={L.className} tabW={170} delay={0.25} />
      <Fade delay={0.9}>
        <Note x={710} y={180} w={190} title={L.inheritance} lines={[L.droneInherits]} color={ACC} />
      </Fade>
      {/* the parent toolkit */}
      {KIT.map((c, i) => (
        <Fade key={`p-${c.label}`} delay={0.55 + i * 0.25} y={8}>
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ delay: FLY_D[i], duration: 0.25 }}>
            <Chip x={c.px} y={195} label={c.label} color={c.color} fontSize={12} h={30} />
          </motion.g>
        </Fade>
      ))}
      {/* the child frame + landing docks */}
      <BlueprintFrame x={280} y={330} w={400} h={132} tab={L.childClass} tabW={170} tabCX={370} tabColor={AMBER} delay={0.8} />
      <Fade delay={0.9}><ClassCode x={20} y={330} w={240} line={[["class ", AMBER], ["Drone", AMBER], ["(", "var(--ink-2)"], ["Robot", ACC], ["):", "var(--ink-2)"]]} name="Drone" title={L.varsTitle} /></Fade>
      <Fade delay={1.0}>
        <g>{KIT.map((c) => <GhostSlot key={`s-${c.label}`} x={c.sx - 40} y={380} w={80} h={32} />)}</g>
      </Fade>
      {/* the bridge draws itself */}
      <motion.path d="M 480 254 L 480 302" fill="none" stroke={ACC} strokeWidth={2.6}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={1.8}>{arrowHead(480, 312, 90, ACC)}</Fade>
      <Fade delay={1.7}>
        <g stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.55}>
          <line x1={440} y1={254} x2={440} y2={302} />
          <line x1={520} y1={254} x2={520} y2={302} />
          <line x1={440} y1={268} x2={520} y2={268} />
          <line x1={440} y1={285} x2={520} y2={285} />
        </g>
      </Fade>
      {/* toolkit chips COPY across the bridge, staggered */}
      {KIT.map((c, i) => (
        <g key={`f-${c.label}`}>
          <motion.g initial={{ opacity: 0, x: c.px, y: 195 }} animate={{ opacity: [0, 1, 1, 0], x: [c.px, 480, 480, c.sx], y: [195, 268, 358, 396] }}
            transition={{ delay: FLY_D[i], duration: 0.65, times: [0, 0.38, 0.6, 1], ease: "linear", opacity: { delay: FLY_D[i], duration: 0.65, times: [0, 0.08, 0.88, 1] } }}>
            <Chip x={0} y={0} label={c.label} color={c.color} fontSize={12} h={30} lift />
          </motion.g>
          <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: FLY_D[i] + 0.58, ...EASE }} style={{ transformOrigin: `${c.sx}px 396px` }}>
            <Chip x={c.sx} y={396} label={c.label} color={c.color} fontSize={12} h={30} />
          </motion.g>
        </g>
      ))}
      {/* the child's own addition */}
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 3.2, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: "615px 396px" }}>
        <Chip x={615} y={396} label="fly()" color={AMBER} fontSize={12} h={30} />
      </motion.g>
      <Fade delay={3.45}><Chip x={585} y={440} label={L.ownAdd} color={AMBER} fontSize={12} h={26} /></Fade>
      <Pop x={610} y={290} delay={3.55}><Check x={610} y={290} size={15} color={GREEN} /></Pop>
      <Fade delay={3.65} y={8}><Chip x={440} y={484} label={L.inheritedKit} color={ACC} fontSize={12} h={24} /></Fade>
    </motion.g>
  );
}

/* ---------- Step 5: super() — the stepT-driven dive ---------- */

const DIVE: Array<[number, number]> = [[300, 214], [336, 250], [430, 286], [478, 306]];
const BACK: Array<[number, number]> = [[480, 350], [480, 402], [480, 434]];

function StepSuper({ labels: L, stepT }: { labels: PyOopLabels; stepT: number }) {
  const u = clamp01(stepT);
  const flash = win(u, 0.05, 0.06) * (1 - win(u, 0.14, 0.06));
  const diveF = win(u, 0.06, 0.22);
  const pFlash = win(u, 0.3, 0.08) * (1 - win(u, 0.44, 0.08));
  const pRow = win(u, 0.34, 0.06);
  const backF = win(u, 0.48, 0.2);
  const cFlash = win(u, 0.68, 0.06) * (1 - win(u, 0.78, 0.06));
  const aRow = win(u, 0.72, 0.06);
  const dive = routeAt(DIVE, diveF);
  const back = routeAt(BACK, backF);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {/* the D15 shared panel — the child's __init__; the authored green
          flash stays (the super()-call semantic, painted after the rows
          exactly as accepted, re-tracked onto the 26 u row pitch); the
          bar STEPS to line 3 `self.altitude = 0` when the child
          continues (ORDERS c58ed614 item 1, the settled-state truth) */}
      <Fade delay={0.25} y={-8}>
        <PyCodePanel x={240} y={149} w={480} size={13.5} active={u >= 0.72 ? 2 : 1} lines={[
          <text key="init-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>def </tspan>
            <tspan fill={CYAN}>__init__</tspan>
            <tspan fill="var(--ink-2)">(</tspan>
            <tspan fill={VIOLET}>self, name</tspan>
            <tspan fill="var(--ink-2)">):</tspan>
          </text>,
          <text key="super-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={GREEN}>super()</tspan>
            <tspan fill={CYAN}>.__init__</tspan>
            <tspan fill="var(--ink-2)">(</tspan>
            <tspan fill={VIOLET}>name</tspan>
            <tspan fill="var(--ink-2)">)</tspan>
          </text>,
          <text key="alt-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>self</tspan>
            <tspan fill={VIOLET}>.altitude</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={CYAN}>0</tspan>
          </text>,
        ]} />
        <rect x={258} y={176} width={212} height={26} rx={6} fill={GREEN} opacity={flash * 0.16} />
      </Fade>
      <Fade delay={0.5} y={10}>
        <ClassBox x={330} y={270} w={300} h={76} color={ACC} title="Robot.__init__" sub="name · battery = 100" tint={pFlash} rowGlow={pRow} />
      </Fade>
      <Fade delay={0.65} y={10}>
        <ClassBox x={330} y={400} w={300} h={76} color={AMBER} title="Drone.__init__" sub="altitude = 0" tint={cFlash} rowGlow={aRow} />
      </Fade>
      <Fade delay={0.9}><Chip x={560} y={373} label={L.superChip} color={GREEN} fontSize={12} h={26} /></Fade>
      {/* the call dot dives child → parent (every frame a pure fn of stepT) */}
      {diveF > 0 && diveF < 1 ? (
        <g transform={`translate(${dive[0]} ${dive[1]})`} opacity={Math.min(1, diveF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={ACC} width={4} len={22} />
          <circle r={8} fill={ACC} className="dw-glow-python" />
        </g>
      ) : null}
      {/* the parent init runs first — then the dot returns and the child continues */}
      {backF > 0 && backF < 1 ? (
        <g transform={`translate(${back[0]} ${back[1]})`} opacity={Math.min(1, backF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={AMBER} width={4} len={22} />
          <circle r={8} fill={AMBER} className="dw-glow-python" />
        </g>
      ) : null}
      {/* order readout: 1 parent · 2 child */}
      <g opacity={win(u, 0.78, 0.06)}>
        <Chip x={790} y={296} label={`① ${L.parentRuns}`} color={GREEN} fontSize={12} h={27} />
      </g>
      <g opacity={win(u, 0.86, 0.06)}>
        <Chip x={790} y={340} label={`② ${L.thenChild}`} color={AMBER} fontSize={12} h={27} />
      </g>
      {/* D15 §8: self's attributes appear as each init writes them */}
      <Fade delay={0.8}>
        <PyVarsTable x={690} y={372} w={250} title={L.varsTitle} rows={[
          ...(pRow > 0 ? [{ name: "self.name", value: NAME_V }, { name: "self.battery", value: "100", fresh: aRow <= 0 }] : []),
          ...(aRow > 0 ? [{ name: "self.altitude", value: "0", fresh: true }] : []),
        ]} />
      </Fade>
      <g opacity={win(u, 0.92, 0.06)}>
        <Check x={650} y={438} size={15} color={GREEN} />
      </g>
    </motion.g>
  );
}
