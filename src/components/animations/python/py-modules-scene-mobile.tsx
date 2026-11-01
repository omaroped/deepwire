"use client";

/* ============================================================
   Py-modules scene — MOBILE composition (D14-py phone lane,
   task 17-b). Below 640 px the 960×540 stage scaled labels to
   ~4.6 px — the P1 reject; authored AT the phone instead:
   Scene 390×680, hint lane ≤3 lines, step geometry y 110..430,
   readout card y 446..636, nothing under 16 u. Same truth,
   zero copied data (TEAM §12): the five desktop steps
   re-stacked in order, labels by reference (PyModulesLabels; the
   texts literal X1 rides the parts module); D15-line: every step runs the SHARED
   PyCodePanel (bar on the running line) and the bindings ride the
   phone-local MVars table. One importer: py-modules-scene.tsx
   (useNarrowViewport(640), SSR-safe D4l). The ≤400-line split
   (ORDERS 12:26, W6-P6.1): the phone primitives + steps 3/5 live in
   py-modules-scene-mobile-parts.tsx, imported back; step 4 STAYS here
   (the R7 flap law pins its source to this file).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import { PyCodePanel } from "./py-code-panel"; /* D15-line: the running line + bar, same machinery as desktop */
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { Hint, MCard, Fade, Stamp, Flight, arrowHead, FileGlyph, MCrate, MRow, MVars, MDoor, MFlap, StepFromImport, StepPackages } from "./py-modules-scene-mobile-parts";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

export function PyModulesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyModulesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFileToModule labels={L} /> : null}
      {step === 1 ? <StepImport labels={L} /> : null}
      {step === 2 ? <StepFromImport labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepMainGuard labels={L} /> : null}
      {step === 4 ? <StepPackages labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the file becomes a module ---------- */
function StepFileToModule({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the line that makes the file a module runs here */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> mytools</tspan>
          </text>,
        ]} />
      </Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 90, 150], scaleX: [1, 1, 0.5, 0.16] }} transition={{ delay: 0.3, duration: 1.9, times: [0, 0.2, 0.5, 1], ease: "linear" }} style={{ transformOrigin: "74px 260px" }}>
        <FileGlyph x={34} y={200} w={80} h={120} />
      </motion.g>
      <Fade delay={0.35}><Chip x={74} y={348} label={L.fileChip} color={CYAN} fontSize={16} h={28} /></Fade>
      <motion.path d="M 122 260 L 196 260" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.45, duration: 0.1 }}>{arrowHead(202, 260, 0, ACC)}</motion.g>
      <Fade delay={1.2}><Lbl x={160} y={238} size={16} weight={700} fill={ACC}>import</Lbl></Fade>
      {/* the crate stamps in; the plate relabels (D14-py) */}
      <motion.g initial={{ opacity: 0, scale: 1.18, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.0, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "288px 260px" }}>
        <Aura x={288} y={260} r={110} color={ACC} pulse={false} />
        <MCrate x={198} y={196} w={180} h={128} label="" />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.12, 0.52, 0.56, 1] }}>
          <Lbl x={288} y={196.5} size={16} weight={800} fill="var(--card)">{L.fileChip}</Lbl></motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.54, 0.62, 1] }}>
          <Lbl x={288} y={196.5} size={16} weight={800} fill="var(--card)">{L.moduleChip}</Lbl></motion.g>
        {["greet()", "helper()"].map((nm, i) => (
          <Stamp key={nm} x={288} y={252 + i * 36} delay={2.55 + i * 0.25} from={1.5}><MRow x={214} y={252 + i * 36} w={148} label={nm} color={GREEN} /></Stamp>
        ))}
      </motion.g>
      <Stamp x={362} y={214} delay={3.35}><Check x={362} y={214} size={16} color={GREEN} /></Stamp>
      <Fade delay={3.55}><Lbl x={288} y={352} size={16} fill={INK2}>{L.wholeModule}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.fileChip}{L.flowArrow}{L.moduleChip}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={CYAN}>{L.fileChip}</tspan><tspan fill={INK2}> → </tspan><tspan fill={ACC} fontWeight={800}>{L.moduleChip}</tspan></Lbl></g>
        <Lbl x={195} y={554} size={16} weight={700} fill={GREEN}>{L.wholeModule} ✓</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={592} size={16} fill={INK2}><tspan fill={GREEN}>greet()</tspan><tspan fill={INK2}> · </tspan><tspan fill={GREEN}>helper()</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: import fetches the whole module ---------- */
