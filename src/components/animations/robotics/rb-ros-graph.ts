/* RB-ROS — ROS 2 node graph (locale-neutral geometry).
   The node/topic plug diagram on the 480×270 stage: camera node,
   planner node, driver node, and the twin sink — real robot or
   simulator — connected by topic cables that carry message dots.
   ≤5 nodes, U-shaped travel like the rb-pid exemplar loop. */
import type { FlowGraph } from "../archetypes/flow";

export const RB_ROS_GRAPH: FlowGraph = {
  nodes: [
    { id: "camera", x: 90, y: 40 },
    { id: "planner", x: 300, y: 40 },
    { id: "driver", x: 300, y: 150 },
    { id: "robot", x: 90, y: 150 },
  ],
  edges: [
    { from: "camera", to: "planner" },
    { from: "planner", to: "driver" },
    { from: "driver", to: "robot" },
  ],
};
