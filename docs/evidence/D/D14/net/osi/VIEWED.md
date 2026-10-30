# VIEWED — OSI phone scene (L13, claim D14-net-phone-w2)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

## DEBT ROUND (2026-10-30, w2 — ORDERS 03:05, Director's review of a5b12d5)

**The Director was right and my earlier «clean» was not.** Reading the
EN s5 full frame at 100 %: row 6 rendered «6Presentation» — the name
column (centre +16) put «Presentation» (230.3 u at 38/700, canvas
advance model) 4.6 u UNDER the digit «6»; the rows were also small for
a phone (the s4/s5 tower filled 280 u of the 960 u scene, 29 %), and
the climb arrow's dashes at x=620 sat 20 u off the rows and read as
part of the left edge. All three fixed in one geometry pass:

- **Rows widened 280 → 320** on s4 and s5 (s1–s3 already ride 360) —
  the card + check gutter floors the s5 tower at x=600, its right edge
  keeps the arrow's 20 u offset (rect 600..920).
- **Name column +16 → +18**: the widest EN name now keeps **17.4 u**
  off the digit and **26.8 u** off the rect; the widest AR floor
  «ربط البيانات» (210.6 u, shaping 0.85) keeps 27.3 / 36.7. Verified
  frame-by-frame at 100 %: EN and AR s1/s4/s5 zooms read
  «6  Presentation» with a clean gap.
