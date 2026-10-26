"use client";

/* ============================================================
   Py-libraries scene — MOBILE composition (D14-py phone lane,
   order 17-e). Below 640 px the 960×540 stage scaled the labels
   to ~4.6 px — the P1 reject. Authored AT the phone width
   (viewBox 390×680); nothing under 16 u (≈ 13.5 px @360 — the
   ≥12 px law at BOTH widths). Same truth, zero copied data
   (TEAM §12): the five desktop steps re-stacked vertically
   (shoulders → stdlib → pip → giants → community); the SAME
   typed labels (PyLibrariesLabels) ride through; code rows stay
   data-dw-code LTR islands (Q3.5); the D15 shared panel stays
   desktop-only — MCode bands + 16 u local glyphs instead.
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { PyLibrariesLabels } from "./py-libraries-labels";
import { Dot, DrawPath, Stamp, CoderGlyph, StarGlyph, clamp01, routeAt } from "./py-libraries-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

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
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a code row band: full width, LTR island under data-dw-code (Q3.5) */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* phone-local stdlib crate (the kit crate renders a 13.5 u name — 16 u here) */
function CrateM({ x, y, name, color }: { x: number; y: number; name: string; color: string }) {
  return (
    <g>
      <rect x={x - 52} y={y - 24} width={104} height={48} rx={9} fill="var(--panel)" stroke={color} strokeWidth={1.8} />
      <rect x={x - 52} y={y - 24} width={104} height={9} rx={4.5} fill={color} opacity={0.35} />
      <Lbl x={x} y={y + 5} size={16} weight={700} fill={color}>{name}</Lbl>
    </g>
  );
}

/* phone-local §8 vars row (the desktop PyVarsTable is D15 desktop-only) */
function VarsRow({ y, title }: { y: number; title: string }) {
  return (
    <g>
      <rect x={36} y={y - 11} width={4} height={22} rx={2} fill={GREEN} />
      <g data-dw-code="true"><Lbl x={52} y={y} size={16} anchor="start" fill={STAGE}><tspan fill={ACC} fontWeight={700}>math</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>module</tspan></Lbl></g>
      <Lbl x={354} y={y} size={16} anchor="end" fill={INK2}>{title}</Lbl>
    </g>
  );
}

