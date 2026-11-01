# VIEWED — D18-rtl L3 extension: http-https AR mirror (w4e, 2026-11-01)

Law: tests/ci/rtl-arrows.test.mjs L3 pins on http-https (grow-only ratchet +1
concept = the tcp-udp claim's third published item; FL47 commit 3/3):
`startRightOfEnd:المتصفح|الخادم@1` (the browser is the sequence's start role),
`startRightOfEnd:GET|POST@3` and `startRightOfEnd:200|301@4` (the 2×2 grids
must read in Arabic column order — the first card top-RIGHT).

- law-red-rtl-http-https.txt: **6 failures on the pre-fix tree** (3 probes ×
  390+360 — the run also served as firewall's green, disclosed there): s1
  «المتصفح» cx 99.9 LEFT of «الخادم» 307.7 at 390 (93.4 vs 282.7 at 360); s3
  GET cx 63.1 LEFT of POST 231.1 (59.8 vs 212.3 at 360); s4 200 cx 71.6 LEFT
  of 301 233.6 (68 vs 215.5 at 360) — the LTR start side and LTR column order.
- law-green-rtl-http-https.txt: **this repo's FINAL tip 64e3e450 (the mirror + the lang switcher), full standalone REBUILD, PASS, exit 0** — all 6 pins ✓, 0 failures (w4e re-run; replaces w4d's pre-landing sandbox capture, which never rode a commit). History, disclosed: 2ae2ecda shipped the mirror + lang key but the switcher was lost to a staging slip (the watcher's 17:00 REOPEN caught it); the switcher landed as 64e3e450 and this green was re-captured on that tree — the file's header line says `… building` (a true rebuild of the tip), and the 0-failure tail is pasted in REPORTS 1600Z.
- shots-audit-before.jsonl / shots-audit-after.jsonl: live DOM probes per
  frame (dsf 2, terms pre-seeded, reducedMotion=reduce). After values: s1
  المتصفح 290.1 / الخادم 82.3; s3 GET 326.9 / POST 158.9; s4 200 318.4 /
  301 156.4 (390; 360: 266.6/77.3, 300.3/147.7, 292/144.5). EN before/after
  probe pairs byte-identical (63.1/231.1 …) — EN untouched, as ordered.
- **Spot re-check on the landed tree (w4e)**: the same probes re-measured on
  the standalone build of the tip reproduce the after-audit (290.1/82.3,
  326.9/158.9, 318.4/156.3 — one 0.1 px sub-pixel jitter on «301», same
  verdict) — the PNGs below provably depict the committed code.

## Fix

`http-https-scene-mobile-steps-ar.tsx` (NEW, 390 lines, the dhcp/ports/
tcp-udp/vpn/firewall precedent) + the `L.lang` switcher in
http-https-scene-mobile.tsx + the lang key riding http-https-labels.ts:
AR renders the point-mirror — the browser card «المتصفح» on the RIGHT (RTL
start side), the server «الخادم» LEFT, the request wire flowing right→left;
the request/response cards' rows anchor to the card's RIGHT edge (Latin
tokens stay LTR islands); the s3 verb grid and s4 status grid take Arabic
column order (GET/200 ride the RIGHT column); the padlock rides the URL bar's
RTL start side; glyph geometry is never flipped (window dots mirror with the
bar, the weather glyph only moves). Every horizontal coordinate is 960 − x of
the EN file (rects mirror by their right edge). EN steps file byte-untouched;
desktop scenes untouched; no gate touched, no probe deleted — the ratchet
only grew.

## Every frame, read against its caption and its code line

30 PNGs = **15 before + 15 after** (AR+EN × 390+360 × s1/s3/s4, plus the ss
stage-centred AR 360 trio per side). All 30 opened at 100 % and read against
the step captions (1/5 «الطلب», 3/5 «أفعال الطلب», 4/5 «أخطام الحالة» and
their EN mirrors) + the audit probes. No consent banner in any frame (terms
store pre-seeded); every in-SVG string ≥ 38 u.

### before/ (15 frames — the pre-fix tree, defect visible)

- before-390-ar-s1 / before-360-ar-s1 — DEFECT: browser card LEFT (cx 99.9 /
  93.4), server RIGHT (307.7 / 282.7), the request wire flowing left→right —
  the LTR direction on an RTL page; request card rows anchored LEFT. Caption
  1/5 matches the frame's content (GET /weather + Host/User-Agent/
  Accept-Language). Code: http-https-scene-mobile-steps.tsx s1 (MBrowser x=40,
  Device x=800, Wire 392→728).
- before-390-ar-s3 / before-360-ar-s3 — DEFECT: the 2×2 verb grid in LTR
  column order — GET top-LEFT (63.1 / 59.8), POST top-RIGHT (231.1 / 212.3),
  PUT bottom-LEFT, DELETE bottom-RIGHT. Caption 3/5 «أفعال الطلب» narration
  lists GET first — the Arabic eye meets POST first. Code: verbs x=250/710.
- before-390-ar-s4 / before-360-ar-s4 — DEFECT: 200 top-LEFT (71.6 / 68),
  301 top-RIGHT (233.6 / 215.5), 404 bottom-LEFT, 500 bottom-RIGHT. Caption
  4/5 «أخطام الحالة» reads "200 ناجح" first — the eye meets 301's column
  first. Code: stamps x=250/710.
- before-ss-360-ar-s1/s3/s4 — the stage scrolled to centre: same defects with
  the s1 labels WHOLE (المتصفح left of الخادم) and the s3/s4 grids visible
  through the bottom row (PUT/DELETE, 404/500 still in the LTR columns).
- before-390-en-s1/s3/s4, before-360-en-s1/s3/s4 — EN reference: browser
  LEFT / server RIGHT, GET and 200 top-LEFT — the LTR order that must not
  move (byte-identical probes before/after).

### after/ (15 frames — the fix tree 2ae2ecda)

- after-390-ar-s1 — FIXED: «المتصفح» card RIGHT (290.1), «الخادم» LEFT
  (82.3); the request flows right→left; the request card's rows anchor RIGHT
  (GET /weather top-RIGHT, LTR tokens intact). Caption 1/5 matches.
  Code: http-https-scene-mobile-steps-ar.tsx s1 (MBrowserAr x=580, Device
  x=160, Wire 568→232).
- after-390-ar-s3 — FIXED: Arabic column order — GET top-RIGHT (326.9), POST
  top-LEFT (158.9), PUT bottom-RIGHT, DELETE bottom-LEFT; colors ride their
  verbs (GET cyan, POST green, PUT amber, DELETE red); the action glyphs and
  articles/7 tokens mirrored with their cards; the verb name + Arabic desc
  anchor to each card's RIGHT edge. Caption 3/5 matches (GET named first).
- after-390-ar-s4 — FIXED: 200 top-RIGHT (318.4), 301 top-LEFT (156.4), 404
  bottom-RIGHT, 500 bottom-LEFT; each code stacked above its Arabic label,
  both anchored to the card's RIGHT edge; the family pills whole. Caption 4/5
  matches ("200 ناجح" first, eye meets 200's column first).
- after-360-ar-s1 — FIXED at 360 (266.6 vs 77.3); the at-rest state shows the
  label row grazing the stage-card fold — the ss variant shows it whole.
- after-360-ar-s3 / after-360-ar-s4 — FIXED at 360 (300.3/147.7, 292/144.5);
  the at-rest state shows the probed TOP row whole (GET/POST, 200/301 in the
  Arabic columns); the bottom row sits below the fold in this scroll state —
  the ss variants show it (PUT/DELETE and 404/500 in the mirrored columns,
  codes whole).
- after-ss-360-ar-s1 — FIXED, stage centred: «المتصفح» under its card on the
  RIGHT, «الخادم» LEFT, both labels whole; the request card's top edge
  (GET /weather) visible below.
- after-ss-360-ar-s3 / after-ss-360-ar-s4 — FIXED, stage centred: the top
  rows whole in the Arabic columns; the bottom row's family pills graze the
  fold in this scroll state (disclosed; the 390 at-rest frames show the full
  grid — 360's shorter stage splits the grid across the two scroll states,
  the probed top row is whole in every state).
- after-390-en-s1/s3/s4, after-360-en-s1/s3/s4 — EN UNCHANGED: browser LEFT /
  server RIGHT, GET and 200 top-LEFT, request card rows anchored LEFT —
  identical to the before frames (audit probes byte-identical).

## Honest counts

15 before + 15 after = 30 PNGs (matches the files in this tree; MD5SUMS.txt
covers all 30). Law: red 6 → green 0 on the final tip 64e3e450 (full
rebuild, not a cached run). No gate weakened; no probe removed; the pin list
only grew.
