"use client";

/* ============================================================
   Py-modules guided scene (960×540) — DWG PY-12 · MODULES
   The through-line: import opens doors between files — it
   never copies code.
   1. mytools.py folds into a module crate; the plate relabels
      mytools.py → mytools; export chips stamp on
   2. the math crate drops onto the namespace shelf with a
      settle bounce; math.sqrt(16) pulls the sqrt chip out
      through the crate slot — the result 4.0 stamps
   3. from/import/as (stepT-driven): the crate gate swings
      open, ONE chip pulls through, its tag flips sqrt → root
   4. the __main__ guard: two doors — python mytools.py opens
      and the launch block runs; import mytools stays shut
   5. the shop/ folder falls open, cart.py + prices.py slide
      in, __init__.py stamps the tab, the shop.cart route draws
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura, CodeTspan } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyModulesLabels } from "./py-modules-labels";
import { PY_MODULES_SCENE_X4 } from "./py-modules-scene-texts";
import {
  ACC, CYAN, GREEN, AMBER, VIOLET,
  Fade, Pop, Crate, CrateRow, CodeRow, FileDoc, DoorFrame, DoorFlap,
  FolderBack, FolderFlap, arrowHead, routeAt, win, clamp01,
} from "./py-modules-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyModulesMobileScene } from "./py-modules-scene-mobile";

export function PyModulesScene({ step, stepT = 0, labels }: GuidedSceneProps<PyModulesLabels>) {
  const L = labels;
  const narrow = useNarrowViewport(640);
  if (narrow) { return <PyModulesMobileScene step={step} stepT={stepT} labels={L} />; } /* D14-py phone */
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFileToModule labels={L} /> : null}
      {step === 1 ? <StepImport labels={L} /> : null}
      {step === 2 ? <StepFromImport labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepMainGuard labels={L} /> : null}
      {step === 4 ? <StepPackages labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the file becomes a module ---------- */

/* D15 skip: step 1 runs no code — it shows a file being saved as a
   module, so there is no line to highlight and no variable bound yet. */
function StepFileToModule({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the file — mytools.py */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ delay: 0.75, duration: 1.5, times: [0, 0.12, 0.3, 1] }}>
          <FileDoc x={130} y={180} w={130} h={170} />
        </motion.g>
        <Chip x={195} y={388} label={L.fileChip} color={CYAN} fontSize={12.5} h={27} />
      </motion.g>

      {/* the fold — the file squashes and flies into the crate */}
      <motion.g initial={{ opacity: 0, x: 0, y: 0, scaleX: 1, rotate: 0 }}
        animate={{ opacity: [0, 1, 1, 0], x: [0, 230, 500, 540], y: [0, 12, 4, 0], scaleX: [1, 0.72, 0.32, 0.14], rotate: [0, -7, 5, 0] }}
        transition={{ delay: 0.75, duration: 1.5, times: [0, 0.3, 0.7, 1], ease: "linear" }} style={{ transformOrigin: "195px 265px" }}>
        <FileDoc x={130} y={180} w={130} h={170} />
      </motion.g>

      {/* the import bridge draws itself */}
      <motion.path d="M 300 292 L 566 292" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.95, duration: 0.6, ease: "linear" }} />
      <Pop x={578} y={292} delay={1.5}>{arrowHead(578, 292, 0, ACC)}</Pop>
      <Fade delay={1.2} y={-6}>
        <Lbl x={433} y={274} size={12.5} weight={700} fill={ACC}>import</Lbl>
      </Fade>

      {/* the module crate stamps in where the file lands */}
      <motion.g initial={{ opacity: 0, scale: 1.18, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.0, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "750px 290px" }}>
        <Aura x={750} y={290} r={140} color={ACC} pulse={false} />
        <Crate x={620} y={200} w={260} h={180} label="" />
        {/* the plate relabels: mytools.py → mytools */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.12, 0.52, 0.56, 1] }}>
          <Lbl x={750} y={200.5} size={13} weight={800} fill="var(--card)">mytools.py</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.54, 0.62, 1] }}>
          <Lbl x={750} y={200.5} size={13} weight={800} fill="var(--card)">{L.moduleChip}</Lbl>
        </motion.g>
        {/* export chips stamp on the crate face */}
        {["greet()", "helper()"].map((nm, i) => (
          <motion.g key={nm} initial={{ opacity: 0, scale: 1.5, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 2.55 + i * 0.25, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: `750px ${264 + i * 52}px` }}>
            <CrateRow x={645} y={264 + i * 52} w={210} label={nm} color={GREEN} />
          </motion.g>
        ))}
      </motion.g>

      <Pop x={862} y={214} delay={3.35}><Check x={862} y={214} size={17} color={GREEN} /></Pop>
      <Fade delay={3.55}>
        <Lbl x={750} y={412} size={12.5} fill="var(--ink-2)">{L.wholeModule}</Lbl>
      </Fade>

      {/* D15-line: the line that makes the file a module runs here —
          no variable state on this step (the import binds the module
          name only on the NEXT step's import) */}
      <Fade delay={0.5} y={-6}>
        <PyCodePanel x={350} y={430} w={260} lineNumbers={false} active={0} lines={[
          <text key="import-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>import</tspan>
            <tspan fill={CYAN}> mytools</tspan>
          </text>,
        ]} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: import fetches the whole module ---------- */