export function PyLibrariesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyLibrariesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-15 · LIBRARIES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepShoulders labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepStdlib labels={L} /> : null}
      {step === 2 ? <StepPip labels={L} /> : null}
      {step === 3 ? <StepGiants labels={L} /> : null}
      {step === 4 ? <StepCommunity labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: shoulders — the staircase up (stepT-driven) ---------- */

/* the climber's route: coder shoulders → card tops → the high shelf */
const STAIR: Array<[number, number]> = [[92, 386], [125, 336], [213, 282], [301, 228], [313, 174]];

function StepShoulders({ labels: L, stepT }: { labels: PyLibrariesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const [dx, dy] = routeAt(STAIR, u);
  const landed = u >= 0.97;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <Lbl x={374} y={214} size={16} weight={700} anchor="end" fill={ACC}>{L.shouldersTag}</Lbl>
      {/* the lone coder at the bottom */}
      <rect x={24} y={384} width={136} height={52} rx={11} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <g transform="translate(92 402)"><CoderGlyph /></g>
      <Lbl x={92} y={426} size={16} fill={INK2}>{L.loneCard}</Lbl>
      {/* the staircase of shoulder-cards draws itself upward */}
      {[[66, 336], [154, 282], [242, 228]].map(([x, y], i) => (
        <g key={i}>
          <motion.rect x={x} y={y} width={118} height={40} rx={9} fill="var(--card)" stroke={INK3} strokeWidth={1.6}
            initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.3 + i * 0.25, duration: 0.55, ease: "linear" }} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
            <rect x={x + 14} y={y + 12} width={56} height={4.5} rx={2.25} fill={INK3} opacity={0.4} />
            <rect x={x + 14} y={y + 23} width={84} height={4.5} rx={2.25} fill={INK3} opacity={0.4} />
          </motion.g>
        </g>
      ))}
      {/* the high shelf (destination), the climber dot, the landing verdict */}
      {landed ? <Aura x={313} y={172} r={34} color={ACC} pulse={false} /> : null}
      <rect x={252} y={150} width={122} height={42} rx={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <g transform={`translate(${dx} ${dy})`}><Dot /></g>
      {landed ? <Check x={352} y={171} size={16} color={GREEN} /> : null}
      <g opacity={landed ? 1 : 0}><Chip x={195} y={130} label={L.reachCap} color={ACC} fontSize={16} h={26} /></g>
      <MCard>
        {wrapLines(L.zeroCap).slice(0, 4).map((ln, i) => <Lbl key={i} x={195} y={492 + i * 34} size={16} fill={INK2}>{ln}</Lbl>)}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: the standard-library shelf ---------- */

const CRATES = [
  { x: 78, name: "math", color: ACC }, { x: 195, name: "random", color: CYAN }, { x: 312, name: "datetime", color: VIOLET },
];

function StepStdlib({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}><tspan fill={AMBER}>import </tspan><tspan fill={ACC} fontWeight={700}>math</tspan></Lbl>
      </MCode>
      <Lbl x={16} y={182} size={16} weight={700} anchor="start" fill={CYAN}>{L.stdlibTag}</Lbl>
      {/* the batteries-included shelf */}
      <rect x={16} y={192} width={358} height={92} rx={11} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      {CRATES.map((c, i) => (
        <Stamp key={c.name} x={c.x} y={238} delay={0.2 + i * 0.25}><CrateM x={c.x} y={238} name={c.name} color={c.color} /></Stamp>
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <Lbl x={195} y={310} size={16} fill={INK2}>{L.noInstall}</Lbl>
      </motion.g>
      {/* the import route draws itself, then the math chip rides it down */}
      <DrawPath d="M 78 264 C 78 330 100 400 110 446" color={ACC} width={2} dash="5 5" delay={1.1} dur={0.7} />
      <motion.g initial={{ opacity: 0, x: 78, y: 238 }}
        animate={{ opacity: [0, 1, 1, 0], x: [78, 100, 110, 110], y: [238, 340, 514, 514] }}
        transition={{ delay: 1.3, duration: 0.8, times: [0, 0.45, 0.95, 1], ease: "linear", opacity: { delay: 1.3, duration: 0.8, times: [0, 0.08, 0.86, 1] } }}>
        <Chip x={0} y={0} label="math" color={ACC} fontSize={16} h={26} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1, ...EASE }}>
        <Chip x={300} y={400} label={L.batteries} color={ACC} fontSize={16} h={28} />
      </motion.g>
      {/* the program card — import lands, then the result stamps */}
      <MCard>
        <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={VIOLET}>{L.progCard}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={514} size={16} fill={STAGE}><tspan fill={AMBER}>import </tspan><tspan fill={ACC} fontWeight={700}>math</tspan></Lbl></g>
        <g data-dw-code="true"><Lbl x={168} y={550} size={16} fill={STAGE}><tspan fill={CYAN}>print(math.sqrt(</tspan><tspan fill={AMBER}>16</tspan><tspan fill={CYAN}>))</tspan></Lbl></g>
        <Stamp x={300} y={550} delay={2.5}><Lbl x={300} y={550} size={18} weight={800} fill={GREEN}>4.0</Lbl></Stamp>
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.8, duration: 0.3, ...EASE }} style={{ transformOrigin: "330px 500px" }}>
          <Check x={330} y={500} size={16} color={GREEN} />
        </motion.g>
        <VarsRow y={592} title={L.varsTitle} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: pip installs from PyPI ---------- */

function StepPip({ labels: L }: { labels: PyLibrariesLabels }) {
  const xs = [110, 226, 195];
  const ys = [248, 292, 366];
  const times = [0, 0.55, 1];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* the terminal types the command on (Q3.5 island, typed clip) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
        <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
        <defs>
          <clipPath id="pylib-m-term"><motion.rect x={30} y={126} height={32} initial={{ width: 0 }} animate={{ width: 330 }} transition={{ delay: 0.5, duration: 1.1, ease: "linear" }} /></clipPath>
        </defs>
        <g clipPath="url(#pylib-m-term)" data-dw-code="true">
          <Lbl x={30} y={146} size={16} anchor="start" fill={STAGE}><tspan fill={GREEN}>$ </tspan><tspan fill={INK2}>pip install </tspan><tspan fill={ACC}>requests</tspan></Lbl>
        </g>
      </motion.g>
      {/* the PyPI cloud */}
      <ellipse cx={104} cy={214} rx={78} ry={42} fill="var(--card)" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" />
      <Lbl x={104} y={204} size={16} weight={800} fill={ACC}>PyPI</Lbl>
      <Lbl x={104} y={228} size={16} fill={INK2}>{L.pypiGloss}</Lbl>
      {[[52, 244], [104, 248], [156, 242]].map(([dx, dy]) => (
        <circle key={dx} cx={dx} cy={dy} r={2.6} fill={ACC} opacity={0.5} />
      ))}
      {/* the progress bar fills while the dot downloads */}
      <Lbl x={284} y={192} size={16} fill={INK2}>{L.installing}</Lbl>
      <rect x={200} y={206} width={164} height={14} rx={7} fill="var(--panel)" stroke={INK3} strokeWidth={1.2} />
      <motion.rect x={203} y={209} width={158} height={8} rx={4} fill={ACC}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.5, duration: 1.5, ease: "linear" }} style={{ transformOrigin: "203px 213px" }} />
      {/* the local packages shelf */}
      <Lbl x={195} y={330} size={16} weight={700} fill={GREEN}>{L.localPkgs}</Lbl>
      <rect x={16} y={342} width={358} height={84} rx={11} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
      {[81, 195, 309].map((x) => (
        <rect key={x} x={x - 49} y={358} width={98} height={52} rx={8} fill="none" stroke={INK3} strokeWidth={1.3} strokeDasharray="4 4" />
      ))}
      {/* the download dot flies cloud → shelf on waypoint keyframes */}
      <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }}
        animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }}
        transition={{ delay: 1.5, duration: 1.5, times, ease: "linear", opacity: { delay: 1.5, duration: 1.5, times: [0, 0.06, 0.9, 1] } }}>
        <Dot color={ACC} />
      </motion.g>
      {/* installed: the chip docks, the verdicts pop */}
      <Stamp x={195} y={384} delay={3.05}><Chip x={195} y={384} label="requests" color={GREEN} fontSize={16} h={28} /></Stamp>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.25, duration: 0.3, ...EASE }} style={{ transformOrigin: "330px 330px" }}>
        <Check x={330} y={330} size={16} color={GREEN} />
      </motion.g>
      <MCard>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.3 }}>
          <g data-dw-code="true"><Lbl x={195} y={478} size={16} fill={INK3}>Collecting requests...</Lbl></g>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0, duration: 0.3 }}>
          <g data-dw-code="true"><Lbl x={195} y={512} size={16} fill={GREEN}>Successfully installed requests</Lbl></g>
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.35, ...EASE }}>
          <Chip x={116} y={556} label={L.installed} color={GREEN} fontSize={16} h={28} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.5, ...EASE }}>
          <Chip x={276} y={556} label={L.depsChip} color={ACC} fontSize={16} h={28} />
        </motion.g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: the giants ---------- */

