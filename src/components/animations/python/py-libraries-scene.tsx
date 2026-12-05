"use client";

/* ============================================================
   Py-libraries guided scene (960×540) — DWG PY-15 · LIBRARIES
   A library is code others wrote and tested — you climb, not dig.
   1. shoulders — the shoulder-card staircase draws upward; the
      climber dot (stepT) scales it to the high shelf
   2. stdlib — math/random/datetime crates; import math pulls the
      chip down, the sqrt result stamps
   3. pip — pip install requests types on, the download dot flies
      cloud → local shelf, the progress bar fills
   4. giants — three one-liner cards play mini glyph plays
   5. community — library stars network into the program card
   PHONE (D14-py): below 640 px PyLibrariesMobileScene re-stacks
      this truth at 390×680 — same five steps and clocks.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyLibrariesLabels } from "./py-libraries-labels";
import { Dot, DrawPath, FooterChip, Stamp, CrateGlyph, CoderGlyph, StarGlyph, clamp01, routeAt } from "./py-libraries-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyLibrariesMobileScene } from "./py-libraries-scene-mobile";
import { GlobePlay, GridPlay, TablePlay } from "./py-libraries-scene-parts";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

export function PyLibrariesScene({ step, stepT = 0, labels }: GuidedSceneProps<PyLibrariesLabels>) {
  const L = labels;
  const narrow = useNarrowViewport(640);
  if (narrow) { return <PyLibrariesMobileScene step={step} stepT={stepT} labels={L} />; } /* D14-py phone */
  return (
    <Scene title={L.title} dwg="DWG PY-15 · LIBRARIES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepShoulders labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepStdlib labels={L} /> : null}
      {step === 2 ? <StepPip labels={L} /> : null}
      {step === 3 ? <StepGiants labels={L} /> : null}
      {step === 4 ? <StepCommunity labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: shoulders — the staircase up (stepT-driven) ---------- */

/* the climber's route: coder shoulders → card tops → the high shelf */
const STAIR: Array<[number, number]> = [
  [225, 406], [425, 349], [605, 283], [775, 217], [825, 161],
];

function StepShoulders({ labels: L, stepT }: { labels: PyLibrariesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const [dx, dy] = routeAt(STAIR, u);
  const landed = u >= 0.97;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s1Hint}</Lbl>
      <Lbl x={520} y={165} size={13.5} weight={700} fill={ACC}>{L.shouldersTag}</Lbl>

      {/* the lone coder at the bottom */}
      <rect x={150} y={420} width={150} height={58} rx={12} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <g transform="translate(225 442)"><CoderGlyph /></g>
      <Lbl x={225} y={468} size={12} fill={INK2}>{L.loneCard}</Lbl>

      {/* the staircase of shoulder-cards draws itself upward */}
      {[[350, 356], [530, 290], [700, 224]].map(([x, y], i) => (
        <g key={i}>
          <motion.rect x={x} y={y} width={150} height={46} rx={10} fill="var(--card)" stroke={INK3} strokeWidth={1.6}
            initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.3 + i * 0.25, duration: 0.55, ease: "linear" }} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
            <rect x={x + 22} y={y + 14} width={70} height={5} rx={2.5} fill={INK3} opacity={0.4} />
            <rect x={x + 22} y={y + 27} width={104} height={5} rx={2.5} fill={INK3} opacity={0.4} />
          </motion.g>
        </g>
      ))}

      {/* the high shelf (destination) + the landing verdict */}
      {landed ? <Aura x={825} y={161} r={44} color={ACC} pulse={false} /> : null}
      <rect x={740} y={140} width={170} height={42} rx={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <g transform={`translate(${dx} ${dy})`}><Dot /></g>
      {landed ? <Check x={893} y={161} size={15} color={GREEN} /> : null}
      <g opacity={landed ? 1 : 0}>
        <Chip x={825} y={118} label={L.reachCap} color={ACC} fontSize={12} h={26} />
      </g>

      {/* the D15 shared panel + §8 table — one import is the climb
          (python3: import requests → <class 'module'>) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <PyCodePanel x={330} y={424} w={220} active={0} lines={[[["import ", AMBER], ["requests", CYAN]]]} />
        <PyVarsTable x={690} y={414} w={200} title={L.varsTitle} rows={[{ name: "requests", value: "module", fresh: landed }]} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.5 }}>
        <Lbl x={480} y={492} size={12.5} fill={INK2}>{L.zeroCap}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the standard-library shelf ---------- */

const CRATES = [
  { x: 280, name: "math", color: ACC },
  { x: 480, name: "random", color: CYAN },
  { x: 680, name: "datetime", color: VIOLET },
];

function StepStdlib({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s2Hint}</Lbl>
      <Lbl x={480} y={136} size={13} weight={700} fill={CYAN}>{L.stdlibTag}</Lbl>

      {/* the batteries-included shelf */}
      <rect x={150} y={152} width={660} height={96} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      {CRATES.map((c, i) => (
        <Stamp key={c.name} x={c.x} y={210} delay={0.2 + i * 0.25}>
          <CrateGlyph x={c.x} y={210} name={c.name} color={c.color} />
        </Stamp>
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <Lbl x={480} y={268} size={12} fill={INK2}>{L.noInstall}</Lbl>
      </motion.g>

      {/* the import route draws itself, then the math chip rides it down */}
      <DrawPath d="M 280 240 C 280 286 340 296 396 310" color={ACC} width={2} dash="5 5" delay={1.1} dur={0.7} />
      <motion.g
        initial={{ opacity: 0, x: 280, y: 210 }}
        animate={{ opacity: [0, 1, 1, 0], x: [280, 300, 386, 386], y: [210, 272, 352, 352] }}
        transition={{ delay: 1.3, duration: 0.8, times: [0, 0.45, 0.95, 1], ease: "linear", opacity: { delay: 1.3, duration: 0.8, times: [0, 0.08, 0.86, 1] } }}
      >
        <Chip x={0} y={0} label="math" color={ACC} fontSize={12.5} h={26} />
      </motion.g>

      {/* the program card — import lands, then the result stamps */}
      <rect x={330} y={312} width={300} height={130} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
      <Lbl x={350} y={336} size={12.5} weight={700} anchor="start" fill={VIOLET}>{L.progCard}</Lbl>
      {/* the D15 shared panel — two rows: the import lands, the print
          runs and produces the stamped 4.0 (bar on the print row) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.25 }}>
        <PyCodePanel x={330} y={346} w={300} active={1} size={13.5} lines={[
          [["import ", AMBER], ["math", ACC]],
          [["print(math.sqrt(", CYAN], ["16", AMBER], ["))", CYAN]],
        ]} />
      </motion.g>
      <Stamp x={572} y={386} delay={2.5}>
        <Lbl x={572} y={396} size={16} weight={800} anchor="middle" fill={GREEN}>4.0</Lbl>
      </Stamp>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.8, duration: 0.3, ...EASE }} style={{ transformOrigin: "600px 336px" }}>
        <Check x={600} y={336} size={16} color={GREEN} />
      </motion.g>
      {/* the §8 variables table — import math binds the name to the
          module (the value is the binding's type, code-order LTR) */}
      <PyVarsTable x={660} y={346} w={200} title={L.varsTitle}
        rows={[{ name: "math", value: "module", fresh: true }]} />

      <FooterChip x={480} y={478} label={L.batteries} color={ACC} delay={3.1} fontSize={12.5} />
    </motion.g>
  );
}

/* ---------- Step 3: pip installs from PyPI ---------- */

const DOWNLOAD: Array<[number, number]> = [[240, 246], [330, 300], [500, 330], [634, 354]];

function StepPip({ labels: L }: { labels: PyLibrariesLabels }) {
  const xs = DOWNLOAD.map((p) => p[0]);
  const ys = DOWNLOAD.map((p) => p[1]);
  const times = DOWNLOAD.map((_, k) => k / (DOWNLOAD.length - 1));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s3Hint}</Lbl>

      {/* the PyPI cloud */}
      <ellipse cx={210} cy={196} rx={100} ry={52} fill="var(--card)" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" />
      <Lbl x={210} y={186} size={15} weight={800} fill={ACC}>PyPI</Lbl>
      <Lbl x={210} y={212} size={12} fill={INK2}>{L.pypiGloss}</Lbl>
      {[[152, 228], [206, 232], [258, 226]].map(([dx, dy]) => (
        <circle key={dx} cx={dx} cy={dy} r={2.6} fill={ACC} opacity={0.5} />
      ))}

      {/* the terminal types the command on */}
      <rect x={120} y={336} width={380} height={104} rx={12} fill="var(--panel)" stroke={INK3} strokeWidth={1.5} />
      <defs>
        <clipPath id="pylib-term">
          <motion.rect x={136} y={352} height={26} initial={{ width: 0 }} animate={{ width: 340 }}
            transition={{ delay: 0.5, duration: 1.1, ease: "linear" }} />
        </clipPath>
      </defs>
      <g clipPath="url(#pylib-term)">
        <text x={142} y={372} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={GREEN}>$ </tspan>
          <tspan fill={INK2}>pip install </tspan>
          <tspan fill={ACC}>requests</tspan>
        </text>
      </g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.3 }}>
        <text x={142} y={404} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill={INK3} data-dw-code="true">Collecting requests...</text>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0, duration: 0.3 }}>
        <text x={142} y={426} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill={GREEN} data-dw-code="true">Successfully installed requests</text>
      </motion.g>

      {/* the progress bar fills while the dot downloads */}
      <Lbl x={525} y={266} size={12} fill={INK2}>{L.installing}</Lbl>
      <rect x={400} y={282} width={250} height={14} rx={7} fill="var(--panel)" stroke={INK3} strokeWidth={1.2} />
      <motion.rect x={403} y={285} width={244} height={8} rx={4} fill={ACC}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.5, duration: 1.5, ease: "linear" }}
        style={{ transformOrigin: "403px 289px" }} />

      {/* the local packages shelf */}
      <Lbl x={725} y={284} size={12.5} weight={700} fill={GREEN}>{L.localPkgs}</Lbl>
      <rect x={570} y={300} width={310} height={140} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={592 + i * 94} y={330} width={84} height={48} rx={8} fill="none" stroke={INK3} strokeWidth={1.3} strokeDasharray="4 4" />
      ))}

      {/* the download dot flies cloud → shelf on waypoint keyframes */}
      <motion.g
        initial={{ opacity: 0, x: xs[0], y: ys[0] }}
        animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }}
        transition={{ delay: 1.5, duration: 1.5, times, ease: "linear", opacity: { delay: 1.5, duration: 1.5, times: [0, 0.06, 0.9, 1] } }}
      >
        <Dot color={ACC} />
      </motion.g>

      {/* installed: the chip docks, the verdicts pop */}
      <Stamp x={634} y={354} delay={3.05}>
        <Chip x={634} y={354} label="requests" color={GREEN} fontSize={12.5} h={28} />
      </Stamp>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3.25, duration: 0.3, ...EASE }} style={{ transformOrigin: "634px 312px" }}>
        <Check x={634} y={312} size={15} color={GREEN} />
      </motion.g>
      <FooterChip x={634} y={412} label={L.installed} color={GREEN} delay={3.35} fontSize={12} />
      <FooterChip x={775} y={412} label={L.depsChip} color={ACC} delay={3.5} fontSize={12} />
      {/* the D15 shared panel + §8 table — once installed, the import
          runs (python3: import requests → <class 'module'>) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 0.35 }}>
        <PyCodePanel x={380} y={452} w={180} active={0} lines={[[["import ", AMBER], ["requests", CYAN]]]} />
        <PyVarsTable x={570} y={446} w={200} title={L.varsTitle} rows={[{ name: "requests", value: "module", fresh: true }]} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the giants ---------- */

const GIANTS = [
  { x: 115, name: "requests", color: CYAN },
  { x: 365, name: "numpy", color: GREEN },
  { x: 615, name: "pandas", color: VIOLET },
];

const CODE: Array<Array<[string, string]>> = [
  [["requests.get(", CYAN], ["url", AMBER], [")", CYAN]],
  [["np.matmul(", GREEN], ["A", AMBER], [", ", GREEN], ["B", AMBER], [")", GREEN]],
  [["pd.read_csv(", VIOLET], ["file", AMBER], [")", VIOLET]],
];

function StepGiants({ labels: L }: { labels: PyLibrariesLabels }) {
  const caps = [L.capRequests, L.capNumpy, L.capPandas];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s4Hint}</Lbl>
      {GIANTS.map((g, k) => (
        <motion.g key={g.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: k * 0.25, duration: 0.45, ease: CURVE.standard }}>
          <rect x={g.x} y={176} width={230} height={184} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Chip x={g.x + 115} y={206} label={g.name} color={g.color} fontSize={13} h={28} />
          <text x={g.x + 115} y={238} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
            {CODE[k].map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}
          </text>
          {k === 0 ? <GlobePlay /> : k === 1 ? <GridPlay /> : <TablePlay />}
          <Lbl x={g.x + 115} y={388} size={12} fill={INK2}>{caps[k]}</Lbl>
          <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.6 + k * 0.25, duration: 0.3, ...EASE }} style={{ transformOrigin: `${g.x + 206}px 192px` }}>
            <Check x={g.x + 206} y={192} size={15} color={GREEN} />
          </motion.g>
        </motion.g>
      ))}
      {/* the D15 shared panel + §8 table — the three imports bind the
          names the cards call (python3: requests, np, pd → module) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <PyCodePanel x={115} y={406} w={300} active={1} lines={[
          [["import ", AMBER], ["requests", CYAN]],
          [["import ", AMBER], ["numpy", GREEN], [" as ", AMBER], ["np", GREEN]],
          [["import ", AMBER], ["pandas", VIOLET], [" as ", AMBER], ["pd", VIOLET]],
        ]} />
        <PyVarsTable x={440} y={406} w={260} title={L.varsTitle} rows={[
          { name: "requests", value: "module" }, { name: "np", value: "module", fresh: true }, { name: "pd", value: "module" },
        ]} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the community constellation ---------- */

const STARS: Array<[number, number]> = [
  [170, 225], [295, 160], [460, 178], [640, 162], [850, 210], [820, 330], [175, 335], [665, 300],
];
const HUB: [number, number] = [480, 352];

function StepCommunity({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s5Hint}</Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
        <Lbl x={480} y={138} size={12} fill={INK2}>{L.starsNote}</Lbl>
      </motion.g>

      {/* the network: every star plugs into the program card */}
      {STARS.map(([sx, sy], i) => (
        <motion.line key={i} x1={sx} y1={sy} x2={HUB[0]} y2={HUB[1]} stroke={INK3} strokeWidth={1.3}
          initial={{ pathLength: 0, opacity: 0.5 }} animate={{ pathLength: 1 }}
          transition={{ delay: 2.0 + i * 0.1, duration: 0.45, ease: "linear" }} />
      ))}

      {/* the library stars pop in (translate FIRST — the glyph lives
          around its local origin; the scale origin matches the star) */}
      {STARS.map(([sx, sy], i) => (
        <motion.g key={`s-${i}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + i * 0.25, ...EASE }} style={{ transformOrigin: `${sx}px ${sy}px` }}>
          <g transform={`translate(${sx} ${sy})`}>
            <StarGlyph color={i % 2 ? ACC : CYAN} />
          </g>
        </motion.g>
      ))}

      {/* the program card glows at the center */}
      <Aura x={480} y={352} r={64} color={ACC} pulse={true} dur={3.6} />
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "480px 352px" }}>
        <rect x={410} y={320} width={140} height={64} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-python" />
        <Lbl x={480} y={352} size={13} weight={700} fill={ACC}>{L.progCard}</Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
        <Lbl x={480} y={414} size={13.5} weight={700} fill={ACC}>{L.communityTag}</Lbl>
      </motion.g>
      {/* the D15 shared panel + §8 table — two community stars, one
          import each (python3: requests, np → module) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.4 }}>
        <PyCodePanel x={40} y={400} w={230} active={1} lines={[
          [["import ", AMBER], ["requests", CYAN]],
          [["import ", AMBER], ["numpy", GREEN], [" as ", AMBER], ["np", GREEN]],
        ]} />
        <PyVarsTable x={690} y={400} w={220} title={L.varsTitle} rows={[{ name: "requests", value: "module" }, { name: "np", value: "module", fresh: true }]} />
      </motion.g>
      {/* the verdict pill has a fixed 230 u body and its check sits OUTSIDE
          it: inside the measured pill the check ran over the EN words */}
      <FooterChip x={466} y={478} label={L.verdict} color={GREEN} delay={3.3} fontSize={12.5} w={230} />
      <motion.g data-motion-map="verdict-check:community-check" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3.6, duration: 0.3, ...EASE }} style={{ transformOrigin: "600px 478px" }}>
        <Check x={600} y={478} size={16} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}
