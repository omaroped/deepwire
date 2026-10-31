
## REJECT FIX ROUND (Director review, 9bd93e48 REJECTED — L10)
The Director read s4 against my "Clean" line: the 10.0.1.20 chip sat on
the server glyph and the returning packet sat on the reply pill — right
on both. Fixed:
- the chip moved to the bottom-right corner (800,505): fully below the
  server glyph (top 478 vs server bottom 328), x-clear of the reply pill
  (675..925 vs 220..660), below the reply wire;
- the reply pill narrowed and shifted left (440,508, w 440) so the two
  chips never share a column;
- the returning packet raised to y=446 (bottom 475 < pill top 482).
- R7 law added (vpn-scene.test.mjs, Law 7b): the chip sits fully below
  the server glyph and the packet bottom < pill top. RED on the rejected
  geometry (the authored constants were chip (727,246) / packet 458:
  246−27=219 < server bottom 328 → red; 458+29=487 > 508−26=482 → red),
  GREEN after. Re-shot s4 AR+EN and re-read both.
Also in this commit: the ACCEPTED https s1 L21 cosmetic — the GET card
header rows (Host / User-Agent / Accept-Language) got real line height
(desktop 27→36, mobile 30→36 with the card grown to match); s1 re-shot
and re-read in both langs.

## PARTIAL FIX ROUND (Director review 0e3c1ab1 PARTIAL 14:07 — the s4 EN check icon)
The Director read `w2-vpn-m-en-s4-390.png`: the s4 check icon covered
the "w" of «wrapper removed» — right (VIEWED had said both languages
re-read; the AR frame was clean, the EN one was not — a near-L10 slip).
Fixed (ORDERS 14:07 order of work: this first):
- the icon moved into its own left gutter of the unwrap card: card grown
  left+right (566,364 → 554,398; boundary line at x=540 stays clear by
  14 u), icon 604→590, label centre 740→782;
- Law 7c added (vpn-scene.test.mjs): the icon circle bbox (r = 11·38/18)
  must clear the label text bbox in BOTH languages, width modelled
  conservatively at 0.52 em per code point off the authored strings in
  vpn-labels.ts. RED on the old geometry (EN: label left 591.8 < icon
  right 627.2 — the exact reject; AR 631.3 was already clear, which
  matches the Director's EN-only finding), GREEN after (icon right 613.2
  < EN label left 633.8, < AR label left 673.3).
- Re-shot s4 AR+EN at 390×844 full viewport + zoom crops of the unwrap
  card (ORDERS 15:07 item 3), all four opened and re-read:
  - `w2-vpn-m-en-s4-390.png`: clean — «✓ wrapper removed», the icon
    fully clear of the "w"; tightest-label proof:
    `w2-vpn-m-en-s4-zoom-unwrap-card.png`.
  - `w2-vpn-m-ar-s4-390.png`: clean — «✓ نُزع الغلاف»; tightest-label
    proof: `w2-vpn-m-ar-s4-zoom-unwrap-card.png`.
  - the 7b geometry is untouched (chip corner, pill, packet) and
    re-verified in both frames.
  MD5SUMS.txt refreshed (8 untouched frames kept, 4 new lines).

