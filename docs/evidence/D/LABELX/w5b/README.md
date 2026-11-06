# LABELX chrome-tick tranche — the shared-chrome slice (w5b, 2026-11-06)

Director 01:00: «the chrome-tick crossing class, 129 robotics rows in
stage.tsx (your file), catalogued by w5c (REPORTS 2242Z, census in w5c's
evidence). Bank the rows RED, fix the tick/label geometry with no hiding
or shrinking, wire a law into test:ci RED→GREEN, open the AR+EN frames,
push to dev (no force).»

## The class

w5c's census (docs/evidence/D/LABELX/w5c/, tree 9ca5cccb) catalogued the
top-centre crosshair tick class at 374 rows fleet-wide — 129 robotics +
245 python — every row a scene text riding a BlueprintFrame tick band
(stage.tsx). The 129 robotics rows: rb-ik 20, rb-kinematics 24,
rb-localization 20, rb-pid 20, rb-ros 20, rb-safety 20, rb-actuators 5.

## Live rows at birth (census → tip delta, disclosed)

On the pre-fix tip the law banks **87 live RED rows** (law-red.txt,
30 shards):

| concept | live rows | census rows | delta |
|---|---|---|---|
| rb-ik | 20 (390+360 phone) | 20 | — |
| rb-kinematics | 24 (390+360 phone, 6 steps) | 24 | — |
| rb-ros | 20 (390+360 phone) | 20 | — |
| rb-safety | 20 (390+360 phone) | 20 | — |
| rb-actuators | 2 (s5 ar+en @1440, BOTTOM tick × the s5 verdict pill) | 5 (title × TOP tick, en@1440) | −5: the census's title rows were retired upstream by w5c's class-A title lift (y 30→36); +2: the s5 verdict pill × the BOTTOM tick — the same chrome class, the other edge |
| rb-localization | 1 (s5 ar @1440, BOTTOM tick × the reality pill) | 20 (phone) | −20 STALE: the census measured the pre-re-author phone composition; w6d's accepted FL65 re-author renders those pages on the MStage wrapper (no BlueprintFrame, no chrome ticks) — the class is vacuous there now |
| rb-pid | 0 | 20 (phone) | −20 STALE: same MStage re-author (w6d's FL65 lane) |

The 245 python census rows retire as a side effect of the same chrome
element (the python lanes' bytes are untouched by this commit).

## The law

`tests/ci/labelx-chrome-tick-robotics.test.mjs` — the fl18 hit math
VERBATIM (labelx-robotics-class-a ← the census runner ← fl18 ← w3e ←
w2c's e4a0c030), scoped to the FOUR chrome ticks found by the
`data-dw-chrome-tick` handle (stage.tsx). Fail-closed: missing stage,
an unstroked/invisible/zero-length tick, a tick group holding anything
but 4 lines, or a probe error is a RED row, never a pass (anti-hide).
The chrome-stage distinction: the ticks exist on the dw-stage-svg
(BlueprintFrame) stages; the accepted MStage phone compositions render
no chrome — vacuously clean there, not "missing". Shard knobs
(LABELX_LAW_WIDTHS / _CONCEPTS / _STEPS / _LANGS) exist for this
sandbox's killed-run reality; the CI wiring runs the full matrix.
**BORN RED 87 → GREEN 0, wired as a strict test:ci tail append.**

## The fix (stage.tsx — chrome-owned bytes only)

The top/bottom ticks rode INWARD (y 6..18 / h-18..h-6) — straight
through the two bands the scenes own at the horizontal centre: the
phone TITLE above (bbox top ≈ 9..13 u; rb-ik draws its phone title at
`<Lbl x={195} y={22}>`) and the desktop s5 VERDICT/reality pills below
(bbox bottom ≈ h-10..h-15 u). The ticks now hug their edges as
horizontal 12 u marks: `y=4` and `y=h-4`, x = w/2±6 — the same stroke,
width (1.5), length (12 u) and colour; nothing hidden, nothing shrunk;
the side ticks keep their inward 6..18 marks; the registration dots
move with their ticks (the same on-the-tick-centre placement the side
dots always had).

Why the edge line cannot cross anything: a text bbox reaching y ≤ 4
would already have contained a sample of the OLD 6..18 band and been a
census row — the topmost text on any page is the title (bbox top
≥ ~8.4 u). Symmetric for the bottom. No new crossing is geometrically
possible; the GREEN bank confirms 0 on the full matrix.

## Frames

22 full-page PNGs (frames-before/ + frames-after/, 11 pages × 2):
rb-ik s1, rb-kinematics s1, rb-ros s1, rb-safety s5 at the phone widths
(AR+EN — the title class) and rb-actuators s5, rb-localization s5 at
1440 (the verdict-pill class). VIEWED.md records every opened read.

## Sandbox reality (disclosed)

- this sandbox's chromium dies at ~5 min wall-clock and the 600 s call
  cap kills longer foreground runs — the RED/GREEN banks shard the law
  per (concept × width [× lang × step]); every shard is a complete,
  honest law run banked verbatim (law-red-*.txt / law-green-*.txt).
- rb-kinematics pages run ~25 s each (heavy scene) — its shards are
  per-3-steps-per-lang.
- the rb-actuators 390/360 RED shards re-banked on the post-fix build
  (fix-invariant MStage verdict) — disclosed in law-red.txt's header.

## Files

- `law-red.txt` + 30 `law-red-*.txt` shards — the born-RED bank (87)
- `law-green.txt` + 30 `law-green-*.txt` shards — the GREEN bank (0)
- `frames-before/` / `frames-after/` — 22 PNGs, shot by
  `scripts/w5b-tick-frames.mjs` (committed)
- `VIEWED.md` / `MD5SUMS.txt`
