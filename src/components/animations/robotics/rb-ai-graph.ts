/* RB-AI — AI-in-robotics timeline graph (locale-neutral geometry).
   Four eras of the robot brain on the timeline archetype's own
   960×540 axis (x within the archetype's 110..850 margins):
   scripted robots → reinforcement learning in simulation →
   sim-to-real → today's VLA foundation models. ≤5 nodes. */
import type { TimelineGraph } from "../archetypes/timeline";

export const RB_AI_GRAPH: TimelineGraph = {
  eras: [
    { id: "scripted", x: 150, year: "1961" },
    { id: "rl", x: 370, year: "2015" },
    { id: "sim2real", x: 580, year: "2019" },
    { id: "vla", x: 790, year: "2023" },
  ],
};
