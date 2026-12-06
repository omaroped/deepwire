"use client";

/* ============================================================
   Py-variables ambient loop (480×270, pure SMIL) — REBUILT to
   the §6 loop standard (D14-py, the last of the fifteen).

   L6 rhythm: DUR = 24 s (= PY_LOOP_DUR from @/lib/python/
   iteration, re-exported by variables-clock; stated here,
   inside 20–40), ONE clock — every SMIL element rides the
   same 24 s keyTimes.

   L1 one idea per cycle: ONE box's value lifecycle. Beginning:
   the assignment x = 5 executes — box x solidifies and the
   value 5 settles inside; the readout x → 5 shows the box
   being USED. Middle: x = 7 executes — the OLD value leaves
   VISIBLY (it drifts out and fades; the box NEVER holds two
   values) and only after it is fully gone does the 7 settle.
   End: y = x — the value rides the binding arrow into the new
   box y: y binds to the SAME value. The stage rests, every
   window closes, the cycle resets seamlessly.

   L5 truthful motion: the schedule AND the data (5, 7, the
   swap order, the copy handoff) come from
   src/lib/python/variables-clock.ts — the same pure module the
   CI law (tests/ci/py-variables-loop.test.mjs) asserts against.
   No ad-hoc times here; the windows ARE the lifecycle. The
   discrete swap is pinned: DRIFT_END ≤ SECOND_AT.

   L4 seamless restart by construction: every window closes by
   OUTRO_AT (19.2 s), the outro fade completes at 20.4 and the
   quiet frame holds to 24 — the last frame EQUALS the first
   (both boxes back to dashed, no values, no statements).

   L3 captions: the statement row shows the program's CURRENT
   statement (x = 5 → x = 7 → y = x), each window holding a
   ≥ 2.5 s full-contrast plateau after the shared Timed
   engine's 0.72 s edge fades; the static idea line is always
   full contrast; the two transient movers (the drifting 5,
   the copying 7) are motion, not reading windows — their
   honesty is pinned by the discrete-swap and ride laws.

   L2 fill: both compositions span ~90 % of the stage width
   with the drawing filling the full 270 u height on the phone.

   FONT LAW (Director 08:42 + ORDERS 14:36): below 640 px the
   480-wide stage renders ≈ 340 px inside the 390 card (scale
   0.7083), so the narrow branch lifts EVERY label through
   fs() = ×1.42 (16 u → 22.7 u ≈ 16 px rendered at 390, ≈ 14.7
   px at 360 — ≥ 12 everywhere), the accepted ports/dhcp D4l
   lift.

   PHONE COMPOSITION (L13, ORDERS 14:36): the wide layout runs
   the two boxes SIDE BY SIDE (x left, y right, the arrow
   between). The phone branch STACKS box x → the binding arrow
   → box y VERTICALLY down the centre — the value's copy ride
   becomes a readable descent — with the idea line on top and
   the statement row at the bottom. Both geometries live here
   as W_/P_ constants; the CI law parses BOTH sets and runs the
   band/containment/ride-clear laws against each.

   No-overlap law: in BOTH layouts the name/value bands inside
   each box are disjoint and inside the box, the drifting 5 and
   the copying 7 clear every label on their routes, the bind
   label clears the arrow and both boxes, and the statement row
   never touches the boxes — all checked geometrically in the
   law test.

   ONE 5 (LAW CHANGE, audit 9.5–10 s doubled "5"): the first
   value is a single element for its whole life — seated from
   create, then the same pixels drift out at the rebind. No
   separate seated copy, no crossfade on the seat; the law pins
   exactly one rendered X_FIRST and a full-opacity parked seat.

   SMIL inventory (pinned by the law): exactly TWO
   animateMotion elements (the drift out, the copy across) +
   exactly ONE animate element (the 5's seat+drift fade train) + no
   animateTransform; every other window is the shared Timed
   engine's opacity hold.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. content.yaml declares no motionIdeas for py-variables,
   so this loop invents none (no motion-map attributes).
   ============================================================ */

import React from "react";
export { PY_VARIABLES_LOOP_LABELS } from "./py-variables-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_VARIABLES_LOOP_TEXTS, PY_VARIABLES_LOOP_TITLES } from "./py-variables-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { frac } from "@/lib/python/iteration";
import {
  VAR_DUR, X_NAME, Y_NAME, X_FIRST, X_SECOND,
  solidXWindow, readWindow, secondWindow,
  bindyWindow, valueYWindow, copyWindow,
  stmt5Window, stmt7Window, stmtYWindow,
  driftFadeTrain, driftRide, copyRide,
} from "@/lib/python/variables-clock";

const DUR = VAR_DUR; /* L6: 24 s, stated — the ONE clock */
const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* ---------- WIDE geometry (≥ 640 px): the two boxes side by
   side, the binding arrow between them, the statement row and
   the idea line at the bottom. One-shape objects — the law test
   parses these exact shapes. */
