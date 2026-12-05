/* ============================================================
   Py-libraries scene -- MOBILE STEPS -- the COMPACT BOUNDED SET
   (Director 05:59 reject of 09ccbb0d): EVERY step (1..5) is now
   authored at the accepted compact 390x230 bounded-fit canvas —
   the same idiom the s1-stage law pinned for s1 — because the
   phone's bounded .dw-stage-frame only shows ~240 px of any svg:
   the 680 s2..s5 canvases clipped their shelf, crates, PyPI
   cloud, giant cards and star constellation below the fold (the
   born-RED clip rows), the s1 table overprinted requests/module,
   the hint died mid-sentence at the 2-line slice, the high shelf
   rendered empty (the reachCap chip rode a landed-gate that
   never fires in the settled deep-link frame) and the stair
   cards crossed the coder card.
   Layout discipline: no shrink below 16 u, no hide, no transform
   scale — everything is a real re-stack; the s1-stage law rows
   F1-F4 keep their verdicts; the D15-line census rows (bar +
   table per step) keep their oracle numbers; the D14 680-only
   teaching bands retire where the compact canvas cannot hold
   them (disclosed in the commit: the s2 chip flight + batteries
   chip + prog card, the s3 terminal band + installing label +
   installed chip, the s4 name chips + mini plays + caption card,
   the s5 verdict row + 2 of 8 stars).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check } from "../shared";
import type { PyLibrariesLabels } from "./py-libraries-labels";
import { Dot, Stamp, StarGlyph, CoderGlyph, clamp01, routeAt } from "./py-libraries-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* greedy wrap — wrap budget ensures text stays strictly inside 42..348 and clear of brackets */
const wrapLines = (s: string, wrap = 34): string[] => {
  if (s.length <= wrap) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > wrap && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

/* the hint lane:
   - compact (s4/s5): 2 lines max at ys [14.6, 38.4], pitch 23.8 u (the caption-overprint floor), air >= 4.5 px to stage top, content from y=52 (>= 4.5 px under line 2)
   - standard (s1..s3): up to 3 lines at ys [19, 36, 52], clear of content at y 65 */
function Hint({ text, wrap = 34, compact = false, y2 = 41.5 }: { text: string; wrap?: number; compact?: boolean; y2?: number }) {
  const lines = wrapLines(text, wrap).slice(0, compact ? 2 : 3);
  const ys = compact
    ? (lines.length === 2 ? [16, y2] : [23])
    : (lines.length === 3 ? [19, 36, 52] : lines.length === 2 ? [19, 36] : [27]);
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

/* ---------- s1: the shoulders staircase (the accepted compact redraw,
   re-stacked: 3-line hint room, overprint-free table, the shelf
   captioned from entrance, the stairs clear of the coder) ---------- */

export function PyLibrariesMobileStepsScene({ labels: L, stepT = 0 }: {
  labels: PyLibrariesLabels; stepT?: number;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-15 LIBRARIES" accentVar={ACC} w={390} h={230}>
      <StepShoulders labels={L} stepT={stepT} />
    </Scene>
  );
}

/* the climber's route: coder -> the 3 stair tops -> the high shelf */
const ROUTE: Array<[number, number]> = [[212, 137], [244, 125], [276, 113], [200, 72]];

/* the staircase of shoulder-cards (top-left corners; w 32, h 10) */
const STAIR_CARDS: Array<[number, number]> = [[196, 132], [228, 120], [260, 108]];

function StepShoulders({ labels: L, stepT }: { labels: PyLibrariesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const [dx, dy] = routeAt(ROUTE, u);
  const landed = u >= 0.97;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} wrap={42} />
      {/* the running import + the bindings table (the D15-line census) */}
      <PyCodePanel x={16} y={65} w={150} lineNumbers={false} size={16} active={0} lines={[
        [["import ", AMBER], ["requests", ACC]],
      ]} />
      <PyVarsTable x={16} y={99} w={158} rowH={13} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "requests", value: "module", fresh: true }]} />
      {/* the high shelf (destination), captioned from entrance — never an empty box */}
      <rect x={178} y={62} width={196} height={42} rx={7} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      {wrapLines(L.reachCap, 16).slice(0, 2).map((ln, i) => (
        /* 19 u pitch (was 16): at 16 the two AR lines touched (phone sweep 2026-12-05) */
        <Lbl key={i} x={287} y={75 + i * 19} size={16} weight={700} fill={ACC}>{ln}</Lbl>
      ))}
      {/* the lone coder at the bottom (glyph beside the label, law F2 seat) */}
      <rect x={16} y={154} width={110} height={26} rx={11} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <g transform="translate(30 167) scale(0.5)"><CoderGlyph /></g>
      {/* centre 79 (was 71): at 71 the label's start ran under the glyph (phone sweep 2026-12-05) */}
      <Lbl x={79} y={167} size={16} fill={INK2}>{L.loneCard}</Lbl>
      {/* the staircase of shoulder-cards draws itself upward */}
      {STAIR_CARDS.map(([cx, cy], i) => (
        <g key={i}>
          <motion.rect x={cx} y={cy} width={32} height={10} rx={5} fill="var(--card)" stroke={INK3} strokeWidth={1.6}
            initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.3 + i * 0.25, duration: 0.55, ease: "linear" }} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
            <rect x={cx + 5} y={cy + 3.5} width={18} height={3} rx={1.5} fill={INK3} opacity={0.4} />
          </motion.g>
        </g>
      ))}
      {/* the shoulders tag: below the shelf, painted AFTER every card (law F4) */}
      <Lbl x={374} y={160} size={16} weight={700} anchor="end" fill={ACC}>{L.shouldersTag}</Lbl>
      {/* the climber dot and the landing verdict */}
      <g transform={`translate(${dx} ${dy})`}><Dot /></g>
      {landed ? <Check x={364} y={72} size={16} color={GREEN} /> : null}
    </motion.g>
  );
}

