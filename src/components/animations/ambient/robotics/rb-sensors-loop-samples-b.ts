/* split from rb-sensors-loop-samples.ts (file-size ratchet) — verbatim move, no behavior change */

import { q2, type WorldPt } from "../../robotics/rb-kit/units";
import { rayHits } from "../../robotics/rb-kit/geometry";
import { CORRIDOR, camSees, ultraAt } from "@/lib/sensors/sensors";
import { CORRIDOR_BOX, KEY_POSES, LANDMARK, f2, toScreen } from "./rb-sensors-loop-samples-a";

/* ---- the lidar fan (beat 1's sweep) ----
   5 body-fixed rays at ±24°/±12°/0° — WORLD-space lines whose
   four attributes animate through the 24 keys: x1/y1 = the rover
   centre, x2/y2 = the TRUE rayHits hit against CORRIDOR for that
   ray's world angle (no return → drawn to the 2.2 m lidar range,
   clamped INTO the corridor box — the drawing's measured area;
   the kit glyph's own no-return rule). The hit dot rides the
   same endpoint, visible exactly when the ray returned. */
export const RAY_OFFSETS_DEG = [-24, -12, 0, 12, 24] as const;
const LIDAR_RANGE = 2.2; /* the contract's lidar range */
const RAD = Math.PI / 180;

/** no-return ray end: max range, clamped into the corridor box */
const noReturnEnd = (o: WorldPt, a: number): WorldPt => {
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  let t = LIDAR_RANGE;
  if (dx > 1e-9) t = Math.min(t, (CORRIDOR_BOX.maxX - o.x) / dx);
  if (dx < -1e-9) t = Math.min(t, (CORRIDOR_BOX.minX - o.x) / dx);
  if (dy > 1e-9) t = Math.min(t, (CORRIDOR_BOX.maxY - o.y) / dy);
  if (dy < -1e-9) t = Math.min(t, (CORRIDOR_BOX.minY - o.y) / dy);
  t = Math.max(t, 0.05);
  return { x: q2(o.x + t * dx), y: q2(o.y + t * dy) };
};

export interface RayStrings {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  /** per-key dot opacity: 0.85 on a real hit, 0 on no-return */
  dotO: string;
}

export const RAYS: RayStrings[] = RAY_OFFSETS_DEG.map((offDeg) => {
  const off = offDeg * RAD;
  const x1: string[] = [];
  const y1: string[] = [];
  const x2: string[] = [];
  const y2: string[] = [];
  const dotO: string[] = [];
  for (let i = 0; i < KEY_POSES.length; i++) {
    const p = KEY_POSES[i];
    const o: WorldPt = { x: p.x, y: p.y };
    const a = p.th + off;
    const hit = rayHits(o, a, CORRIDOR);
    const end = hit && hit.t <= LIDAR_RANGE ? hit.p : noReturnEnd(o, a);
    const s0 = toScreen(o);
    const s1 = toScreen(end);
    x1.push(f2(s0.x));
    y1.push(f2(s0.y));
    x2.push(f2(s1.x));
    y2.push(f2(s1.y));
    dotO.push(hit && hit.t <= LIDAR_RANGE ? "0.85" : "0");
  }
  return { x1: x1.join(";"), y1: y1.join(";"), x2: x2.join(";"), y2: y2.join(";"), dotO: dotO.join(";") };
});

/* ---- the ultrasonic cone (beat 1's breath) ----
   20° cone, 0.60 m max: the two edge LINES always stand at the
   max extent; the green FILL quad (rover → left echo → centre
   echo → right echo) breathes at the LIVE ultraAt reading —
   null (no echo within 0.60 m) holds the full-extent no-echo
   state at fainter opacity; the echo dot pops on the wall when
   the reading returns. All strings ride the 24 keys. */
export const ULTRA_HALF_DEG = 10; /* the 20° cone */
export const ULTRA_RANGE = 0.6; /* the contract's cone max */

const dirPt = (o: WorldPt, a: number, r: number): WorldPt => ({
  x: q2(o.x + r * Math.cos(a)),
  y: q2(o.y + r * Math.sin(a)),
});

/** cone edge end: the true hit pulled inside the 0.60 m max */
const edgeEnd = (o: WorldPt, a: number): WorldPt => {
  const hit = rayHits(o, a, CORRIDOR);
  const r = hit && hit.t <= ULTRA_RANGE ? hit.t : ULTRA_RANGE;
  return dirPt(o, a, r);
};

