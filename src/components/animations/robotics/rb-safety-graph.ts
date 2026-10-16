/* RB-SAFETY — cobot vs industrial arm graph (locale-neutral geometry).
   Two facing sides on the compare archetype: side a = the
   collaborative robot (force-limited, fenceless, hand-guided),
   side b = the industrial arm (fast, caged, never touched).
   Six items in row order; the verdict carries the ISO law. */
import type { CompareGraph } from "../archetypes/compare";

export const RB_SAFETY_GRAPH: CompareGraph = {
  items: [
    { id: "cobot-force", side: "a" },
    { id: "cobot-fenceless", side: "a" },
    { id: "cobot-teach", side: "a" },
    { id: "arm-speed", side: "b" },
    { id: "arm-cage", side: "b" },
    { id: "arm-stop", side: "b" },
  ],
};