/* ---------- s2: the standard-library shelf (compact) ---------- */

/* phone-local crate (w74 x h32, name at 16 u) */
function CrateC({ x, y, name, color }: { x: number; y: number; name: string; color: string }) {
  return (
    <g>
      <rect x={x - 37} y={y - 16} width={74} height={32} rx={8} fill="var(--panel)" stroke={color} strokeWidth={1.8} />
      <rect x={x - 37} y={y - 16} width={74} height={6} rx={3} fill={color} opacity={0.35} />
      <Lbl x={x} y={y + 5} size={16} weight={700} fill={color}>{name}</Lbl>
    </g>
  );
}

function StepStdlibC({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* the import RUNS to the print line (the bar rides row 2) + the binding */}
      <PyCodePanel x={16} y={66} w={178} lineNumbers={false} size={16} active={1} lines={[
        [["import ", AMBER], ["math", ACC]],
        [["print(", CYAN], ["math", ACC], [".sqrt(", CYAN], ["16", AMBER], ["))", CYAN]],
      ]} />
      <Lbl x={186} y={80} size={16} weight={800} anchor="end" fill={GREEN}>4.0</Lbl>
      <PyVarsTable x={16} y={126} w={154} rowH={14} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "math", value: "module", fresh: true },
      ]} />
      {/* the batteries-included shelf, tagged above, two crates per row */}
      <Lbl x={288} y={88} size={16} weight={700} fill={CYAN}>{L.stdlibTag}</Lbl>
      <rect x={202} y={99} width={172} height={78} rx={11} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      <Stamp x={253} y={115} delay={0.2}><CrateC x={253} y={115} name="math" color={ACC} /></Stamp>
      <Stamp x={331} y={115} delay={0.45}><CrateC x={331} y={115} name="random" color={CYAN} /></Stamp>
      <Stamp x={253} y={153} delay={0.7}><CrateC x={253} y={153} name="datetime" color={VIOLET} /></Stamp>
    </motion.g>
  );
}

/* ---------- s3: pip installs from PyPI (compact) ---------- */

function StepPipC({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* the import RUNS (bar on it) + the requests binding */}
      <PyCodePanel x={16} y={65} w={150} lineNumbers={false} size={16} active={0} lines={[
        [["import ", AMBER], ["requests", ACC]],
      ]} />
      <PyVarsTable x={16} y={100} w={170} rowH={16} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "requests", value: "module", fresh: true },
      ]} />
      {/* the PyPI cloud + its caption, the download bar filling */}
      <ellipse cx={275} cy={89} rx={44} ry={24} fill="var(--card)" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" />
      <Lbl x={275} y={88} size={16} weight={800} fill={ACC}>PyPI</Lbl>
      <Lbl x={275} y={123} size={16} fill={INK2}>{L.pypiGloss}</Lbl>
      <rect x={196} y={138} width={174} height={10} rx={5} fill="var(--panel)" stroke={INK3} strokeWidth={1.2} />
      <motion.rect x={199} y={141} width={168} height={4} rx={2} fill={ACC}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 1.0, ease: "linear" }} style={{ transformOrigin: "199px 143px" }} />
      {/* the local packages shelf: the package docks, the deps verdict rides beside it */}
      <rect x={16} y={158} width={358} height={24} rx={8} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
      {[20, 150, 280].map((x) => (
        <rect key={x} x={x} y={161} width={90} height={18} rx={6} fill="none" stroke={INK3} strokeWidth={1.3} strokeDasharray="4 4" />
      ))}
      <motion.g initial={{ opacity: 0, x: 275, y: 89 }}
        animate={{ opacity: [0, 1, 1, 0], x: [275, 240, 65], y: [89, 128, 170] }}
        transition={{ delay: 1.3, duration: 1.0, times: [0, 0.55, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.0, times: [0, 0.06, 0.9, 1] } }}>
        <Dot color={ACC} />
      </motion.g>
      <Stamp x={65} y={170} delay={2.35}><Chip x={65} y={170} label="requests" color={GREEN} fontSize={16} h={24} /></Stamp>
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.55, ...EASE }}>
        <Chip x={250} y={170} label={L.depsChip} color={ACC} fontSize={16} h={24} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- s4: the giants (compact) ---------- */