export const CONE_EDGE_L = (() => {
  const x2: string[] = [];
  const y2: string[] = [];
  for (const p of KEY_POSES) {
    const o: WorldPt = { x: p.x, y: p.y };
    const s = toScreen(dirPt(o, p.th - ULTRA_HALF_DEG * RAD, ULTRA_RANGE));
    x2.push(f2(s.x));
    y2.push(f2(s.y));
  }
  return { x2: x2.join(";"), y2: y2.join(";") };
})();

export const CONE_EDGE_R = (() => {
  const x2: string[] = [];
  const y2: string[] = [];
  for (const p of KEY_POSES) {
    const o: WorldPt = { x: p.x, y: p.y };
    const s = toScreen(dirPt(o, p.th + ULTRA_HALF_DEG * RAD, ULTRA_RANGE));
    x2.push(f2(s.x));
    y2.push(f2(s.y));
  }
  return { x2: x2.join(";"), y2: y2.join(";") };
})();

export const CONE_FILL = (() => {
  const d: string[] = [];
  const o: string[] = [];
  for (const p of KEY_POSES) {
    const pos: WorldPt = { x: p.x, y: p.y };
    const s0 = toScreen(pos);
    const sl = toScreen(edgeEnd(pos, p.th - ULTRA_HALF_DEG * RAD));
    const sr = toScreen(edgeEnd(pos, p.th + ULTRA_HALF_DEG * RAD));
    const reading = ultraAt(p);
    const r = reading != null && reading <= ULTRA_RANGE ? reading : ULTRA_RANGE;
    const sc = toScreen(dirPt(pos, p.th, r));
    d.push(`M${f2(s0.x)} ${f2(s0.y)}L${f2(sl.x)} ${f2(sl.y)}L${f2(sc.x)} ${f2(sc.y)}L${f2(sr.x)} ${f2(sr.y)}Z`);
    o.push(reading != null && reading <= ULTRA_RANGE ? "0.14" : "0.07");
  }
  return { d: d.join(";"), o: o.join(";") };
})();

export const CONE_ECHO = (() => {
  const cx: string[] = [];
  const cy: string[] = [];
  const o: string[] = [];
  for (const p of KEY_POSES) {
    const pos: WorldPt = { x: p.x, y: p.y };
    const reading = ultraAt(p);
    const r = reading != null && reading <= ULTRA_RANGE ? reading : ULTRA_RANGE;
    const s = toScreen(dirPt(pos, p.th, r));
    cx.push(f2(s.x));
    cy.push(f2(s.y));
    o.push(reading != null && reading <= ULTRA_RANGE ? "0.9" : "0");
  }
  return { cx: cx.join(";"), cy: cy.join(";"), o: o.join(";") };
})();

/* ---- the camera wedge (beat 1's glide) ----
   the kit glyph's FOV wedge: 60°, r = 0.55 m, 15-point arc —
   ONE path whose d animates through the 24 keys (constant
   M + 15 L + Z structure — SMIL interpolates it exactly). */
export const CAM_FOV_DEG = 60;
export const CAM_RANGE = 0.55; /* the kit glyph's fov radius */
const ARC_STEPS = 14;

export const WEDGE_D = (() => {
  const d: string[] = [];
  for (const p of KEY_POSES) {
    const pos: WorldPt = { x: p.x, y: p.y };
    const s0 = toScreen(pos);
    const half = ((CAM_FOV_DEG / 2) * Math.PI) / 180;
    const parts: string[] = [`M${f2(s0.x)} ${f2(s0.y)}`];
    for (let i = 0; i <= ARC_STEPS; i++) {
      const a = p.th - half + ((2 * half * i) / ARC_STEPS);
      const s = toScreen(dirPt(pos, a, CAM_RANGE));
      parts.push(`L${f2(s.x)} ${f2(s.y)}`);
    }
    parts.push("Z");
    d.push(parts.join(""));
  }
  return d.join(";");
})();

/* ---- the detection box (the camera's answer) ----
   ON exactly while camSees(pose) — a detection is binary, so the
   opacity swaps DISCRETELY on the master keys (never co-visible,
   never a mushy mid fade). The box is static (the landmark never
   moves); only its opacity rides the clock. */
export const LM = toScreen(LANDMARK);
export const DET_BOX = {
  x: q2(LM.x - 13),
  y: q2(LM.y - 13),
  w: 26,
  h: 26,
  o: KEY_POSES.map((p) => (camSees(p) === true ? "1" : "0")).join(";"),
};
