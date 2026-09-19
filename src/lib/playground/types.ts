/* ============================================================
   M77 — Playground lab contracts
   A lab is a full interactive workbench (network / python /
   robotics) mounted on the Sandbox Framework. Every lab MUST
   expose a deterministic audit grid so the Phase F gate can
   freeze it at exact states — same law as guided scenes:
   no un-auditable pixel ships.
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";
import type { ModuleId } from "@/stores/platform";

export type LabId = "network" | "python" | "robotics";

/** Deterministic audit freeze point. */
export interface LabAuditState {
  /** index into the lab's declared state list (scenario / target / program) */
  stateIndex: number;
  /** sub-phase within the state (animation progress, timeline cursor) */
  phase: number;
}

export interface LabComponentProps {
  lang: Lang;
  /** when set: render EXACTLY this frozen state — no running clocks,
      no rAF, no Pyodide loading. Geometry must be pure of time. */
  audit?: LabAuditState;
}

export interface LabAuditSpec {
  /** number of declared states (scenarios/targets/programs) */
  states: number;
  /** sub-phase samples per state */
  phases: number[];
}

export interface LabEntry {
  id: LabId;
  moduleId: ModuleId;
  /** deepwire://playground/<id> */
  title: Record<Lang, string>;
  tagline: Record<Lang, string>;
  Component: React.ComponentType<LabComponentProps>;
  audit: LabAuditSpec;
}

export const LAB_IDS: LabId[] = ["network", "python", "robotics"];

export function isLabId(v: string | null | undefined): v is LabId {
  return v === "network" || v === "python" || v === "robotics";
}
