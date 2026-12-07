# Agent lessons — mistakes and the correction that stopped them

A feedback loop for agents working on this repo. Read it before starting; add a
row whenever a mistake costs a rerun. Each entry: what went wrong, how it was
caught, the rule that now prevents it.

## Running laws and long jobs

1. **Editing `src/` while a sweep runs in the same worktree.** The law helper
   rebuilds when `src/` is newer than `.next/BUILD_ID`, so browser laws failed in
   2–4 s. *Rule:* sweeps run in a worktree nobody edits; fixes go in another one.
2. **Two laws rebuilding at once.** Parallel laws in one worktree collide on
   `.next/lock` and fail in 2–3 s. *Rule:* a fast failure (< 5 s) of a browser law
   is a harness artefact until a serial rerun says otherwise; one worktree per
   parallel slice.
3. **Detached jobs died with the container.** `nohup`/`setsid` processes are not
   tracked by the session; the container restarted and killed them twice, and I
   reported them as running. *Rule:* run long work as session-tracked background
   tasks under the 2-hour cap (split `test:ci` into slices), and check the log is
   still growing before saying a job is alive.
4. **Status from memory.** I said "six laws never ran" when all 27 had results.
   *Rule:* count from the results file before stating a number.
5. **A fixed port in a law.** `rb-actuators-s5-labels` read a hard-coded
   `127.0.0.1:4311` and passed only when another process listened there.
   *Rule:* every browser law starts its own server through
   `tests/ci/standalone-server.mjs` unless `AUDIT_BASE_URL` is set.
6. **Wrong port for a baseline.** I booted main on :3101 while `prod-smoke`
   always uses :3100, then read its crash as a result. *Rule:* read the script's
   port before booting a server for it.

## Fixing geometry

7. **Raising text without growing its box.** Text-floor fixes (34 → 38 u) left the
   rb-see-think-act plate and the rb-planning A/B circles too small, which broke
   `rb-sta-band-cuts` and `labelx-robotics-class-a` later. *Rule:* when a size
   goes up, grow its container in the same commit and run the air/crossing laws
   for that scene before pushing.

## Content and laws

8. **Asking for the wrong digit system.** I had Arabic-Indic digits converted to
   Western digits; R6 and `ar-digits-boundary` pin Arabic-Indic for Arabic.
   *Rule:* check LAWS.md and the pinning law before changing a content
   convention; fix the scanner, not the content.
9. **Hand-typed counts in docs.** `docs-lint` forbids a typed number before "concepts" and similar
   numbers. *Rule:* write "every lesson" or link `docs/STATUS.generated.md`; run
   `node scripts/docs-lint.mjs` before committing docs.
10. **Citing laws that are not in `test:ci`.** Two FINISH-LINE ticks named laws
    outside the chain. *Rule:* cite only laws present in the results table of the
    run being quoted.
11. **Stale generated docs.** Adding a motion idea without committing the
    regenerated `docs/motion-map/*` made `gates:ci` fail on `git diff`.
    *Rule:* after any content/registry change, run `gates:ci` (it regenerates)
    and commit what it writes.
12. **`*.log` is git-ignored.** Evidence logs silently did not commit.
    *Rule:* evidence text goes in `.txt`; check `git status` lists every file.

## Timing flakes

13. **Fixed sleeps before a check.** `fl88`, `rtl-arrows` and `prod-smoke` waited a
    fixed time and then looked once, so slow hydration read as a failure.
    *Rule:* wait for the element the check needs (with a timeout that still
    reports red), never a bare `waitForTimeout`.

## CI

14. **Assuming GitHub Actions runs.** Since 2026-11-09 every Actions job on this
    repo ends in seconds with no runner and no log (account-level, not code).
    *Rule:* check a job's steps/runner before debugging a red run; when Actions
    cannot start, run the workflow's commands locally on the same commit and say
    so plainly.
