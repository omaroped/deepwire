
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
