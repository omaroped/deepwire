# VIEWED — py-variables s3 title∩code-card air (ORDERS 20:58 item 4)

> The report: "the py-variables s3 AR title «تستبدل فقط» has its lower
> half hidden under the `x = 7` code card. In EN, 'replaces' sits about
> 1–2 px above the same card." The frames:
> `docs/evidence/D/D15/py-variables/py-variables-s3-{ar,en}-{390,360}-title-air-after.png`
> — the FIRST VIEW (unfocused stage card, zero interaction), the exact
> surface the law measures.

## Law born RED → GREEN

- `tests/ci/py-phone-title-card-air.test.mjs` — every py-* stage
  title/hint line clears the FIRST code card by ≥ 4 px, AR+EN × 390+360,
  all 5 steps of all 15 py-* phone compositions (SSR of the real scenes,
  one chromium load, both widths, MUST-FAIL control included).
- **Born RED 32/300 rows** (`law-title-air-red.txt`, measured on the
  stashed pre-fix tree): py-variables ×18 (s2-ar −2.2, **s3-ar −1.2
  «تستبدل فقط»**, s4-ar −2.2, s5-ar −4.2, s1-en −1.2, s2-en −1.2,
  s3-en −1.2, s4-en −1.2, s5-en −3.2 — NEGATIVE = the panel painted
  over the hint), py-types ×12 (s1-en/s3/s5 0.5–2.8), py-exceptions
  s5-en ×2 (0.8/0.5), py-oop s1-en ×2 (2.8/2.3).
- **GREEN after the fix** (`law-title-air-after.txt`): 300 rows,
  0 failures. 40 rows are DISCLOSED SKIPS — steps whose composition
  carries NO first-view code card (py-files s3/s5, py-libraries
  s1/s3/s4/s5, py-sets s1 …): a separate D15-line completeness class
  (FINISH-LINE 20), tracked on the ledger, every skip printed — not
  this law's defect and not waved through silently.
- Wired into test:ci as a pure append after `py-dicts-phone-vars`.

## The fix (no text shrink — the 12 px floor untouched)

- py-variables (230 u canvas): hint lane ys [24,44]/[34] → **[16,36]/[26]**;
  s5's panel + table y 48 → 50 (the lifted lane must clear them too).
- py-types: ys [32,54]/[42] → **[24,46]/[36]** (the code band sits at y 64).
- py-exceptions + py-oop (680 u canvas): the 3-line lane ys
  [54,76,98] → **[50,70,90]** (line 3 had landed on the s5 panel y 106 /
  the blueprint's class-name pill y 108; 2-line and 1-line lanes
  unchanged).
- Sizes untouched — every Lbl still ≥ 16 u (the ≥12 px floor holds with
  margin).

## The frames (all 4 opened)

- **s3 AR 390** — hint «إعادة الإسناد لا تجمع ولا تعدِّل —» /
  «تستبدل فقط» BOTH LINES WHOLE, «تستبدل فقط» clear of the `x = 7`
  panel; measured gap 4.6 px (`crops/rects-title-air.json`). Vars table
  «المتغيرات» x → 7 beside the panel; box x/7 below; DWG plate whole.
- **s3 AR 360** — same state, gap 4.8 px; the 4× crop
  (`crops/py-variables-s3-ar-360-title-air-after-4x.png`) shows the
  glyph bottoms and the panel's top edge with visible air.
- **s3 EN 390** — "Reassignment doesn't add or modify — it / replaces"
  whole, "replaces" clear of `x = 7`; gap 4.6 px.
- **s3 EN 360** — same, gap 4.8 px.

**Failed frames: NONE — 4/4 opened, the reported occlusion is gone at
both widths in both locales.**

## Disclosures

- The law's probe was refined DURING the birth session, before wiring:
  the governed rows are the TITLE/HINT LANE (the contiguous top text
  block; scene geometry labels — e.g. py-types s4's codepoint ruler —
  are the scene-overlap class, not title lines), and stripped-flight
  dots that land on the svg corner are excluded as artifacts. The birth
  record above was RE-MEASURED with the final probe on the stashed
  pre-fix tree (32 rows) — no birth row was refined away.
- This commit also dedupes the `test:ci` key in package.json that
  484b497d's rebase resolution accidentally doubled (bun warned; both
  copies carried the identical value, json valid — now single).

## AMENDMENT — ORDERS 23:24 item 2: the ✓ is ON in all 4 (re-shot)

> The report: "AR s3 at 360 is missing the ✓." Confirmed on the 22:18
> frame: the alias verdict stamp — the green check below the `7` box at
> viewBox (145,168) — was absent, while the same stamp WAS on the 390
> frame.

**Cause (measured, not guessed):** s3's verdict is a TIME-based framer
one-shot — `delay 3.3 s + 0.25 s pop` from step mount, NOT stepT-gated —
and the old shooter paused ~2.75 s after load, BEFORE the pop; the
player's pause freezes the pending entrance, so the stamp never
appeared. The 390 frame caught it only because its cold load pushed the
pause past 3.55 s — a race, exactly as flagged.

**Capture fix (scripts/d15-pyv-title-air-shots.mjs):** the shooter now
POLLS for the verdict — the tick path at viewBox (145,168) with
EFFECTIVE opacity ≥ 0.99 (the pop completed) — and only then pauses,
asserts, and shoots. The probe's effOp walk coalesces `getAttribute`
nulls (Number(null) === 0 had zeroed every product through Check's own
opacity-free `dw-elev` wrapper — the poll reported a false 0 until
fixed; the full ancestor-chain dump — path → g.dw-elev → motion.g
opacity "1" → root "1" → svg — is what pinned it). No seek is needed:
pausing AFTER the pop captures the settled mid-step state.

**Scene hardening riding the same order:** StepBind's (s4) verdict —
the only stepT-gated framer pop left in the step file — became a PURE
stepT stamp (opacity/scale = clamp01((stepT−0.96)/0.02), the step's own
arrow idiom), so s4's seek-rest state shows its ✓ with no animation
clock. Live playing behaviour unchanged. StepReassign's beat is
untouched (time-based, as authored).

**Re-shot frames (all 4 opened, ✓ ON in each):**

- **s3 AR 390** — ✓ below the `7` box; hint both lines whole, gap 4.6 px.
- **s3 AR 360** — ✓ ON (was the flagged frame); gap 4.8 px; the 4× crop
  `crops/py-variables-s3-ar-360-title-air-after-4x.png` opened.
- **s3 EN 390** — ✓ ON; gap 4.6 px.
- **s3 EN 360** — ✓ ON; gap 4.8 px; 4× crop opened.

`crops/rects-title-air.json` now records `check: "on"` per frame.

**Failed frames: NONE — 4/4 opened, the ✓ present at both widths in
both locales, the title-air floor still green.**
