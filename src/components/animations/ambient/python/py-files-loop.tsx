"use client";

/* ============================================================
   Py-files ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py, task D14-py-g).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE
   clock — every SMIL element rides the same 24 s clock.

   L1 one idea per cycle: ONE full file lifecycle in real
   with-statement semantics. Beginning: the with-block is
   entered and the handle chip lights up (0.8 s) — the file
   is open. Middle: f.write streams the line into the file
   (3 → 5.8 s — the line EXISTS), then f.read sweeps it back
   (10 → 14.4 s) and the output returns it (11.2 s). End:
   the with-block exits (16.6 s), the handle releases and
   glides home — the green light on exit — and the cycle
   starts over.

   L5 truthful motion: the schedule is computed by
   src/lib/python/files-clock.ts — the same pure module the
   CI law (tests/ci/py-files-loop.test.mjs) asserts against.
   No ad-hoc times in this file; the windows ARE the lifecycle.

   L4 seamless restart by construction: at t = 24 the handle
   is home at f.write, the file is empty again (the next
   open in mode w truncates), every window is closed and the
   cursor rests where it started — the last frame EQUALS the
   first (no jump, no crossfade needed).

   L3 captions: the handle chip holds 15.4 s, the written
   line 14.0 s and the returned line 8.6 s of FULL contrast
   after their 0.2 s edge fades (floor 2.5); the bottom
   story caption is static (always full contrast).

   L2 fill: the subject spans 8→472 px = 96.7 % of the stage.

   Font law (Director 08:42): the ambient stage renders 340 px wide
   inside the 390 phone card (measured), scale 340/480 = 0.7083 — so
   every authored size here is ≥ 16 u (renders ≥ 11.3 px; the floor
   is ceil(11 × 480 / 340) = 16, pinned by the law test). The program
   panel, the file card, the handle chip and the output row were
   enlarged / re-laid so every 16 u label stays inside its container
   — the text is never shrunk below the floor (D14-py-font-2).

   Cursor clearance (ORDERS 2026-10-25 12:45 #2): the old ride sent
   the handle glyph straight through the written line in slot 0 (and
   grazed the with-row's band on the exit diagonal). The ride is now
   an orthogonal detour — park → under the panel → up the file
   card's left edge → a read rail ABOVE the written line → the line's
   left edge → its right edge — authored as CURSOR_WAYPOINTS in the
   pure module; the law samples the whole polyline against every
   label band (both languages) and requires ≥ 2 u of clearance. To
   open the rail corridor the card title moved up to CARD.y+14 and
   the landed line sits at y=100; the cursor rect tightened to 20×16.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. content.yaml declares no motionIdeas for py-files,
   so this loop invents none (no motion-map attributes).
   ============================================================ */

