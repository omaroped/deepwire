"use client";

/* ============================================================
   M82 — Learning analytics store (Zustand, versioned localStorage)
   Local-first: everything a learner (and later a teacher) needs
   to see progress lives on-device. No telemetry leaves the
   browser — the only network call in this surface is the
   opt-in beta feedback widget (M95), which is a different store.

   Tracked facts:
   · conceptOpens   : per-concept open counts
   · quizAttempts / quizPasses : per-concept attempt + pass counts
   · moduleSeconds  : active (visible-tab) seconds per module
   · tutor          : panel sessions opened + questions asked
   · daily          : per-day { minutes, concepts, quizzes } for
                      the 14-day activity sparkline
   ============================================================ */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ModuleId } from "@/stores/platform";

/* ---------- safe storage (M13.2 law) ---------- */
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

export interface DailyStat {
  minutes: number;
  concepts: number;
  quizzes: number;
}

export interface AnalyticsState {
  conceptOpens: Record<string, number>;
  quizAttempts: Record<string, number>;
  quizPasses: Record<string, number>;
  moduleSeconds: Record<ModuleId, number>;
  tutorSessions: number;
  tutorAsks: number;
  daily: Record<string, DailyStat>; /* "YYYY-MM-DD" -> stat */
  recordConceptOpen: (conceptId: string) => void;
  recordQuizAttempt: (conceptId: string, passed: boolean) => void;
  addModuleSeconds: (moduleId: ModuleId, seconds: number) => void;
  recordTutorSession: () => void;
  recordTutorAsk: () => void;
  reset: () => void;
}

const EMPTY: Omit<AnalyticsState, keyof AnalyticsActions> = {
  conceptOpens: {},
  quizAttempts: {},
  quizPasses: {},
  moduleSeconds: { networking: 0, robotics: 0, python: 0, drones: 0 },
  tutorSessions: 0,
  tutorAsks: 0,
  daily: {},
};

interface AnalyticsActions {
  recordConceptOpen: (conceptId: string) => void;
  recordQuizAttempt: (conceptId: string, passed: boolean) => void;
  addModuleSeconds: (moduleId: ModuleId, seconds: number) => void;
  recordTutorSession: () => void;
  recordTutorAsk: () => void;
  reset: () => void;
}

/* local date key (device timezone, not UTC — the learner's day) */
function dayKey(ts = Date.now()): string {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function bumpDaily(
  daily: Record<string, DailyStat>,
  patch: Partial<DailyStat>
): Record<string, DailyStat> {
  const key = dayKey();
  const prev = daily[key] ?? { minutes: 0, concepts: 0, quizzes: 0 };
  return { ...daily, [key]: { ...prev, ...patch } };
}

export const useAnalyticsStore = create<AnalyticsState>()(
  persist(
    (set) => ({
      ...EMPTY,
      recordConceptOpen: (conceptId) =>
        set((s) => ({
          conceptOpens: { ...s.conceptOpens, [conceptId]: (s.conceptOpens[conceptId] ?? 0) + 1 },
          daily: bumpDaily(s.daily, {
            concepts: (s.daily[dayKey()]?.concepts ?? 0) + 1,
          }),
        })),
      recordQuizAttempt: (conceptId, passed) =>
        set((s) => ({
          quizAttempts: { ...s.quizAttempts, [conceptId]: (s.quizAttempts[conceptId] ?? 0) + 1 },
          ...(passed
            ? { quizPasses: { ...s.quizPasses, [conceptId]: (s.quizPasses[conceptId] ?? 0) + 1 } }
            : {}),
          daily: bumpDaily(s.daily, {
            quizzes: (s.daily[dayKey()]?.quizzes ?? 0) + 1,
          }),
        })),
      addModuleSeconds: (moduleId, seconds) =>
        set((s) => {
          const minutes = seconds / 60;
          const key = dayKey();
          const prev = s.daily[key] ?? { minutes: 0, concepts: 0, quizzes: 0 };
          return {
            moduleSeconds: {
              ...s.moduleSeconds,
              [moduleId]: (s.moduleSeconds[moduleId] ?? 0) + seconds,
            },
            daily: { ...s.daily, [key]: { ...prev, minutes: prev.minutes + minutes } },
          };
        }),
      recordTutorSession: () => set((s) => ({ tutorSessions: s.tutorSessions + 1 })),
      recordTutorAsk: () => set((s) => ({ tutorAsks: s.tutorAsks + 1 })),
      reset: () => set({ ...EMPTY, daily: {} }),
    }),
    {
      name: "deepwire-analytics-v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
    }
  )
);

/* ---------- derived selectors (stable, pure) ---------- */

export function totalMinutes(moduleSeconds: Record<ModuleId, number>): number {
  return Math.round((moduleSeconds.networking + moduleSeconds.robotics + moduleSeconds.python) / 60);
}

export function quizTotals(
  quizAttempts: Record<string, number>,
  quizPasses: Record<string, number>
): { attempts: number; passes: number } {
  let attempts = 0;
  let passes = 0;
  for (const n of Object.values(quizAttempts)) attempts += n;
  for (const n of Object.values(quizPasses)) passes += n;
  return { attempts, passes };
}

/** last N day keys ending today (inclusive), oldest first */
export function lastNDays(n: number, now = Date.now()): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(dayKey(now - i * 86_400_000));
  return out;
}

export function minutesForDays(daily: Record<string, DailyStat>, days: string[]): number[] {
  return days.map((k) => daily[k]?.minutes ?? 0);
}