const GIANTS = [
  { y: 176, name: "requests", color: CYAN }, { y: 262, name: "numpy", color: GREEN }, { y: 348, name: "pandas", color: VIOLET },
];

/* the desktop's own one-liner token rows, re-used verbatim */
const GCODE: Array<Array<[string, string]>> = [
  [["requests.get(", CYAN], ["url", AMBER], [")", CYAN]],
  [["np.matmul(", GREEN], ["A", AMBER], [", ", GREEN], ["B", AMBER], [")", GREEN]],
  [["pd.read_csv(", VIOLET], ["file", AMBER], [")", VIOLET]],
];

/* mini plays at phone scale: globe ping / number grid flash / table rows */
function GlobePlay({ y }: { y: number }) {
  return (
    <g>
      <circle cx={318} cy={y} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.6} />
      <ellipse cx={318} cy={y} rx={13} ry={5} fill="none" stroke={CYAN} strokeWidth={1} opacity={0.7} />
      <ellipse cx={318} cy={y} rx={5} ry={13} fill="none" stroke={CYAN} strokeWidth={1} opacity={0.7} />
      <motion.g
        initial={{ opacity: 0, x: 348, y: y - 24 }}
        animate={{ opacity: [0, 1, 1, 0], x: [348, 336, 324, 324], y: [y - 24, y - 12, y, y] }}
        transition={{ delay: 1.3, duration: 0.6, times: [0, 0.3, 0.9, 1], ease: "linear", opacity: { delay: 1.3, duration: 0.6, times: [0, 0.1, 0.8, 1] } }}
      >
        <circle r={4} fill={AMBER} />
      </motion.g>
      {[1.95, 2.4].map((d) => (
        <motion.circle key={d} cx={318} cy={y} fill="none" stroke={CYAN} strokeWidth={1.6} initial={{ r: 13, opacity: 0.75 }} animate={{ r: [13, 26], opacity: [0.75, 0] }} transition={{ delay: d, duration: 0.65, times: [0, 1], ease: "linear" }} />
      ))}
    </g>
  );
}