import React from "react";
export { PY_FILES_LOOP_LABELS } from "./py-files-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import {
  LINES,
  PY_FILES_LOOP_TEXTS,
  PY_FILES_LOOP_TITLES,
  PY_FILES_LOOP_FILE,
  PY_FILES_LOOP_WITH,
  PY_FILES_LOOP_WRITE,
  PY_FILES_LOOP_READ,
  PY_FILES_LOOP_RETURN,
} from "./py-files-loop-texts";
import { PY_LOOP_DUR, FADE_S } from "@/lib/python/iteration";
import {
  OPEN_AT, CLOSE_AT, LAND_AT, RETURN_AT, OUTRO_AT,
  CURSOR_BEATS, cursorKeyPoints, filesCursorPath,
} from "@/lib/python/files-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* static stage geometry — layout, never time.
   (D14-py-font-2) enlarged for the 16 u font floor: the program
   panel widened to 252 u (the 27-char with-line needs ~238 u at the
   law's 0.55 u/char estimator), the file card re-laid beside it,
   the slots and the output row re-spaced. The handle cursor's ride
   geometry (park → under-panel → card edge → read rail → the line's
   edges) lives in the pure module — filesCursorPath/cursorKeyPoints
   — so the component and the CI law sample the SAME polyline. */
const PANEL = { x: 8, y: 48, w: 252, h: 114 }; /* the program panel */
const CARD = { x: 268, y: 48, w: 204, h: 146 }; /* the file card */
const SLOT = { x: 276, w: 188, h: 28, dy: 34 }; /* the file's line slots */
const OUT = { x: 16, y: 202, w: 448, h: 42 }; /* the output panel */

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

export function PyFilesLoop({ lang }: AmbientSceneProps) {
  const L = PY_FILES_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE lifecycle, from the pure module — the same numbers the CI law checks */
  const chipW = holdAnim(OPEN_AT, CLOSE_AT);
  const lineW = holdAnim(LAND_AT, OUTRO_AT);
  const outW = holdAnim(RETURN_AT, OUTRO_AT);

  /* the handle cursor: parked at f.write → streams the line to the
     file (the write) → sweeps back along it (the read) → releases
     and glides home (the close). The ride's polyline and its
     distance-proportional fractions come from the pure module — the
     fractions list starts and ends at the park (the L4 seam). */
  const cursorKts = sanitizeKeyTimes(CURSOR_BEATS.map(ft));
  const cursorKps = cursorKeyPoints().map((p) => p.toFixed(4)).join(";");

  return (
    <Amb title={PY_FILES_LOOP_TITLES[lang ?? "ar"]}>
      {/* the program panel — the with-block that owns the handle */}
      <rect
        x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={12}
        fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6}
      />
      <ALbl x={PANEL.x + PANEL.w / 2} y={PANEL.y + 18} size={16} fill="var(--ink-2)">
        {L.prog}
      </ALbl>
      <ALbl x={PANEL.x + PANEL.w / 2} y={PANEL.y + 42} size={16} fill="var(--ink-2)" code>
        {PY_FILES_LOOP_WITH}
      </ALbl>
      <ALbl x={PANEL.x + PANEL.w / 2} y={PANEL.y + 66} size={16} fill="var(--ink-2)" code>
        {PY_FILES_LOOP_WRITE}
      </ALbl>
      <ALbl x={PANEL.x + PANEL.w / 2} y={PANEL.y + 90} size={16} fill="var(--ink-2)" code>
        {PY_FILES_LOOP_READ}
      </ALbl>

      {/* the file card — three slots; mode w opens it empty */}
      <rect
        x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={12}
        fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8}
      />
      <ALbl x={CARD.x + CARD.w / 2} y={CARD.y + 14} size={16} fill="var(--ink-2)" code>
        {PY_FILES_LOOP_FILE}
      </ALbl>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={SLOT.x} y={CARD.y + 32 + i * SLOT.dy}
          width={SLOT.w} height={SLOT.h} rx={6} fill="var(--panel)"
        />
      ))}

      {/* the open-handle chip — the file is open while the block runs */}
      <g opacity={0}>
        <animate attributeName="opacity"
          values={chipW.values} keyTimes={chipW.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <rect x={308} y={20} width={124} height={20} rx={10}
          fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4}
        />
        <ALbl x={370} y={30} size={16} fill={VIOLET}>
          {L.handle}
        </ALbl>
      </g>

      {/* the handle cursor — writes, reads, then the green light goes home.
          The 20×16 box rides the module's band-clear polyline: it never
          enters any label band (the law samples every leg × 120 steps). */}
      <g>
        <rect x={-10} y={-8} width={20} height={16} rx={5} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <circle cx={0} cy={0} r={3.5} fill={GREEN} />
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={filesCursorPath()}
          calcMode="linear"
          keyPoints={cursorKps}
          keyTimes={cursorKts.join(";")}
        />
      </g>

      {/* the written line — it EXISTS once the stream lands (write's effect) */}
      <g opacity={0}>
        <animate attributeName="opacity"
          values={lineW.values} keyTimes={lineW.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <ALbl x={370} y={100} size={16} fill="var(--ink-2)">
          {LINES[0]}
        </ALbl>
      </g>

      {/* the output console — the read returns the line while it sweeps */}
      <rect x={OUT.x} y={OUT.y} width={OUT.w} height={OUT.h} rx={10}
        fill="none" stroke="var(--hairline)" strokeWidth={1.2}
      />
      <ALbl x={90} y={OUT.y + 22} size={16} fill="var(--ink-2)">
        {L.out}
      </ALbl>
      <g opacity={0}>
        <animate attributeName="opacity"
          values={outW.values} keyTimes={outW.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <ALbl x={300} y={OUT.y + 22} size={16} fill={GREEN} code>
          {PY_FILES_LOOP_RETURN}
        </ALbl>
      </g>

      {/* the story — one static caption, always full contrast (L3) */}
      <ALbl x={240} y={258} size={16} fill={AMBER}>
        {L.story}
      </ALbl>
    </Amb>
  );
}
