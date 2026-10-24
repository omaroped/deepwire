/* ============================================================
   Legacy module path — D6 rebuild shim.
   The D6 scene rebuild moved the label set to the D4 convention
   (rb-localization-scene-labels.ts). The generated registries and
   scene.yaml still point at robotics/rb-localization-labels until
   the parent re-points the scene.yaml labels.module and runs
   gen:registry — this barrel keeps that path honest in the
   meantime. ALL strings live in the new module; this file owns none.
   ============================================================ */

export { RB_LOCALIZATION_SCENE_LABELS, type RbLocalizationLabels } from "./rb-localization-scene-labels";
