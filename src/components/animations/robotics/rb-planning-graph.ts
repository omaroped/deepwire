/* RB-PLANNING — path-planning graph (locale-neutral geometry).
   A grid-search schematic on the 480×270 stage: the start cell
   where the cost wave is born, the wave itself flooding outward,
   the obstacle wall that bends it, and the goal that ends the
   flood — then the path is read back and smoothed. ≤5 nodes. */
import type { MapGraph } from "../archetypes/map";

export const RB_PLANNING_GRAPH: MapGraph = {
  regions: [
    { id: "start", x: 85, y: 205, w: 105, h: 66 },
    { id: "wave", x: 230, y: 125, w: 115, h: 66 },
    { id: "obstacles", x: 365, y: 65, w: 115, h: 66 },
    { id: "goal", x: 400, y: 205, w: 100, h: 66 },
  ],
  hops: [
    { from: "start", to: "wave" },
    { from: "wave", to: "obstacles" },
    { from: "obstacles", to: "goal" },
    { from: "goal", to: "start" },
  ],
};