function StepImport({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the whole-module import runs; the binding it writes
          sits in the variables table beside the crate */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> math</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.5}><MVars x={252} y={180} w={114} title={L.varsTitle} rows={[{ name: "math", value: "module" }]} /></Fade>
      {/* the math crate drops onto the namespace shelf + settles */}
      <motion.g initial={{ opacity: 0, y: -150 }} animate={{ opacity: [0, 1, 1, 1], y: [-150, 6, -12, 0] }} transition={{ delay: 0.6, duration: 1.15, times: [0, 0.62, 0.8, 1], ease: "linear" }}>
        <MCrate x={36} y={232} w={196} h={124} label="math" slot="left" />
      </motion.g>
      {["pi", "sqrt()", "floor()", "sin()"].map((nm, i) => (
        <Stamp key={nm} x={134} y={254 + i * 26} delay={1.8 + i * 0.25}><MRow x={50} y={254 + i * 26} w={168} label={nm} color={GREEN} /></Stamp>
      ))}
      <motion.path d="M 24 368 L 244 368" fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={0.7}><Lbl x={134} y={390} size={16} fill={INK2}>{L.namespaceShelf}</Lbl></Fade>
      <motion.path d="M 40 292 L 110 292 L 140 320 L 140 392" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.45, duration: 0.45, ease: "linear" }} />
      <Flight xs={[40, 110, 140, 140]} ys={[292, 292, 320, 392]} times={[0, 0.42, 0.72, 1]} delay={2.8} dur={1.05}>
        <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={16} h={28} lift />
      </Flight>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={VIOLET}>{L.namespaced}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={CYAN} fontWeight={700}>math</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={600}>sqrt(16)</tspan></Lbl></g>
        <Stamp x={195} y={556} delay={3.9} from={1.5}>
          <g data-dw-code="true"><Lbl x={195} y={556} size={18} weight={800} fill={GREEN}>→ 4.0</Lbl></g>
        </Stamp>
        <Stamp x={300} y={556} delay={4.1}><Check x={300} y={556} size={16} color={GREEN} /></Stamp>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.pullOut}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: the __main__ guard — two doors ---------- */
function StepMainGuard({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the guard line runs; the __name__ binding it reads
          rides the variables table inside the direct-run door */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="guard-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>if</tspan><tspan fill={CYAN} fontWeight={600}> __name__</tspan><tspan fill={INK2}> == </tspan><tspan fill={GREEN} fontWeight={600}>{'"__main__"'}</tspan><tspan fill={INK2}>:</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.5}><Chip x={195} y={192} label={L.mainGuard} color={ACC} fontSize={16} h={28} /></Fade>
      <motion.path d="M 195 208 C 195 226 106 220 106 238" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.85, duration: 0.5, ease: "linear" }} />
      <motion.path d="M 195 208 C 195 226 294 220 294 238" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05, duration: 0.5, ease: "linear" }} />
      {/* LEFT — python mytools.py: the door opens and the block runs */}
      <Stamp x={106} y={254} delay={1.3}><Chip x={106} y={254} label={L.directRun} color={GREEN} fontSize={16} h={28} /></Stamp>
      <MDoor x={16} y={270} w={180} h={126} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.25, 1] }}>
        <MVars x={30} y={282} w={152} title={L.varsTitle} rows={[{ name: "__name__", value: '"__main__"' }]} />
        <motion.rect x={28} y={312} width={156} height={22} rx={6} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.1, 0.16] }} transition={{ delay: 1.9, duration: 1.0, times: [0, 0.3, 0.6, 1] }} />
        <g data-dw-code="true"><Lbl x={106} y={366} size={16} weight={600} fill={GREEN}>run_tests()</Lbl></g>
        <Stamp x={168} y={366} delay={2.5}><Check x={168} y={366} size={16} color={GREEN} /></Stamp>
      </motion.g>
      <motion.g initial={{ scaleX: 1, opacity: 1 }} animate={{ scaleX: [1, 0.72, 0.08], opacity: [1, 1, 0] }} transition={{ delay: 1.15, duration: 0.9, times: [0, 0.45, 1], ease: "linear" }} style={{ transformOrigin: "22px 333px" }}>
        <MFlap x={22} y={276} w={168} h={114} />
      </motion.g>
      <Fade delay={2.7}><Lbl x={106} y={414} size={16} fill={INK2}>{L.runsMain}</Lbl></Fade>
      {/* RIGHT — import mytools: the door stays shut */}
      <Stamp x={294} y={254} delay={1.55}><Chip x={294} y={254} label={L.imported} color={VIOLET} fontSize={16} h={28} /></Stamp>
      <MDoor x={204} y={270} w={180} h={126} danger />
      <motion.g initial={{ x: 0 }} animate={{ x: [0, -4, 4, -2, 0] }} transition={{ delay: 1.3, duration: 0.5, times: [0, 0.3, 0.55, 0.8, 1], ease: "linear" }}>
        <MFlap x={210} y={276} w={168} h={114} dashed />
        <g data-dw-code="true"><Lbl x={294} y={306} size={16} fill={STAGE}><tspan fill={VIOLET}>__name__</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>{'"mytools"'}</tspan></Lbl></g>
      </motion.g>
      <Fade delay={1.95}><Cross x={294} y={342} size={17} color={DANGER} /></Fade>
      <Fade delay={2.2}><Chip x={294} y={378} label={L.skipped} color={DANGER} fontSize={16} h={28} filled={false} /></Fade>
      <Fade delay={2.7}><Lbl x={294} y={414} size={16} fill={INK2}>{L.staysShut}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.mainGuard}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={GREEN} fontWeight={700}>python mytools.py</tspan></Lbl></g>
        <Check x={330} y={516} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>import mytools</tspan></Lbl></g>
        <Cross x={330} y={554} size={16} color={DANGER} />
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.staysShut}</Lbl>
      </MCard>
    </motion.g>
  );
}
