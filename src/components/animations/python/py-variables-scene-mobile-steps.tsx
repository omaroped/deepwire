/* ============================================================
   Py-variables scene — MOBILE STEPS — FL52-w7c REDRAW (Director
   IM 22:00: "redraw each composition to fit one phone screen at
   390/360, AR+EN, with no shrink below the 12px/44px floors").

   The D14-py phone lane authored this composition at 390×680 —
   correct for text scale (≥ 16 u), but the 680 u canvas rendered
   ≈ 540 px tall inside a bounded stage frame of ≈ 184 px @360 /
   240 px @390, so the drawing scrolled INSIDE the frame (the
   d18-fit law's debtTallComp rows — 140 across the catalog).
   REDRAWN AT 390×230 (rendered ≈ 182 px @360 / 200 px @390 —
   fits WHOLE, no internal scroll, no shrink): the in-svg title
   row and the 190 u note card are gone (the overlay chrome
   titles the lesson; the narration card below the stage carries
   the teaching text; the DWG plate stays at the bottom via
   BlueprintFrame), the hint lane is ≤ 2 lines, and every step's
   geometry lives above the plate (y ≤ 184). EVERY Lbl size and
   Chip fontSize stays ≥ 16 u (≈ 13.5 px @360) and every stepper
   circle stays r=24 (48 u ≈ 44 px — the target floor). Labels
   ride through by reference (the typed PyVariablesLabels).

   D15-line (FINISH-LINE 20, w1i): every step RUNS its line and
   rides the SHARED machinery — PyCodePanel (bar on the running
   statement) + PyVarsTable (size 16) — inside the 230 u canvas,
   the accepted py-operators/py-types phone pattern. The fake
   MCode bands retire. s2's two NamedBoxes retire into a
   full-width landing table (the values fly from the code line
   INTO the table rows; the fresh edges mark the landings) and
   s5's boxes retire into the LIVE table (x/y update as the
   steppers turn — the sandbox readout IS the variables table);
   both disclosed, never a shrink — the information moves into
   the machine-readable surface. File budget ≤ 400 (W6-P6.1).
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Aura } from "../shared";
import type { PyVariablesLabels } from "./py-variables-scene-texts";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the running line + bar + the bindings table */
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
export const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* greedy wrap at 40 chars — ≤ 2 lines above the geometry band */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  /* ORDERS 20:58 title-card air: the lane lifts so line 2 clears the
     code panel (y 48/50) by >= 4 px — was [24, 44] (the panel painted
     over the hint's lower half, the law's born-RED rows).
     ORDERS 23:24 obstacles amendment: line 1 rides y 18 (was 16) —
     its glyph box (Arabic hamzas make the bbox 24 u tall) sat 4 u off
     the stage top = 3.7 px at the 360 render, under the law's 4 px
     floor; y 18 gives 5.5 px at 360 / 6 px at 390. Line 2 is the
     card-adjacent line and stays at 36. */
  const ys = lines.length >= 2 ? [18, 36] : [26];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* a named box: tag above, value slot below (pop-in at valueAt);
   FL52 redraw: tag 24 u + slot 44 u — fits the 230 u canvas */
function NamedBox({ x, y, name, value, w = 150, valueAt, valueSize = 20 }: {
  x: number; y: number; name: string; value: string; w?: number; valueAt?: number; valueSize?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={24} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
      <Lbl x={x} y={y + 16} size={16} weight={700} fill={ACC}>{name}</Lbl>
      <rect x={x - w / 2} y={y + 26} width={w} height={44} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      {valueAt === undefined ? (
        <Lbl x={x} y={y + 52} size={valueSize} weight={700} fill="var(--stage-ink)">{value}</Lbl>
      ) : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: valueAt, duration: 0.3 }} style={{ transformOrigin: `${x}px ${y + 52}px` }}>
          <Lbl x={x} y={y + 52} size={valueSize} weight={700} fill="var(--stage-ink)">{value}</Lbl>
        </motion.g>
      )}
      <line x1={x} y1={y + 24} x2={x} y2={y + 26} stroke={ACC} strokeWidth={1.4} />
    </g>
  );
}

/* green border flash when a value lands in the box */
function BorderFlash({ x, y, w = 150, delay }: { x: number; y: number; w?: number; delay: number }) {
  return (
    <motion.rect x={x - w / 2} y={y + 26} width={w} height={44} rx={10} fill="none" stroke={GREEN} strokeWidth={2.6}
      initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
  );
}

