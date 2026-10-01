import type { Rect } from "@/components/animations/layout";

/* ============================================================
   Q4.6 — authored per-step focus rects (ADR-0013, Option B).

   The spring camera in the shared stage (concept/CameraStage)
   engages on PHONE viewports (< 640 px) in guided mode and
   frames the ACTIVE REGION of the authored step at an effective
   scale k ≥ 1 (capped 2.6), so scene text that paints at ~4.9 px
   on a 390 px card gets magnified. `focusRectFor` returns null
   for unauthored concepts/steps → no camera that state (the
   stage falls back to today's full view — never a guess).

   THE 12 px MATH (why rects must be tight): at a 390 px card the
   stage renders at s ≈ 352/960 = 0.367 px per unit; a 13 px token
   needs k ≥ 12/(13·s) ≈ 2.52, which fits a region of only
   ≈ 366 × 207 stage units. The ADR sanctions cropping (the HTML
   NarrationPanel below carries the verbal content; the side
   Notes' prose is duplicated there).

   Provenance per concept:
   - py-lists        — the Q4.1 Prototype B rects (Omar-reviewed).
   - dr-battery      — authored from rendered steps 1–5 (screens).
   - dr-sky-conditions — authored from scene geometry (center
     diagram column; side Notes left to the narration panel).
   - The remaining Q2.5 worst-first concepts (dr-anatomy,
     dr-brushless, dr-flight-controller) have NO compact active
     region — their text-union spans the whole content zone
     (scripts/derived-focus.json, k ≈ 1.03, no gain) — they stay
     camera-free until their Q4.7 primitive re-composition
     (ADR-0013 upgrade path). dr-four-forces left the list in
     Q4.7a, dr-power-grid in Q4.7b, dr-rc-chain in Q4.7c, and
     dr-propulsion-choice in Q4.7d, dr-gcs in Q4.7e, and
     dr-anatomy in Q4.7f, dr-control-modes in Q4.7g, and
     dr-flight-controller in Q4.7h (the last of the eight),
     re-composed on the primitives with ≤360×203 active cores.
   ============================================================ */

