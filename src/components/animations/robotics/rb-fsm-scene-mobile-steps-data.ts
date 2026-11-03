/* ============================================================
   Rb-fsm MOBILE steps — STEP DATA (the D13 file-budget split).
   rb-fsm-scene-mobile-steps.tsx grew past the 400-line budget
   (rb-d13 §F) when the FL63 phone-fit redo landed (12ee4fd9), so
   the non-law-parsed data moved here VERBATIM: the module-token
   palette, the full-map layout constants, the pills'/events'
   colour + label keys, and the pure path/geometry builders.
   Nothing else: the composition constants the CI parses IN-FILE
   (PILL_X, CHIP_RX, CHIP_FONT/H, STRIP_Y/H/PAD/WIN_M/W, STRIP_YS,
   STRIP_H_PILL) and the five RideChip call sites stay in the
   steps module; the law-facing *_U fonts/widths are re-exported
   through it (rb-fsm.test.mjs reads them from there). Pure data —
   no JSX, no React. One importer: rb-fsm-scene-mobile-steps.tsx.
   ============================================================ */

import type { FsmEvent, FsmState } from "@/lib/fsm/fsm";
import type { RbFsmLabels } from "./rb-fsm-scene-labels";

/* ---------- palette (module tokens only) ---------- */

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";
export const INK2 = "var(--ink-2)";
export const INK3 = "var(--ink-3)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* the full-map layout (steps 1/5): six-hundred-forty u pills down x=480 */
export const FULL_W = 640;
export const FULL_H = 64;
export const FULL_FONT = 44;
export const FULL_YS = [84, 180, 276, 372, 468] as const;
export const STRIP_FONT = 40;

/* the pills' colour key + label keys (the desktop map's own) */
export const PILL_COLOR: Record<FsmState, string> = { idle: INK3, patrol: ACC, obstacle: AMBER, avoid: VIOLET, resume: CYAN };
export const PILL_LABEL: Record<FsmState, keyof RbFsmLabels> = {
  idle: "stIdle", patrol: "stPatrol", obstacle: "stObstacle", avoid: "stAvoid", resume: "stResume",
};
export const EV_COLOR: Record<FsmEvent, string> = { start: ACC, see: AMBER, avoidCmd: VIOLET, clear: CYAN, resume: ACC, done: INK2 };

/* point at fraction u along a waypoint route (deterministic) */
export function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}
/* the rounded elbow: out the pill's right edge, down the x=840 rail, back in (forward transitions) */
export const elbowD = (y1: number, y2: number, x0: number) =>
  `M ${x0} ${y1} H 828 Q 840 ${y1} 840 ${y1 + 12} V ${y2 - 12} Q 840 ${y2} 828 ${y2} H ${x0}`;
/* the inner left rail: resume → patrol (the re-acquisition hop) */
export const railAD = (y5: number, y2: number, x0: number, rail: number) =>
  `M ${x0} ${y5 - 12} H ${rail + 12} Q ${rail} ${y5 - 12} ${rail} ${y5 - 24} V ${y2 + 24} Q ${rail} ${y2 + 12} ${rail + 12} ${y2 + 12} H ${x0}`;
/* the outer left rail: patrol → idle (mission done closes the cycle) */
export const railBD = (y2: number, y1: number, x0: number, rail: number) =>
  `M ${x0} ${y2 - 12} H ${rail + 16} Q ${rail} ${y2 - 12} ${rail} ${y2 - 24} V ${y1 + 24} Q ${rail} ${y1 + 12} ${rail + 16} ${y1 + 12} H ${x0}`;
