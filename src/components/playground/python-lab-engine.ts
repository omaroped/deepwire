"use client";

/* ============================================================
   Python lab — ENGINE (split from python-lab.tsx, Q8.2 P6.1)
   Memory model — pure derivation from the trace: the frame
   stack at step k, and the shared-value heap (aliasing made
   visible). No React, no WASM — pure functions over the real
   pyodide TraceStep records.
   ============================================================ */

import type { TraceStep } from "@/lib/playground/python/runtime";

export interface FrameView {
  depth: number;
  func: string;
  names: { name: string; value: string }[];
  current: boolean;
}

export function framesAt(steps: TraceStep[], k: number): FrameView[] {
  if (k < 0 || k >= steps.length) return [];
  const curDepth = steps[k].depth;
  const out: FrameView[] = [];
  for (let d = 1; d <= curDepth; d++) {
    let last: TraceStep | null = null;
    for (let i = k; i >= 0; i--) {
      if (steps[i].depth === d) {
        last = steps[i];
        break;
      }
    }
    if (!last) continue;
    out.push({
      depth: d,
      func: last.func,
      names: Object.entries(last.locals).map(([name, value]) => ({ name, value })),
      current: d === curDepth,
    });
  }
  return out;
}

export function heapAt(frames: FrameView[], globals: Record<string, string>): { value: string; refs: { label: string; frame: number }[] }[] {
  const byValue = new Map<string, { value: string; refs: { label: string; frame: number }[] }>();
  const add = (label: string, value: string, frame: number) => {
    const hit = byValue.get(value);
    if (hit) hit.refs.push({ label, frame });
    else byValue.set(value, { value, refs: [{ label, frame }] });
  };
  for (const f of frames) for (const n of f.names) add(n.name, n.value, f.depth);
  for (const [g, v] of Object.entries(globals)) {
    if (!frames.some((f) => f.depth === 1 && f.names.some((n) => n.name === g))) add(g, v, 1);
  }
  return Array.from(byValue.values());
}
