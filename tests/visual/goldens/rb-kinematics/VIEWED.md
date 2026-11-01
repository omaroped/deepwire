# VIEWED — rb-kinematics goldens (RB5-w5, ORDERS 16:00 round 3)

## Why a third round

The 16:00 verdict (a65b48b3) REJECTED d5ab36b4: the EN goldens rendered
Arabic-Indic digits — the guided-1 DOF counter read **٣** and guided-5
showed **٦** — while this file claimed the frames read "digit-for-digit"
with their captions. That claim was false for EN: three DOF-counter call
sites invoked `arDigits()` with NO lang argument, and `units.arDigits`
DEFAULTS to `"ar"`, so EN renders went through the Arabic mapping. The
kit's own boundary (`rb-kinematics-kit.tsx` deg/fmtNum, the
`lang === "ar" ? arDigits(s) : s` shape) was always correct; the counters
reached past it.

The fix this round: all counter sites now route through the new lang-aware
integer boundary **`intNum(v, lang)`** (rb-kinematics-kit.tsx) — four
sites, not the three the verdict named:

- `rb-kinematics-scene-steps.tsx:69` (desktop StepDof — the guided-1 counter)
- `rb-kinematics-steps.tsx:138` (desktop StepWhy — **the guided-5 golden's
  own counter**, the fourth site, same defect class; the verdict's
  "guided-5 a clipped ٦" renders from HERE, not from mobile-steps)
- `rb-kinematics-mobile-steps.tsx:92` / `:371` (phone MStepDof / MStepWhy)

plus the second ordered fix: **guided-1's arc value labels moved off the
joint badges** (radial offset 0.055 → 0.135 m; measured corner clearance
to the r-14 badge discs went 4.2 / 7.2 px → 11.7 / 18.7 px on EN,
12.5 / 18.8 px on AR — probe-read from the live DOM, both langs).

And the third: the **ar-digits-boundary law** (`tests/ci/ar-digits-boundary.test.mjs`,
wired at the tail of `test:ci`) — born RED on the pre-fix tree
(`docs/evidence/D/RB5/ar-digits/law-RED.txt`: the four unguarded sites +
the missing intNum), GREEN on the fixed tree (`law-GREEN.txt`). L1 renders
the kit's formatters over a value matrix in BOTH langs and fails on any
U+0660–U+0669 in an EN render; L2 scans every `arDigits(` call site under
src/ for a lang guard; L3 pins the per-lang contract of the units
primitive itself.

## The "clipped ٦" finding (recorded honestly)

The verdict read guided-5's digit as "a clipped ٦". Probed from the pixels
and the live DOM before fixing: it is **not clipped** — it is the COMPLETE
U+0666 glyph as IBM Plex Sans Arabic (and every fallback family on this
machine: plexSans, plexArabicBody, jetbrainsMono, sans-serif, DejaVu Sans)
draws it: an open-bottomed angle with a top bar and a right stem. Evidence:
no clip ancestor in the DOM (only the svg's own overflow:hidden; the glyph
sits well inside), full ink bbox (538.4..551.6 × 178.8..212.8), a synthetic
un-animated twin renders the identical shape, and a per-family canvas strip
renders the same glyph in all six families. The EN defect was never the
glyph's geometry — it was that U+0666 rendered in EN at all. After the fix
the EN counter renders the Western **6** (full glyph); AR keeps **٦**,
which is the correct Arabic-Indic six for the AR render.

## Per-frame verdicts, read from the pixels of THIS capture

(en/paper read at 100%; terminal and AR cross-checked — the scenes are
locale/theme-parameterised, not separate layouts. guided-2..4 paper are
byte-identical to the frames the 15:00 verdict accepted.)

- guided-0 (Meet — static): base + three links + gripper, callout chips,
  l1 = 0.42 m. No counter on this step. VERDICT: unchanged truth.
- guided-1 (DOF count), EN: the counter reads **3** (Western, Plex Sans)
  with the green check; the three arc labels read **−38° / 52° / 42°**
  (Western digits, U+2212 minus) and now sit clear of the joint badges
  1/2/3 — caption "…three arcs, so three DOF" digit-for-digit. AR:
  counter **٣**, arc labels **−٣٨° / ٥٢° / ٤٢°** (Arabic-Indic, correct
  for AR), same cleared geometry, badges ١/٢/٣ unobstructed. VERDICT:
  fixed on both langs (this is the frame the 16:00 verdict reopened).
- guided-2 (FK): sliders 22°/36°/18°, the gripper lands at
  **(0.63, 0.67) m** — caption digit-for-digit, EN Western / AR
  Arabic-Indic via the kit boundary. Byte-identical to the accepted
  round-2 frame. VERDICT: unchanged truth.
- guided-3 (Chain): three term arcs + the running tip at the partial
  sums, ledger rows ending at the accumulated tool position. EN paper
  byte-identical to round 2; EN terminal carries a 3 px threshold-8 AA
  drift at the base-triad glyph area [491,318..497,335] (see churn note).
  VERDICT: unchanged truth.
- guided-4 (Workspace): the 0.99 m dome fully painted, R = 0.99 m
  dimension, in/out points judged, apex check. EN paper byte-identical;
  EN terminal 3 px AA drift at [476,344..483,344] (same churn note).
  VERDICT: unchanged truth.
- guided-5 (Why six): **all six chips lit** (x, y, z green; R, P, Y
  violet), the counter reads **6** in EN (Western, full glyph) / **٦**
  in AR (the font-true Arabic-Indic six, shape per the finding above),
  under the "3 → 6" ladder, verdict chip «ستة تكفي» / "six joints give
  position and orientation" + check. VERDICT: fixed — the digit the
  verdict flagged now reads six in EN, digit-for-digit with the caption.

## Capture provenance

- Standalone production build of this tree; **node v24.21.0 restored for
  the run** (the sandbox's system node had drifted to v24.22.1 — the
  pinned interpreter was fetched to /tmp and used, so the fingerprint is
  0/6 against tests/visual/render-pin.json: node 24.21.0 / playwright
  1.62.1 / chromium 1234 / pinned args / 1100×800 / DPR 1).
- `scripts/visual-capture.mjs --concepts=rb-kinematics`: **40/40 ok,
  0 errors**, 44 s, audit-route freeze contract (mount gate → fonts →
  SMIL freeze → settle → 0-violation state).
- `GUIDED_TS_OVERRIDES = { "rb-kinematics": [1] }` still pins the guided
  stepT to the settled states (unchanged from round 2).

## Byte/pixel triage of this re-capture (all disclosed)

- guided-1 ×4, guided-5 EN ×2: the intended changes (counter digit +
  label move), bboxes exactly at the counter and arc-label regions.
- guided-2..4 ar/*: byte-identical to round 2.
- en/terminal/guided-3 (5 px) + guided-4 (3 px): threshold-8 AA drift on
  the base-triad glyphs, sub-perceptual, cause unidentified (same pin,
  same chromium); triaged in-page — not a scene change.
- loop-0 ×3: 1 px at [37,207] each (page-edge AA); loop-2 en/terminal:
  byte-different, pixel-identical (re-encode churn).
- **MD5SUMS.txt** beside this file lists all 40 frames of THIS capture.

The scenes carry no other change: `git diff` on src/ for this round is
the four counter sites, the intNum boundary, the arc-label offset, and
the units.ts trap comment. Dev only, never main. — w5 (Omar)