/* the desktop's own one-liner token rows, re-used verbatim */
const GCODE: Array<Array<[string, string]>> = [
  [["requests.get(", CYAN], ["url", AMBER], [")", CYAN]],
  [["np.matmul(", GREEN], ["A", AMBER], [", ", GREEN], ["B", AMBER], [")", GREEN]],
  [["pd.read_csv(", VIOLET], ["file", AMBER], [")", VIOLET]],
];

function StepGiantsC({ labels: L }: { labels: PyLibrariesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} compact />
      {/* variables table LEFT: all 3 modules bound with pitch 22, inside table box */}
      <PyVarsTable x={16} y={57} w={174} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "requests", value: "module" }, { name: "np", value: "module", fresh: true }, { name: "pd", value: "module" },
      ]} />
      {/* cumulative imports RIGHT: active on numpy, showing pandas to match pd in vars */}
      <PyCodePanel x={198} y={57} w={176} lineNumbers={false} size={16} rowH={20} active={0} lines={[
        [["import ", AMBER], ["numpy", GREEN], [" as ", AMBER], ["np", CYAN]],
        [["import ", AMBER], ["pandas", VIOLET], [" as ", AMBER], ["pd", CYAN]],
      ]} />
      {/* the three one-liner cards below the code panel on the right */}
      {[105, 132, 159].map((y, k) => (
        <motion.g key={k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.25, duration: 0.45, ease: CURVE.standard }}>
          <rect x={198} y={y} width={176} height={24} rx={9} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <g data-dw-code="true">
            <Lbl x={276} y={y + 15.5} size={16} fill="var(--stage-ink)">{GCODE[k].map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}</Lbl>
          </g>
          <Stamp x={360} y={y + 7} delay={2.2 + k * 0.2}><Check x={360} y={y + 7} size={16} color={GREEN} /></Stamp>
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- s5: the community constellation (compact) ---------- */

/* the stars ride below the 3-line note (halo r 15 clears the note's last
   line above and the DWG plate below) */
const STARS: Array<[number, number]> = [[190, 166], [224, 164], [262, 167], [296, 164], [330, 166], [358, 167]];
const HUB: [number, number] = [96, 161];

function StepCommunityC({ labels: L }: { labels: PyLibrariesLabels }) {
  /* the EN note measures ~7.9 u/char live: wrap 22 keeps every line
     inside the right column (the panel owns x184..374 at y52..80) */
  const note = wrapLines(L.starsNote, 22).slice(0, 3);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} compact y2={39.7} />
      {/* the bindings table LEFT, the running import RIGHT — the note
          and the constellation fill the right column below it */}
      <PyVarsTable x={16} y={53.5} w={160} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "requests", value: "module" }, { name: "np", value: "module", fresh: true },
      ]} />
      <PyCodePanel x={184} y={53.5} w={190} lineNumbers={false} size={16} rowH={22} active={0} lines={[
        [["import ", AMBER], ["numpy ", ACC], ["as ", AMBER], ["np", CYAN]],
      ]} />
      {/* the starsNote teaching SURVIVES (the 05:59 order) */}
      {note.map((ln, i) => <Lbl key={i} x={279} y={98 + i * 16} size={16} weight={700} fill={ACC}>{ln}</Lbl>)}
      {/* the network: every star plugs into the program card */}
      {STARS.map(([sx, sy], i) => (
        <motion.line key={i} x1={sx} y1={sy} x2={HUB[0]} y2={HUB[1]} stroke={INK3} strokeWidth={1.3}
          initial={{ pathLength: 0, opacity: 0.5 }} animate={{ pathLength: 1 }} transition={{ delay: 2.0 + i * 0.1, duration: 0.45, ease: "linear" }} />
      ))}
      {STARS.map(([sx, sy], i) => (
        <motion.g key={`s-${i}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.25, ...EASE }} style={{ transformOrigin: `${sx}px ${sy}px` }}>
          <g transform={`translate(${sx} ${sy})`}><StarGlyph color={i % 2 ? ACC : CYAN} /></g>
        </motion.g>
      ))}
      {/* the program card glows under the table with clearance */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "96px 161px" }}>
        <rect x={26} y={140} width={140} height={42} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-python" />
        <Lbl x={96} y={161} size={16} weight={700} fill={ACC}>{L.progCard}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- the compact dispatcher: steps 2..5 (0-based 1..4) ---------- */

export function PyLibrariesCompactStepsScene({ labels: L, step }: {
  labels: PyLibrariesLabels; step: number;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-15 LIBRARIES" accentVar={ACC} w={390} h={230}>
      {step === 1 ? <StepStdlibC labels={L} /> : null}
      {step === 2 ? <StepPipC labels={L} /> : null}
      {step === 3 ? <StepGiantsC labels={L} /> : null}
      {step === 4 ? <StepCommunityC labels={L} /> : null}
    </Scene>
  );
}