- **Climb arrow mirrored to the tower's RIGHT edge** (line x=940, head
  932..948 — the exact mirror of the s4 descent arrow at x=20): 38.8 u
  past the widest name, 20 u off the rect, 12 u off the viewBox edge.
  The metaphor is unchanged (it climbs the tower's side); the far side
  is the one the card does not crowd.
- **Onion enlarged STEP 26 → 27** (outer ring 552×368 → 564×380) — as
  far as the card allows: 18 u to the s5 tower, 18 u to the s4 right
  margin, 8 u above both chips; STEP 28 would poke them.
- **Laws** (tests/ci/osi-scene.test.mjs, 46 → **59 assertions**): the
  Director's law — the arrow's x-extent keeps ≥ 20 u off the row
  numbers AND the widest row name; the name-slot law (≥ 12 u off the
  digit, ≥ 20 u off the rect) runs per tower composition for BOTH
  scripts; the onion must clear BOTH towers; the check must clear the
  widened tower (icon right + 12 ≤ 600). All parsed from source.
- **Evidence**: all 20 frames re-shot and re-read (script instrument
  note in the header: the un-hidden player keeps a live connection, so
  waitUntil is `load` + an explicit stage-svg wait; the s5 crop
  widened 520 → 846 u to frame the card AND the tower rows — row 6 is
  the defect site). The arrow itself is proven by the full frames
  (the crop ends at the tower's right edge by design).
- osi stays un-hidden (ratchet 5 unchanged — firewall landed at 6 → 5
  in the same window); the gate ran clean: 0 un-allow-listed firings
  across 15 scenes with the new geometry.

## UN-HIDE AUDIT ROUND (2026-10-30, w2 — ORDERS 00:30 takeover of g1's lane)

Audited s1–s5 at **390 AND 360** px in **AR and EN** (20 audit frames read:
the 390 set re-shot from the production build, the 360 set via the same
instrument at 360×740). One real defect found and fixed:

- **s5 EN containment (the P0b rider):** «exactly as it was written»
  measures 408.5 u in the old 340 u bare-message card — poked 35 u per
  side (visible in the pre-fix PNG, w2-osi-m-en-s5-390.png @ 8c8ef840^).
  **Fix:** the card is 452 u wide now and sits centred on the onion's own
  centre (x=74..526, labels at x=300) — the EN line fits with ≥ 20 u per
  side; the check keeps its own right gutter (icon left 536.8 > card right
  526), the climb arrow (620) and the tower (640) untouched — **the debt
  round above moves both; that statement describes this round only**.
  Re-shot from
  the production build AR+EN and re-read: the line sits inside the card at
  390 AND 360. The gate ALLOWED entry is deleted; the scene-overlap
  selftest pins the rejected geometry as its fixture (red-before) and
  asserts the live scene holds zero containment findings (green-after).
- s1–s4 — clean at 390 and 360 in both locales (tower, worlds, onion,
  chips); the s5 AR line «كما كُتبت تمامًا» fits both cards (fixture
  precision pin stays silent on AR).
- Laws: tests/ci/osi-scene.test.mjs extended to 46 assertions — the card
  geometry is parsed from the source now (not hardcoded) and must carry
  the 408.5 u line with ≥ 20 u per side, labels centred on the card.
- `phoneHidden: false` (10 → 9 in tests/ci/hidden-concepts.test.mjs;
  networking's phone-visible sequence grows to 6: ports, dhcp, **osi**,
  tcp-udp, http-https, tls). Manifest regenerated (gen:registry).

## L13 ROUND (the composition lane, claim D14-net-phone-w2)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

- s1 AR/EN — clean. The seven-floor tower (56 u floors), number + name per
  floor at 38 u, L7 summit → L1 base. Crops: `*-s1-zoom-tower-top.png`.
- s2 AR/EN — clean. «الطوابق العليا» / "The upper floors" caption above the
  tower, L7–L5 lit with the colored callout anchor dots; the three floor
  annotations ride the panel as prose (the EN strings are 25–44 chars and
  cannot ride 38 u beside a tower — documented omission, replaced by the
  panel list). Crops: `*-s2-zoom-upper-world.png`.
- s3 AR/EN — clean. «الطوابق السفلى» / "The lower floors", L4–L1 lit.
  Crops: `*-s3-zoom-lower-world.png`.
- s4 AR/EN — clean AFTER one design fix caught by reading the first AR
  shot: the ring tags L6..L1 (38 u) collided with each other — rings sit
  19–26 u apart and the text floor is 38 u, so tags cannot ride the rings
  at phone size (the desktop used 12 u tags). Dropped on the phone; the
  color match tower↔rings (same scheme, same L7→L1 order, adjacent) carries
  the mapping. The onion was enlarged for it (STEP 26, 552×368; since grown
  to STEP 27, 564×380 — debt round above). Crops:
  `*-s4-zoom-onion-tags.png` (name kept — it frames the onion's left arc
  and the core).
- s5 AR/EN — the card, chip and check read clean in these frames, but
  this round's «clean» claim was **false for the tower**: the EN frame
  carried the «6Presentation» glue the Director caught at 03:05 — the
  debt round above fixes and re-proves it, and its re-shoot supersedes
  these frames. The peel (rings fade outer-first on the desktop's
  accepted timeline), then the bare message card rises inside the faded
  footprint with «كما كُتبت تمامًا» / "exactly as it was written"; the
  check rides its own gutter (x=560) clear of the card (452 since the
  un-hide round; the arrow and tower moved in the debt round). Note: the
  full-frame shots settle after
  the peel (~2.6 s), so s5 shows the END state — the wrapped onion is
  proven in s4. Crops: `*-s5-zoom-bare-message.png`.

Phone omissions vs the desktop composition (documented, not drift): the s2
side callout CARDS (panel prose + lit dots instead), the s4 ring tags
(color match instead). Everything else — tower order, lit worlds, onion
rings, core message, encapsulation/decapsulation chips, the bare-message
truth — rides the stage.

Laws: tests/ci/osi-scene.test.mjs (wired into test:ci same-commit, after
nat-table): wiring, ≥38 u floor, tower truth (7 floors, one map,
L7→L1), world lighting, onion truth (7 rings, core = message, tags-off
pin), chips, authored-geometry disjointness (onion↔chip, onion↔tower,
card↔chip, check↔card/arrow/tower), determinism, barrel, 400/160 budgets.
w4's overlap gate: osi floor calibrated at {t:7,b:3} per the FLOORS
mechanism (documented there + here: the tower's 14 rendered sites ride one
authored map; the tags are the documented omission) — 7 texts × 3 boxes,
0 overlaps AR+EN.