const W_BOX_X = { x: 60, y: 96, w: 120, h: 72 };
const W_BOX_Y = { x: 300, y: 96, w: 120, h: 72 };
const W_NAME_DY = 18; /* name band centre offset from the box top */
const W_VAL_DY = 54; /* value band centre offset from the box top */
const W_NAME_CENTRED = true; /* wide names sit centred above the value */
const W_ARROW = { x0: 180, x1: 300, y: 132 };
const W_BIND_LBL = { x: 240, y: 116 };
const W_READ = { x: 120, y: 196 };
const W_DRIFT_TO = { x: 36, y: 40 };
const W_CAP_Y = 232;
const W_IDEA_Y = 256;

/* ---------- PHONE geometry (< 640 px): the L13 vertical stack —
   box x on top, the binding arrow down the centre, box y below;
   the idea line is the top headline, the statement row the bottom
   band. The copy ride becomes a readable vertical descent. */
const P_BOX_X = { x: 180, y: 30, w: 120, h: 64 };
const P_BOX_Y = { x: 180, y: 136, w: 120, h: 64 };
const P_NAME_DY = 18;
const P_VAL_DY = 48;
const P_NAME_CENTRED = false; /* phone names sit left-inside, clear of
                                  the copy corridor the value rides */
const P_ARROW = { x: 240, y0: 94, y1: 136 };
const P_BIND_LBL = { x: 310, y: 119 };
const P_READ = { x: 240, y: 216 };
const P_DRIFT_TO = { x: 392, y: 32 };
const P_CAP_Y = 240;
const P_IDEA_Y = 10;

/** seconds → Timed's cycle fractions (the clock owns the seconds) */
const win = (w: { at: number; until: number }) => ({ start: w.at / DUR, end: w.until / DUR });

