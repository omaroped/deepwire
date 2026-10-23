"use client";

/* ============================================================
   Step-morph clock — Director §7 (D3), implemented ONCE here.
   T1: persistent objects tween pose/position over 600 ms
       ease-in-out instead of jump-cutting between steps.
   T2: the LEAVING step subtree fades out across the first
       200 ms; the entering subtree mounts after the morph
       settles and plays its own staggered intro.
   T5: back = the same tween reversed — the interpolation runs
       between the two anchors whatever the direction.
   Determinism: a fresh mount (deep link, screenshot, gate)
   has NO transition — the stage renders static; only a real
   step change starts the clock. prefers-reduced-motion
   settles instantly.

   The snapshot: the caller stashes its LIVE pose in a ref,
   updated by an effect declared AFTER this hook. On the step
   change commit this hook's effect runs FIRST, reads the ref
   (still the pre-change pose) and freezes it into
   `state.snap` — so the tween starts where the object actually
   is at press time, then lands on the new step's anchor.
   ============================================================ */

import { useEffect, useRef, useState } from "react";

export const MORPH_MS = 600;
export const MORPH_LEAVE_MS = 200;

/** the fraction of the morph at which the leaving subtree is gone */
export const LEAVE_END = MORPH_LEAVE_MS / MORPH_MS;

export interface MorphState {
  active: boolean;
  /** eased 0→1 across the morph (T1 pose tweens) */
  t: number;
  /** linear 0→1 (leave fades are gone at LEAVE_END) */
  u: number;
  from: number;
  to: number;
  dir: 1 | -1;
  /** the caller's captured live state at press time (T1) */
  snap: unknown;
}

export const morphEase = (u: number): number =>
  u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const clamp01m = (v: number): number => Math.max(0, Math.min(1, v));

/** Watch a step index; on every change run the 600 ms morph clock. */
export function useStepMorph(step: number, snapshot?: () => unknown): MorphState {
  const [state, setState] = useState<MorphState>({
    active: false, t: 1, u: 1, from: step, to: step, dir: 1, snap: null,
  });
  const prev = useRef(step);
  const snapRef = useRef(snapshot);
  const raf = useRef(0);

  /* keep the getter fresh; it dereferences the caller's ref lazily */
  useEffect(() => {
    snapRef.current = snapshot;
  });

  useEffect(() => {
    if (step === prev.current) return;
    const from = prev.current;
    prev.current = step;
    const dir: 1 | -1 = step > from ? 1 : -1;
    const settle = () => setState({ active: false, t: 1, u: 1, from, to: step, dir, snap: null });
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      settle();
      return;
    }
    const snap = snapRef.current ? snapRef.current() : null; /* pre-change pose */
    const startedAt = performance.now();
    const tick = (now: number) => {
      const u = Math.max(0, Math.min(1, (now - startedAt) / MORPH_MS));
      setState({ active: u < 1, t: morphEase(u), u, from, to: step, dir, snap });
      if (u < 1) raf.current = requestAnimationFrame(tick);
    };
    setState({ active: true, t: 0, u: 0, from, to: step, dir, snap });
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [step]);

  return state;
}
