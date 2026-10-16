/* RB-SLAM — mapping & SLAM graph (locale-neutral geometry).
   A floor-tour schematic on the 480×270 stage: four stations the
   robot visits while its laser fan paints the map — starting from
   a blank sheet, drifting as the map grows, and closing the loop
   when it recognizes its starting place. ≤5 nodes. */
import type { MapGraph } from "../archetypes/map";

export const RB_SLAM_GRAPH: MapGraph = {
  regions: [
    { id: "start", x: 90, y: 205, w: 110, h: 70 },
    { id: "hallway", x: 225, y: 115, w: 115, h: 66 },
    { id: "rooms", x: 370, y: 70, w: 110, h: 66 },
    { id: "return", x: 400, y: 205, w: 110, h: 70 },
  ],
  hops: [
    { from: "start", to: "hallway" },
    { from: "hallway", to: "rooms" },
    { from: "rooms", to: "return" },
    { from: "return", to: "start" },
  ],
};
