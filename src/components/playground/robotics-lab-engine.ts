/* ============================================================
   Robotics lab — ENGINE (split from robotics-lab.tsx, Q8.2 P6.1)
   Stage geometry constants + pure helpers shared by the stage
   renderer and the workbench drag math. The IK solver itself
   stays in lib/playground/robotics/ik.ts (oracle-verified).
   ============================================================ */

export const BASE = { x: 480, y: 300 };
export const STAGE_MARGIN = 34;

export const DEFAULT_TARGET = { x: 200, y: 90 };

export const deg = (rad: number): string => {
  const d = (rad * 180) / Math.PI;
  const norm = ((d + 180) % 360) - 180;
  return norm.toFixed(1);
};

export function clampToStage(x: number, y: number): { x: number; y: number } {
  return {
    x: Math.max(STAGE_MARGIN, Math.min(960 - STAGE_MARGIN, x)),
    y: Math.max(STAGE_MARGIN, Math.min(540 - STAGE_MARGIN, y)),
  };
}
