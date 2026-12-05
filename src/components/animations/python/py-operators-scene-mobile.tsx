"use client";

/* ============================================================
   Py-operators scene — MOBILE composition (D14-py phone lane).
   The worst py P1 (39 nodes under 12 px) → authored AT the phone
   width; nothing under 16 u. Same truth, zero copied data (TEAM
   §12): the SAME typed labels ride through (PyOperatorsLabels),
   code lines stay LTR islands under data-dw-code (Q3.5). One
   importer: py-operators-scene.tsx (useNarrowViewport(640)).

   PHONE-FIT (all five steps compact, bounded-fit): on a 390x844
   phone the stage frame is 240 px tall and the svg renders ~340 px
   wide, so a 390-wide viewBox must stay <= 270 u tall or its lower
   part scrolls out of the frame. s1/s3 already rode the 390x230
   redraws (py-operators-scene-mobile-steps); s2/s4/s5 now follow
   (the py-dicts FL52 pattern) and the 390x680 canvas retires:
   - s2 (floor + remainder, 390x230): the two running lines (bar on
     m = 7 % 2), the q/m box, the seven-dot bin, the three pair
     plates + the amber remainder box, «plates · 3» / «left over · 1».
   - s4 (logic, 390x230): the four running lines (bar on n = not p,
     22 u rows) with each gate row riding BESIDE its own line
     (True and False -> False, True or False -> True, not True -> False),
     the p/q/a/o/n bindings as a five-cell strip under the program (one
     data-dw-vars group per cell, so each name pairs with its value).
   - s5 (precedence, 390x230, in -parts): the two running lines (bar
     on b), the a/b box, the two evaluation trees side by side.
   (the 360x740 frame is 184 px for a ~310 px svg: <= 230 u is the
   binding budget, the same 390x230 canvas py-dicts rides)
   Disclosed retires (the narration card carries the teaching
   VERBATIM; no shrink, no hide): the s2 MCard (floorHint + the
   7 // 2 = 3 / 7 % 2 = 1 chips — the code rows + the q/m box carry
   both results), the s4 MCard truthyNote, the s5 MCard «precedence» +
   «parentheses win» (the hint carries «parentheses settle it»), the duplicate title Lbl
   (the old canvas painted it under the hint lane).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip } from "../shared";
import { Stamp, Dot } from "./py-operators-kit";
import { PyOperatorsArithFit, PyOperatorsPowerFit, Hint, VarsBox } from "./py-operators-scene-mobile-steps";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { PyCodePanel } from "./py-code-panel";
import { asg, PyOperatorsParensFit } from "./py-operators-scene-mobile-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const DWG = "DWG PY-03 · OPERATORS";

export function PyOperatorsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyOperatorsLabels;
}) {
  if (step === 0) return <PyOperatorsArithFit labels={L} />;
  if (step === 1) return <PyOperatorsFloorFit labels={L} />;
  if (step === 2) return <PyOperatorsPowerFit labels={L} stepT={stepT} />;
  if (step === 3) return <PyOperatorsLogicFit labels={L} />;
  return <PyOperatorsParensFit labels={L} />;
}

/* ---------- s2 (390x250): floor and remainder ---------- */

const DROP_D = 3.6;
const dropTimes = (s: number): number[] => {
  const t0 = s / DROP_D, t1 = (s + 0.5) / DROP_D;
  return [0, t0, t0 + (t1 - t0) * 0.6, t1, t1 + 0.1 / DROP_D, t1 + 0.18 / DROP_D, 1];
};
const BIN_Y = 124;
const PLATE_Y = 150;
const PLATES = [54, 132, 210];
const dropY = (py: number) => [BIN_Y, BIN_Y, (BIN_Y + py) / 2, py, py, py - 7, py];