15. **A shell timeout is not a red.** A forced-defect run ended with exit 124 because
    every route waited out its 15 s readiness timeout and the whole run passed my
    30-minute `timeout`. *Rule:* size the outer timeout for the defect case
    (routes × per-route wait), and count only exit 1 from the law as proof.
16. **Flaky test, real bug.** A smoke check failed 2 of 3 runs; a key-press probe
    (0,1,0) showed the first Ctrl+K after an overlay closes is lost, on main too.
    *Rule:* before "fixing" a flake with waits, probe the user action repeatedly
    and compare with main; a wait must not hide a product bug.
17. **Reverting on an environmental red.** The standing rule is "main red after a
    merge: revert at once". When main was already red the same way before the
    merge (no runner, no log), a revert cannot make it green. *Rule:* compare the
    red with main's previous run first; revert only a red the merge caused.

## Phone sweep

18. **Ternaries in scene JSX hide geometry from the static law.** `scene-overlap`
    reads coordinates from the JSX text; a per-locale ternary attribute or a
    both-branch JSX conditional made it red (it could not resolve the box).
    *Rule:* split per-locale layouts into separate components (as the `-ar` step
    files do) or keep one literal value.
19. **Python captions lose words without an ellipsis.** The phone hint helpers
    cut the wrapped lines with `slice(0, 2)`, so five long captions dropped their
    last words and no law noticed. *Rule:* after changing a caption, check that
    every word of it is in the rendered stage text at 390 in both languages.
20. **Using `nohup` for the law chain.** Lesson 3 already says detached jobs die
    with the container; I started one anyway and had to stop it by PID and resume
    from the next law. *Rule:* run the chain as a session-tracked background task
    with a resumable start index.
21. **Moving a label or shortening a caption without the laws that pin it.**
    py-loops s2's label moved off the beads onto the DWG plate band
    (py-stage-overflow), and a shortened py-libraries caption dropped a word that
    py-d15c-panel pins; both surfaced only in the last full test:ci pass.
    *Rule:* before committing a text or position edit, `grep -rln <concept>
    tests/ci` and run every law that names the concept, not only the phone-fit one.

## Environment

22. **LFS filter noise and stash.** The image's git LFS filter (`--skip`) shows the
    committed raw PNGs under `tests/visual/sheets` as modified, so `gates:ci`
    failed on its `git diff --exit-code` step and a `git stash` swallowed them.
    *Rule:* in a fresh container run `git config filter.lfs.clean cat; git config
    filter.lfs.smudge cat; git config filter.lfs.process ""; git config
    filter.lfs.required false; git checkout -- tests/visual/sheets` (local config
    only), and never `git stash` the whole tree.
23. **Symlinked node_modules in a law worktree.** Turbopack refuses a
    `node_modules` symlink that points outside the worktree, so every law that
    rebuilt failed in 3 s. *Rule:* copy node_modules (`cp -a`) into each slice
    worktree.

## Phone checks

24. **Testing phones only at 390×844 / 360×740.** Every phone sweep used full
    screen heights, but iPhone Safari with its toolbar shows ≈ 664 px (SE 667),
    where the one-screen row cut more than half of every slide. A device-profile
    test (Playwright `devices["iPhone 13"]`) found it. *Rule:* a phone layout
    check also opens 390×664 and 375×667 (tests/ci/short-phone-stage.test.mjs).

## Measuring performance

25. **A stale server on the measuring port.** A standalone server from an earlier
    build still held :3100, the new one died with EADDRINUSE, and the page I
    measured asked the old server for the new CSS hash (500), so it painted
    unstyled and "FCP 612 ms" looked like a win. *Rule:* before a vitals run,
    `pkill -f standalone/server.js`, start one server, and check the page's CSS
    URL answers 200 before trusting a number.
26. **Font weight "fall-through" assumed.** A 400-only family placed first in
    --font-sans was expected to hand bold text to the next family; CSS picks the
    first family that exists and synthesizes bold inside it. *Rule:* check a
    font change with real advance widths (400 vs 700 must differ) —
    tests/ci/font-first-load.test.mjs does this.