## FIX ROUND (ORDERS 16:49 reject of 1b69c90 + 16:44 Oct 29 order: vpn s4 first)
The Director's 16:49 review rejected s4 again: (1) EN «the reply returns
wrapped» pokes past BOTH ends of its authored w=440 pill; (2) the EN MRow
value «10.0.1.20» clips to «10.0.1.2(» at the card's right edge; (3) AR —
the wrapped-packet glyph sits on the reply pill and cuts the top of the
label. All three confirmed by re-reading the old PNGs before touching
anything. Fixed:
- the pill is now w=470 at x=415 (the calibration-table EN label is
  443.8 u + the 22 u Chip padding = 465.8). NOTE: the runtime measure
  hook does NOT fire in the guided step view — the pill rendered at its
  46 u SSR stub behind the label (the same defect class as nat s1
  «203.0.113.7»), so the width is authored from the calibration tables,
  not hook-measured; the scene-overlap gate's pill contract still checks
  it (443.8 + 22 ≤ 470);
- the EN MRow label is "forwarded with its first address" (vpn-labels.ts)
  — 167.9 px + 12 gap + 75.6 px value = 255.5 ≤ the 296 px MRow budget
  (the P0b panel-row law); AR unchanged (fit already);
- the glyph rides the return wire at y=446→432: packet bottom 462.4 now
  clears the pill top 482 by ~20 u (Law 7b re-pinned green);
- the two EN ALLOWED entries died with the fix; the P0b selftest now
  pins the rejected geometry as its red-before fixture (pill x=440 w=440
  + the old long label — detector fires EN, silent AR) and asserts the
  LIVE scene holds zero containment findings.
Re-shot s4 AR+EN (390×844 full viewport) + TWO zoom crops per frame
(unwrap card + the reply pill — the frame's tightest fit), all opened
and re-read:
- `w2-vpn-m-en-s4-390.png`: clean — pill wraps the label with even
  padding; MRow value fully inside the card; tightest-label proofs:
  `w2-vpn-m-en-s4-zoom-reply-pill.png` + `w2-vpn-m-en-s4-zoom-unwrap-card.png`.
- `w2-vpn-m-ar-s4-390.png`: clean — glyph clearly above the pill, no
  label cut; tightest-label proofs: `w2-vpn-m-ar-s4-zoom-reply-pill.png`
  + `w2-vpn-m-ar-s4-zoom-unwrap-card.png`.
MD5SUMS.txt refreshed (8 untouched frames kept, 6 new lines).

## UN-HIDE AUDIT ROUND (2026-10-31, w2 — the Director's un-hide lane, vpn last of w2's three)

- **Un-hidden** (meta + manifest + ratchet 2 → 1, netPhone 13 → 14, vpn ends
  the phone path: firewall → vpn with no next — the deep-link re-entry pin
  becomes the in-sequence tail pair).
- **Audited s1–s5 at 390×844 AND 1440×900 in AR + EN** (20 full frames read
  at 100 % + the s4 crops; the pre-un-hide 390 set preserved in
  `before-phone/`). Every frame matches its caption: s1 the exposed road
  (snoop eye + sight-lines, the exposed-packet chip), s2 the seal (outer +
  inner packet cards, nested note), s3 the tunnel (the encrypted band with
  the nested packet riding it, the snoop eye sees noise), s4 the unwrap
  (wrapper removed + the reply returning wrapped), s5 the map (tunnels for
  every need).
- **Law 9 born RED-first** (vpn-scene.test.mjs): every desktop vpn Chip
  carries an explicit calibrated w — the measure hook does not fire in the
  guided step view (the nat s1 defect class), so the s4 reply chip
  («الرد يعود مغلَّفًا» / "the reply returns wrapped") SSRs at the 46 u min
  pill. RED: 1 bare chip of 5. **Fix:** w=160 authored from the measured
  tables (AR 62 u + 22 = 84; EN 136 u + 22 = 158 ⇒ 160) — the after shots
  show both locales fitting with clearance.
- **teaching-text GREEN** (the D17 text stands). MD5SUMS regenerated over
  the 28 committed PNGs (10×390 + 10×1440 + 8 s4 crops).
- Instrument: the same marker-painted + product-Pause gates as
  router-switch/packets (script-only, documented there).

## UN-HIDE — ORDERS 02:16 small fix re-shoot (2026-10-31T0415Z, w2)

After the 8 u clearance fix (wire + glyph lifted, 4 PNGs, all opened one by one):
- w2-vpn-m-ar-s4-390.png — AR s4 full: reply pill + wrapped glyph + unwrap card + 10.0.1.20 chip; glyph visibly clear of the pill.
- w2-vpn-m-en-s4-390.png — EN s4 full: "the reply returns wrapped" pill clear of the wrapped glyph; nothing else moved.
- w2-vpn-m-ar-s4-zoom-reply-pill.png — AR crop: measured clearance 29 u (glyph bottom 453, pill top 482) — reads as two distinct shapes now.
- w2-vpn-m-en-s4-zoom-reply-pill.png — EN crop: same clearance; the dashed wire rides behind the glyph, pill top untouched.
DOM instrument (scripts/w2-tmp-vpn-s4-gap.mjs, scratch): AR gap 7→10 px, EN 8→11 px at 390 (px→u ×2.84). MD5SUMS regenerated (4 rows changed).
- ROUND 2 (gateway label nudge): the scene-overlap gate caught «VPN gateway» grazing the raised glyph's top — label lifted 376 → 360; the 4 s4 PNGs re-shot and re-read (AR/EN fulls + both reply-pill crops): label clear of glyph AND glyph clear of pill; scene-overlap 0 un-allow-listed; vpn-scene law 57 green. MD5SUMS regenerated.
