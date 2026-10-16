/* RB-KINEMATICS — DOF & forward kinematics graph (locale-neutral geometry).
   The anatomy archetype touches each part with a leader line; the
   anchors trace a 3-joint planar arm reaching up-right across the
   480×270 stage (shoulder → elbow → wrist → tip). Phase-2 authoring
   law: anchors inside 480×270, ≤5 parts, callout cards alternating
   left/right. */
import type { AnatomyGraph } from "../archetypes/anatomy";

export const RB_KINEMATICS_GRAPH: AnatomyGraph = {
  parts: [
    { id: "shoulder", x: 70, y: 218, card: "left" },
    { id: "elbow", x: 165, y: 128, card: "right" },
    { id: "wrist", x: 280, y: 92, card: "left" },
    { id: "tip", x: 392, y: 58, card: "right" },
  ],
};