function StepImport({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the import line */}
      <Fade delay={0.2}>
        {/* the D15 shared panel — the import line runs */}
        <PyCodePanel x={330} y={134} w={300} active={0} size={14} lines={[
          [["import", AMBER], [" math", CYAN]],
        ]} />
        {/* the §8 variables table — the module binding */}
        <PyVarsTable x={660} y={134} w={180} title={L.varsTitle}
          rows={[{ name: "math", value: "module", fresh: true }]} />
      </Fade>

      {/* the namespace shelf draws itself */}
      <motion.path d="M 560 356 L 900 356" fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={0.7}>
        <Lbl x={705} y={378} size={12.5} fill="var(--ink-2)">{L.namespaceShelf}</Lbl>
      </Fade>

      {/* the math crate drops onto the shelf + settles */}
      <motion.g initial={{ opacity: 0, y: -150 }} animate={{ opacity: [0, 1, 1, 1], y: [-150, 6, -12, 0] }}
        transition={{ delay: 0.6, duration: 1.15, times: [0, 0.62, 0.8, 1], ease: "linear" }}>
        <Crate x={560} y={206} w={280} h={150} label="math" slot="left" />
      </motion.g>

      {/* the crate's tools pop in */}
      {["pi", "sqrt()", "floor()", "sin()"].map((nm, i) => (
        <Pop key={nm} x={700} y={240 + i * 30} delay={1.8 + i * 0.25}>
          <CrateRow x={590} y={240 + i * 30} w={220} label={nm} color={GREEN} />
        </Pop>
      ))}

      {/* the pull route draws, then the sqrt chip rides it out of the slot */}
      <motion.path d="M 600 281 L 520 281 L 452 318 L 358 318" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" initial={{ pathLength: 0, opacity: 0.8 }} animate={{ pathLength: 1, opacity: 0.8 }} transition={{ delay: 2.45, duration: 0.45, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 600, y: 281 }} animate={{ opacity: [0, 1, 1, 1], x: [600, 520, 452, 358], y: [281, 281, 318, 318] }}
        transition={{ delay: 2.8, duration: 1.05, times: [0, 0.42, 0.72, 1], ease: "linear" }}>
        <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={12.5} h={26} lift />
      </motion.g>

      {/* the namespaced call card */}
      <Fade delay={0.45}>
        <rect x={100} y={254} width={290} height={136} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={245} y={282} size={12.5} fill={VIOLET}>{L.namespaced}</Lbl>
        <rect x={336} y={300} width={44} height={36} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" />
        <CodeRow x={228} y={318} size={13.5} anchor="middle">
          <tspan fill={CYAN}>math</tspan>
          <tspan fill="var(--ink-2)">.</tspan>
          <tspan fill={GREEN}>sqrt(16)</tspan>
        </CodeRow>
        <motion.g initial={{ opacity: 0, scale: 1.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.9, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: "245px 360px" }}>
          <Lbl x={245} y={360} size={19} weight={800} fill={GREEN}>→ 4.0</Lbl>
        </motion.g>
        <Pop x={352} y={360} delay={4.1}><Check x={352} y={360} size={16} color={GREEN} /></Pop>
      </Fade>

      <Fade delay={2.5}>
        <Lbl x={475} y={256} size={12.5} fill="var(--ink-2)">{L.pullOut}</Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 3: from … import … as (stepT-driven) ---------- */

const PULL2: Array<[number, number]> = [[244, 282], [402, 282], [520, 302], [660, 302]];

function StepFromImport({ labels: L, stepT }: { labels: PyModulesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const gate = win(0.06, 0.26, u);
  const dim = 1 - 0.68 * gate;
  const pull = win(0.16, 0.46, u);
  const [fx, fy] = routeAt(PULL2, pull);
  const shown = win(0.16, 0.3, u);
  const flyerV = shown * (1 - win(0.42, 0.48, u));
  const tagV = win(0.44, 0.52, u);
  const flip = win(0.5, 0.66, u);
  const sq = Math.max(0.05, Math.abs(1 - 2 * flip));
  const aliased = flip >= 0.5;
  const settled = win(0.66, 0.72, u);
  const resultV = win(0.7, 0.78, u);
  const checkV = win(0.86, 0.92, u);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* the line */}
      <Fade delay={0.2}>
        {/* the D15 shared panel — the from-import line runs */}
        <PyCodePanel x={250} y={134} w={460} active={0} size={13.5} lines={[
          [["from", AMBER], [" math", CYAN], [" import", AMBER], [" sqrt", GREEN], [" as", AMBER], [" root", VIOLET]],
        ]} />
        {/* §8 table (python3: root → <built-in function sqrt>) */}
        <PyVarsTable x={724} y={134} w={200} title={L.varsTitle}
          rows={[{ name: "root", value: "built-in sqrt", fresh: true }]} />
      </Fade>

      {/* the math crate — the gate sits on its right wall */}
      <Crate x={120} y={190} w={280} h={180} label="math" />
      <g opacity={dim}>
        <CrateRow x={145} y={240} w={230} label="pi" color={GREEN} />
        <CrateRow x={145} y={330} w={230} label="floor()" color={GREEN} />
      </g>
      <CrateRow x={145} y={285} w={230} label="sqrt()" color={AMBER} opacity={1 - shown} />
      <g style={{ transformOrigin: "403px 265px", transform: `rotate(${-80 * gate}deg)` }}>
        <rect x={396} y={263} width={14} height={44} rx={4} fill={ACC} opacity={0.9} />
      </g>
      <g opacity={win(0.3, 0.38, u)}>
        <Lbl x={260} y={394} size={12.5} fill="var(--ink-2)">{L.othersStay}</Lbl>
      </g>

      {/* the pull route + the one chip that comes through */}
      <motion.path d="M 244 282 L 402 282 L 520 302 L 660 302" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" opacity={0.8 * pull} initial={{ pathLength: 0 }} animate={{ pathLength: pull }} transition={{ duration: 0.05, ease: "linear" }} />
      <g transform={`translate(${fx} ${fy})`} opacity={flyerV}>
        <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={12.5} h={26} lift />
      </g>

      {/* the direct-name card: the tag flips sqrt → root in place */}
      <Fade delay={0.45}>
        <rect x={560} y={224} width={320} height={160} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={720} y={252} size={12.5} fill={VIOLET}>{L.directName}</Lbl>
      </Fade>
      <rect x={620} y={282} width={96} height={40} rx={9} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" opacity={0.7} />
      <g opacity={tagV}>
        <g style={{ transformOrigin: "668px 302px", transform: `scaleX(${sq})` }}>
          <rect x={620} y={282} width={96} height={40} rx={9} fill="var(--panel)" stroke={aliased ? VIOLET : GREEN} strokeWidth={2} />
        </g>
        <g opacity={aliased ? 0 : 1}>
          <Lbl x={668} y={302.5} size={13} weight={700} fill={GREEN}>sqrt</Lbl>
        </g>
        <g opacity={aliased ? 1 : 0}>
          <Lbl x={668} y={302.5} size={13} weight={700} fill={VIOLET}>root</Lbl>
        </g>
      </g>
      <g opacity={settled}>
        <path d="M 726 302 L 752 302" stroke={AMBER} strokeWidth={2} fill="none" />
        {arrowHead(760, 302, 0, AMBER, 8)}
        <Chip x={812} y={302} label={L.aliasChip} color={AMBER} fontSize={12} h={26} />
      </g>
      <g opacity={resultV}>
        <CodeRow x={720} y={356} size={13.5} anchor="middle">
          <tspan fill={VIOLET}>root(9)</tspan>
          <tspan fill="var(--ink-2)"> → </tspan>
          <tspan fill={CYAN}>3.0</tspan>
        </CodeRow>
      </g>
      <g opacity={checkV}>
        <Check x={852} y={356} size={16} color={GREEN} />
      </g>
    </motion.g>
  );
}

