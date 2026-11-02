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
