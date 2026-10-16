/* RB-SENSORS — the sensor suite as an anatomy (locale-neutral
   geometry). Anchor points sit on a robot silhouette centered
   at (240,135) on the 480×270 stage; part order = step order:
   proprioceptive first (encoder, imu), then exteroceptive
   (camera, lidar). Cards alternate left/right for balance. */
import type { AnatomyGraph } from "../archetypes/anatomy";

export const RB_SENSORS_GRAPH: AnatomyGraph = {
  parts: [
    { id: "encoder", x: 196, y: 168, card: "left" },
    { id: "imu", x: 238, y: 122, card: "left" },
    { id: "camera", x: 254, y: 56, card: "right" },
    { id: "lidar", x: 298, y: 172, card: "right" },
  ],
};
