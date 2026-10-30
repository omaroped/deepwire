# VIEWED — A11Y evidence (w7, 2026-10-30)

Director 02:40 follow-up landed: the law now walks the phone at 360×740 in BOTH themes
(a11y-focus-walk-360.png + a11y-focus-walk-360-terminal.png — 13 stops, 0 no-ring in each),
adds the 360 SR step-change check and a 360 contrast page (paper+terminal). See
law-green-chrome.txt (full PASS output of the extended law).

One line per PNG (L10). Provenance: both sets captured by `tests/ci/a11y-chrome.test.mjs`
itself (its mkdtemp shot dir, chromium headless 151) against the standalone production build.
**before/** = dev @ `dc7c6807` (RED state). **after/** = the w7 fix build (GREEN state).
Viewports 1280×900 and 390×720. Every PNG ≤ 1280 px wide (R14.4/R5.6).

## before/ (RED — the defects the law caught on unmodified dev)
- a11y-contrast--ar-networking-ip-address-1280.png — concept overlay, TERMINAL theme: the terms bar renders WHITE in dark mode, its notice text nearly invisible (1.23:1 — the `--surface` fallback bug); coral tutor FAB + play areas; the الشبكات badge (declared debt, 4.43:1).
- a11y-contrast--ar-1280.png / a11y-contrast--ar-390.png / a11y-contrast--en-1280.png — home in both themes + EN mirror: keyboard walk and contrast sampling surfaces (header, hero, journey, footer, terms bar).
- a11y-focus-walk-1280.png / a11y-focus-walk-390.png — home /ar after the 30-stop Tab walk: every stop already showed a visible ring on dev (this section of the law is protective), ring color was coral ≈2.8:1 on paper.
- a11y-reduce-guided.png — py-functions step 4 WITH prefers-reduced-motion on dev: the framer missing-argument pulse + entrance WAAPI still run (4 running animations; opacity oscillates — not still frames).
- a11y-reduce-loop.png — ip-address ?mode=loop with reduce on dev: SMIL already frozen (PauseProvider), protective.
- a11y-sr--ar-networking-ip-address-1280.png / a11y-sr--en-python-py-functions-1280.png / a11y-sr--ar-python-py-functions-390.png — guided overlay at step 1; the narration live region existed and changed with End/Home on dev (protective); loop mode had NO live region (RED, fixed).

## after/ (GREEN — same test, same viewports, after the w7 fixes)
- a11y-contrast--ar-networking-ip-address-1280.png — same overlay, terminal theme: terms bar now the themed card surface with readable ink; accept button on --cta-bg; chrome text sampler reports 0 undeclared failures in paper AND terminal.
- a11y-contrast--ar-1280.png / a11y-contrast--ar-390.png / a11y-contrast--en-1280.png — home both themes + EN: all chrome text ≥ 4.5:1 (large ≥ 3:1); the only sub-4.5 text left is the declared module-badge debt (ratchet 2, hotspot msg sent).
- a11y-focus-walk-1280.png / a11y-focus-walk-390.png — the visible-focus law stays green with the stronger --accent-deep ring (28 stops @1280, 12 @390, 0 no-ring).
- a11y-reduce-guided.png — py-functions step 4 with reduce AFTER MotionGlobalConfig.skipAnimations: still frame (23 static sub-1 opacity values), zero running CSS/WAAPI animations, and the scene still renders (53 visible shapes — "still frames, not broken pages").
- a11y-reduce-loop.png — loop mode with reduce: SMIL frozen (1 clock), zero running animations; the non-reduced control run proves the clock really advances.
- a11y-sr-*.png — guided narration live region announces and changes with End/Home at 1280 AR, 1280 EN, 390 AR; loop mode now exposes its description as a polite live region.

## Law status
- `bun tests/ci/a11y-scene-keyboard.test.mjs` — RED on dev @ dc7c6807 (law-red-source.txt: 5 keyboard-dead sites), PASS after fixes (2 declared w1 debt sites, ratchet-locked).
- `bun tests/ci/a11y-chrome.test.mjs` — RED on dev (law-red-chrome.txt: loop live region missing; framer runs under reduce — 4 running animations; terms bar 1.23:1 in terminal ×3 pages; quiz submit 3.12:1), PASS after fixes (0 undeclared failures, ratchet 2/2).
- Both wired at the END of `test:ci` (additive; every pre-existing entry unchanged — no gate weakened). prims-snapshot's stage-root assertion updated img→group with the same name-flow law (aria-label unchanged).

## Found on the way (not w7's lane, reported)
- The push-time battery on merged dev exposed an UNRELATED crash: `/ar/<course>/<concept>?step≥2` throws a client TypeError (usePlayer progress memo loops the still-empty memoSteps after w8's NAV deep-link seed; SSR is 200 — the global-error page replaces the app). Repro + one-line fix filed in msgs/20261030T0107Z-w7-to-w8.md (w8's file; a11y did not touch it). The a11y law navigates keyboard-only (End + the Previous-step button) and does not depend on the broken door.

---

# ROUND 2 — final/ (2026-10-30 ~08:1xZ, Director 04:30 + ORDERS top)

Provenance: captured by `tests/ci/a11y-chrome.test.mjs` itself (mkdtemp shot
dir, chromium headless shell 151) against the standalone production build of
the post-fix tree (SR double-read fix + badge accent #3a76a9; commits
0c38efb + 7662bde). Full law PASS with 0 undeclared AND 0 declared contrast
failures (law-green-badge.txt). Viewports 1280×900, 390×740, 360×740;
paper + terminal. Every PNG ≤ 1280 px wide.

## final/
- a11y-focus-walk-1280.png — home /ar, paper, after the 28-stop keyboard Tab walk: every stop shows the visible ring; theme + language toggles and a concept CTA all reached keyboard-only.
- a11y-focus-walk-390.png — same walk at 390×740: 17 stops, 0 without a visible ring.
- a11y-focus-walk-360.png — the Director-02:40 phone law at 360×740 paper: 17 stops, ring on every one.
- a11y-focus-walk-360-terminal.png — 360×740 TERMINAL theme: the walk holds on dark chrome (17 stops, 0 no-ring) — the phone+theme pair the §7 finish needed.
- a11y-sr--en-python-py-functions-1280.png — guided overlay EN @1280: narration live region non-empty, CHANGES with End, returns with Home; the crawler brief is out of the accessibility tree while the lesson dialog is open (new SR double-read gate) and the anti-vacuous check proved the gate can fail (deleting the rule re-exposes the brief).
- a11y-sr--ar-networking-ip-address-1280.png — same gates on the ip-address concept (AR @1280), the page whose overlay also carries the module chip.
- a11y-sr--ar-python-py-functions-390.png — SR step-change + brief-hidden gates at 390×740.
- a11y-sr--ar-python-py-functions-360.png — same at 360×740 (phone law).
- a11y-reduce-loop.png — prefers-reduced-motion on ip-address ?mode=loop: every SMIL clock frozen, 0 running CSS animations; the non-reduced control run in the same session proved the clocks really advance (gate not vacuous).
- a11y-reduce-guided.png — py-functions step 4 (reached KEYBOARD-ONLY via End + Previous-step) under reduce: still frame (23 static sub-1 opacity values), zero running animations, and the scene still renders (53 visible shapes) — still frames, not broken pages.
- a11y-contrast--ar-1280.png / a11y-contrast--en-1280.png — home chrome text sampler: 0 failures below 4.5:1 (large 3:1) in paper AND terminal.
- a11y-contrast--ar-390.png / a11y-contrast--ar-360.png — the same sampler at 390 and 360 in both themes: 0 failures (phone+theme finish).
- a11y-contrast--ar-networking-ip-address-1280.png — the overlay in terminal theme: the الشبكات module chip now 4.84:1 (accent #3a76a9, was 4.45:1) — the declared debt is closed at the source, chrome DEBT ratchet 2 → 0.

## Round 2 law status
- a11y-scene-keyboard: PASS, debt ratchet 0 (both round-1 debts verified closed by their owners: w1 48cae3 steppers, w3 89be046 loop labels).
- a11y-chrome: PASS incl. the new SR double-read gate (RED first on real dev @ cf6225f: law-red-dev-double-read.txt; mechanism proof law-red-rule-removed.txt; green: law-green-final.txt then law-green-badge.txt with the badge debt closed).