function PyOperatorsFloorFit({ labels: L }: { labels: PyOperatorsLabels }) {
  const dots = [0, 1, 2, 3, 4, 5].map((i) => {
    const p = Math.floor(i / 2), s2 = i % 2;
    return { qx: 34 + i * 26, px: PLATES[p] + (s2 === 0 ? -14 : 14), py: PLATE_Y, s: 0.55 + p * 0.55 + s2 * 0.14 };
  });
  const last = { qx: 190, px: 318, py: 145, s: 2.45 };
  const dropX = (d: { qx: number; px: number }) => [d.qx, d.qx, (d.qx + d.px) / 2, d.px, d.px, d.px, d.px];
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        {/* D15-line: the two running lines (bar on m = 7 % 2) */}
        <PyCodePanel x={16} y={52} w={218} lineNumbers={false} size={16} active={1}
          lines={[asg("q", ["7", "lit"], [" // ", "op"], ["2", "lit"]), asg("m", ["7", "lit"], [" % ", "op"], ["2", "lit"])]} />
        <VarsBox x={246} y={54} w={128} title={L.varsTitle}
          rows={[{ name: "q", value: "3" }, { name: "m", value: "1", fresh: true }]} />
        {/* the bin of seven */}
        <rect x={16} y={114} width={218} height={20} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={226} y={BIN_Y + 1} size={16} anchor="end" fill={INK2}>7</Lbl>
        {/* the three pair plates + the remainder box */}
        {PLATES.map((cx, p) => (
          <g key={cx}>
            <ellipse cx={cx} cy={PLATE_Y} rx={34} ry={10} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
            <motion.ellipse cx={cx} cy={PLATE_Y} rx={34} ry={10} fill={GREEN} stroke={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.22, 0.05] }} transition={{ duration: 0.55, delay: 1.19 + p * 0.55, times: [0, 0.15, 0.5, 1] }} />
          </g>
        ))}
        <rect x={262} y={126} width={112} height={38} rx={10} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 5" />
        {dots.map((d, i) => (
          <motion.g key={i} initial={{ x: d.qx, y: BIN_Y }} animate={{ x: dropX(d), y: dropY(d.py) }} transition={{ duration: DROP_D, times: dropTimes(d.s), ease: "linear" }}>
            <Dot x={0} y={0} r={7} color={GREEN} />
          </motion.g>
        ))}
        <motion.g initial={{ x: last.qx, y: BIN_Y }} animate={{ x: dropX(last), y: dropY(last.py) }} transition={{ duration: DROP_D, times: dropTimes(last.s), ease: "linear" }}>
          <Dot x={0} y={0} r={7} color={AMBER} glow />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35, 0.85] }} transition={{ delay: 3.0, duration: 1.2, times: [0, 0.3, 0.7, 1] }}>
          <circle cx={318} cy={145} r={11} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 4" />
          <circle cx={318} cy={145} r={15} fill="none" stroke={AMBER} strokeWidth={1.1} strokeDasharray="4 4" opacity={0.6} />
        </motion.g>
        <Lbl x={132} y={173} size={16} fill={GREEN}>{`${L.groupsOf} · 3`}</Lbl>
        <Lbl x={318} y={173} size={16} fill={AMBER}>{`${L.remainderLeft} · 1`}</Lbl>
      </motion.g>
    </Scene>
  );
}

/* ---------- s4 (390x230): the logic gates ---------- */

/* each gate row rides beside ITS code line (rows at y 88/110/132):
   slots 205/256/302 then the verdict at 348; not reads op-first */
const GATE_ROWS = [
  { y: 88, chips: [{ x: 205, w: 44, label: "True", c: GREEN }, { x: 256, w: 50, label: "False", c: DANGER }, { x: 302, w: 34, label: "and", c: CYAN }], res: "False", ok: false, at: 0.4 },
  { y: 110, chips: [{ x: 205, w: 44, label: "True", c: GREEN }, { x: 256, w: 50, label: "False", c: DANGER }, { x: 302, w: 34, label: "or", c: GREEN }], res: "True", ok: true, at: 1.25 },
  { y: 132, chips: [{ x: 205, w: 44, label: "not", c: AMBER }, { x: 256, w: 50, label: "True", c: GREEN }], res: "False", ok: false, at: 2.1 },
];
const STRIP = [
  { name: "p", value: "True" }, { name: "q", value: "False" }, { name: "a", value: "False" },
  { name: "o", value: "True" }, { name: "n", value: "False", fresh: true },
];

function PyOperatorsLogicFit({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        {/* D15-line: the four running lines (bar on n = not p) */}
        <PyCodePanel x={16} y={52} w={162} lineNumbers={false} size={16} rowH={22} active={3}
          lines={[
            [["p", VIOLET], [", ", INK2], ["q", VIOLET], [" = ", INK2], ["True", CYAN], [", ", INK2], ["False", CYAN]],
            asg("a", ["p", "var"], [" and ", "op"], ["q", "var"]),
            asg("o", ["p", "var"], [" or ", "op"], ["q", "var"]),
            asg("n", ["not ", "op"], ["p", "var"]),
          ]} />
        {/* the gate rows: inputs + gate stamp in, then the verdict */}
        {GATE_ROWS.map((r) => (
          <g key={r.y}>
            {r.chips.map((c, i) => (
              <Stamp key={c.label + i} at={r.at + i * 0.15} ox={c.x} oy={r.y} from={0.5}>
                <Chip x={c.x} y={r.y} label={c.label} color={c.c} fontSize={16} h={20} w={c.w} />
              </Stamp>
            ))}
            <Stamp at={r.at + 0.75} ox={348} oy={r.y}><Chip x={348} y={r.y} label={r.res} color={r.ok ? GREEN : DANGER} fontSize={16} h={20} w={50} /></Stamp>
          </g>
        ))}
        {/* the five bindings: one data-dw-vars cell each (name left, value right) */}
        {STRIP.map((r, i) => (
          <g key={r.name} data-dw-vars="true">
            <rect x={16 + i * 72} y={150} width={68} height={26} rx={8} fill="var(--panel)" stroke={INK3} strokeWidth={1} />
            {r.fresh ? <rect x={20 + i * 72} y={156} width={3} height={14} rx={1.5} fill={GREEN} /> : null}
            <Lbl x={26 + i * 72} y={163} size={16} anchor="start" fill="var(--stage-ink)">{r.name}</Lbl>
            <Lbl x={78 + i * 72} y={163} size={16} anchor="end" fill={r.fresh ? GREEN : INK2}>{r.value}</Lbl>
          </g>
        ))}
      </motion.g>
    </Scene>
  );
}
