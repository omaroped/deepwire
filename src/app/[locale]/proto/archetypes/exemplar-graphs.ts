/* ============================================================
   Q7.5 exemplar graphs — the LOCALE-NEUTRAL half of the two
   dev-only archetype demos (proto/archetypes). Geometry + ids
   + numeric tokens only; every prose string lives in
   exemplar-labels.ts (the AR truth + EN mirror).

   These two files model EXACTLY what a course package author
   would produce for a scene.yaml archetype pointer:
     data   → this file   (scene.data: { module, export })
     labels → exemplar-labels.ts
   ============================================================ */

import type { FlowGraph, TimelineGraph } from "@/components/animations/archetypes";

/* ---------- flow: "how a letter travels" (4 hops, all route shapes) ----------
   x = card CENTER, y = card TOP (defaults w=176). The zigzag exercises the
   three route shapes the archetype draws: straight horizontal, straight
   vertical, and (if authored off-axis) the rounded orthogonal channel. */
export const FLOW_GRAPH: FlowGraph = {
  nodes: [
    { id: "write", x: 200, y: 140 },
    { id: "post", x: 480, y: 140 },
    { id: "sort", x: 480, y: 270 },
    { id: "deliver", x: 760, y: 270 },
  ],
  edges: [
    { from: "write", to: "post" },
    { from: "post", to: "sort" },
    { from: "sort", to: "deliver" },
  ],
};

/* ---------- timeline: "milestones of flight" (4 eras) ----------
   x = the era point (the archetype clamps the axis ends); year = numeric
   token, Western digits (S348 law). */
export const TIMELINE_GRAPH: TimelineGraph = {
  eras: [
    { id: "wright", x: 170, year: "1903" },
    { id: "atlantic", x: 380, year: "1927" },
    { id: "sound", x: 590, year: "1947" },
    { id: "moon", x: 800, year: "1969" },
  ],
};
