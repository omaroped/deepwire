"use client";

/* ============================================================
   M77 — Sandbox store (Zustand, versioned localStorage)
   params:  owner id → paramId → live value
   actions: owner id → actionId → monotonically increasing
            counter. Labs subscribe to the counter to run the
            action (e.g. "inject packet") exactly once per press
            — deterministic, replay-safe, no callback plumbing.
   SSR-safe: in-memory until rehydration; persisted values are
   coerced against the spec on read (never trusted blind).
   ============================================================ */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SandboxParams, SandboxSpec, SandboxValue } from "@/lib/sandbox/types";
import { coerceParam, specDefaults } from "@/lib/sandbox/types";

function safeStorage() {
  const mem = new Map<string, string>();
  return {
    getItem: (name: string) => {
      try {
        return window.localStorage.getItem(name);
      } catch {
        return mem.get(name) ?? null;
      }
    },
    setItem: (name: string, value: string) => {
      try {
        window.localStorage.setItem(name, value);
      } catch {
        mem.set(name, value);
      }
    },
    removeItem: (name: string) => {
      try {
        window.localStorage.removeItem(name);
      } catch {
        mem.delete(name);
      }
    },
  };
}

interface SandboxState {
  params: Record<string, SandboxParams>;
  triggers: Record<string, Record<string, number>>;
  setValue: (owner: string, paramId: string, value: SandboxValue) => void;
  /** sanitized read: coerces every persisted value against the spec */
  valuesFor: (spec: SandboxSpec) => SandboxParams;
  trigger: (owner: string, actionId: string) => void;
  reset: (spec: SandboxSpec) => void;
}

export const useSandboxStore = create<SandboxState>()(
  persist(
    (set, get) => ({
      params: {},
      triggers: {},
      setValue: (owner, paramId, value) =>
        set((s) => ({
          params: { ...s.params, [owner]: { ...(s.params[owner] ?? {}), [paramId]: value } },
        })),
      valuesFor: (spec) => {
        const stored = get().params[spec.owner] ?? {};
        const out = specDefaults(spec);
        for (const p of spec.params) {
          if (p.id in stored) out[p.id] = coerceParam(p, stored[p.id]);
        }
        return out;
      },
      trigger: (owner, actionId) =>
        set((s) => ({
          triggers: {
            ...s.triggers,
            [owner]: { ...(s.triggers[owner] ?? {}), [actionId]: (s.triggers[owner]?.[actionId] ?? 0) + 1 },
          },
        })),
      reset: (spec) =>
        set((s) => ({
          params: { ...s.params, [spec.owner]: specDefaults(spec) },
          triggers: { ...s.triggers, [spec.owner]: {} },
        })),
    }),
    {
      name: "deepwire-sandbox-v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
      partialize: (s) => ({ params: s.params }) as unknown as SandboxState,
    }
  )
);

/** One-shot subscription helper: returns the current trigger count. */
export function sandboxTriggerCount(s: SandboxState, owner: string, actionId: string): number {
  return s.triggers[owner]?.[actionId] ?? 0;
}
