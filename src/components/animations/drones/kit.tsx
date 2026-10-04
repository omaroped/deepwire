"use client";

/* ============================================================
   DRONES KIT — the flight-test sheet drawing system
   (كورس الطائرات المسيرة)

   New visual identity, distinct from the networking blueprint,
   the robotics factory and the python terminal:

   1. ORTHOGRAPHIC VIEWS — every sheet declares its projection
      (TOP / SIDE / FRONT) like a real aircraft drawing set:
      quad dynamics are drawn from above, forces from the side.
   2. THE SHEET LIVES IN THE AIR — a horizon line with an
      altitude ruler (SIDE views get ground hatching instead of a schematic floor).
   3. A LIVE TELEMETRY STRIP — every sheet carries flight
      readouts (RPM · ALT · BAT …) whose values update with the
      current step: the course's soul is measurable numbers
      (KV, mAh, C, S, A, minutes).
   4. ROTORS THAT TRULY SPIN — framer-motion rotation with an
      explicit CW/CCW direction, the module's signature motion
      (the kit is SMIL-free; guided motion is framer everywhere, ambient loops keep the SMIL engine).

   Laws inherited from the platform:
   - colors via CSS variables through style/className only
   - labels horizontal, ≥12px, .svg-lbl per-glyph chain
   - one beat's DOM at a time (exclusive steps)
   - framer-motion for ALL guided motion (kit included);
     SMIL stays inside the ambient loops only
   ============================================================ */

/* The drone-scene tokens ARE the house tokens: kit re-exports
   motion.ts under the historical DR_* names so dr- scenes keep their
   imports untouched (P08 law: scene files swap const defs only). */
export { INTRO as DR_INTRO, VISIBLE as DR_VISIBLE, SCENE_EASE as DR_EASE } from "../motion";
export { Chip as DrChip } from "../shared";
export type { GuidedSceneProps } from "../registry";

/* Q8.2 — the kit is a PURE BARREL: the glyphs live in focused
   siblings (kit-tokens → {framing, rotor, airframe, instrument,
   parts, controls} → kit) and every historical `from "./kit"`
   import keeps working unchanged. */

/** Violet module accent as a var() string */
export { DR_ACCENT } from "./kit-tokens";

/* Sheet framing (Scene wrapper, view stamp, telemetry, horizon) */
export { Sheet, AltitudeRuler, GroundHatch } from "./kit-framing";
export type { DrView, TelemetryItem } from "./kit-framing";

/* Rotor primitives */
export { Rotor, QuadTop, MotorThrottle } from "./kit-rotor";

/* Airframe glyphs */
export { PlaneSide, WingSection } from "./kit-airframe";

/* Instruments & annotations */
export { ForceArrow, PwmTrace, Readout, Cross } from "./kit-instrument";

/* Hardware parts */
export { BatteryGlyph, MotorGlyph, AntennaGlyph, RcGlyph, ServoGlyph } from "./kit-parts";

/* Interactive widgets */
export { ModeButton, SliderRail } from "./kit-controls";
