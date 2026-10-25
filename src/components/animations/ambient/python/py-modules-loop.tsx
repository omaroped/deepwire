"use client";

/* ============================================================
   Py-modules ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-i, Director assignment).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE real import→call→result.
   Beginning: the statement import math stamps the program panel
   and three named tools cross the gate into the namespace (the
   import IS the cause). Middle: the program writes
   math.sqrt(16), the lookup glow marks the name on the shelf,
   and the returned 4.0 lands the instant the run closes.
   End: the result rests, the outro fades every dynamic layer,
   and the stage rests — the cycle starts over.

   L5 truthful motion: the schedule is computed by
   src/lib/python/modules-clock.ts — the same pure module the CI
   law (tests/ci/py-modules-loop.test.mjs) asserts against. No
   ad-hoc times in this file; the windows ARE the import.

   L4 seamless restart by construction: every windowed layer is
   opacity 0 at t = 0 and t = 24 (the flying chips included —
   their in-flight pose at the seam is invisible), so the last
   frame EQUALS the first (no jump, no crossfade needed).

   L3 captions: every windowed layer holds ≥ 2.5 s FULL contrast
   after its 0.2 s edge fades (floor 2.5); the bottom caption is
   static (always full contrast).

   L2 fill: the stage subject spans 48→458 px = 85.4 % of the
   stage width.

   Font law (Director 08:42): the ambient stage renders 340 px wide
   inside the 390 phone card (measured), scale 0.7083 — so every
   authored label here is ≥ 16 u, which renders ≥ 11.3 px. The
   containers were enlarged honestly for the bigger type (panel
   326..458, shelf slots 104×26, gate opening 76 u, flight chips
   68×26); no label sits below the floor. Pinned by the law test
   (min-u = ceil(11 × 480 / 340) = 16).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. content.yaml declares no motionIdeas for py-modules, so
   this loop invents none (no motion-map attributes).
   ============================================================ */

import React from "react";
export { PY_MODULES_LOOP_LABELS } from "./py-modules-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import {
  PY_MODULES_LOOP_TEXTS,
  PY_MODULES_LOOP_TITLES,
  PY_MODULES_LOOP_MODULE,
  PY_MODULES_LOOP_GATE,
  PY_MODULES_LOOP_SYMBOLS,
  PY_MODULES_LOOP_NAMES,
  PY_MODULES_LOOP_STMT,
  PY_MODULES_LOOP_CALL,
  PY_MODULES_LOOP_RES,
} from "./py-modules-loop-texts";
import {
  PY_LOOP_DUR, FADE_S,
  flights, nameWindows, stageWindows,
} from "@/lib/python/modules-clock";
import type { StageWindow } from "@/lib/python/modules-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-python)";

/* the module crate (left) — it KEEPS its tools: import moves names */
const CRATE = { x: 110, y: 122 };
/* the import gate (middle) — every name crosses it */
const GATE = { x: 250, y: 122 };
/* the program panel (right): the written lines + the namespace shelf.
   Sized for the 16 u font law: the panel spans 326..458 so the
   written call fits its row, and each shelf slot is 104×26 so the
   dotted namespace names fit with air (rows at y 112/141/170). */
const PANEL_L = 326;
const PANEL_CX = 392;
const SLOT_X = 340;
const SLOT_W = 104;
const SLOT_H = 26;
const slotY = (i: number) => 112 + i * 29;
const slotCY = (i: number) => slotY(i) + SLOT_H / 2;
/* the tool the written call runs — sqrt, the second shelf name */
const RUN_SLOT = 1;

/* the flight line: crate edge → gate → the landing shelf slot */
const T0 = { x: CRATE.x + 68, y: CRATE.y };
const GATE_IN = { x: GATE.x - 20, y: GATE.y };
const GATE_OUT = { x: GATE.x + 20, y: GATE.y };
const landPt = (i: number) => ({ x: PANEL_L + 12, y: slotCY(i) });

/** seconds → the loop's keyTimes fraction */
const ft = (t: number) => t / DUR;

