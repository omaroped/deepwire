"use client";

/* ============================================================
   Py-modules scene — MOBILE composition (D14-py phone lane,
   task 17-b). Below 640 px the 960×540 stage scaled labels to
   ~4.6 px — the P1 reject; authored AT the phone instead.

   PHONE-FIT (all five steps): the 390x680 canvas RETIRES with its
   last steps. On a 390x844 phone the stage frame is 240 px tall and
   the svg renders ~340 px wide, so the 680 u canvas scrolled inside
   the frame and its lower half (the crate, the two doors, the
   package folder and the readout card) was cut. s2/s4 are
   re-authored here and s5 in py-modules-scene-mobile-steps.tsx as
   compact 390x230 bounded-fit scenes — the py-dicts FL52 pattern,
   the same grid as s1/s3: hint <= 2 lines at y 17/37, the shared
   PyCodePanel at y 52 (bar on the running line), the §8 VarsRow
   (data-dw-vars) at y 100, the geometry above the DWG plate (top
   186), every Lbl size / Chip fontSize >= 16 u, labels by reference
   (PyModulesLabels; zero inline bilingual). s4 STAYS in this file
   (the R7 flap law pins its swing to this source).

   Disclosed retires (never a hide — the hint above and the
   narration card below the stage carry them verbatim):
   - s2 the readout card; namespaced (the s2 hint: «كل الأسماء تحت
     سقف اسمها» / "every name under its namespace roof"), the
     namespace shelf line + namespaceShelf, pullOut (the sqrt flight
     into math.sqrt(16) → 4.0 shows it), the fourth crate row sin();
   - s4 the readout card; mainGuard (the s4 hint names the guard),
     runsMain / staysShut (the narration: the run_tests() block runs
     on a direct run and is skipped on import; the open door + check
     and the dashed shut flap + skipped chip draw it);
   - s5 the readout card (its lines re-home on stage).
   One importer: py-modules-scene.tsx (useNarrowViewport(640)).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import { PyCodePanel } from "./py-code-panel"; /* D15-line: the running line + bar, same machinery as desktop */
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, Fade } from "./py-modules-kit";
import { Stamp, Flight, MCrate, MRow, MDoor, MFlap } from "./py-modules-scene-mobile-parts";
import { PyModulesFileFit, PyModulesFromFit, PyModulesPackagesFit, Hint, VarsRow } from "./py-modules-scene-mobile-steps";

const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";
const DWG = "DWG PY-12 · MODULES";

export function PyModulesMobileScene({ step, labels: L }: {
  step: number; stepT: number; labels: PyModulesLabels;
}) {
  /* all five steps ride the compact 390x230 bounded-fit redraws */
  if (step === 0) return <PyModulesFileFit labels={L} />;
  if (step === 1) return <PyModulesImportFit labels={L} />;
  if (step === 2) return <PyModulesFromFit labels={L} />;
  if (step === 3) return <PyModulesMainGuardFit labels={L} />;
  return <PyModulesPackagesFit labels={L} />;
}

/* ---------- s2: import math — the whole crate arrives ---------- */
const MEMBERS = [{ nm: "pi", x: 40 }, { nm: "sqrt()", x: 150 }, { nm: "floor()", x: 260 }];

function PyModulesImportFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        {/* D15-line: the whole-module import runs */}
        <Fade delay={0.15}>
          <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> math</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the §8 row: the import binds the module name */}
        <Fade delay={0.5}><VarsRow x={16} w={150} y={99} name="math" value="module" /></Fade>
        {/* the math crate drops in with every name under its roof */}
        <motion.g initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}>
          <MCrate x={16} y={128} w={358} h={54} label="math" />
        </motion.g>
        {MEMBERS.map((m, i) => (
          <Stamp key={m.nm} x={m.x + 45} y={164} delay={1.3 + i * 0.25}>
            <MRow x={m.x} y={164} w={90} h={24} label={m.nm} color={i === 1 ? AMBER : GREEN} />
          </Stamp>
        ))}
        {/* math.sqrt: the name is reached THROUGH the module */}
        <Flight xs={[195, 230, 262]} ys={[164, 130, 99]} times={[0, 0.5, 1]} delay={2.3} dur={0.8}>
          <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={16} h={24} />
        </Flight>
        <Fade delay={3.0}>
          <g data-dw-code="true"><Lbl x={200} y={99} size={16} anchor="start" fill={STAGE}><tspan fill={CYAN} fontWeight={700}>math</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={600}>sqrt(16)</tspan><tspan fill={INK2}> → </tspan><tspan fill={GREEN} fontWeight={800}>4.0</tspan></Lbl></g>
        </Fade>
        <Stamp x={364} y={99} delay={3.3}><Check x={364} y={99} size={16} color={GREEN} /></Stamp>
      </motion.g>
    </Scene>
  );
}

/* ---------- s4: the __main__ guard — two doors ---------- */
function PyModulesMainGuardFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        {/* D15-line: the guard line runs */}
        <Fade delay={0.15}>
          <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="guard-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>if</tspan><tspan fill={CYAN} fontWeight={600}> __name__</tspan><tspan fill={INK2}> == </tspan><tspan fill={GREEN} fontWeight={600}>{'"__main__"'}</tspan><tspan fill={INK2}>:</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the §8 row: on the direct run __name__ reads "__main__" */}
        <Fade delay={0.5}><VarsRow x={16} w={358} y={100} name="__name__" value={'"__main__"'} /></Fade>
        {/* LEFT — python mytools.py: the door opens and the block runs */}
        <MDoor x={16} y={116} w={150} h={66} />
        <Stamp x={91} y={133} delay={1.0}><Chip x={91} y={133} label={L.directRun} color={GREEN} fontSize={16} h={24} /></Stamp>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.25, 1] }}>
          <g data-dw-code="true"><Lbl x={80} y={163} size={16} weight={600} fill={GREEN}>run_tests()</Lbl></g>
          <Stamp x={146} y={163} delay={2.3}><Check x={146} y={163} size={16} color={GREEN} /></Stamp>
        </motion.g>
        <motion.g initial={{ scaleX: 1, opacity: 1 }} animate={{ scaleX: [1, 0.72, 0.08], opacity: [1, 1, 0] }} transition={{ delay: 1.15, duration: 0.9, times: [0, 0.45, 1], ease: "linear" }} style={{ transformOrigin: "22px 163px" }}>
          <MFlap x={22} y={148} w={138} h={30} />
        </motion.g>
        {/* RIGHT — import mytools: the door stays shut */}
        <MDoor x={174} y={116} w={200} h={66} danger />
        <Stamp x={226} y={133} delay={1.3}><Chip x={226} y={133} label={L.imported} color={VIOLET} fontSize={16} h={24} /></Stamp>
        <motion.g initial={{ x: 0 }} animate={{ x: [0, -4, 4, -2, 0] }} transition={{ delay: 1.3, duration: 0.5, times: [0, 0.3, 0.55, 0.8, 1], ease: "linear" }}>
          <rect x={180} y={148} width={188} height={30} rx={9} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} strokeDasharray="7 6" />
          <g data-dw-code="true"><Lbl x={274} y={163} size={16} fill={STAGE}><tspan fill={VIOLET}>__name__</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>{'"mytools"'}</tspan></Lbl></g>
        </motion.g>
        <Fade delay={2.0}><Chip x={322} y={133} label={L.skipped} color={DANGER} fontSize={16} h={24} filled={false} /></Fade>
      </motion.g>
    </Scene>
  );
}