/* ---------- Step 4: the __main__ guard — two doors ---------- */

function StepMainGuard({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the shared guard line + chip */}
      <Fade delay={0.2}>
        {/* the D15 shared panel — the guard line (the authored centre
            anchor becomes the panel's start anchor; same tokens) */}
        <PyCodePanel x={280} y={135} w={400} active={0} size={13.5} lines={[
          [["if", AMBER], [" __name__", CYAN], [" == ", "var(--ink-2)"], ['"__main__"', GREEN], [":", "var(--ink-2)"]],
        ]} />
        {/* §8 table — the direct run (python3: __name__ → "__main__") */}
        <PyVarsTable x={700} y={135} w={200} title={L.varsTitle}
          rows={[{ name: "__name__", value: '"__main__"', fresh: true }]} />
      </Fade>
      <Pop x={480} y={200} delay={0.6}><Chip x={480} y={200} label={L.mainGuard} color={ACC} fontSize={12.5} h={27} /></Pop>

      {/* the guard splits to both doors */}
      <motion.path d="M 480 218 C 480 240 265 232 265 252" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.85, duration: 0.5, ease: "linear" }} />
      <motion.path d="M 480 218 C 480 240 695 232 695 252" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05, duration: 0.5, ease: "linear" }} />

      {/* LEFT — python mytools.py: the door opens */}
      <Pop x={265} y={226} delay={1.3}><Chip x={265} y={226} label={L.directRun} color={GREEN} fontSize={12} h={26} /></Pop>
      <DoorFrame x={130} y={252} w={270} h={166} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.25, 1] }}>
        <CodeRow x={265} y={290} size={12.5} anchor="middle">
          <tspan fill={CYAN}>__name__</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={GREEN}>&quot;__main__&quot;</tspan>
        </CodeRow>
        <motion.rect x={152} y={312} width={226} height={40} rx={8} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.1, 0.16] }} transition={{ delay: 1.9, duration: 1.0, times: [0, 0.3, 0.6, 1] }} />
        <CodeRow x={265} y={332} size={13} anchor="middle">
          <tspan fill={CYAN}>run_tests()</tspan>
          <tspan fill="var(--ink-2)"> · </tspan>
          <CodeTspan text={PY_MODULES_SCENE_X4} fill="var(--ink-3)" />
        </CodeRow>
        <Pop x={374} y={290} delay={2.5}><Check x={374} y={290} size={16} color={GREEN} /></Pop>
      </motion.g>
      <motion.g initial={{ scaleX: 1 }} animate={{ scaleX: [1, 0.72, 0.08] }}
        transition={{ delay: 1.15, duration: 0.9, times: [0, 0.45, 1], ease: "linear" }} style={{ transformOrigin: "138px 335px" }}>
        <DoorFlap x={138} y={260} w={254} h={150} />
      </motion.g>
      <Fade delay={2.7}>
        <Lbl x={265} y={448} size={12.5} fill="var(--ink-2)">{L.runsMain}</Lbl>
      </Fade>

      {/* RIGHT — import mytools: the door stays shut */}
      <Pop x={695} y={226} delay={1.55}><Chip x={695} y={226} label={L.imported} color={VIOLET} fontSize={12} h={26} /></Pop>
      <DoorFrame x={560} y={252} w={270} h={166} danger />
      <motion.g initial={{ x: 0 }} animate={{ x: [0, -4, 4, -2, 0] }} transition={{ delay: 1.3, duration: 0.5, times: [0, 0.3, 0.55, 0.8, 1], ease: "linear" }}>
        <DoorFlap x={568} y={260} w={254} h={150} dashed />
        <CodeRow x={695} y={290} size={12.5} anchor="middle">
          <tspan fill={VIOLET}>__name__</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={VIOLET}>&quot;mytools&quot;</tspan>
        </CodeRow>
      </motion.g>
      <Fade delay={1.95}><Cross x={695} y={342} size={17} /></Fade>
      <Fade delay={2.2}>
        <g opacity={0.8}>
          <Chip x={695} y={384} label={L.skipped} color="var(--danger)" fontSize={12} h={26} filled={false} />
        </g>
      </Fade>
      <Fade delay={2.7}>
        <Lbl x={695} y={448} size={12.5} fill="var(--ink-2)">{L.staysShut}</Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 5: packages gather modules ---------- */

