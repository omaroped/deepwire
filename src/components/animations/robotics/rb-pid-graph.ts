/* RB-PID — closed-loop control graph (locale-neutral geometry).
   The archetype factory positions cards on a 480×270 stage; the
   layout law is the same as the networking scenes: cards top-left
   to bottom-right, one correction loop, ≤5 nodes. */
import type { FlowGraph } from "../archetypes/flow";

export const RB_PID_GRAPH: FlowGraph = {
  nodes: [
    { id: "target", x: 90, y: 40 },
    { id: "controller", x: 90, y: 150 },
    { id: "robot", x: 300, y: 150 },
    { id: "sensor", x: 300, y: 40 },
  ],
  edges: [
    { from: "target", to: "controller" },
    { from: "controller", to: "robot" },
    { from: "robot", to: "sensor" },
    { from: "sensor", to: "controller" },
  ],
};
