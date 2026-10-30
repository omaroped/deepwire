# mac-address — UN-HIDE AUDIT (ORDERS 00:30, w3 — g3's retired queue; w2 slice)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith. MD5s in MD5SUMS.txt. Build: fresh production build of
the audit tree (phoneHidden flipped false + regenned manifest), the
standalone server run from ITS OWN directory (see the ip-address VIEWED
hazard note — the same fix applies here).

## What changed in this audit
- `phoneHidden: true → false` (meta.yaml) + `bun run gen:registry`
  (src/generated/manifest.ts) + the hidden-concepts ratchet 8 → 7 and the
  phone-visible/neighbour laws — same commit as the evidence.
- **ONE REAL DEFECT FOUND AND FIXED (the audit working as intended):** the
  first-ever geometry audit of the REAL phone render (pre-flip vt audited
  the phone-note path only) measured the s4 switch-table title overlapping
  row 1 by 21% at the authored 40 u delta — BOTH langs at 390 ("جدول
  المبدِّل" vs "MAC الهاتف → منفذ 2"; "switch table" vs "phone MAC → port 2").
  Re-laid: title y 152 → 148, row1 192 → 196, row2 234 → 238, card
  126 → 146 (bottom 270 still clears the 280 wires and the 310 member rows).
  New Law 7c pins the disjointness (title→row1 ≥ 46 u, row1→row2 ≥ 40 u,
  row2 inside the card, card bottom ≤ 276). vt re-run: BOTH windows now
  checked 20, ALL EIGHT TOTALS 0.
- One >160-char line in the mobile steps wrapped (motion.line attributes
  split, zero semantics) so the new ≤160 pin holds from day one.
- The shot script's CSS-reversal instrument is REMOVED
  (scripts/w2-mac-scene-shots.mjs): the captures are the real learner
  render. NOTE: this script captures FULL PAGE (fullPage: true — the file
  height is the whole learner scroll, width 390; the header comment's
  "390×844" is stale) — same family as the accepted dhcp evidence; the
  stage-svg presence check runs per frame, and the 3× crops prove label
  sharpness.

## Frames (full-page width-390 captures, AR + EN, s1–s5) — each opened
- w2-mac-m-ar-s1-390.png / w2-mac-m-en-s1-390.png: two-cards step — IP card
  (172.16.8.14) vs MAC card (3C:5A:B4:9F:1E:02, gold, factory check), the
  three network labels, panel rows (IP flips / MAC holds). Crops:
  w2-mac-m-{ar,en}-s1-zoom-two-cards.png.
- w2-mac-m-ar-s2-390.png / w2-mac-m-en-s2-390.png: six hex pairs 3C…02, 8
  bits each, 6 × 8 = 48 bits, > 281 trillion values; panel mirror. Crops:
  w2-mac-m-{ar,en}-s2-zoom-octet-cells.png.
- w2-mac-m-ar-s3-390.png / w2-mac-m-en-s3-390.png: OUI | NIC split with the
  danger divider, Apple/serial tags, maker-half vs card-half labels; panel
  rows + the IEEE note. Crops: w2-mac-m-{ar,en}-s3-zoom-oui-divider.png
  (+ w2's legacy w2-mac-m-{ar,en}-s3-zoom-oui-nic-chips.png from the L21
  round — both re-opened this cycle).
- w2-mac-m-ar-s4-390.png / w2-mac-m-en-s4-390.png: the RE-LAID switch table
  (title clear of both rows), member dots + wires, the three replacement
  chips, panel (address replaced / IP × 3 hops). Crops:
  w2-mac-m-{ar,en}-s4-zoom-switch-table.png — the title/row gap is sharp
  at 3× in both langs. CORRECTED 04:45 (the Director's graze): the member
  wires' old cubics cut the card's bottom-left corner (they cleared their
  START points, not the curve midpoints) — both wires are RE-ROUTED
  through the corridor under the card (y ≥ 278 while x ≥ 244) and re-shot;
  the fresh zooms show the card fully clear with both dashed links riding
  below its bottom edge and lifting to the switch past its left corner.
- w2-mac-m-ar-s5-390.png / w2-mac-m-en-s5-390.png: privacy — original
  address chip, HomeNet/CafeWiFi/MallFree rows, random temporary caption,
  panel (9E:7D:22:… per network / no one can follow your footsteps). Crops:
  w2-mac-m-{ar,en}-s5-zoom-network-rows.png.

No collisions, no clipped text, every rendered label ≥ 12 px on every
frame — eyeballed at 1× AND via the 3× crops per frame (the 15:07 rule).

## Verified in the detector, not just the eye (UN-AIDED)
mac-address-vt.json: checked 20 (390 + 360 × ar/en × s1–s5), ALL EIGHT
TOTALS 0 — clip 0, overlap 0, occlusion 0, chrome 0, textsize 0, bidi 0,
stageclip 0, codeorder 0. Run TWICE on the un-aided build: 1800 ms
(mid-intro) and settled 6500 ms; the settled run is the saved json; the
first 1800 ms run caught the s4 defect (2 overlaps), the post-fix runs
are all-zero — red, fix, green on the SAME detector.

## History (preserved)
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
