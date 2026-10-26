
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
