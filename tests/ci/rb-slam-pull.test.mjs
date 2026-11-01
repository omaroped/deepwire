/*
 * RB-SLAM — the §5 pull-tight window law (FINISH-LINE §1 robotics box:
 * "geometry, units and numbers true, CI geometry law green").
 *
 *   Run: bun tests/ci/rb-slam-pull.test.mjs
 *
 * DIRECTOR.md §5 (rb-slam, closure step): "Then the graph is 'pulled
 * tight': the trail and the map snap back into place, animated over
 * about 1.2 s." Both compositions must run the closure snap through the
 * SHARED §5 window in rb-slam-pull.ts — the snap starts after the scan
 * recognition beat and completes 1.2 s of step time later, the SAME
 * window on desktop and phone, cross-checked against the concept's own
 * recorded step duration (the emitted rb-slam content record).
 *
 * BORN RED (2026-11-01, w5, ORDERS Nov 1 00:19 robotics box): the desktop
 * scene mapped the pull to the LAST 40% of the step clock (0.4 × 14 s =
 * 5.6 s — 4.7× §5's number, while its own comment claimed "the Director's
 * 1.2 s pull-tight") and the phone scene spread it across the WHOLE step
 * (smoothstep over the raw 14 s clock — 11.7×). Probe frames at step-time
 * t0+10.2 s and t0+12.8 s (docs/evidence/D/RB1/rb-slam/before/) show the
 * ghost room still displaced / the "map snaps true" confirmation still
 * absent at both moments, desktop and phone, AR and EN.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PULL_TS = "src/components/animations/robotics/rb-slam-pull.ts";
const DESKTOP_TSX = "src/components/animations/robotics/rb-slam-scene-steps.tsx";
const MOBILE_TSX = "src/components/animations/robotics/rb-slam-scene-mobile-steps.tsx";
const RECORD_TS = "src/content/robotics/rb-slam.ts";

/* ---------- 1. the shared §5 window ---------- */
let pull = null;
if (!existsSync(join(ROOT, PULL_TS))) {
  ok("the shared §5 pull window module exists (rb-slam-pull.ts)", false);
} else {
  pull = await import("../../" + PULL_TS);
  ok("the shared §5 pull window module exists (rb-slam-pull.ts)", true);
}

if (pull) {
  strictEq("§5: the snap animates over about 1.2 s", pull.SLAM_PULL_SPAN_S, 1.2);
  ok(
    "the snap starts after the recognition beat (60% of the step) and fits inside the step",
    pull.SLAM_PULL_START_FRAC > 0 &&
      pull.SLAM_PULL_START_FRAC < 1 &&
      pull.SLAM_PULL_START_FRAC + pull.SLAM_PULL_SPAN_S / pull.SLAM_CLOSURE_DURATION_S < 1
  );

  /* 2. the window is pinned to the concept's REAL step duration */
  const rec = await import("../../" + RECORD_TS);
  const concept = rec.rbSlam;
  for (const lang of ["ar", "en"]) {
    const step = concept.steps[lang].find((s) => s.id === "closure");
    strictEq(
      `SLAM_CLOSURE_DURATION_S matches the recorded ${lang} closure step duration`,
      pull.SLAM_CLOSURE_DURATION_S,
      step.duration
    );
  }

  /* 3. ramp behavior: 0 before the start, 1 at start + 1.2 s, monotone */
  const spanFrac = pull.SLAM_PULL_SPAN_S / pull.SLAM_CLOSURE_DURATION_S;
  const ramp = pull.pullRamp;
  ok("pullRamp is 0 before the snap starts", ramp(0) === 0 && ramp(pull.SLAM_PULL_START_FRAC - 1e-9) === 0);
  ok("pullRamp hits 1 exactly at start + 1.2 s and stays there",
    ramp(pull.SLAM_PULL_START_FRAC + spanFrac) === 1 && ramp(1) === 1);
  let monotone = true;
  let mid = null;
  for (let i = 0; i <= 200; i++) {
    const t = (i / 200) * 1;
    const v = ramp(t);
    if (t > pull.SLAM_PULL_START_FRAC && t < pull.SLAM_PULL_START_FRAC + spanFrac && mid === null) {
      mid = v;
    }
    if (i > 0 && v < ramp(((i - 1) / 200) * 1) - 1e-12) monotone = false;
  }
  ok("pullRamp is monotone across the step", monotone);
  ok("pullRamp moves strictly inside the 1.2 s window (not a jump-cut)", mid !== null && mid > 0 && mid < 1);

  /* 4. the completion time in step seconds: start·DUR + 1.2 s (§5) */
  const completionS = (pull.SLAM_PULL_START_FRAC + spanFrac) * pull.SLAM_CLOSURE_DURATION_S;
  ok(
    `the snap completes at ${completionS.toFixed(2)} s == start ${(pull.SLAM_PULL_START_FRAC * pull.SLAM_CLOSURE_DURATION_S).toFixed(2)} s + 1.2 s`,
    Math.abs(completionS - (pull.SLAM_PULL_START_FRAC * pull.SLAM_CLOSURE_DURATION_S + 1.2)) < 1e-9
  );

  /* 5. the born-red guards: the two OLD mappings can never return —
     a "last 40% of the step" span (5.6 s) or a whole-step span (14 s)
     are both far outside §5's 1.2 s ± 0.15 s tolerance */
  ok(
    "a last-40%-of-step span (0.4 × DUR) can never pass as the §5 snap",
    Math.abs(0.4 * pull.SLAM_CLOSURE_DURATION_S - pull.SLAM_PULL_SPAN_S) > 0.15
  );
  ok(
    "a whole-step span (DUR) can never pass as the §5 snap",
    Math.abs(pull.SLAM_CLOSURE_DURATION_S - pull.SLAM_PULL_SPAN_S) > 0.15
  );
}

/* ---------- 6. BOTH compositions ride the shared window ---------- */
const desktop = readFileSync(join(ROOT, DESKTOP_TSX), "utf8");
const mobile = readFileSync(join(ROOT, MOBILE_TSX), "utf8");
ok("the desktop closure step pulls through pullRamp (the shared §5 window)", /pullRamp\(/.test(desktop));
ok("the phone closure step pulls through pullRamp (the shared §5 window)", /pullRamp\(/.test(mobile));
ok(
  "the desktop's old last-40% mapping is gone: (stepT - 0.6) / 0.4 no longer in the file",
  !/\(stepT\s*-\s*0\.6\)\s*\/\s*0\.4/.test(desktop)
);
ok(
  "the phone's old whole-step mapping is gone: smoothstep on the RAW step clock no longer in the file",
  !/=\s*t\s*\*\s*t\s*\*\s*\(\s*3\s*-\s*2\s*\*\s*t\s*\)/.test(mobile)
);

/* ---------- 7. hygiene: no drone in the new module ---------- */
if (existsSync(join(ROOT, PULL_TS))) {
  const src = readFileSync(join(ROOT, PULL_TS), "utf8");
  ok("hygiene: /drone/i → 0 matches in rb-slam-pull.ts", (src.match(/drone/gi) ?? []).length === 0);
}

process.exit(failures() === 0 ? 0 : 1);
