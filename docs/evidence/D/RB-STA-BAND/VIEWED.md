# VIEWED — RB-STA-BAND (w2c5, ORDERS 16:00 + 19:20 + 20:00 rev 2)

## rev 2 — why the afters were re-shot (ORDERS 20:00)

The 892d0a87 after batch was REJECTED: all four AR after frames carried the
terms-consent bar «بمتابعة استخدامك… موافق» — the TermsBanner painted over the
progress-pills strip — and rev 1 never mentioned it. Cause: the shooter opened
fresh browser contexts with no seeded acceptance, so the banner (visible by
default) rode every frame; rev 1's silence on it was a literalness failure.

Fix: all 8 after frames RE-SHOT with consent seeded BEFORE paint — the shooter
now runs `addInitScript` writing the exact record TermsBanner accepts
(`deepwire-terms-v1` = `{"version":"beta-1","hash":"p1aceh0lder-…"}`, the same
seed `tests/ci/rb-sta-band-cuts.test.mjs` uses). Verified in-DOM on all 8 rows
after paint: NO `[data-terms-bar]` element, `html[data-terms="0"]` — the bar
never exists in any after frame; the pills strip is clear edge to edge.

The 8 before frames are UNCHANGED from rev 1 (born-red `3ea18fad`) and were
shot WITHOUT the seed — the same consent bar is visible over their bottom
chrome too. It is app chrome, not one of the born-red defects; the born-red
claims (plate escape / mid-glyph band cuts) hold with it noted.

