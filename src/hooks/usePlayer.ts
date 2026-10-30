"use client";

/* ============================================================
   RAF-driven player hook
   One requestAnimationFrame loop owns play/pause/seek/speed.
   Laws:
   - Render-time adjustment for resets & step changes (never setState-in-effect for derived state)
   - Steps memoized internally so an unstable caller array can
     never crash the hook (C.5 infinite-loop lesson)
   ============================================================ */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface PlayerStep {
  id: string;
  duration: number; // seconds
}

export interface PlayerState {
  playing: boolean;
  stepIndex: number;
  /** 0–1 progress within the current step */
  stepT: number;
  /** global 0–1 progress across all steps */
  progress: number;
}

export interface PlayerActions {
  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  restart: () => void;
  seekStep: (i: number) => void;
  /** seek by global fraction 0–1 (segmented progress click) */
  seekFraction: (f: number) => void;
  setSpeed: (s: number) => void;
  cycleSpeed: () => void;
  speed: number;
}

export function usePlayer(
  steps: PlayerStep[],
  opts?: {
    autoAdvance?: boolean;
    defaultSpeed?: number;
    onFinished?: () => void;
    /** NAV-w8 §4.3 — deep links (?step=N) seed the INITIAL step index: the
     *  first render that has steps is already on step N — no post-paint
     *  seek, no flash of step 1. Clamped into range by safeIndex when the
     *  lazy steps arrive. */
    initialStepIndex?: number;
  }
): { state: PlayerState; actions: PlayerActions; totalDuration: number } {
  const memoSteps = useMemo(
    () => steps.map((s) => ({ id: s.id, duration: Math.max(0.1, s.duration) })),
    [steps]
  );

  const totalDuration = useMemo(
    () => memoSteps.reduce((a, s) => a + s.duration, 0),
    [memoSteps]
  );

  const [playing, setPlaying] = useState(false);
  /* NAV-w8 §4.3 — the deep-linked step is the player's BIRTH state, not an
     after-the-paint correction (a post-paint seek flashes step 1 first). */
  const [stepIndex, setStepIndex] = useState(() => {
    const i = opts?.initialStepIndex;
    return typeof i === "number" && Number.isFinite(i) ? Math.max(0, Math.floor(i)) : 0;
  });
  const [stepT, setStepT] = useState(0);
  const [speed, setSpeedState] = useState(opts?.defaultSpeed ?? 1);

  const speedRef = useRef(speed);
  const stepIndexRef = useRef(stepIndex);
  const finishedRef = useRef(false);
  const autoAdvance = opts?.autoAdvance ?? true;
  const onFinished = opts?.onFinished;

  /* keep refs in sync after commit (refs never written during render) */
  useEffect(() => {
    speedRef.current = speed;
    stepIndexRef.current = stepIndex;
  });

  // keep index in range if steps array shrinks — render-time
  // adjustment (the sanctioned derived-state reset pattern)
  // P01 fix: with an EMPTY steps array (concept chunk still loading),
  // `Math.min(stepIndex, -1)` persisted −1 into state and every
  // `step === n` branch in the scene went false — blank stage. Never
  // adjust while empty; hold the current index until steps arrive.
  const safeIndex =
    memoSteps.length > 0 ? Math.min(stepIndex, memoSteps.length - 1) : stepIndex;
  if (safeIndex !== stepIndex && memoSteps.length > 0) {
    setStepIndex(safeIndex);
  }

  /* ---------- the single rAF clock ---------- */
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = ((now - last) / 1000) * speedRef.current;
      last = now;

      setStepT((t) => {
        const cur = memoSteps[stepIndexRef.current];
        if (!cur) return t;
        const nt = t + delta / cur.duration;
        if (nt < 1) return nt;
        // step boundary
        if (stepIndexRef.current < memoSteps.length - 1) {
          if (autoAdvance) {
            const nextIdx = stepIndexRef.current + 1;
            stepIndexRef.current = nextIdx;
            setStepIndex(nextIdx);
            return 0;
          }
          return 1; // hold at end of step when auto-advance off
        }
        // last step finished
        if (!finishedRef.current) {
          finishedRef.current = true;
          setPlaying(false);
          onFinished?.();
        }
        return 1;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, memoSteps, autoAdvance, onFinished]);

  const actions: PlayerActions = useMemo(() => {
    const play = () => {
      if (stepIndexRef.current >= memoSteps.length - 1 && finishedRef.current) {
        // replay from the top
        finishedRef.current = false;
        stepIndexRef.current = 0;
        setStepIndex(0);
        setStepT(0);
      }
      setPlaying(true);
    };
    return {
      play,
      pause: () => setPlaying(false),
      toggle: () => (playing ? setPlaying(false) : play()),
      next: () => {
        finishedRef.current = false;
        const i = Math.min(stepIndexRef.current + 1, memoSteps.length - 1);
        stepIndexRef.current = i;
        setStepIndex(i);
        setStepT(0);
      },
      prev: () => {
        finishedRef.current = false;
        const i = Math.max(stepIndexRef.current - 1, 0);
        stepIndexRef.current = i;
        setStepIndex(i);
        setStepT(0);
      },
      restart: () => {
        finishedRef.current = false;
        stepIndexRef.current = 0;
        setStepIndex(0);
        setStepT(0);
        setPlaying(true);
      },
      seekStep: (i: number) => {
        finishedRef.current = false;
        const clamped = Math.max(0, Math.min(i, memoSteps.length - 1));
        stepIndexRef.current = clamped;
        setStepIndex(clamped);
        setStepT(0);
      },
      seekFraction: (f: number) => {
        finishedRef.current = false;
        const target = Math.max(0, Math.min(1, f)) * totalDuration;
        let acc = 0;
        for (let i = 0; i < memoSteps.length; i++) {
          const d = memoSteps[i].duration;
          if (target < acc + d || i === memoSteps.length - 1) {
            stepIndexRef.current = i;
            setStepIndex(i);
            setStepT(Math.max(0, Math.min(1, (target - acc) / d)));
            return;
          }
          acc += d;
        }
      },
      setSpeed: (s: number) => {
        const v = Math.max(0.5, Math.min(2, s));
        speedRef.current = v;
        setSpeedState(v);
      },
      cycleSpeed: () => {
        const stops = [0.5, 0.75, 1, 1.25, 1.5, 2];
        const i = stops.indexOf(speedRef.current);
        const v = stops[(i + 1) % stops.length] ?? 1;
        speedRef.current = v;
        setSpeedState(v);
      },
      speed,
    };
  }, [playing, memoSteps, totalDuration, speed]);

  const progress = useMemo(() => {
    let acc = 0;
    /* D18 (w0, 2026-10-30): the steps arrive LAZY — a deep link ?step=N
       mounts with an empty memoSteps while the chunk loads, and this loop
       read memoSteps[i].duration of undefined → TypeError → the whole
       concept page crashed into the error boundary (live audit, every
       concept, any N ≥ 2). Bound the loop to the steps that exist; when
       the chunk lands, memoSteps changes and this recomputes. */
    const bound = Math.min(safeIndex, memoSteps.length);
    for (let i = 0; i < bound; i++) acc += memoSteps[i].duration;
    const cur = memoSteps[safeIndex];
    return Math.min(1, (acc + (cur ? cur.duration * stepT : 0)) / (totalDuration || 1));
  }, [safeIndex, stepT, memoSteps, totalDuration]);

  return {
    state: { playing, stepIndex: safeIndex, stepT, progress },
    actions,
    totalDuration,
  };
}
