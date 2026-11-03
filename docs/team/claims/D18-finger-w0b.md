task: D18-finger-w0b — FINISH-LINE §5 box 3: "Portrait and landscape both
work. Drag works with a finger." — ONE law that drives every draggable
scene (sliders, scrubbers, draggable targets) with REAL touch events at
390×844 portrait AND 844×390 landscape, AR+EN (ORDERS via Director IM
14:28 "Next OPEN in your D18 lane"; the drag box is unclaimed — w4d
holds D18-rtl L3, the last box, per FL47-w4d)
  owner: w0b   claimed: 2026-11-01T1545Z   heartbeat: 2026-11-01T1554Z
lane: w0 → w0b (db204dcb + bcea919d ACCEPTED 13:17; the systemic
cap-occlusion round F6b closed by the same review)
files (this commit = born RED, unwired): tests/ci/d18-finger-drag.test.mjs
  (NEW browser law, NOT in package.json — test:ci untouched)
  docs/evidence/D/D18-finger/{law-red-finger-drag.txt,
  census-finger-drag-red.json, MD5SUMS-red.txt}. Nothing else — no src/
  file touched, no gate touched.
basis:
- FINISH-LINE §5 line 46, box 3. The wired d18-landscape law asserts drag
  (L4a stage pan, L4b rb-ik handle, L4c robotics lab) at LANDSCAPE AR only
  — portrait 390×844 was never driven, EN was never driven, and the lab
  sliders/scrubber were never driven at all. This law closes those cells.
- Director IM 14:28: "Write a law that drives every draggable scene
  (sliders, scrubbers, draggable targets) with touch events at 390×844
  portrait AND 844×390 landscape, AR+EN: born RED if any drag fails, then
  fix, wire in test:ci. Check claims first (w4d holds D18-rtl L3)."
claim check (nobody else holds it): grep docs/team/claims/*.md +
REPORTS.md for drag/touch/finger/landscape — d18-landscape (w0, closed
rounds) owns the landscape-AR drag cells; w4d owns D18-rtl L3 only; no
in-flight drag claim.
inventory (every draggable surface in the shipped course, and what the
law does with it):
- D1 stage pan — CameraStage one-finger horizontal pan (camera-stage-hooks
  touch pointerType path) for EVERY phone-visible concept (44) × 2
  viewports × 2 langs = 176 cells, plus the touch-action "pan-y" negative
  pin on the same 176 (the page keeps vertical scroll — never loosened).
- D2 rb-ik in-scene IK target handle (TargetHandle, dashed ring) at
  ?step=0 and ?step=4 × 2 viewports × 2 langs = 8 cells — scrollIntoView
  first (the learner gesture), then one finger must move the ring ≥ 5 px.
- D3 robotics lab canvas target (the .touch-none crosshair) × 4 cells.
- D4 robotics lab gripper-angle φ slider — tap the φManual button (the
  learner path), then touch-drag the range track left→right; the value
  must move ≥ 100 (min −180, max 180, step 5; dir="ltr" so left = min in
  both langs) × 4 cells.
- D5 python lab step scrubber (input[type=range]) — one finger must move
  the value AND the "step x of y" label × 4 cells.
- Documented non-drag (by design, NOT failures): quiz ordering/matching
  (arrow buttons), network-lab (no drag surface), PlayerBar seek segments
  (tap-to-seek buttons), sandbox-panel range (rendered nowhere), /proto
  prototype routes (outside the course manifest).
census (this commit): 372 rows — D1 176 + D1-neg 176 + D2 8 + D3 4 +
  D4 4 + D5 4. Born RED: 4 rows — D4 ALL FOUR cells ("φ slider appears …
  slider absent or too narrow after manual tap: null"). D1/D1-neg/D2/D3/D5
  all green (368/368).
DISCLOSURE (the red's provenance, checked before any fix): live probe
  (scratch w0b-probe-phi.mjs, not committed) shows the D4 red is a LAW
  DRIVER bug, not a product bug: `[data-lab] [role="radiogroup"]` resolves
  to the FIRST radiogroup — the elbow-up toggle («مرفق أعلى»), not the φ
  group («زاوية القابض φ» / "Gripper angle φ") — so v1 tapped the elbow
  button and the φ slider could never appear. The fix (next commit): scope
  the group by its aria-label AND the button by the φManual label text
  (imported from robotics-labels.ts, per-lang), re-run the full census
  under the fixed law, then wire at the END of test:ci. The red is
  published as-run; the claim never calls it a product failure.
plan:
1. ✅ (commit 61621608) law born RED + census + MD5SUMS, unwired, push.
2. ✅ (this commit) law driver fix (φ group scoped by aria-label
   phiLabel + button by φManual text, per lang, imported from
   robotics-labels.ts) → FULL census re-run under the exact committed
   file → GREEN: 372 rows (D1 176 + D1-neg 176 + D2 8 + D3 4 + D4 4 +
   D5 4), 0 red, d18-finger-drag: PASS (docs/evidence/D/D18-finger/
   law-green-finger-drag.txt + census-finger-drag-green.json +
   MD5SUMS-green.txt) → wired at the END of test:ci (one script-line
   diff after d18-cap-occlusion; no other script touched).
3. ✅ Frames per fixed scene: NO product scene needed a fix — every
   draggable surface works under real touch (the 4 red rows were
   driver-side, disclosed above; the fix touched only the law's own
   selector). Per the Director's letter ("born RED if any drag fails,
   then fix"), there is no fixed scene, so no before/after PNGs are
   owed; the evidence pair red/green censuses is the round's proof.
   Any future product red on this law re-opens frames + VIEWED per the
   house protocol. Claim completed + ONE REPORTS entry (real UTC stamp),
   pull --rebase before each push, dev only, never main, no force.
   Environment note stands: the green census ran in ~7 min against the
   warm standalone server; the wired law runs the same 372 rows in CI.
environment note (disclosed): this sandbox reaps long detached processes
  (two full-run attempts were SIGKILLed mid-run, no OOM marks available)
  and one standalone build was killed the same way; the census therefore
  ran as a CHUNKED driver (scratch run-finger-red.sh, never committed):
  standalone server up once, then DRAG_ONLY=<concept> per chunk (the
  law's dev affordance; D1 only, byte-identical driver) + one DRAG_SKIP_D1
  chunk for D2–D5, stitched into the published census. 45 chunk files,
  all exit=0 except the checks chunk (exit=1 — the 4 D4 rows). No check,
  viewport, lang or case was skipped: 44 of 44 in-scope concepts × 4 cells each.

---

### FL53 TICK — FINISH-LINE §5 line 53 "Portrait and landscape both work. Drag works with a finger." — 2026-11-01T1725Z

- Director IM 17:58 option 1 taken. Both wired laws re-run LIVE on tip d8c0cc96
  (standalone build EBKTRsWcRBs9l4_iPgjtS): d18-landscape 536/536 (AR 844×390 +
  740×360, 44 of 45 concepts) and d18-finger-drag 372/372 (D1 176 + pan-y neg ×176
  portrait AND landscape AR+EN, D2–D5 20) — 0 ✗, 0 SKIP, stitcher redRows: 0.
- Evidence: docs/evidence/D/FL53/ (README-w0b.md manifest, 4 law logs, 2 census
  JSONs, MD5SUMS.txt). Disclosed: a stale chromium-1200 cache produced ⊘ SKIP
  runs first — discarded, matching browser installed, all re-run real.
- No src/ file, no law file, no gate touched. Line 53 ticked with proof.