Greens shot at the `892d0a87` tree (code identical since `afc0641b`); every
frame opened and read against its caption; md5 uniqueness per dir in
`MD5SUMS.txt` (8 afters re-stamped; the befores' list unchanged). Viewports
390×844 / 360×740, dsf 2. Literal detail worth pinning: the caption card's
visible header is the title + step counter (1/5, 3/5); the MCapHead
`DWG RBT-07 · SEE THINK ACT` tag (12 px) exists in the dialog DOM further down
the column, below the fold of these rest frames.

## class A — the stage band clipped the scene bottom / the s1 plate read as unsized

- `frames-red/rbsta-en-390-s1-before.png` — s1 EN: the stage band's clip
  (frame bottom 424 px) slices the feedback plate mid-glyph: the white plate
  and its second line "the whole secret" both end at the same hard horizontal
  edge; the consent bar sits over the pills strip at the bottom (unseeded).
- `frames-red/rbsta-ar-390-s1-before.png` — s1 AR: same band clip; the plate
  «التغذية الراجعة / السر كله» loses its bottom air (1.5 px top, 3 px bottom);
  consent bar over the pills strip (unseeded).
- `frames-red/rbsta-en-360-s1-before.png` — s1 EN @360: the band (184 px)
  clips the svg's bottom ~54 px — the act node is cut and the whole feedback
  plate is INVISIBLE at rest, while the caption row promises «feedback — the
  whole secret»; consent bar over the pills strip (unseeded).
- `frames-red/rbsta-ar-360-s1-before.png` — s1 AR @360: same — the plate
  entirely below the visible band; consent bar over the pills strip.
- `frames-green/rbsta-en-390-s1-after.png` — s1 EN after (re-shot, seeded):
  NO consent bar; the pills strip is clear. The svg owns the whole band, the
  plate is the 14:22 box (16..338 × 404..526) fully inside the VISIBLE stage,
  «feedback / the whole secret» (34 u) with ≥ 4 px air on every side — the
  caption «feedback — the whole secret» is matched by the drawing. Card
  «The loop everything is built on · 1/5», five whole narration lines, the
  last ends «…in its purest form: a» at a clean line edge (rest scrolls).
- `frames-green/rbsta-ar-390-s1-after.png` — s1 AR after (re-shot): no bar,
  pills clear RTL; plate «التغذية الراجعة / السر كله» with the same air inside
  the pinned box; the act ring keeps its 84 u clearance from the plate's right
  edge; five whole lines ending «فصندوق محرك، وسهم العائد من العالم إلى العين
  يُغلقها.».
- `frames-green/rbsta-en-360-s1-after.png` — s1 EN @360 after (re-shot): no
  bar; the full scene visible at rest — see/think/act, the return bow, the act
  node AND the plate with its two lines; three whole lines ending «…returns to
  the eye so the».
- `frames-green/rbsta-ar-360-s1-after.png` — s1 AR @360 after (re-shot): no
  bar; same completeness in Arabic («التغذية الراجعة / السر كله» fully inside
  the band), three whole lines ending «من جديد؛ بلا سهم العودة لا توجد دورة
  أصلًا. على».

## class B — the narration card's band sliced a line box mid-glyph

- `frames-red/rbsta-en-390-s3-before.png` — s3 EN: the card's band ends
  mid-line of the narration paragraph (a 1.5 px sliver at the card's bottom
  edge) — the prose reads as cut mid-sentence; consent bar over the pills.
- `frames-red/rbsta-en-390-s1-before.png` — s1 EN: same sliver under
  «…On stage the cycle in its purest form: a»; consent bar over the pills.
- `frames-red/rbsta-ar-390-s1-before.png` / `…ar-390-s3-before.png` — s1/s3
  AR: the AR paragraph measured no sliver @390 (it fits) — kept on record as
  the honest green-at-born rows for this viewport; consent bar over the pills.
- `frames-red/rbsta-en-360-s1-before.png` / `…en-360-s3-before.png` —
  s1/s3 EN @360: ~10 px of the next narration line visible, cut mid-glyph at
  the band bottom 538; consent bar over the pills.
- `frames-red/rbsta-ar-360-s1-before.png` / `…ar-360-s3-before.png` —
  s1/s3 AR @360: same ~10 px mid-glyph cut; consent bar over the pills.
- `frames-green/rbsta-en-390-s1-after.png` / `…en-390-s3-after.png` — after
  (re-shot, no bar): the card's flow clips ITSELF at a whole-line boundary of
  the band (5 whole lines @390 — s3 EN ends «…hugs the») and scrolls inside
  it; the visible prose always ends at a clean line edge, the full text stays
  reachable by scrolling the flow.
- `frames-green/rbsta-ar-390-s1-after.png` / `…ar-390-s3-after.png` — same
  whole-line cut in Arabic (5 lines; s3 ends «شريط الخطأ على الشاشة يبدأ
  عريضًا ثم يتجاوز الصندوق»); no bar, pills clear.
- `frames-green/rbsta-en-360-s1-after.png` / `…en-360-s3-after.png` /
  `…ar-360-s1-after.png` / `…ar-360-s3-after.png` — @360 (re-shot, no bar):
  3 whole lines (the d18-fit F3 floor), clean cut (s3 EN ends «a gentle», s3
  AR ends «— فتصحيح لطيف. على المسار الصحيح»), scroll reachable.

## laws on record (docs/evidence/D/RB-STA-BAND/)

- `law-red-both.txt` + `census-born-red.json` — born RED, 7/8 rows.
- `law-red-born-red-v2.txt` + `census-born-red-v2.json` — detector widened to
  the tightest clip edge; born-red re-verified identical.
- `census-classA-fix.json` — class A items gone (plate escape + air).
- `law-green-classA-ar390-recheck.txt` — the ar-390-s1 row green.
- `census-classB-fix.json` + `law-green-classB-fix-wip2.txt` — 8/8 PASS.
- `law-red-orders-1920.txt` / `law-green-orders-1920-v2.txt` — the 19:20
  rework: rb-sta 0 ✗ (pinned plate restored, tag 12 px) with band-cuts 8/8.
- `law-green-overflow-clip.txt` + `census-overflowclip.json` — ORDERS 20:00
  detector: an `overflow-y: clip` ancestor now counts as a clip edge (only
  `visible` is a non-edge) — 8/8 PASS on the production standalone build (the
  way `test:ci` runs it; rb-sta-band-cuts is wired PURE-APPEND at the END of
  `test:ci` this commit). Two earlier runs aborted on the 4311 dev server
  (first-row goto timeout; then connection refused mid-run — dev-server
  environment flake, no code meaning; their artifacts deleted, disclosed).
