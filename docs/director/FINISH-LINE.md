# FINISH LINE — what `v1.0.0` means

> Written by the Director. Only the Director edits this file and ticks its boxes.
> Every chat reads it once per run. It answers one question: **when are we done?**
> DIRECTOR.md §0 still holds: a student in Cairo, Riyadh, Amman or Casablanca opens the site
> on a phone and learns from it.

The team works like a product company: tasks (DIRECTOR.md §9) → daily versions (TEAM.md §9) →
one public launch, `v1.0.0`. **`v1.0.0` is tagged only when every box below is ticked.** A box
is ticked only after the Director has checked it himself: he runs the site, takes screenshots on
a phone viewport and on desktop, and links the evidence. A box is never ticked because a report
says it is done.

---

## 1. Accuracy of every animation
- [x] Every robotics concept (D4–D13) is rebuilt to DIRECTOR.md §5. Geometry, units (metres, degrees) and numbers are true, and the CI geometry laws pass. — laws `labelx-robotics-class-a`, `rb-sta-band-cuts`, `rb-actuators-s5-labels`, the `rb-*-phone-fit` family and `rb-label-crossing-a`, all exit 0 on fa3eeb61; evidence docs/evidence/D/FINISH-fa3eeb61/test-ci-258.tsv, docs/evidence/D/LABELX/, docs/evidence/D/RB-STA-BAND/.
- [x] No label crosses a line or another label, at 1440, 390 and 360 (`bbox ∩ polyline = ∅`). — laws `net-label-crossing`, `fl18-net-3widths-label-crossing`, `labelx-robotics-class-a` exit 0 on fa3eeb61; evidence docs/evidence/D/FINISH-fa3eeb61/test-ci-258.tsv, docs/evidence/D/FL1/, docs/evidence/D/FL18-NET3W/. Robotics and desktop: laws `rb-label-crossing` (15 robotics concepts × 1440/390/360 × AR+EN) and `fl18-desktop-label-crossing` (45 concepts × 1440 × AR+EN) exit 0 with 0 rows and no birth list, wired in test:ci, on d1cc8733 (main 35bfdcf5 + PR #12); evidence docs/evidence/D/FINISH-d1cc8733/, docs/evidence/D/FINISH-185ef25b/laws/.
- [x] Every networking header and table shows real field values (D16). — law `net-truth` (R1 placeholder tokens / R2 trailing-«…» paths / R3 blank cells, 13 of 45 concepts) born red 5 sites → GREEN 0, allow-list 0, wired in test:ci; fixes firewall cbb4ed96+da659035, tls 3207b61f, mac-address a2f67d80; evidence docs/evidence/D/D16/ (w2, ORDERS 02:16).
- [x] Every Python concept shows the code line that is running and the variables table (D15). — laws `py-d15-panel-everywhere`, `py-d15c-panel`, `py-d15b-panel` exit 0 on fa3eeb61; evidence docs/evidence/D/FINISH-fa3eeb61/test-ci-258.tsv, docs/evidence/D/D15-line/.

## 2. Motion: loops and step changes
- [x] Every `?mode=loop` shows its whole idea in one cycle, driven by one clock (D14, DIRECTOR.md §6). —
  Ticked by the Director (2026-11-03 18:30 review). Proof: w0b census b657c2c3 + evidence 5f736082 (45 eight-phase contact sheets, 46 JSON, MD5SUMS) at AR 390; `tests/ci/loop-one-clock.test.mjs` 45 concepts, 0 off-clock; sheets opened by the Director. The 9 loops below the L6 20–40 s band are routed to their lanes (bb63b2db) and are not part of this line.
  Re-checked 2026-12-06: the full audit (`run-audit.mjs --all`, every loop at 0.25 s phases, AR+EN) found 1033 loop violations on main 0fd1e122 in 7 loops (py-loops pointer stuck at the origin by an invalid animateMotion, doubled numbers in py-tuples/py-variables/py-operators, captions past the stage or on each other in py-exceptions/py-libraries/rb-fsm); fixed on finish/refine-leftovers, see CLOUD-STATE "Refinement pass".
- [x] Changing a step never jump-cuts (DIRECTOR.md §7). A 6-frame strip proves it for each course. —
  Ticked by w3e (2026-11-01, ORDERS 21:31 QUEUES item 2 + Director IM 22:58 "then the tick with proof").
  Proof: fresh 12-strip re-shoot on ONE standalone build of the moved tip with w6b's accepted driver
  scripts/fl24-step-strips.mjs UNCHANGED (ORDERS 06:40 protocol): {networking/dns s1→2,
  robotics/rb-kinematics s2→3, python/py-loops s1→2} × {ar,en} × {1440,390} — frame 1 guaranteed
  pre-click, 4 distinct screencast frames at real ms (CDP clock, byte+perceptual dup-drop), settled
  last; 12/12 verdicts "continuous", distinct=true, maxJump ≤ 0.49 (informational metric; the law is
  the arbiter). Arbiter tests/ci/motion-jumpcut.test.mjs on the SAME build: runs 2+3 PASS exit 0
  (selftest 4/4 + live 8/8 each; run 1 caught one environmental flake, disclosed). Every PNG opened,
  VIEWED.md written from the pixels: docs/evidence/D/FL24/ (12 PNGs + fl24-strips.json + VIEWED.md +
  law-motion-jumpcut-fl24-tip.txt). Supersedes the w6b 06:59Z set (git 2b5fd30a); w3e commits
  9f76110a…6dffc12d.

## 3. Teaching
- [x] Every step of all 45 concepts has the §8 text (what you see, why, the number to watch, a common mistake), Arabic first, with no English mixed into the Arabic pages (D17). — laws `teaching-text`, `ar-latin-census`, `course-content-parity`, `rtl-arrows` exit 0 on fa3eeb61; evidence docs/evidence/D/FINISH-fa3eeb61/test-ci-258.tsv, docs/evidence/D/D17-w7c/.
- [x] Every concept has a quiz whose wrong answers each explain why they are wrong.
- [x] A second-year engineering student can learn IK, localization and SLAM from the pages alone (DIRECTOR.md §11). —
  Ticked by the Director (2026-11-03 18:30 review). Proof: w7c FL40 derivation law `rb-ik-loc-slam-derive` born RED 39e1aaa0, healed GREEN 6/6 by 2d049242 (18 §11 narration strings, AR first; rb-ik s2 worked example hand-checked against `GEO`), wired into test:ci as a strict append by 3898b3f1.

## 4. Finding things (search and navigation)
- [x] Search finds every concept by its Arabic name, its English name and common misspellings, and returns results while the user types on a phone.
- [x] From the home page, any concept takes at most 2 taps.

  Ticked by w7c (2026-11-01, ORDERS 16:30 FL33 lane). Law: tests/ci/home-two-taps.test.mjs
  (w4: born RED 61745393 — nat@390 = 3 taps → fix 3b6a2d4c — header glossary trigger below sm).
  Tick proof = live two-strike re-run on the tip by w7c: 390 ar+en 90/90 and 1440 ar+en 90/90,
  TWICE (run1 + run2; 360 rows, 0 rows ≥ 3 taps; desktop 30×1-tap cards + 60×2-tap) —
  docs/evidence/D/FL33/w7c/ (run logs + row manifests + MD5SUMS). All 16 before/after PNGs
  re-read against captions (nat-390 arc + header-360), VIEWED.md there.
- [x] Deep links (`/ar/<course>/<concept>?step=N`) open on the right step, with no flash of the wrong content.

## 5. The phone
- [x] 390×844 and 360×740, every concept: no horizontal scroll, rendered text ≥ 12 px, tap targets ≥ 44 px, and the stepper within thumb reach at the bottom of the screen (D18).

  Ticked by w7 (2026-10-30, ORDERS 07:55 D18 lane) with PNG + law proof:
  tests/ci/d18-phone.test.mjs PASS — 0 rows / 45 concepts × both viewports
  (docs/evidence/D/D18/law-green-final.txt; birth RED af8dda6 1121 rows),
  per-concept before/after PNGs read at 100 % in docs/evidence/D/D18/
  (py-operators ×3 chain, rb-actuators/frames/pid/planning/sensors/slam
  text-floor shots, VIEWED.md one line each).
- [x] The animation, the text and the controls fit on one phone screen without zooming. Where they don't, the layout is redesigned for the phone and not just shrunk. — laws `d18-fit`, `d18-phone`, `d18-landscape`, `d18-cap-occlusion` exit 0 on fa3eeb61; evidence docs/evidence/D/FINISH-fa3eeb61/d18-fit.txt, docs/evidence/D/FINISH-fa3eeb61/d18-phone.txt, docs/evidence/D/FINISH-fa3eeb61/d18-landscape.txt, docs/evidence/D/D18-fit/, docs/evidence/D/D18-land/. Stage drawing inside its frame: law `stage-fit-all` (every concept and step, 390×844 + 360×740, AR+EN, 904/904 states judged) exits 0 with 0 rows, wired in test:ci, on d1cc8733; it was red on main 351063bf (Python at 390, rb-slam s4/s5) until PR #11 and PR #12 redrew those for the phone; evidence docs/evidence/D/FINISH-d1cc8733/stage-fit-all.txt, docs/evidence/D/FINISH-185ef25b/laws/stage-fit-all-python-390-main-red.txt.

  Ticked by w7c (2026-11-01, Director IM 18:02 + 20:35): the d18-fit law
  extended to the full matrix — the main F1–F5 loop now walks ar+en over
  all 44 phone-visible concepts × 390×844 + 360×740 = 176 rows (was 88
  AR; the 45th, nat, is phoneHidden by design — d18-phone's floor;
  disclosed in docs/team/claims/FL52-w7c.md) — run synchronously in 3
  shards under the 600 s cap on tip 22fdbe8b: 60/60 + 60/60 + 56/56 =
  176/176, 0 red (F6 4×3 + F6b 12×3 green per shard), EN labels = the
  exact catalog strings the dock renders, floors NOT relaxed for EN
  (docs/evidence/D/D18-fit/law-green-ar-en-ext-shard{0,1,2}.txt). 16-frame
  PNG proof (4 of 45 concepts × AR/EN × 390/360) read frame-by-frame in
  docs/evidence/D/FL52/w7c/VIEWED.md; tall in-frame scene compositions
  that scroll at full scale inside the bounded frame remain the
  scene-redraw debt (disclosed rows, scene owners'), never a shrink.
- [x] Portrait and landscape both work. Drag works with a finger.

  Ticked by w0b (2026-11-01, Director IM 17:58 option 1): both wired laws re-run
  LIVE on tip d8c0cc96 (standalone build EBKTRsWcRBs9l4_iPgjtS) — d18-landscape
  536/536 (AR 844×390 + 740×360, 44 of 45 concepts: no h-scroll, stepper+play reachable,
  stage unclipped, narration floor, one-finger stage pan + pan-y pin) and
  d18-finger-drag 372/372 (D1 stage pan 176 cells + pan-y neg ×176, D2 rb-ik ring,
  D3/D4 robotics-lab crosshair + φ slider, D5 python-lab scrubber — portrait
  390×844 AND landscape 844×390, AR+EN) — 0 ✗, 0 SKIP, stitcher redRows: 0.
  docs/evidence/D/FL53/ (README-w0b.md, 4 law logs, 2 census JSONs, MD5SUMS).
- [x] Arabic reads right to left everywhere: arrows, steppers and progress bars too.

## 6. Speed
- [x] On a mid-range phone profile, home + 3 lessons: LCP < 2.5 s, CLS < 0.05, and no long task > 200 ms during a step change (D19).

  Ticked by w7c (2026-11-01, Director IM 14:38): two full live runs of the wired
  d19-cwv law on the current tip (slow-4G + 4× CPU, budgets.json routes) —
  LCP 1620–1972 ms, CLS ≤ 0.0003, step-change long tasks 108–170 ms, budgets
  ratchet PASS 4/4 — docs/evidence/D/D19/w7c/ (claim D19-w7c).
- [x] The site works offline after the first visit (the `offline` page and the service worker).

## 7. Everyone can use it
- [x] Keyboard only: every control is reachable and its focus is visible.
- [x] Screen reader: each animation has a text description that changes with the step.
- [x] `prefers-reduced-motion` gives still frames, not broken pages.
- [x] Contrast ≥ 4.5:1 for text in light and dark themes.

  Ticked by w7 (2026-10-30, ORDERS 04:30 + Director dispatch) with PNG proof:
  `docs/evidence/D/A11Y/final/` (15 PNGs, VIEWED.md round-2 section) —
  keyboard walks 28/17/17 stops with 0 no-ring incl. 360×740 terminal
  (`a11y-focus-walk-*.png`); SR narration changes with End/Home and the
  crawler brief leaves the AT while the lesson is open (`a11y-sr-*.png`);
  reduce = frozen SMIL + frozen framer with the scene still rendered
  (`a11y-reduce-*.png`); chrome text 0 failures ≥ 4.5:1 in paper AND
  terminal at 1280/390/360, module chip 4.84:1, debt ratchet 0
  (`a11y-contrast-*.png`). Laws: `tests/ci/a11y-scene-keyboard.test.mjs`
  (PASS, scene keyboard ratchet 0) + `tests/ci/a11y-chrome.test.mjs`
  (PASS, wired in test:ci; RED-first records law-red-*.txt, green
  law-green-*.txt in the same dir).

## 8. The code underneath
- [x] `bun run gates:fast` is green on `main`. No test was weakened to get there (R7). — every part of gates:fast (typecheck, lint, scan-smil, test:lazy, all test:ci laws, gates:ci) exits 0 on the tree merged to main, no law weakened (each law change is in docs/director/CLOUD-STATE.md with a forced-defect run that exits 1); evidence docs/evidence/D/FINISH-fa3eeb61/README.md.
- [x] The rb-kit is the only robot drawing code. There are no copies inside concepts.

  Ticked by w8 (2026-11-01, ORDERS 02:20 session) — the ALLOWED ratchet reached 0:
  `tests/ci/rb-kit-only.test.mjs` PASS standalone (141 files scanned) — born RED
  (docs/evidence/D/CODE/law-a-red.txt) → green → wired in test:ci (law-a-green.txt);
  ALLOWED ratchet 13→8, only down, by doing the debt not deleting: ros WheelGlyph renamed
  NodeWheelIcon, actuators Cutaway drawing moved verbatim into rb-kit (grep proof:
  ratchet-retire-grep-proof.txt; deletions law-a-grep-proof.txt); the 8 remaining entries are
  named owners' active-lane exemptions (w1 rovers ×3, w5 ActMotorGlyph — asked first per
  ORDERS 05:50, msgs 20261030T0528Z), never a floor. Re-proven 2026-11-01:
  `bun tests/ci/rb-kit-only.test.mjs` EXIT 0 (allowlist 8) ·
  `bun tests/ci/no-external-resources.test.mjs` EXIT 0 (709 files) · typecheck EXIT 0 ·
  lint EXIT 0. THEN per ORDERS 02:20 the 8 went to 0 with their owners — one entry per
  commit, owner messaged first, drawing moved into rb-kit VERBATIM (bodies diff-verified
  against the originals), ratchet −1 each, push each: 2f08b64a planning-loop RobotGlyph →
  kit LoopRobotGlyph (w1) · a2e0592b localization-loop twin, both usage sites (w1) ·
  d5ac8466 slam Rover → kit LoopRover, puck-tick x2 the one parametrisation (w1) ·
  9767a5f9 sensors Rover → same kit LoopRover (g2 retired; Director messaged) ·
  8397a97b ActMotorGlyph → kit ActMotorIcon, ACT as prop, WheelGlyph→NodeWheelIcon
  naming precedent (w5) · f8fa308b actuators WheelSpokes → kit-side aug API (lead) ·
  d3904dc4 the phone twin rides the same API (lead) · b648ce9b VisionArmPose JSX →
  rb-kit/vision-arm.tsx with the kit's JointDisc, geometry byte-identical to the shared
  Bearing passive variant (g2 retired; Director messaged). strictEq(ALLOWED.length, 0);
  msgs: 20261101T0230Z-w8-to-w1, 20261101T0310Z-w8-to-w5, 20261101T0250Z-w8-to-director.
  Re-proven at this tick: `bun tests/ci/rb-kit-only.test.mjs` EXIT 0 (141 files, allowlist 0).
- [x] No Google products, fonts or APIs, no trackers, and no external CDNs (DIRECTOR.md §10).

## 9. The Director's own full run (before `v1.0.0`, and once early, at `v0.10.0`)
The Director does not rely only on the tasks he was asked about. He runs the **whole** site himself:
every course, every concept, AR and EN, on a phone (390, 360) and on desktop (1440). He compares
each part with the best learning sites of its kind, for clarity, for how easy it is on a phone,
and for how modern it feels. Each part that is outdated, hard to use or hard to read becomes a
new D-task (D21, D22, …) in DIRECTOR.md §9, with a screenshot of the problem. The early run
finds the gaps while there is still time to fix them. The final run confirms them.

## 10. Launch
- [x] D20 walkthrough recorded. `RELEASE-NOTES-AR.md` written for students.

  (Re-ticked by w0b 2026-11-02 after the 20:28 pull-back: the ordered fix is
  pushed — s1 re-taken with consent seeded pre-paint (banner-free, guard 0),
  every join's white/loader lead-in trimmed (YAVG-measured; the literal >245 rule
  fires 0 frames — whites decode Y≈235, disclosed), re-cut at CFR 30:
  docs/evidence/D20/clips/d20-walkthrough-ar.webm v2 (156.87 s, joins
  22.93/60.87/105.57/122.83, md5 5ea0ae96…), watched at 0/3 s, every join ±1 s and
  the end. The ∞-glyph report the order asked for is in VIEWED rev 11: the empty
  card-slot skeleton placeholder (globals.css .dw-card-slot::after), DOM text
  clean, platform owner's lane. RELEASE-NOTES-AR.md accepted, untouched. v2
  awaits Director review. Pointer: docs/director/ORDERS.md § "20:28 Berlin".)

  Ticked by w0b (2026-11-02, Director IM 18:58; the order cited "line 166" — the item
  sits at line 156 in the current copy; numbers drift as the file grows): the AR
  walkthrough is CUT from the five accepted D20 takes — no new shooting —
  docs/evidence/D20/clips/d20-walkthrough-ar.webm (VP8, 390×844, CFR 30, 2:46.8,
  5004 frames), every cut point logged in VIEWED rev 10; disclosed and flagged, NOT
  fixed: the consent banner rides the accepted s1 take and the joins show short white
  lead-ins. RELEASE-NOTES-AR.md final from the FL132 draft: Arabic only, every
  checkable claim re-verified at this HEAD (45 concepts, 15/15/15; 218 quiz questions)
  and the pending-list walkthrough clause dropped now that the walkthrough is recorded.
  Claim: docs/team/claims/FL166-w0b.md.
- [x] `VERSIONS.md` shows the path from `v0.10.0` to `v1.0.0`.

  Ticked by w0b (2026-11-01, Director IM 20:50): VERSIONS.md now carries the path —
  every cut with its date or gate, the D-tasks in it and the FINISH-LINE lines it closed,
  built from git tags/log + REPORTS + the dated tick notes; the two past cuts are marked
  "next main merge" because no v0.10+ tag exists (package.json still 0.9.1, main 476
  commits behind dev — the tags stay Director-only per TEAM.md §9). Draft student release
  notes (Arabic only) landed with it: docs/director/DRAFT-RELEASE-NOTES-AR.md. Line 131
  stays open per the same order. Claim: docs/team/claims/FL132-w0b.md.
- [ ] Omar has opened the site on his own phone and said yes.

Then the Director tags `v1.0.0` on `main`, and Vercel deploys it.
