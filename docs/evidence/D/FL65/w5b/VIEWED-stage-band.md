# FL65 shared 360 stage band (w5b) — VIEWED (frames opened literally)

Orders: ORDERS 22:25 + 14:20 (2026-11-05) + the 16:50 sprint split (c58ed614,
«FL65 shared 360 stage band (incl. osi layer-1) → any FL65 phone reds that band
leaves») + the 17:22 restart IM («w0b's census 7e7136a9 lists the 360 reds to
use as before-data. Law red→green, AR+EN PNGs, push»).

## What was shot and OPENED (not just banked)

Shooter: `scripts/w5b-fl65-band-frames.mjs` (fresh context per width×lang,
consent seeded pre-paint, reducedMotion for settled deterministic pixels,
deep link `?step=1`, dialog wait, fonts.ready, 2.6 s settle, viewport
screenshot DPR2 phones / DPR1 desktop, served geometry per frame into
frames-report-{prefix,after}.json). 24 prefix + 24 after = 48 PNGs.

Frames opened literally this turn (the Read-tool image views):

| file | what it shows |
|---|---|
| fl65-prefix-osi-360-ar.png | BEFORE: the band shows layers 7..3, layer 2 «ربط البيانات» cut mid-pill, layer 1 «الفيزيائية» fully hidden — the Director's named cut |
| fl65-after-osi-360-ar.png | AFTER: all seven layers 7 التطبيقية → 1 الفيزيائية whole inside the band |
| fl65-prefix-osi-360-en.png | BEFORE EN: layer 2 «Data Link» cut, layer 1 «Physical» hidden |
| fl65-after-osi-360-en.png | AFTER EN: Application → Physical, all seven whole |
| fl65-prefix-rb-slam-360-ar.png | BEFORE: the 2-line in-band header + the map pushed down — rover + pose badge cut at the band bottom |
| fl65-after-rb-slam-360-ar.png | AFTER: full apartment map, rover glyph + «?» pose badge whole |
| fl65-prefix-rb-slam-390-ar.png | CONTROL @390: unchanged (header present, band whole — the rule never engages at 844-height) |
| fl65-after-dns-360-en.png | AFTER: the worst census clip (121 px) — domain/address pills + Browser/Server whole in the band |

The remaining 41 frames are banked + MD5SUMS'd and carry the same signature
(census JSONs before/after are the machine truth for every one of them).

## The numbers (law + census, w0b before-data cross-checked)

- BORN RED: 56/56 rows (14 concepts = 13 networking + rb-slam, s1+s3, AR+EN,
  @360) — census-before-stage-band.json matches w0b's remeasure census
  (7e7136a9) FIELD-FOR-FIELD on all 56 rows (clipPx / svgOver / svg box /
  frame box, 0 diffs; e.g. osi ar 37/35.8 en 34/32.6, dns en 121/120.3,
  rb-slam ar 228/61.4 en 238/76.3).
- GREEN: 56/56 after ONE shared CSS rule pair in globals.css — uniform
  after-signature: svg top = 185 (frame 184 + 1 px), clip 0, svgOver −9.8
  on every row.
- 390/1440 identity: 16/16 control pairs BYTE-IDENTICAL (md5 SAME:
  8 × 390 + 8 × 1440, ar+en) — the 740-class height scope never engages
  there; the @390 scene-owner reds (dhcp en 16, dns 23/38, rb-slam 163/177)
  are byte-unchanged, their lanes' debts untouched.
- @360: all 8 frame pairs DIFFER (the fix), before→after clip → 0.

## The fix (one commit, shared chrome only)

`src/app/globals.css` — inside the D18-fit block's existing
`@media (max-height: 799.98px)` sub-scope (the same 740-class split the
`--dw-fit-narr` share uses; engages at 360×740, never at 390×844 / 1440×900,
never landscape):

1. `.dw-stage-frame section > header { display: none }` — the mobile
   compositions' in-band title header (16 px title + DWG tag, 1–4 wrapped
   lines = the 34–121 px offsets) collapses: the concept title already
   renders in the sticky `.dw-land-header` above and the step title in the
   narration card's h2 — no text is lost from the first view.
2. `.dw-stage-frame svg ~ * { display: none }` — nothing rides in-flow
   after the stage svg inside the bounded window (rb-slam's pre-docking
   inline teaching panel, the extra 166 px that kept its clip at 228–238).

No per-scene file byte touched (ORDERS 22:25). The py-* d18-fit tall-svg
class (540.5 px svgs — scene owners' redraw debt) is untouched by these
rules (their compositions render a single Scene svg, no HTML siblings) and
stays red as the census lists it. The EN @390 lang-shift class and nat
red-by-design are likewise untouched.
