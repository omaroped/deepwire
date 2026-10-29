
## REJECT FIX ROUND (Director review, f53f0aca REJECTED — L10)
The Director read s4 against my "Clean" line and the PNG disagreed: the
member labels were cut by the frame chip and «الشبكة المحلية» sat half
under the table card — he was right; my earlier read of the compressed
390 PNG missed it. Re-laid s4 honestly:
- the members are now label ROWS with dots (no glyphs) at y=310, inside
  the box, with the wires routed above them;
- the lanBox label back at the top-left (y=94), the table card at
  y=124..250 — the two never share a band any more;
- the three chips dropped to y=384/446/508 (h=52) — ≥ 24 u clear of the
  member labels.
- R7 law added (mac-address-scene.test.mjs, Law 7b): member-label bottom
  < frame-chip top, and lanBox bottom < card top. RED on the rejected
  geometry (the authored constants were member 306 / chip 340 / lanBox
  94 / card h 140: 306+22=328 > 340−26=314 → red; 94+22=116 < 228 fails
  the old overlap → red), GREEN after. Re-shot s4 AR+EN and re-read both.

## L21 DEBT BATCH (same day — the MStepOui ALLOWED entry)
The gate's listed pill-contract debt: the AR serial label + 22 u
exceeded the authored w=430 by 30.3 u (the label rendered on the stroke
ends). Fixed with an explicit calibration-table width (the measure hook
does not fire in the guided step view — the nat s1 defect class):
serialChip w 430→466 (the gate's metric measures the AR label at 438.3
u + 22 = 460.3). The chip keeps (720,300): the divider at x=480 still
passes through the 32 u gap between the two chips (oui right 455 /
serial left 487), and the pill stays inside the stage (right 953).
The ALLOWED entry deleted; the gate is green with zero un-allow-listed
findings. The shots script gained the DW_ONLY retake filter, the
MD5SUMS merge (it used to overwrite), and the s3 zoom crop — NOTE the
URL step is 1-indexed over the five exports, so MStepOui is s3 (the
first crop attempt hit s2/MStepFormat and was discarded before any
commit; the s2 frames re-shot byte-identical and were restored from
HEAD). Re-shot s3 AR+EN, both frames + both crops re-read:
- `w2-mac-m-ar-s3-390.png`: clean — «9F:1E:02 → رقم تسلسلي» fully
  inside its pill; tightest-label proof:
  `w2-mac-m-ar-s3-zoom-oui-nic-chips.png`.
- `w2-mac-m-en-s3-390.png`: clean — «9F:1E:02 → serial» fully inside
  its pill; tightest-label proof:
  `w2-mac-m-en-s3-zoom-oui-nic-chips.png`.
