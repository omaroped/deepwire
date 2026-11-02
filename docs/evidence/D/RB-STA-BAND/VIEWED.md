# VIEWED — RB-STA-BAND (w2c5, ORDERS 16:00 + 19:20)

Every frame below was shot this session against the real tree:
`frames-red/*-before.png` at born-red `3ea18fad` (the fix files checked
out at that commit, dev server serving it), `frames-green/*-after.png`
at HEAD `afc0641b`. md5 uniqueness per dir: `MD5SUMS.txt` (8 + 8, no
duplicates, no 404-page shots). Viewports 390×844 / 360×740, dsf 2.

## class A — the stage band clipped the scene bottom / the s1 plate read as unsized

- `frames-red/rbsta-en-390-s1-before.png` — s1 EN: the stage band's clip
  (frame bottom 424 px) slices the feedback plate mid-glyph: the white
  plate and its second line "the whole secret" both end at the same
  hard horizontal edge, so against the caption row «feedback — the
  whole secret» the second line reads as overflowing an unsized plate.
- `frames-red/rbsta-ar-390-s1-before.png` — s1 AR: same band clip;
  the plate «التغذية الراجعة / السر كله» loses its bottom air (1.5 px
  top air, 3 px bottom air) — the box reads as tight over its text.
- `frames-red/rbsta-en-360-s1-before.png` — s1 EN @360: the band (184 px)
  clips the svg's bottom ~54 px — the act node is cut and the whole
  feedback plate is INVISIBLE at rest, while the caption row promises
  «feedback — the whole secret».
- `frames-red/rbsta-ar-360-s1-before.png` — s1 AR @360: same — the plate
  «التغذية الراجعة / السر كله» entirely below the visible band.
- `frames-green/rbsta-en-390-s1-after.png` — s1 EN after: the svg owns
  the whole band (MStaStage header moved into the caption card), the
  plate is the 14:22 box (16..338 × 404..526) fully inside the VISIBLE
  stage, and «feedback» / «the whole secret» (34 u) sit with ≥ 4 px air
  on every side — the caption row «feedback — the whole secret» is now
  fully matched by the drawing.
- `frames-green/rbsta-ar-390-s1-after.png` — s1 AR after: «التغذية
  الراجعة / السر كله» with the same air inside the pinned plate; the
  act ring keeps its 84 u clearance from the plate's right edge.
- `frames-green/rbsta-en-360-s1-after.png` — s1 EN @360 after: the full
  scene visible at rest — see/think/act, the return bow, the act node
  AND the plate with its two lines, nothing below the band.
- `frames-green/rbsta-ar-360-s1-after.png` — s1 AR @360 after: same
  completeness in Arabic; the plate never touches the ring or the bow.

## class B — the narration card's band sliced a line box mid-glyph

- `frames-red/rbsta-en-390-s3-before.png` — s3 EN: the card's band ends
  mid-line of the narration paragraph (a 1.5 px sliver of the next line
  at the card's bottom edge) — the prose reads as cut mid-sentence.
- `frames-red/rbsta-en-390-s1-before.png` — s1 EN: same sliver under
  «…On stage the cycle in its purest form: a».
- `frames-red/rbsta-ar-390-s1-before.png` / `…ar-390-s3-before.png` — s1/s3
  AR: the AR paragraph measured no sliver @390 (it fits) — kept on
  record as the honest green-at-born rows for this viewport.
- `frames-red/rbsta-en-360-s1-before.png` / `…en-360-s3-before.png` —
  s1/s3 EN @360: ~10 px of the next narration line visible, cut
  mid-glyph at the band bottom 538.
- `frames-red/rbsta-ar-360-s1-before.png` / `…ar-360-s3-before.png` —
  s1/s3 AR @360: same ~10 px mid-glyph cut.
- `frames-green/rbsta-en-390-s1-after.png` / `…en-390-s3-after.png` —
  after: the card's flow (narration + label) clips ITSELF at a
  whole-line boundary of the band (5 whole lines @390) and scrolls
  inside it — the visible prose always ends at a clean line edge, the
  full text stays reachable by scrolling the flow.
- `frames-green/rbsta-ar-390-s1-after.png` / `…ar-390-s3-after.png` —
  same whole-line cut in Arabic (5 lines).
- `frames-green/rbsta-en-360-s1-after.png` / `…en-360-s3-after.png` /
  `…ar-360-s1-after.png` / `…ar-360-s3-after.png` — @360: 3 whole lines
  (the d18-fit F3 floor), clean cut, scroll reachable.

## laws on record (docs/evidence/D/RB-STA-BAND/)

- `law-red-both.txt` + `census-born-red.json` — born RED, 7/8 rows.
- `law-red-born-red-v2.txt` + `census-born-red-v2.json` — detector
  widened to the tightest clip edge; born-red re-verified identical.
- `census-classA-fix.json` — class A items gone (plate escape + air).
- `law-green-classA-ar390-recheck.txt` — the ar-390-s1 row green.
- `census-classB-fix.json` + `law-green-classB-fix-wip2.txt` — 8/8 PASS.
- `law-red-orders-1920.txt` / `law-green-orders-1920-v2.txt` — the
  19:20 rework: rb-sta 0 ✗ (pinned plate restored, tag 12 px) with
  band-cuts back to 8/8.
