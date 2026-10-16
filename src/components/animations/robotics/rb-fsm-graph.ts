/* RB-FSM — patrol behavior as a state machine (locale-neutral
   geometry). Five states on the 480×270 stage: the entry state
   "idle" (left), the working loop patrol → obstacle-detected →
   avoid → resume → patrol, and the closing mission-complete
   transition back to idle. ≤5 nodes, ≤6 named events. */
import type { StateMachineGraph } from "../archetypes/state-machine";

export const RB_FSM_GRAPH: StateMachineGraph = {
  states: [
    { id: "idle", x: 60, y: 135 },
    { id: "patrol", x: 165, y: 55 },
    { id: "obstacle-detected", x: 300, y: 55 },
    { id: "avoid", x: 415, y: 135 },
    { id: "resume", x: 285, y: 215 },
  ],
  transitions: [
    { from: "idle", to: "patrol" },
    { from: "patrol", to: "obstacle-detected" },
    { from: "obstacle-detected", to: "avoid" },
    { from: "avoid", to: "resume" },
    { from: "resume", to: "patrol" },
    { from: "patrol", to: "idle" },
  ],
  start: "idle",
};
