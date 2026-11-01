/* ============================================================
   RB-SLAM — the shared §5 pull-tight window (FINISH-LINE §1).
   DIRECTOR.md §5, rb-slam closure step: "Then the graph is
   'pulled tight': the trail and the map snap back into place,
   animated over about 1.2 s."

   ONE window for both compositions: the snap starts after the
   scan-recognition beat (60% into the closure step) and
   completes 1.2 s of step time later — desktop and phone alike.
   The window is expressed in STEP SECONDS (not a fraction of
   the clock), so it survives step-duration edits: the law
   (tests/ci/rb-slam-pull.test.mjs) cross-checks
   SLAM_CLOSURE_DURATION_S against the emitted rb-slam record
   and fails if the duration drifts without this constant
   moving with it. The desktop's old "last 40% of the step"
   span (0.4 × 14 s = 5.6 s) and the phone's whole-step span
   (14 s) were 4.7× / 11.7× §5's number — see the born-red
   evidence in docs/evidence/D/RB1/rb-slam/before/.
   ============================================================ */

/** §5: the snap animates over about 1.2 s (seconds of step time) */
export const SLAM_PULL_SPAN_S = 1.2;

/** the recognition beat runs first — the snap starts at 60% of the step */
export const SLAM_PULL_START_FRAC = 0.6;

/** the closure step's recorded duration (tests/ci/rb-slam-pull.test.mjs
 *  cross-checks this against the emitted rb-slam content record) */
export const SLAM_CLOSURE_DURATION_S = 14;

/** the 1.2 s window as a fraction of the step clock */
export const SLAM_PULL_SPAN_FRAC = SLAM_PULL_SPAN_S / SLAM_CLOSURE_DURATION_S;

/** linear 0→1 ramp over the §5 window: 0 before the snap starts,
 *  1 at start + 1.2 s, clamped — compositions ease this however
 *  they like (desktop morphEase, phone smoothstep), but the WINDOW
 *  itself is shared and pinned by the law */
export function pullRamp(stepT: number): number {
  const t = (stepT - SLAM_PULL_START_FRAC) / SLAM_PULL_SPAN_FRAC;
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
