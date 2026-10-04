"use client";

/* ============================================================
   Palette: the scene color-token map (C) + accent text-safety
   and glow-class pickers (Step 8 helpers).
   Q8.2: split from shared.tsx, code verbatim; shared.tsx is the barrel.
   ============================================================ */

import { GENERATED_COURSES } from "@/generated/manifest";

const css = {
  ink: "var(--stage-ink, var(--ink))",
  ink2: "var(--ink-2)",
  ink3: "var(--ink-3)",
  hairline: "var(--hairline)",
  card: "var(--card)",
  panel: "var(--panel)",
  accent: "var(--accent)",
  accentDeep: "var(--accent-deep)",
  accentTint: "var(--accent-tint)",
  stageBg: "var(--stage-bg)",
  stageGrid: "var(--stage-grid)",
  net: "var(--net-cyan)",
  green: "var(--net-green)",
  amber: "var(--net-amber)",
  violet: "var(--net-violet)",
  pink: "var(--net-pink)",
  danger: "var(--danger)",
  modNetworking: "var(--mod-networking)",
  modRobotics: "var(--mod-robotics)",
  modPython: "var(--mod-python)",
  modDrones: "var(--mod-drones)",
};
export const C = css;

/* ---------- Step 8 — module-accent text safety ---------- */

/** Module accents fail the 4.5:1 TEXT floor on terminal (3.2–4.6:1);
 *  strokes are fine (3:1 non-text rule). Text fills that receive a
 *  base --mod-* accent swap to its brightened -text twin. */
export function modTextSafe(color: string): string {
  return color.replace(/var\(--mod-(networking|robotics|python|drones)\)/, "var(--mod-$1-text)");
}

/* ---------- Step 8 — color-matched glow class picker ---------- */

/** Maps any CSS-var color string to its dw-glow-* utility class.
 *  Used by movers (packets, messages) so the glow follows the
 *  element's own accent without hand-matching at every site. */
export function glowClassOf(color: string): string {
  if (color.includes("green")) return "dw-glow-green";
  if (color.includes("amber")) return "dw-glow-amber";
  if (color.includes("violet")) return "dw-glow-violet";
  if (color.includes("accent") || color.includes("danger")) return "dw-glow-accent";
  /* Course glow classes derive from the GENERATED course ids
     (accent var names embed the course id: --mod-<id>); no course-id
     literals here. Classes live in globals.css as dw-glow-<courseId>. */
  for (const c of GENERATED_COURSES) if (color.includes(c.id)) return `dw-glow-${c.id}`;
  return `dw-glow-${GENERATED_COURSES[0].id}`;
}
