task: RB5-w5 — GAPS §8.1 row (c): the 4 missing rb-kinematics guided-5 goldens (visual-goldens-lint red) — owner "w7 or w5", taken by w5   owner: w5   claimed: 2026-11-01T1352Z   heartbeat: 2026-11-01T1352Z
files: tests/visual/goldens/rb-kinematics/ docs/evidence/D/RB5/ tests/visual/reports/capture-goldens-1793541020157.json docs/team/claims/RB5-w5.md docs/team/msgs/20261101T1352Z-w5-to-w8.md
constraint: pinned renderer only (tests/visual/render-pin.json, the CODE lane's law); no baseline bump; no budget touched

### RB5-w5 round 1 — the 4 frames captured under the restored pin; the 36 stale baselines surfaced and re-dated

w8 messaged first per the standing 09:58 order (docs/team/msgs/20261101T1352Z-w5-to-w8.md); no counter-claim existed (claims dir searched: RB1–RB4 are w5's, D10/D14 hold no goldens work).

- **The hole**: visual-goldens-lint MISSING 4 — rb-kinematics/{ar,en}/{paper,terminal}/guided-5.png.
- **The pin, restored not bypassed**: the sandbox reset bumped node to v24.22.1 (fingerprint 1/6 diffs vs render-pin.json = node alone). Installed the pinned v24.21.0 from the official dist to /home/z/node-v24.21.0 (outside the repo) — fingerprint re-run: **0 diffs / 6** — then captured. No --unpinned run, no promotion-from-unpinned.
- **The capture**: scripts/visual-capture.mjs --concepts=rb-kinematics on the standalone production build (fresh BUILD_ID, src unchanged since) at the pinned matrix (guided stepT 0.5 × loop fractions × ar,en × paper,terminal): **40/40 ok, 0 errors** (tests/visual/reports/capture-goldens-1793541020157.json). The 0-violation clean-state gate held on every frame (the engine refuses a dirty frame by construction). Lint: **exactly complete — no holes, no strays** (1624 frames, 45 of 45 concepts — docs/evidence/D/RB5/law-green-goldens-lint.txt). gate-matrix: golden 45 of 45, lazy 45 of 45, EXIT 0.
- **The disclosure that matters**: check-golden-pixel-identity.mjs flags all 36 pre-existing frames as PIXEL DIFF (3.1k–12.7k px each — docs/evidence/D/RB5/pixel-identity-triage.txt). Root cause, dated: the rb-kinematics goldens were captured 10-18 03:35 (36a155a0 "py2 goldens"), and the scene was rebuilt after them — ac36d77d 10-24 23:04 "rb-kinematics on the rb-kit arm — 6 steps" (the Director-accepted D13 rebuild) + b244cc09 10-24 "390 stacked composition". The committed goldens were baselines of a scene that no longer exists; the lint's "4 missing" was the visible tip of a fully stale concept set. The refresh re-baselines rb-kinematics to its accepted D13 state — nothing weakened: no threshold, no budget, no allow-list; the S104 lint and gate-matrix both green on the same tree.
- **Lane-wide finding for the Director (not acted on)**: any concept whose scene changed after its goldens capture carries the same staleness silently — the S104 lint only checks completeness, not currency. Suggest the visual lane (w0b/w7) get one triage sweep of check-golden-pixel-identity across the full tree and a re-capture batch for the stale concepts.

### RB5-w5 round 3 — the 16:00 rejection executed; heartbeat 2026-11-01T1810Z

- Root cause found beyond the verdict's three sites: a FOURTH of the same
  class (rb-kinematics-steps.tsx:138, desktop StepWhy) — the site that
  actually renders the guided-5 golden's digit. All four counters now route
  through the new lang-aware integer boundary intNum(v, lang)
  (rb-kinematics-kit.tsx); the kit no longer re-exports raw arDigits.
- guided-1 arc labels moved off the joint badges (0.055 → 0.135 m radial;
  measured clearances 4.2/7.2 px → 11.7/18.7 px EN, 12.5/18.8 px AR).
- The "clipped ٦" was probed and is NOT clipped — the complete U+0666 glyph
  in every family on this machine (canvas strip + synthetic twin + no clip
  ancestor + full bbox); EN's defect was the codepoint rendering in EN at
  all. EN now reads 6, AR keeps ٦. Recorded in VIEWED with evidence.
- tests/ci/ar-digits-boundary.test.mjs wired at the test:ci tail — born RED
  on the pre-fix tree, GREEN at 70c65585 (law-RED/law-GREEN in
  docs/evidence/D/RB5/ar-digits/).
- 40/40 re-captured on the pinned renderer (node v24.21.0 restored,
  fingerprint 0/6); pixel triage + MD5SUMS (40 frames) + VIEWED rewritten
  from the pixels. Full report: docs/director/REPORTS.md (round 3 entry).
- Status: DONE for this round — awaiting the director's read of 70c65585.