/** discrete hold: fully visible exactly inside [at, until] (seconds) */
function holdAnim(atS: number, untilS: number, fade: number = FADE_S): { values: string; keyTimes: string } {
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([
    0,
    ft(a),
    ft(Math.min(a + fade, u)),
    ft(Math.max(u - fade, a + fade)),
    ft(u),
    1,
  ]);
  const vals = kts.map((t) => (t <= ft(a) || t >= ft(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

export function PyModulesLoop({ lang }: AmbientSceneProps) {
  const L = PY_MODULES_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE import→call→result, from the pure module — the same
     numbers the CI law checks */
  const crossings = flights(PY_MODULES_LOOP_SYMBOLS.length);
  const names = nameWindows(PY_MODULES_LOOP_SYMBOLS.length);
  const stages = stageWindows();

  /* the flight path fractions: crate → gate-in → gate-out → slot,
     computed from the geometry (distance along the path) */
  const pathOf = (i: number): string => {
    const p = landPt(i);
    return `M ${T0.x} ${T0.y} L ${GATE_IN.x} ${GATE_IN.y} L ${GATE_OUT.x} ${GATE_OUT.y} L ${p.x} ${p.y}`;
  };
  const fractionsOf = (i: number): { kp: string; kt: string } => {
    const f = crossings[i];
    const p = landPt(i);
    const l1 = GATE_IN.x - T0.x;
    const l2 = GATE_OUT.x - GATE_IN.x;
    const l3 = Math.hypot(p.x - GATE_OUT.x, p.y - GATE_OUT.y);
    const total = l1 + l2 + l3;
    const kp1 = l1 / total;
    const kp2 = (l1 + l2) / total;
    const span = f.landAt - f.flyAt;
    const kt = sanitizeKeyTimes([
      0,
      ft(f.flyAt),
      ft(f.flyAt + span * kp1),
      ft(f.flyAt + span * kp2),
      ft(f.landAt),
      1,
    ]);
    const kp = [0, 0, kp1, kp2, 1, 1].map((v) => v.toFixed(4)).join(";");
    return { kp, kt: kt.join(";") };
  };

  /* the four windowed panel layers, keyed by the module's window ids */
  const stageNodes: Record<StageWindow["id"], React.ReactNode> = {
    "import-line": (
      <ALbl x={PANEL_CX} y={98} size={16} fill={AMBER} code>
        {PY_MODULES_LOOP_STMT}
      </ALbl>
    ),
    "call-line": (
      <ALbl x={PANEL_CX} y={210} size={16} fill={CYAN} code>
        {PY_MODULES_LOOP_CALL}
      </ALbl>
    ),
    "run-glow": (
      <rect
        x={SLOT_X - 2} y={slotY(RUN_SLOT) - 2} width={SLOT_W + 4} height={SLOT_H + 4} rx={8}
        fill="none" stroke={VIOLET} strokeWidth={2}
      />
    ),
    result: (
      <g>
        <rect
          x={PANEL_CX - 26} y={222} width={52} height={22} rx={7}
          fill="var(--card)" stroke={GREEN} strokeWidth={1.6}
        />
        <ALbl x={PANEL_CX} y={233.5} size={16} fill={GREEN} code>
          {PY_MODULES_LOOP_RES}
        </ALbl>
      </g>
    ),
  };

  return (
    <Amb title={PY_MODULES_LOOP_TITLES[lang ?? "ar"]}>
      {/* the crate — the module keeps its tools; only names cross */}
      <g>
        <rect
          x={CRATE.x - 62} y={CRATE.y - 42} width={124} height={104} rx={12}
          fill="var(--card)" stroke={ACC} strokeWidth={2.2}
        />
        <rect x={CRATE.x - 44} y={CRATE.y - 58} width={88} height={24} rx={8} fill={ACC} />
        <ALbl x={CRATE.x} y={CRATE.y - 45.5} size={16} fill="var(--card)" code>
          {PY_MODULES_LOOP_MODULE}
        </ALbl>
        {PY_MODULES_LOOP_SYMBOLS.map((s, i) => (
          <g key={s}>
            <rect
              x={CRATE.x - 48} y={96 + i * 28} width={96} height={24} rx={5}
              fill="var(--panel)" stroke={GREEN} strokeWidth={1.1}
            />
            <ALbl x={CRATE.x} y={108 + i * 28} size={16} fill={GREEN} code>
              {s}
            </ALbl>
          </g>
        ))}
      </g>

      {/* the import gate */}
      <g>
        <rect
          x={GATE.x - 38} y={GATE.y - 34} width={76} height={68} rx={9}
          fill="var(--card)" stroke={AMBER} strokeWidth={2}
        />
        <ALbl x={GATE.x} y={GATE.y - 46} size={16} fill={AMBER} code>
          {PY_MODULES_LOOP_GATE}
        </ALbl>
      </g>

      {/* the program panel: written lines + the namespace shelf */}
      <g>
        <rect x={PANEL_L} y={56} width={132} height={190} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <ALbl x={PANEL_CX} y={72} size={16} fill={CYAN}>
          {L.program}
        </ALbl>
        {PY_MODULES_LOOP_SYMBOLS.map((s, i) => (
          <rect
            key={`slot${s}`} x={SLOT_X} y={slotY(i)} width={SLOT_W} height={SLOT_H} rx={7}
            fill="var(--panel)" stroke={GREEN} strokeWidth={1.4}
          />
        ))}
      </g>

      {/* the landed names — each appears when its chip lands and holds
          on the shelf until the outro (the namespace keeps names) */}
      {PY_MODULES_LOOP_NAMES.map((n, i) => {
        const h = holdAnim(names[i].at, names[i].until);
        return (
          <g key={n} opacity={0}>
            <animate attributeName="opacity"
              values={h.values} keyTimes={h.keyTimes}
              dur={`${DUR}s`} repeatCount="indefinite"
            />
            <ALbl x={PANEL_CX} y={slotCY(i)} size={16} fill={GREEN} code>
              {n}
            </ALbl>
          </g>
        );
      })}

      {/* the flying name chips — the crossing IS the import */}
      {PY_MODULES_LOOP_SYMBOLS.map((s, i) => {
        const f = crossings[i];
        const h = holdAnim(f.flyAt, f.landAt);
        const { kp, kt } = fractionsOf(i);
        return (
          <g key={`fly${s}`} opacity={0}>
            <animate attributeName="opacity"
              values={h.values} keyTimes={h.keyTimes}
              dur={`${DUR}s`} repeatCount="indefinite"
            />
            <rect x={-34} y={-13} width={68} height={26} rx={8} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
            <ALbl x={0} y={0.5} size={16} fill={GREEN} code>
              {s}
            </ALbl>
            <animateMotion
              dur={`${DUR}s`}
              repeatCount="indefinite"
              path={pathOf(i)}
              calcMode="linear"
              keyPoints={kp}
              keyTimes={kt}
            />
          </g>
        );
      })}

      {/* the panel layers: statement → call → lookup glow → result */}
      {stages.map((w) => {
        const h = holdAnim(w.at, w.until);
        return (
          <g key={w.id} opacity={0}>
            <animate attributeName="opacity"
              values={h.values} keyTimes={h.keyTimes}
              dur={`${DUR}s`} repeatCount="indefinite"
            />
            {stageNodes[w.id]}
          </g>
        );
      })}

      <ALbl x={240} y={258} size={16} fill="var(--ink-2)">
        {L.cycle}
      </ALbl>
    </Amb>
  );
}
