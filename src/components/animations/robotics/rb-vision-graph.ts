/* RB-VISION — computer-vision pipeline graph (locale-neutral geometry).
   The mission pipeline on the 480×270 stage: pixels → features/edges
   → detection → decision. One direction of travel, ≤5 nodes, the
   same layout law as the rb-pid exemplar. */
import type { FlowGraph } from "../archetypes/flow";

export const RB_VISION_GRAPH: FlowGraph = {
  nodes: [
    { id: "pixels", x: 90, y: 40 },
    { id: "features", x: 90, y: 150 },
    { id: "detection", x: 300, y: 150 },
    { id: "decision", x: 300, y: 40 },
  ],
  edges: [
    { from: "pixels", to: "features" },
    { from: "features", to: "detection" },
    { from: "detection", to: "decision" },
  ],
};
