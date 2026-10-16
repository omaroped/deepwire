/* RB-FRAMES — coordinate frames & transforms graph (locale-neutral geometry).
   The map archetype lays regions as frame boxes on the 480×270 stage;
   the layout law for phase-2 authoring: coordinates inside 480×270,
   ≤5 regions. The tree IS the tf2 transform tree: world → base →
   camera → ball, and the hops are the transform walk that answers
   "where is X relative to Y?". */
import type { MapGraph } from "../archetypes/map";

export const RB_FRAMES_GRAPH: MapGraph = {
  regions: [
    { id: "world", x: 240, y: 48, w: 150, h: 72 },
    { id: "base", x: 110, y: 150, w: 150, h: 72 },
    { id: "camera", x: 370, y: 150, w: 150, h: 72 },
    { id: "ball", x: 370, y: 234, w: 150, h: 60 },
  ],
  hops: [
    { from: "world", to: "base" },
    { from: "base", to: "camera" },
    { from: "camera", to: "ball" },
  ],
};
