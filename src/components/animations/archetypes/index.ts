/* ============================================================
   Q7.5 — scene archetype library (barrel).

   TEN reusable guided-scene archetypes so new concepts don't
   hand-build scenes. Each file exports a declarative GRAPH +
   LABELS contract and a factory binding them into a normal
   guided scene:

     const Scene = makeFlowScene(GRAPH, THEME);   // pure bind
     guided(Scene, CONCEPT_LABELS);               // registry entry

   Fully rendered this session: flow, timeline.
   Skeleton beat (render plan documented in-file): layers,
   compare, anatomy, state-machine, sequence, code-trace,
   formula, map — their factories/labels contracts are final,
   so course packages can be authored before the full renders
   land.

   Pointer form (courses/<id>/concepts/<cid>/scene.yaml):
     concept: my-concept
     archetype: flow                    # one of ARCHETYPE_IDS
     data:
       module: <course>/<cid>-graph     # relative to animations/
       export: MY_FLOW_GRAPH
     labels:
       module: <course>/<cid>-labels
       export: MY_FLOW_LABELS
   The generator derives the factory name mechanically
   (make<Cap>Scene) and binds the course accent via ArchetypeTheme.
   Kept fail-closed in sync with: src/lib/course-package/validators.ts.
   ============================================================ */

export { ARCHETYPE_IDS, ARCHETYPE_ACCENT, ArchetypeHeader } from "./common";
export type { ArchetypeId, ArchetypeTheme } from "./common";
export { ArchetypeSkeleton } from "./skeleton";

export { makeFlowScene } from "./flow";
export type { FlowGraph, FlowLabels, FlowNodeSpec, FlowEdgeSpec } from "./flow";
export { makeTimelineScene } from "./timeline";
export type { TimelineGraph, TimelineLabels, TimelineEraSpec } from "./timeline";
export { makeLayersScene } from "./layers";
export type { LayersGraph, LayersLabels } from "./layers";
export { makeCompareScene } from "./compare";
export type { CompareGraph, CompareLabels } from "./compare";
export { makeAnatomyScene } from "./anatomy";
export type { AnatomyGraph, AnatomyLabels } from "./anatomy";
export { makeStateMachineScene } from "./state-machine";
export type { StateMachineGraph, StateMachineLabels } from "./state-machine";
export { makeSequenceScene } from "./sequence";
export type { SequenceGraph, SequenceLabels } from "./sequence";
export { makeCodeTraceScene } from "./code-trace";
export type { CodeTraceGraph, CodeTraceLabels } from "./code-trace";
export { makeFormulaScene } from "./formula";
export type { FormulaGraph, FormulaLabels } from "./formula";
export { makeMapScene } from "./map";
export type { MapGraph, MapLabels } from "./map";
