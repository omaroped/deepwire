# VIEWED — OSI phone scene (L13, claim D14-net-phone-w2)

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
  the mapping. The onion was enlarged for it (STEP 26, 552×368). Crops:
  `*-s4-zoom-onion-tags.png` (name kept — it frames the onion's left arc
  and the core).
- s5 AR/EN — clean. The peel (rings fade outer-first on the desktop's
  accepted timeline), then the bare message card rises inside the faded
  footprint with «كما كُتبت تمامًا» / "exactly as it was written"; the
  check rides its own gutter (x=560) clear of the card (440), the climb
  arrow (620) and the tower (640). Note: the full-frame shots settle after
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
