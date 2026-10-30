"use client";

/* ============================================================
   Scene primitives toolkit (guided scenes, 960×540)
   Laws enforced here:
   - Colors via CSS variables through style/className ONLY
     (presentation-attribute var() silently fails — pitfall)
   - Labels horizontal, ≥14px, .svg-lbl per-glyph chain
   - Scene root is direction:ltr — geometry never mirrors,
     only label strings localize
   - Blueprint house style: corner brackets, crosshair ticks,
     DWG title block, revolute bearings, dimension lines
   ============================================================ */

/* Q8.2 — the toolkit lives in focused sibling modules now; this
   file is a PURE BARREL (no code) so every importer of ../shared
   (62 scenes, generated code) keeps working with zero changes. */

/* SceneText + the Code family are the successor primitives —
   re-exported so scenes keep a single import surface (../shared) while
   the module stays under the size budget. */
export { SceneText, Code, CodeTspan, MixedLbl, SceneParagraph } from "./scene-text";
export { useMeasuredTextWidth } from "./scene-text";

export * from "./palette";
export * from "./stage";
export * from "./text-prims";
export * from "./devices";
export * from "./note-card";
export * from "./marks";
export { useStepMorph, morphEase, lerp, clamp01m, MORPH_MS, MORPH_LEAVE_MS, LEAVE_END, type MorphState } from "./morph";
export { StepCrossfade, STEP_LEAVE_MS, STEP_ENTER_MS } from "./step-crossfade";
