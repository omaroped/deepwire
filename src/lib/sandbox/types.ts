/* ============================================================
   M77 — Sandbox Framework: parameter contracts
   A SandboxSpec declares live "what-if" controls for a guided
   scene or a playground lab. Values live in the versioned
   sandbox store (deepwire-sandbox-v1) so experiments survive
   reloads; specs themselves are static module constants.

   Laws:
   - Labels are bilingual records (AR source of truth).
   - Defaults must be valid under min/max/step — the panel
     clamps on mount, never trusts persisted garbage.
   - Params are declarative: NO callbacks in specs, so specs
     stay serializable and audit-fixturable.
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";

export type SandboxValue = number | boolean | string;

export interface SandboxOption {
  value: string;
  label: Record<Lang, string>;
}

interface SandboxParamBase {
  id: string;
  label: Record<Lang, string>;
  /** short helper caption under the control */
  hint?: Record<Lang, string>;
}

export type SandboxParam =
  | (SandboxParamBase & {
      kind: "range";
      min: number;
      max: number;
      step: number;
      default: number;
      /** shown after the numeric chip, LTR token (°, ms, m…) */
      unit?: string;
      /** decimals shown in the value chip */
      precision?: number;
    })
  | (SandboxParamBase & {
      kind: "toggle";
      default: boolean;
    })
  | (SandboxParamBase & {
      kind: "text";
      default: string;
      maxLength?: number;
      /** LTR mono input (IPs, code) — always isolated, never RTL-justified */
      placeholder?: Record<Lang, string>;
    })
  | (SandboxParamBase & {
      kind: "select";
      options: SandboxOption[];
      default: string;
    });

export interface SandboxAction {
  id: string;
  label: Record<Lang, string>;
  icon?: "play" | "send" | "rotate";
  variant?: "primary" | "ghost";
}

export interface SandboxSpec {
  /** unique owner id — conceptId or lab id */
  owner: string;
  params: SandboxParam[];
  actions?: SandboxAction[];
}

export type SandboxParams = Record<string, SandboxValue>;

/** Clamp/repair a persisted value against its param definition. */
export function coerceParam(param: SandboxParam, raw: unknown): SandboxValue {
  switch (param.kind) {
    case "range": {
      const n = typeof raw === "number" ? raw : Number(raw);
      if (!Number.isFinite(n)) return param.default;
      const stepped = Math.round(n / param.step) * param.step;
      const clamped = Math.min(param.max, Math.max(param.min, stepped));
      const p = param.precision ?? 2;
      return Number(clamped.toFixed(p));
    }
    case "toggle":
      return typeof raw === "boolean" ? raw : param.default;
    case "text":
      return typeof raw === "string" ? raw.slice(0, param.maxLength ?? 64) : param.default;
    case "select":
      return param.options.some((o) => o.value === raw) ? (raw as string) : param.default;
  }
}

/** Spec defaults as a fresh param map (the canonical reset target). */
export function specDefaults(spec: SandboxSpec): SandboxParams {
  const out: SandboxParams = {};
  for (const p of spec.params) out[p.id] = p.default;
  return out;
}
