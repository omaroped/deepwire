# VIEWED — subnetting phone scene (L13, claim D14-net-phone-w2 Slice 6)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

- s1 AR `w2-subnet-m-ar-s1-390.png` — clean. Zone header «نطاق بث واحد» +
  «/24 · 256» chip clear; 8 host cards .10–.17 readable; ripple inside the
  fence. Crop: `w2-subnet-m-ar-s1-zoom-zone-header.png`.
- s1 EN `w2-subnet-m-en-s1-390.png` — clean. "one broadcast domain" clear of
  the chip. Crop: `w2-subnet-m-en-s1-zoom-zone-header.png`.
- s2 AR `w2-subnet-m-ar-s2-390.png` — clean. Part labels above the 32-bit
  bar, divider after bit 24, «بتان مستعاران» under the flip, /24→/25→/26 +
  «4 شبكات فرعية» row, ×2·÷2 / ×4·÷4 annotations. Crop:
  `w2-subnet-m-ar-s2-zoom-borrowed-chips.png`.
- s2 EN `w2-subnet-m-en-s2-390.png` — clean. Crop:
  `w2-subnet-m-en-s2-zoom-borrowed-chips.png`.
- s3 AR `w2-subnet-m-ar-s3-390.png` — clean. Three math rows inside the
  widened panel. Crop: `w2-subnet-m-ar-s3-zoom-math-panel.png`.
- s3 EN `w2-subnet-m-en-s3-390.png` — clean AFTER one measured fix: the
  longest row ("4 × 64 = 256 — the original always returns", 43 chars)
  really renders 724 u (live-DOM bbox 118..842) and poked 22 u past the
  first panel (140..820) — caught by reading the s3 crop, not by any
  detector (the overlap gate checks text×glyph, not text×panel). Panel
  widened to 100..860, row band 112..848; law pins the floor. Crop:
  `w2-subnet-m-en-s3-zoom-math-panel.png`.
- s4 AR `w2-subnet-m-ar-s4-390.png` — clean. Bar with .0/.63 end cells,
  labels below the bar ends, two reserved cards (192.168.1.0 / .63). Crop:
  `w2-subnet-m-ar-s4-zoom-reserved-cards.png`.
- s4 EN `w2-subnet-m-en-s4-390.png` — clean. Crop:
  `w2-subnet-m-en-s4-zoom-reserved-cards.png`.
- s5 AR `w2-subnet-m-ar-s5-390.png` — clean. Router + «الموجِّه» on the top
  lane, four fenced quads with names + real ranges, trunk wires through the
  center channel. Crop: `w2-subnet-m-ar-s5-zoom-router-label.png`.
- s5 EN `w2-subnet-m-en-s5-390.png` — clean AFTER one panel fix: the
  contained-chip MRow wrapped ".0 – .63" mid-token in the narrow value
  column (nbsp tried first — still broke), so the containment note rides as
  a second MHint prose line and the ranges stay on the fences where they
  belong. Crop: `w2-subnet-m-en-s5-zoom-router-label.png`.

Phone omissions vs the desktop composition (documented, not drift): the s3
✓ mark, the s5 resident devices and the contained-broadcast pulse are left
off the phone — the fences, ranges, chips and the panel prose carry those
truths at this size.

Laws: tests/ci/subnetting-scene.test.mjs (wired into test:ci same-commit):
wiring, ≥38 u text floor (30 sites), per-step truths, authored-geometry
disjointness (borrowed-vs-chips, dots-vs-cards, name-vs-range,
router-label-vs-glyph, s3 panel floor), no Math.random, barrel complete,
desktop ≤400 lines, steps lines ≤160. w4's scene-overlap gate picks the
scene up automatically: 23 texts × 6 boxes resolved, 0 overlaps (AR+EN).
