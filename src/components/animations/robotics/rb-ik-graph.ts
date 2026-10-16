/* RB-IK — inverse kinematics graph (locale-neutral geometry).
   The sequence archetype lays lanes at x positions on the 480×270
   stage; three participants carry the IK conversation: the target
   hands its pose to the solver, the solver answers with joint
   angles (or declares no solution), the arm executes. Phase-2
   authoring law: x inside 480, ≤5 lanes. */
import type { SequenceGraph } from "../archetypes/sequence";

export const RB_IK_GRAPH: SequenceGraph = {
  lanes: [
    { id: "target", x: 60 },
    { id: "solver", x: 240 },
    { id: "arm", x: 420 },
  ],
  messages: [
    { from: "target", to: "solver" },
    { from: "solver", to: "arm" },
    { from: "arm", to: "target" },
    { from: "target", to: "solver" },
    { from: "solver", to: "arm" },
  ],
};
