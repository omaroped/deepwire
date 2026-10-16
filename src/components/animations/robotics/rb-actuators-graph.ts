/* RB-ACTUATORS — the three motor families, compared (locale-neutral
   data). The compare archetype walks items in row order; the two
   DC spinners (brushed, brushless) sit on side "a" — free rotation
   with no idea of position — and the servo on side "b", the sealed
   box that aims. No geometry: the compare graph is a row list. */
import type { CompareGraph } from "../archetypes/compare";

export const RB_ACTUATORS_GRAPH: CompareGraph = {
  items: [
    { id: "brushed", side: "a" },
    { id: "brushless", side: "a" },
    { id: "servo", side: "b" },
  ],
};
