"use client";

/* ============================================================
   Rb-sensors scene — MOBILE composition (D10, < 640 px).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width
   (≈ 366 px at 390 → scale ≈ 0.381), and the teaching panel is
   a real HTML card stacked UNDER the stage (the accepted D7
   rb-slam phone pattern).

   The hero is the corridor + rover (line art). ONE corridor
   view for every step: fitView over the module's CORRIDOR
   segments into the left box 640×396 at offset (16,120) — the
   top lane (y ≤ 120) belongs to the family chip(s) on every
   step. The right lane (672..944) is the contract's stage-side
   ZOOM card, phone-scale, one subject per step: the encoder
   wheel inset (s0/s1 — a 0.06 m wheel is ≈ 18 u on the
   corridor), the body-vs-world IMU triads (s2 — the 0.10 m
   arms are ≈ 30 u ≈ 11 px there, under the 12 px law), the
   camera/ultrasonic fields with the numbered beacon (s3 — the
   kit Landmark numeral is ≈ 9.5 u ≈ 3.6 px here, also under
   the law), and the seeded 20-shot noise scatter (s4). The
   zoom card is the sanctioned "wheel inset" pattern applied to
   every subject that is sub-legal at corridor scale; nothing
   else is drawn twice.

   Text law: in-SVG labels are ≥ 36 u (13.7 px rendered at the
   366 px stage of a 390 viewport, 12.6 px at 360, and exactly
   the 12 px floor at a 334 px stage); all prose lives in the
   HTML panel at 12–16 CSS px (hint 13, row labels 12 / values
   14, titles 16 — the rb-ik/rb-slam mobile pattern). Sensor
   NAMES ride panel swatches, not the corridor (the D7 move:
   at phone scale a 36 u name cannot fit a corridor lane).
   The steps are READ-ONLY (the stepper is app chrome): no
   interactive targets, so the 44 px tap law has no surface.

   Deterministic from stepT only. Every number comes from the
   pure sensors module (src/lib/sensors/sensors.ts) through
   fmtLen / fmtAngle / arDigits / numIn — U+2212 for any minus,
   Arabic-Indic digits in AR, never hand-typed digits; every
   trig-derived coordinate passes q2 (the hydration law).
   Module t-convention (w2 at merge, against the real module):
   poseAlong / encoderAt / imuAt ALL take SECONDS of the drive —
   T_STOP = (WALL_X − STOP_GAP − START.x)/V = 4 s imported from
   the parts' derived constants; the step clock's 0..1 fraction
   maps to tSec = frac · T_STOP everywhere.
   One importer: rb-sensors-scene.tsx (useNarrowViewport(640)):

     <MSensorsStage labels={L}>
       {step === 0 ? <MStepInsideOut labels={L} /> : null}
       {step === 1 ? <MStepEncoder labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepImu labels={L} stepT={stepT} /> : null}
       {step === 3 ? <MStepCamera labels={L} stepT={stepT} /> : null}
       {step === 4 ? <MStepLidar labels={L} stepT={stepT} /> : null}
     </MSensorsStage>
   ============================================================ */

import type { ReactNode } from "react";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";

export { MStepInsideOut, MStepEncoder, MStepImu, MStepCamera, MStepLidar } from "./rb-sensors-scene-mobile-steps";

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-sensors scene: the stage svg OWNS the
 *  first-view band (ORDERS 22:28 item 2 — the visible title header used
 *  to sit INSIDE the bounded window and, with the legend strip and the
 *  in-flow panel, pushed the map down to a ~40 css sliver at 360). The
 *  title is sr-only for a11y and the DWG tag moved into the teaching
 *  panel head (SCapHead, authored in -mobile-steps beside its 5 MPanel
 *  uses — the accepted rb-fsm FCapHead pattern): layout, never a text
 *  shrink — every authored viewBox unit is untouched. */
export function MSensorsStage({ labels: L, children }: { labels: RbSensorsLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}