function GridPlay({ y }: { y: number }) {
  const cells: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([299 + c * 13.5, y - 19 + r * 13.5]);
  return (
    <g>
      {cells.map(([cx, cy], i) => (
        <motion.rect key={i} x={cx} y={cy} width={11} height={11} rx={2.5} fill={GREEN}
          initial={{ opacity: 0.14 }} animate={{ opacity: [0.14, 0.85, 0.14] }} transition={{ delay: 1.9 + i * 0.08, duration: 0.5, times: [0, 0.4, 1], ease: "linear" }} />
      ))}
      <motion.rect x={296} y={y - 22} width={44} height={44} rx={6} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: 2.75, duration: 0.45, times: [0, 0.4, 1], ease: "linear" }} />
    </g>
  );
}

function TablePlay({ y }: { y: number }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.g key={i} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.0 + i * 0.25, duration: 0.4, ease: "linear" }}>
          <rect x={296} y={y - 17 + i * 13} width={56} height={10} rx={3} fill={i === 0 ? AMBER : "var(--panel)"} stroke={INK3} strokeWidth={1} opacity={i === 0 ? 0.25 : 1} />
          <rect x={302} y={y - 14 + i * 13} width={i === 0 ? 18 : 32 - i * 8} height={4} rx={2} fill={INK3} opacity={0.35} />
        </motion.g>
      ))}
    </g>
  );
}

function StepGiants({ labels: L }: { labels: PyLibrariesLabels }) {
  const caps = [L.capRequests, L.capNumpy, L.capPandas];
  const plays = [GlobePlay, GridPlay, TablePlay];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {GIANTS.map((g, k) => {
        const Play = plays[k];
        return (
          <motion.g key={g.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.25, duration: 0.45, ease: CURVE.standard }}>
            <rect x={16} y={g.y} width={358} height={78} rx={11} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Chip x={66} y={g.y + 24} label={g.name} color={g.color} fontSize={16} h={26} />
            <g data-dw-code="true">
              <Lbl x={200} y={g.y + 52} size={16} fill={STAGE}>{GCODE[k].map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}</Lbl>
            </g>
            <Play y={g.y + 39} />
            <Stamp x={360} y={g.y + 13} delay={2.6 + k * 0.25}><Check x={360} y={g.y + 13} size={16} color={GREEN} /></Stamp>
          </motion.g>
        );
      })}
      <MCard>
        {caps.map((cap, i) => <Lbl key={cap} x={36} y={478 + i * 38} size={16} anchor="start" fill={[CYAN, GREEN, VIOLET][i]}>{cap}</Lbl>)}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the community constellation ---------- */

const STARS: Array<[number, number]> = [[42, 200], [110, 176], [196, 190], [282, 178], [352, 216], [332, 298], [46, 304], [272, 264]];
const HUB: [number, number] = [195, 352];

function StepCommunity({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
        {wrapLines(L.starsNote).slice(0, 2).map((ln, i) => <Lbl key={i} x={195} y={124 + i * 22} size={16} fill={INK2}>{ln}</Lbl>)}
      </motion.g>
      {/* the network: every star plugs into the program card */}
      {STARS.map(([sx, sy], i) => (
        <motion.line key={i} x1={sx} y1={sy} x2={HUB[0]} y2={HUB[1]} stroke={INK3} strokeWidth={1.3}
          initial={{ pathLength: 0, opacity: 0.5 }} animate={{ pathLength: 1 }} transition={{ delay: 2.0 + i * 0.1, duration: 0.45, ease: "linear" }} />
      ))}
      {/* the library stars pop in (translate FIRST — the glyph lives
          around its local origin; the scale origin matches the star) */}
      {STARS.map(([sx, sy], i) => (
        <motion.g key={`s-${i}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.25, ...EASE }} style={{ transformOrigin: `${sx}px ${sy}px` }}>
          <g transform={`translate(${sx} ${sy})`}><StarGlyph color={i % 2 ? ACC : CYAN} /></g>
        </motion.g>
      ))}
      {/* the program card glows at the center */}
      <Aura x={195} y={352} r={54} color={ACC} pulse={true} dur={3.6} />
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "195px 352px" }}>
        <rect x={125} y={320} width={140} height={64} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-python" />
        <Lbl x={195} y={352} size={16} weight={700} fill={ACC}>{L.progCard}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
        <Lbl x={195} y={414} size={16} weight={700} fill={ACC}>{L.communityTag}</Lbl>
      </motion.g>
      <MCard>
        <Lbl x={195} y={486} size={16} weight={700} fill={GREEN}>{L.verdict}</Lbl>
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.6, duration: 0.3, ...EASE }} style={{ transformOrigin: "338px 486px" }}>
          <Check x={338} y={486} size={16} color={GREEN} />
        </motion.g>
      </MCard>
    </motion.g>
  );
}