export function PyVariablesLoop({ lang }: AmbientSceneProps) {
  const L = PY_VARIABLES_LOOP_TEXTS[lang ?? "ar"];

  /* D4l lift (the accepted ports/dhcp law): below 640 px the stage
     renders ≈ 340 px wide, so 16 u lands ≈ 11 px — ×1.42 makes every
     label RENDER ≥ 16 px at 390 and ≥ 14 px at 360. */
  const small = useNarrowViewport(640);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  const BOX_X = small ? P_BOX_X : W_BOX_X;
  const BOX_Y = small ? P_BOX_Y : W_BOX_Y;
  const NAME_DY = small ? P_NAME_DY : W_NAME_DY;
  const VAL_DY = small ? P_VAL_DY : W_VAL_DY;
  const NAME_CENTRED = small ? P_NAME_CENTRED : W_NAME_CENTRED;
  const BIND_LBL = small ? P_BIND_LBL : W_BIND_LBL;
  const READ = small ? P_READ : W_READ;
  const DRIFT_TO = small ? P_DRIFT_TO : W_DRIFT_TO;
  const CAP_Y = small ? P_CAP_Y : W_CAP_Y;
  const IDEA_Y = small ? P_IDEA_Y : W_IDEA_Y;

  /* the pure module's rides and fade train — the same numbers the CI law checks */
  const dFade = driftFadeTrain();
  const dRide = driftRide();
  const cRide = copyRide();

  /* the seat positions (value band centres) — the rides' endpoints */
  const seatX = { x: BOX_X.x + BOX_X.w / 2, y: BOX_X.y + VAL_DY };
  const seatY = { x: BOX_Y.x + BOX_Y.w / 2, y: BOX_Y.y + VAL_DY };
  /* the name positions: centred above the value on the desktop,
     left-inside on the phone (clear of the copy corridor) */
  const nameX = (box: { x: number; w: number }) => (NAME_CENTRED ? box.x + box.w / 2 : box.x + 24);

  /* the arrow: horizontal between the boxes on the desktop,
     vertical down the centre on the phone */
  const arrowD = small
    ? `M ${P_ARROW.x} ${P_ARROW.y0} L ${P_ARROW.x} ${P_ARROW.y1}`
    : `M ${W_ARROW.x0} ${W_ARROW.y} L ${W_ARROW.x1} ${W_ARROW.y}`;

  return (
    <Amb title={PY_VARIABLES_LOOP_TITLES[lang ?? "ar"]}>
      {/* the static idea line — always full contrast (L3); top
          headline on the phone, bottom line on the desktop */}
      <ALbl x={240} y={IDEA_Y} size={fs(16)} fill={AMBER}>{L.idea}</ALbl>

      {/* box x: dashed while the stage waits, solid from create */}
      <rect x={BOX_X.x} y={BOX_X.y} width={BOX_X.w} height={BOX_X.h} rx={12} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 4" />
      <Timed {...win(solidXWindow())} dur={DUR}>
        <rect x={BOX_X.x} y={BOX_X.y} width={BOX_X.w} height={BOX_X.h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      </Timed>

      {/* box y: dashed until y = x binds it */}
      <rect x={BOX_Y.x} y={BOX_Y.y} width={BOX_Y.w} height={BOX_Y.h} rx={12} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 4" />

      {/* the binding group: arrow + y = x label + box y solid + its
          name — the whole y = x event, one window */}
      <Timed {...win(bindyWindow())} dur={DUR}>
        <g>
          <path d={arrowD} fill="none" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="5 4" />
          <ALbl x={BIND_LBL.x} y={BIND_LBL.y} size={fs(16)} weight={700} fill={VIOLET} code>{L.bindLbl}</ALbl>
          <rect x={BOX_Y.x} y={BOX_Y.y} width={BOX_Y.w} height={BOX_Y.h} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
          <ALbl x={nameX(BOX_Y)} y={BOX_Y.y + NAME_DY} size={fs(16)} weight={700} fill={VIOLET} code>{Y_NAME}</ALbl>
        </g>
      </Timed>

      {/* box x's name rides the solid box (dashed box = no name yet) */}
      <Timed {...win(solidXWindow())} dur={DUR}>
        <ALbl x={nameX(BOX_X)} y={BOX_X.y + NAME_DY} size={fs(16)} weight={700} fill={ACC} code>{X_NAME}</ALbl>
      </Timed>

      {/* THE FIRST VALUE — ONE element for its whole life: it settles
          in the seat at create (the fade train rises exactly like a
          Timed window), sits there as box x's value, and at the rebind
          the SAME pixels drift out and fade to 0 exactly at DRIFT_END
          (the box never holds two). There is NO separate seated copy —
          a second 5 on the seat would stack two identical glyphs. NOT
          Timed-wrapped: the fade train below IS the window. Amber the
          whole way: the value the learner read is the value leaving. */}
      <g>
        <animate attributeName="opacity" values={dFade.values.join(";")} keyTimes={dFade.times.map((t) => frac(t, DUR)).join(";")} dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${seatX.x} ${seatX.y} L ${DRIFT_TO.x} ${DRIFT_TO.y}`} calcMode="linear" keyPoints={dRide.keyPoints} keyTimes={dRide.keyTimes} />
        <ALbl x={0} y={0} size={fs(20)} weight={700} fill={AMBER}>{X_FIRST}</ALbl>
      </g>

      {/* THE SECOND VALUE — appears only after the old one is fully
          gone (SECOND_AT = DRIFT_END; the law pins the order) */}
      <Timed {...win(secondWindow())} dur={DUR}>
        <ALbl x={seatX.x} y={seatX.y} size={fs(20)} weight={700} fill={GREEN}>{X_SECOND}</ALbl>
      </Timed>

      {/* THE COPY — the SAME value rides the binding arrow into box y
          and hands its pixel to box y's own 7 at COPY_LAND (same
          value → same colour: the handoff is pixel-continuous) */}
      <Timed {...win(copyWindow())} dur={DUR}>
        <g>
          <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${seatX.x} ${seatX.y} L ${seatY.x} ${seatY.y}`} calcMode="linear" keyPoints={cRide.keyPoints} keyTimes={cRide.keyTimes} />
          <ALbl x={0} y={0} size={fs(20)} weight={700} fill={GREEN}>{X_SECOND}</ALbl>
        </g>
      </Timed>
      <Timed {...win(valueYWindow())} dur={DUR}>
        <ALbl x={seatY.x} y={seatY.y} size={fs(20)} weight={700} fill={GREEN}>{X_SECOND}</ALbl>
      </Timed>

      {/* the readout — a read of x yields its value (the box is USED) */}
      <Timed {...win(readWindow())} dur={DUR}>
        <ALbl x={READ.x} y={READ.y} size={fs(16)} fill={CYAN} code>{L.readout}</ALbl>
      </Timed>

      {/* the statement row — the program's CURRENT statement, swapped
          per beat; the three windows never co-run (the law pins it) */}
      <Timed {...win(stmt5Window())} dur={DUR}>
        <ALbl x={240} y={CAP_Y} size={fs(16)} weight={700} fill={ACC} code>{L.stmt5}</ALbl>
      </Timed>
      <Timed {...win(stmt7Window())} dur={DUR}>
        <ALbl x={240} y={CAP_Y} size={fs(16)} weight={700} fill={GREEN} code>{L.stmt7}</ALbl>
      </Timed>
      <Timed {...win(stmtYWindow())} dur={DUR}>
        <ALbl x={240} y={CAP_Y} size={fs(16)} weight={700} fill={VIOLET} code>{L.stmtY}</ALbl>
      </Timed>
    </Amb>
  );
}