function ValueDot({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <circle r={15} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-glow-amber" />
      <Lbl x={0} y={1} size={16} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/* ---------- step 1: the box draws itself ---------- */

export function StepBox({ labels: L }: { labels: PyVariablesLabels }) {
  const counts = ["2", "3", "4", "5"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.boxHint} />
      {/* D15-line: the running line `x = 5` + the binding */}
      <PyCodePanel x={16} y={50} w={218} lineNumbers={false} size={16} active={0}
        lines={[[["x", VIOLET], [" = ", INK2], ["5", AMBER]]]} />
      <PyVarsTable x={246} y={50} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "x", value: "5", fresh: true }]} />
      {/* the settled box breathes — painted FIRST (behind) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.25, duration: 0.7 }}>
        <Aura x={125} y={134} r={40} color={ACC} />
      </motion.g>
      {/* tag + slot draw themselves (pathLength, 0.6s each), under the panel */}
      <motion.rect x={35} y={86} width={180} height={24} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.2, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.7, duration: 0.3 } }} />
      <motion.rect x={35} y={112} width={180} height={44} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.45, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.95, duration: 0.3 } }} />
      <line x1={125} y1={110} x2={125} y2={112} stroke={ACC} strokeWidth={1.4} />
      {/* the name tag drops from above */}
      <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: [0, 1, 1], y: [-14, 3, 0] }}
        transition={{ delay: 0.9, duration: 0.55, times: [0, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={125} y={102} size={16} weight={700} fill={ACC}>x</Lbl>
      </motion.g>
      {/* the value counts 0 → 5 in four discrete opacity swaps; 5 stays */}
      {counts.map((v, i) => (
        <motion.g key={v} initial={{ opacity: 0 }}
          animate={i === counts.length - 1 ? { opacity: [0, 1, 1, 1] } : { opacity: [0, 1, 1, 0] }}
          transition={{ delay: 1.3 + i * 0.24, duration: 0.26, times: [0, 0.2, 0.8, 1] }}>
          <Lbl x={125} y={137} size={20} weight={700} fill="var(--stage-ink)">{v}</Lbl>
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- step 2: assignment — the values fly into the table ---------- */

const FLY_5: Array<[number, number]> = [[50, 66], [58, 100], [66, 124], [70, 138]];
const FLY_STR: Array<[number, number]> = [[210, 66], [255, 110], [290, 140], [300, 154]];

export function StepAssign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.assignHint} />
      {/* D15-line: the assignment line runs (one row, the desktop row's tokens) */}
      <PyCodePanel x={16} y={50} w={358} lineNumbers={false} size={16} active={0} lines={[
        <text key="assign-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET} fontWeight={700}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={AMBER} fontWeight={800}>5</tspan><tspan fill={INK3}> · </tspan><tspan fill={VIOLET} fontWeight={700}>name</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN} fontWeight={600}>&quot;DeepWire&quot;</tspan>
        </text>,
      ]} />
      {/* the landing table: rows flash as their values arrive */}
      <PyVarsTable x={16} y={88} w={358} rowH={20} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "x", value: "5", fresh: true }, { name: "name", value: '"DeepWire"' }]} />
      <motion.rect x={16} y={128} width={358} height={20} rx={6} fill="none" stroke={GREEN} strokeWidth={2.2}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 2.0, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
      <motion.rect x={16} y={148} width={358} height={20} rx={6} fill="none" stroke={GREEN} strokeWidth={2.2}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 2.4, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
      {/* the amber 5 leaves the code line and lands in the x row */}
      <motion.g initial={{ opacity: 0, x: 50, y: 66 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_5.map((p) => p[0]), y: FLY_5.map((p) => p[1]) }}
        transition={{ delay: 0.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="5" color={AMBER} />
      </motion.g>
      {/* the string value follows 0.4s later, riding as a chip */}
      <motion.g initial={{ opacity: 0, x: 210, y: 66 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_STR.map((p) => p[0]), y: FLY_STR.map((p) => p[1]) }}
        transition={{ delay: 1.3, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <Chip x={0} y={0} label={'"DeepWire"'} color={GREEN} fontSize={16} h={28} glow />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 3: reassignment — replace, never modify ---------- */

const FLY_7: Array<[number, number]> = [[60, 66], [95, 100], [125, 124], [145, 136]];

export function StepReassign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.reassignHint} />
      {/* D15-line: the replacing line runs */}
      <PyCodePanel x={16} y={50} w={218} lineNumbers={false} size={16} active={0}
        lines={[[["x", VIOLET], [" = ", INK2], ["7", AMBER]]]} />
      <PyVarsTable x={246} y={50} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "x", value: "7", fresh: true }]} />
      {/* the box: the name tag above never moves — only the slot swaps */}
      <NamedBox x={145} y={86} name="x" value="" w={170} />
      {/* the old 5 holds the slot, then sinks away and is forgotten */}
      <motion.g initial={{ opacity: 1, x: 0, y: 0 }}
        animate={{ opacity: [1, 1, 0.8, 0], x: [0, 0, -26, -58], y: [0, 0, 20, 44] }}
        transition={{ delay: 0.9, duration: 1.7, times: [0, 0.22, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={145} y={140} size={19} weight={700} fill={INK2}>5</Lbl>
      </motion.g>
      {/* the new 7 flies in from the code line */}
      <motion.g initial={{ opacity: 0, x: 60, y: 66 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_7.map((p) => p[0]), y: FLY_7.map((p) => p[1]) }}
        transition={{ delay: 1.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="7" color={AMBER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.95, duration: 0.3 }} style={{ transformOrigin: "145px 140px" }}>
        <Lbl x={145} y={140} size={20} weight={700} fill="var(--stage-ink)">7</Lbl>
      </motion.g>
      <BorderFlash x={145} y={86} w={170} delay={3.05} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.3, duration: 0.25 }} style={{ transformOrigin: "145px 168px" }}>
        <Check x={145} y={168} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 4: names bind — the arrows draw on stepT ---------- */

const BIND_A: Array<[number, number]> = [[55, 112], [65, 120], [76, 127]];
const BIND_B: Array<[number, number]> = [[195, 112], [184, 120], [173, 127]];

export function StepBind({ labels: L, stepT }: { labels: PyVariablesLabels; stepT: number }) {
  const uA = clamp01((stepT - 0.04) / 0.36);
  const uB = clamp01((stepT - 0.44) / 0.36);
  const ride = (() => {
    const t = clamp01(uB) * (BIND_B.length - 1);
    const i = Math.min(BIND_B.length - 2, Math.floor(t));
    const f = t - i;
    return [BIND_B[i][0] + f * (BIND_B[i + 1][0] - BIND_B[i][0]), BIND_B[i][1] + f * (BIND_B[i + 1][1] - BIND_B[i][1])];
  })();
  const rideOp = Math.min(clamp01((uB - 0.06) * 12), clamp01((0.94 - uB) * 12));
  const pathD = (pts: Array<[number, number]>) =>
    `M ${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.bindHint} />
      {/* D15-line: the aliasing line runs (the desktop row's tokens) */}
      <PyCodePanel x={16} y={50} w={218} lineNumbers={false} size={16} active={0} lines={[
        <text key="bind-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET} fontWeight={700}>a</tspan><tspan fill={INK2}> = </tspan><tspan fill={AMBER} fontWeight={800}>100</tspan><tspan fill={INK3}> · </tspan><tspan fill={CYAN} fontWeight={700}>b</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET} fontWeight={700}>a</tspan>
        </text>,
      ]} />
      <PyVarsTable x={246} y={50} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "a", value: "100" }, { name: "b", value: "100", fresh: true }]} />
      {/* the object both names bind to — it glows once both arrows land */}
      <g opacity={clamp01((stepT - 0.8) / 0.15)}>
        <Aura x={125} y={139} r={36} color={AMBER} pulse={false} />
      </g>
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, ...EASE }} style={{ transformOrigin: "125px 139px" }}>
        <rect x={35} y={114} width={180} height={50} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={125} y={143} size={20} weight={700} fill={AMBER}>100</Lbl>
      </motion.g>
      {/* the two name tags (staggered pops), left column */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={20} y={86} width={70} height={24} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={55} y={102} size={16} weight={700} fill={VIOLET}>a</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <rect x={160} y={86} width={70} height={24} rx={9} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
        <Lbl x={195} y={102} size={16} weight={700} fill={CYAN}>b</Lbl>
      </motion.g>
      {/* both tag→object arrows DRAW themselves on stepT (staggered) */}
      <motion.path d={pathD(BIND_A)} fill="none" stroke={VIOLET} strokeWidth={2} pathLength={uA} opacity={uA > 0 ? 1 : 0} />
      <g opacity={clamp01((uA - 0.92) / 0.08)}>
        <polygon points="80 131 71 124 74 135" fill={VIOLET} />
      </g>
      <motion.path d={pathD(BIND_B)} fill="none" stroke={CYAN} strokeWidth={2} pathLength={uB} opacity={uB > 0 ? 1 : 0} />
      <g opacity={clamp01((uB - 0.92) / 0.08)}>
        <polygon points="169 131 178 124 175 135" fill={CYAN} />
      </g>
      {/* the "b = a" alias chip rides the second arrow as it draws */}
      <g transform={`translate(${ride[0]} ${ride[1]})`} opacity={rideOp}>
        <Chip x={0} y={0} label="b = a" color={CYAN} fontSize={16} h={28} />
      </g>
      {/* both arrows landed — the alias verdict stamps below the card.
          A PURE stepT stamp (the step's own idiom — the arrows and
          arrowheads above are stepT math too): opacity and scale are
          functions of stepT, no framer entrance. ORDERS 23:24 item 2 —
          the framer pop mounted by a paused seek never ran its 0.25 s
          entrance (stuck at the initial opacity 0), so the seek-rest
          state — the state every rest frame and the 22:18 360 frame
          captures — showed NO ✓; the live playing behaviour is
          unchanged (0.02 stepT ≈ 0.22 s fade at this step's duration). */}
      {stepT >= 0.96 ? (() => {
        const v = clamp01((stepT - 0.96) / 0.02);
        return (
          <g transform={`translate(125 172) scale(${0.6 + 0.4 * v})`} opacity={v}>
            <Check x={0} y={0} size={18} color={GREEN} />
          </g>
        );
      })() : null}
    </motion.g>
  );
}

/* ---------- step 5: the interactive sandbox ---------- */
export function StepTry({ labels: L }: { labels: PyVariablesLabels }) {
  const [val, setVal] = useState(3);
  const [other, setOther] = useState(100);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.tryHint} />
      {/* D15-line: the sandbox program runs (x/y track the steppers LIVE);
          the boxes retire into the live table — the readout IS the table;
          y 48 -> 50 (the 20:58 title-card air: the lifted hint lane must
          clear the panel by >= 4 px) */}
      <PyCodePanel x={16} y={50} w={218} lineNumbers={false} size={16} active={2} lines={[
        [["x", VIOLET], [" = ", INK2], [String(val), AMBER]],
        [["y", VIOLET], [" = ", INK2], [String(other), AMBER]],
        [["print", CYAN], ["(x + y)", "var(--stage-ink)"]],
      ]} />
      <PyVarsTable x={246} y={50} w={128} rowH={20} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "x", value: String(val) }, { name: "y", value: String(other) }]} />
      {/* steppers with whileTap press feedback (r=24 → 48 u ≈ 44 px).
          FL63 line 77: in AR the row is the exact MIRROR of EN — each
          pair swaps sides of the centered result (x → 390 − x) and +
          sits LEFT of − (increase points the reading-forward way, the
          PlayerBar/progress convention); labels and the stepMirror
          flag ride the texts tree (no-arabic-literals, and the phone
          law keeps lang literals out of the .tsx). r2, ORDERS 07:20:
          this is a CODE-value row — the ±5 buttons read Latin +5/−5 in
          BOTH languages, ONE digit system across the stepper row
          matching the readout (a button that adds 5 to y = 100 must
          read in the same digits as the 100→105 it produces); Lbl's
          textDir renders the Latin/neutral label under an ltr isolate,
          sign-first. The x/y code values and the x+y result stay
          Western — the code island (data-dw-code). r3, ORDERS 08:30:
          the row (panels + steppers + readout together) lifted 2 u —
          the ± circles' bottoms kept ~2 px of air above the DWG strip
          at 360; the whole cluster moves as one so the panel→circle
          gap above is preserved bit-exact. */}
      {[
        { x: L.stepOrder === "rtl" ? 350 : 40, d: -1, label: L.stepDown },
        { x: L.stepOrder === "rtl" ? 286 : 104, d: 1, label: L.stepUp },
        { x: L.stepOrder === "rtl" ? 104 : 286, d: -5, label: L.stepDown5 },
        { x: L.stepOrder === "rtl" ? 40 : 350, d: 5, label: L.stepUp5 },
      ].map((b) => (
        <motion.g key={b.x} style={{ cursor: "pointer", transformOrigin: `${b.x}px 158px` }} whileTap={{ scale: 0.85 }}
          role="button" aria-label={b.label} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); Math.abs(b.d) === 1 ? setVal((v) => v + b.d) : setOther((v) => v + b.d); } }}
          onClick={() => (Math.abs(b.d) === 1 ? setVal((v) => v + b.d) : setOther((v) => v + b.d))}>
          <circle cx={b.x} cy={158} r={24} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
          <Lbl x={b.x} y={163} size={16} weight={700} fill="var(--mod-python-text)">{b.label}</Lbl>
        </motion.g>
      ))}
      {/* live result between the stepper pairs — pulses green on change */}
      <motion.g key={`${val}-${other}`} initial={{ scale: 1.35, opacity: 0.3 }} animate={{ scale: 1, opacity: 1 }} transition={EASE} style={{ transformOrigin: "195px 163px" }}>
        <g data-dw-code="true"><Lbl x={195} y={163} size={18} fill="var(--stage-ink)">
          <tspan fill={VIOLET}>x+y</tspan>
          <tspan fill={INK2}> </tspan>
          <tspan fill={GREEN}>{val + other}</tspan>
        </Lbl></g>
      </motion.g>
    </motion.g>
  );
}
