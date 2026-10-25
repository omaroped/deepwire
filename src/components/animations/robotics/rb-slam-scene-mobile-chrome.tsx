"use client";

/* split from rb-slam-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { modTextSafe } from "../shared";
import type { RbSlamLabels } from "./rb-slam-scene-labels";
import { arDigits, fitView, type WorldPt } from "./rb-kit";
import { DRIFTED_GRID, GRID, GRID_STAGES, SCAN_FOV_DEG, WALLS, type Cell } from "@/lib/slam/slam";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- palette (module tokens only) ---------- */

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";

/* ---------- the shared mobile stage: one view for everything ---------- */

const STAGE_W = 960;
const STAGE_H = 540;
const STAGE_PAD = 12;

/* the apartment bounds straight from the grid spec (single source) */
const BOUNDS = {
  minX: GRID.origin.x,
  minY: GRID.origin.y,
  maxX: GRID.origin.x + GRID.cols * GRID.res,
  maxY: GRID.origin.y + GRID.rows * GRID.res,
};

export const VIEW = fitView(BOUNDS, STAGE_W, STAGE_H, STAGE_PAD);
export const PX_M = VIEW.pxPerM;
export const FOV_RAD = (SCAN_FOV_DEG * Math.PI) / 180;
export const RAY_HALF = FOV_RAD / 2;

/* ---------- the 2×2 downsample (the mobile grid) ----------
   Pure + deterministic. cols 52→26, rows 32→16: a block is
   occupied if ANY of its 4 cells is occupied, free if ANY is
   free and none occupied, else unknown — the honest union
   read at phone scale (blocks ≈ 12.3 px at 390). */
function downsample2x2(cells: readonly Cell[], cols: number, rows: number) {
  const bc = Math.floor(cols / 2);
  const br = Math.floor(rows / 2);
  const out: Cell[] = new Array<Cell>(bc * br).fill(0);
  for (let r = 0; r < br; r++) {
    for (let c = 0; c < bc; c++) {
      let occ = false;
      let free = false;
      for (let dr = 0; dr < 2; dr++) {
        for (let dc = 0; dc < 2; dc++) {
          const v = cells[(r * 2 + dr) * cols + (c * 2 + dc)] ?? 0;
          if (v === 2) occ = true;
          else if (v === 1) free = true;
        }
      }
      out[r * bc + c] = occ ? 2 : free ? 1 : 0;
    }
  }
  return { cells: out, cols: bc, rows: br, res: GRID.res * 2 };
}

/* the 11 patrol snapshots + the drifted map, pre-merged once (pure) */
export const MOBILE_STAGES = GRID_STAGES.map((g) => downsample2x2(g, GRID.cols, GRID.rows));
export const MOBILE_DRIFTED = downsample2x2(DRIFTED_GRID, GRID.cols, GRID.rows);

/* digits at the display boundary (R6): Arabic-Indic in AR, Latin in EN */
export const numIn = (lang: "ar" | "en", s: string): string => (lang === "ar" ? arDigits(s) : s);

/* a trail as a screen-space polyline points string */
export const ptsOf = (trail: readonly WorldPt[]): string =>
  trail
    .map((w) => {
      const s = VIEW.toScreen(w);
      return `${s.x},${s.y}`;
    })
    .join(" ");

/* ---------- mobile chrome (the rb-ik stacked pattern) ---------- */

export interface MStepProps {
  labels: RbSlamLabels;
  /** 0–1 progress inside the step — only the animated steps read it */
  stepT?: number;
}

/** the stage SVG: desktop viewBox, phone render (≈ 0.381 at 390) */
export function MStage({ ariaLabel, children }: { ariaLabel: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="block h-auto w-full" role="img" aria-label={ariaLabel}>
      {children}
    </svg>
  );
}

/** the stage backdrop: blank sheet + hairline frame */
export function StageBg() {
  return (
    <g>
      <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={STAGE_W - 3} height={STAGE_H - 3} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
    </g>
  );
}

/** the teaching panel card, stacked under the stage (HTML, 12–16 px) */
export function MPanel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, ...EASE }}
      className="px-3 pb-3"
    >
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">{children}</div>
    </motion.div>
  );
}

/** the step hint — body text at 13 px (Law 2 at phone width) */
export function MHint({ text }: { text: string }) {
  return (
    <p dir="auto" className="mb-3 text-[13px] leading-relaxed text-[var(--ink-2)]">
      {text}
    </p>
  );
}

/** one readout row: 12 px label / 14 px value */
export function MRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--hairline)] py-1.5 last:border-b-0">
      <span dir="auto" className="shrink-0 text-[12px] text-[var(--ink-3)]">
        {label}
      </span>
      <span dir="auto" className="font-mono text-[14px] font-bold" style={{ color: color ?? "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

/** a colour-keyed legend swatch (names live here, not over the map) */
export function MSwatch({ color, label }: { color: string; label: string }) {
  return (
    <span dir="auto" className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--ink-2)]">
      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

/** a token pill in HTML (the Chip, for the panel lane) */
export function MPill({ label, color, className }: { label: string; color: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[12.5px] font-medium ${className ?? ""}`}
      style={{ borderColor: color, color: modTextSafe(color) }}
    >
      {label}
    </span>
  );
}

/** an outline pass over the walls (ghost copy of the room, s3) */
export function Outline({ color, width, dash }: { color: string; width: number; dash: string }) {
  return (
    <g>
      {WALLS.map((w, i) => {
        const a = VIEW.toScreen(w.a);
        const b = VIEW.toScreen(w.b);
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="square" />;
      })}
    </g>
  );
}