export const FOCUS_RECTS: Record<string, Rect[]> = {
  /* Prototype B — Q4.1, Omar-reviewed (960×540 stage units) */
  "py-lists": [
    { x: 270, y: 130, w: 470, h: 320 },
    { x: 150, y: 180, w: 660, h: 320 },
    { x: 260, y: 120, w: 580, h: 310 },
    { x: 240, y: 140, w: 520, h: 320 },
    { x: 210, y: 120, w: 660, h: 340 },
  ],
  /* dr-battery — worst-first #1 (Q2.5: 308 textsize findings @390) */
  "dr-battery": [
    /* s1 factors: battery glyph + LiPo 6S label */
    { x: 370, y: 100, w: 190, h: 175 },
    /* s2 capacity vs weight: the mAh chart + drone silhouette */
    { x: 250, y: 135, w: 390, h: 290 },
    /* s3 C-rate: the C axis, the 25C×10Ah banner, verdict chips */
    { x: 130, y: 262, w: 625, h: 165 },
    /* s4 voltage: cells row + 6×3.7 banner + 3S/4S/6S buttons */
    { x: 315, y: 160, w: 320, h: 215 },
    /* s5 types: the LiPo / LiIon comparison cards */
    { x: 135, y: 265, w: 680, h: 145 },
  ],
  /* dr-sky-conditions — worst-first #2 (303 findings @390) */
  "dr-sky-conditions": [
    /* s1 density: thermometers + density window under the chips */
    { x: 325, y: 100, w: 330, h: 245 },
    /* s2 heat chain: the chain window + cause chips at the foot */
    { x: 325, y: 145, w: 335, h: 305 },
    /* s3 weather: wx chips + condition panel */
    { x: 425, y: 100, w: 300, h: 235 },
    /* s4 wind: center diagram under the heading */
    { x: 330, y: 100, w: 360, h: 345 },
    /* s5 design: drone diagram + chip column */
    { x: 330, y: 100, w: 480, h: 370 },
  ],
  /* dr-four-forces — Q4.7a: first of the camera-free eight to be
     re-composed (Q2 rank #1 of the eight: 212 findings @390,
     104 @1440). Every step now frames a ≤340×200 core (k ≥ 2.59)
     and the whole module paints text at ≥13.5 (≥12.3 px effective
     under the k=2.6 cap; side Notes ride the narration panel). */
  "dr-four-forces": [
    /* s1 airflow: hint box + wing + chord label */
    { x: 340, y: 92, w: 340, h: 198 },
    /* s2 pressure: lift arrow tip + pressure labels + wing */
    { x: 330, y: 120, w: 300, h: 198 },
    /* s3 drag/thrust: plane + equilibrium line */
    { x: 320, y: 180, w: 320, h: 196 },
    /* s4 weight: plane + both force vectors */
    { x: 320, y: 156, w: 320, h: 192 },
    /* s5 V-tail: plane + climb vector */
    { x: 290, y: 112, w: 330, h: 200 },
  ],
  /* dr-power-grid — Q4.7b (Q2 rank #2 of the camera-free eight:
     306 findings fresh; 218@390, 88@1440). Text floors 13.5, care
     cards tightened to a 360-row; rects frame the grid's cores
     (k 2.56–2.60). */
  "dr-power-grid": [
    /* s1 PDB: distribution block + ESC branch row */
    { x: 280, y: 200, w: 360, h: 200 },
    /* s2 PM→FC: power run + sense arc + FC block */
    { x: 380, y: 155, w: 360, h: 200 },
    /* s3 charger: iMax body + charge/storage arrows + pack */
    { x: 210, y: 220, w: 360, h: 198 },
    /* s4 care: the three rule cards + lifespan readout */
    { x: 300, y: 158, w: 360, h: 200 },
    /* s5 compat: the C math panel + verdict */
    { x: 270, y: 292, w: 360, h: 152 },
  ],
  /* dr-rc-chain — Q4.7c (Q2 rank #3 of the camera-free eight:
     304 findings fresh; 212@390, 92@1440). Text floors 13.5, ESC
     pills widened, station medallions r11; rects frame the chain
     cores (k 2.55–2.60). */
  "dr-rc-chain": [
    /* s1 chain: RC Rx + FC + the ESC/motor column
       (P03-B1: the step-1 diagram dropped 56px to clear the callout
       note — the rect tracks it; same w/h, k stays 2.56) */
    { x: 380, y: 221, w: 360, h: 200 },
    /* s2 pairing: the dashed pair box + lock + link */
    { x: 140, y: 150, w: 360, h: 200 },
    /* s3 signals: encoder → FC + serial tag + PPM train */
    { x: 300, y: 118, w: 360, h: 200 },
    /* s4 downlink: the up/down paths + both tags */
    { x: 240, y: 160, w: 360, h: 200 },
    /* s5 manual: Tx + quad + the override arrow */
    { x: 130, y: 150, w: 360, h: 200 },
  ],
  /* dr-propulsion-choice — Q4.7d (Q2 rank #4): the scale beat
     tightened to a 360 band, the 2:1 law rebuilt as the hover
     triangle, the KV builds stacked into two 340×84 cards, the
     prop trio pulled into a 130-pitch core; text floors 13.5;
     rects frame the cores (k 2.56–2.59). */
  "dr-propulsion-choice": [
    /* s1 weight budget: the scale — beam, pans, blocks, chips */
    { x: 302, y: 246, w: 360, h: 188 },
    /* s2 2:1 rule: weight block + hovering quad + thrust gauge */
    { x: 302, y: 170, w: 356, h: 200 },
    /* s3 KV balance: the two stacked build cards */
    { x: 302, y: 180, w: 356, h: 202 },
    /* s4 propeller law: the three props + arrows + caption */
    { x: 292, y: 142, w: 360, h: 200 },
    /* s5 ESC margin: the datasheet card rows */
    { x: 158, y: 264, w: 360, h: 146 },
  ],
  /* dr-gcs — Q4.7e (Q2 rank #5): the desk pair, the planner
     screen band, the route band, one stacked software panel,
     and the manual pair; text floors 13.5; rects frame the
     cores (k 2.56–2.60). */
  "dr-gcs": [
    /* s1 components: laptop + USB ground unit + tags */
    { x: 414, y: 254, w: 356, h: 190 },
    /* s2 readings: planner title + attitude + speeds + battery */
    { x: 298, y: 176, w: 360, h: 186 },
    /* s3 planning: route + no-fly + home inside the map */
    { x: 242, y: 248, w: 360, h: 196 },
    /* s4 software: the stacked families panel */
    { x: 294, y: 190, w: 360, h: 194 },
    /* s5 manual: RC + quad + the strong link */
    { x: 200, y: 208, w: 320, h: 186 },
  ],
  /* dr-anatomy — Q4.7f (Q2 rank #6): the five-zone ring, the
     material chips, the compressed power stack, the three
     labeled links, and the unit-map ring; text floors 13.5;
     rects frame the cores (k 2.55–2.57). */
  "dr-anatomy": [
    /* s1 system: the five zones around the quad */
    { x: 299, y: 190, w: 360, h: 202 },
    /* s2 structure: material chips + quad + ESC bus */
    { x: 311, y: 199, w: 360, h: 201 },
    /* s3 power: battery label + ring + FC chip beside it */
    { x: 382, y: 143, w: 310, h: 203 },
    /* s4 comms: the three labeled links around the quad */
    { x: 348, y: 192, w: 252, h: 202 },
    /* s5 map: hub + five pulsing chips + phase captions */
    { x: 303, y: 191, w: 360, h: 202 },
  ],
  /* dr-control-modes — Q4.7g (Q2 rank #7): source chips
     converging on one quad, the manual pair, the relay chain,
     the code→companion→FC→quad chain, and the tightened
     comparison table; text floors 13.5; rects frame the cores
     (k 2.56–2.60). */
  "dr-control-modes": [
    /* s1 sources: three chips converging on the quad */
    { x: 308, y: 200, w: 352, h: 140 },
    /* s2 manual: sticks + instant arrows + tilting quad */
    { x: 228, y: 196, w: 360, h: 168 },
    /* s3 auto: relay + plan/readings wires + waypoint route */
    { x: 296, y: 207, w: 360, h: 158 },
    /* s4 programmed: companion → FC → quad + the dead link */
    { x: 308, y: 130, w: 332, h: 190 },
    /* s5 compare: the three-mode table */
    { x: 296, y: 286, w: 360, h: 190 },
  ],
  /* dr-flight-controller — Q4.7h (Q2 rank #8, the last): the
     FC board, the four duties, the two sensor streams, the
     position crew columns, and the two form factors; text
     floors 13.5; rects frame the cores (k 2.55–2.60). */
  "dr-flight-controller": [
    /* s1 brain: the FC board + MCU heart */
    { x: 326, y: 196, w: 310, h: 188 },
    /* s2 functions: the four duties around the core */
    { x: 314, y: 158, w: 352, h: 203 },
    /* s3 motion: both sensor streams flowing into the FC */
    { x: 362, y: 195, w: 300, h: 162 },
    /* s4 position: the four sensor columns */
    { x: 261, y: 246, w: 360, h: 176 },
    /* s5 models: the two form factors */
    { x: 346, y: 201, w: 298, h: 145 },
  ],
};

/** The authored focus rect for a concept step, or null when the
 * step has no authored region (camera stays off — no guesses). */
export function focusRectFor(conceptId: string, stepIndex: number): Rect | null {
  const rects = FOCUS_RECTS[conceptId];
  const r = rects ? rects[stepIndex] : undefined;
  return r ?? null;
}