function StepPackages({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the shop/ package folder */}
      <Fade delay={0.2}>
        <FolderBack x={170} y={168} w={390} h={252} />
        <Pop x={240} y={184} delay={0.5}><Chip x={240} y={184} label={L.packageChip} color={ACC} fontSize={12.5} h={26} /></Pop>
      </Fade>

      {/* two module drawers slide in (behind the flap) */}
      {[{ nm: "cart.py", y: 272, dx: -130 }, { nm: "prices.py", y: 344, dx: 150 }].map((d, i) => (
        <motion.g key={d.nm} initial={{ opacity: 0, x: d.dx }} animate={{ opacity: [0, 1, 1], x: [d.dx, 0, 0] }}
          transition={{ delay: 1.35 + i * 0.25, duration: 0.8, times: [0, 0.3, 1], ease: "linear", opacity: { delay: 1.35 + i * 0.25, duration: 0.2 } }}>
          <rect x={215} y={d.y - 26} width={300} height={52} rx={9} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
          <CodeRow x={365} y={d.y} size={13} anchor="middle" fill={GREEN}>{d.nm}</CodeRow>
        </motion.g>
      ))}

      {/* the front flap falls open */}
      <motion.g initial={{ scaleY: 1 }} animate={{ scaleY: [1, 0.7, 0.06] }}
        transition={{ delay: 0.7, duration: 0.7, times: [0, 0.4, 1], ease: "linear" }} style={{ transformOrigin: "365px 414px" }}>
        <FolderFlap x={176} y={206} w={378} h={208} />
      </motion.g>

      {/* the __init__.py stamp lands on the folder tab */}
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.55, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "332px 184px" }}>
        <Chip x={332} y={184} label={L.initFile} color={ACC} fontSize={12.5} h={26} />
      </motion.g>

      {/* the import route draws itself to the call card */}
      <motion.path d="M 560 310 C 592 310 604 288 636 288" fill="none" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.9, duration: 0.5, ease: "linear" }} />
      <motion.circle r={5} fill={VIOLET} initial={{ opacity: 0, cx: 560, cy: 310 }} animate={{ opacity: [0, 1, 1, 0], cx: [560, 594, 618, 636], cy: [310, 310, 288, 288] }} transition={{ delay: 3.0, duration: 0.7, times: [0, 0.35, 0.75, 1], ease: "linear" }} />
      <Fade delay={3.35}>
        <rect x={640} y={236} width={250} height={124} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <PyCodePanel x={656} y={250} w={218} active={0} size={13.5} lines={[
          [["import", AMBER], [" shop", CYAN], [".", "var(--ink-2)"], ["cart", GREEN]],
        ]} />
        <Lbl x={765} y={312} size={12.5} fill="var(--ink-2)">{L.importPath}</Lbl>
        <Pop x={765} y={342} delay={3.8}><Check x={765} y={342} size={16} color={GREEN} /></Pop>
        {/* §8 table — import shop.cart binds the top name shop (python3) */}
        <PyVarsTable x={640} y={378} w={250} title={L.varsTitle}
          rows={[{ name: "shop", value: "package", fresh: true }]} />
      </Fade>
    </motion.g>
  );
}
