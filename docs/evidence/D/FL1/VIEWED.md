# VIEWED — FL1 evidence (net-label-crossing law, FINISH-LINE §1 box 2)

owner: w2 (w2b)   lane: networking   claim: docs/team/claims/FL1-w2.md

## Birth — the law is born red (2026-10-31T~2300Z)

- `law-red-raw-run1.txt` — the raw-detector birth run (console, full): **490 rows / 15 concepts**,
  selftest red-proof green (the injected wire-through-label, overlapping-label pair and pill
  pass-through all fire on the live DOM; no product edits).
- `law-red-rows-raw.json` — the raw catalog (machine-readable, 490 rows, unique sigs).
- Birth frames the run itself shot sit in the run's tmpdir; the frames that document the
  defects fixed in this lane were copied to `<concept>/before/` and read one by one (below).

## Detector precision refinement (disclosed, before the freeze)

The raw detector counted crossings geometrically only. Two paint-order truths the PNGs show:
1. a stroke painted BEFORE an opaque box (card/pill) is HIDDEN beneath it — the dns s3
   silence-card class, the tcp-udp phone chips — not a learner-visible defect;
2. the w3 dns-s4 class (stroke painted AFTER the pill) is the real "line through a label".
The law now models occlusion (opaque rect painted after the line hides it) and the selftest
pins BOTH orders (stroke-over-pill fires; pill-over-stroke stays silent). The refined catalog
(`law-red-rows.json`, run 3) is the freeze baseline; the raw catalog stays for honesty.

## Birth frames read (before-frames, per concept — every one opened at 100 %)

- dns/before/fl1-dns-s4-ar-1440.png — the dashed return stroke runs straight THROUGH the
  «93.184.216.34» pill, dashes visible inside the pill on both sides of the label (the w3
  dns-s4 class, live on the desktop surface). Matches law row dns s4 ar@1440.
- dns/before/fl1-dns-s3-ar-1440.png — «إحالة إلى خادم .com» caption sits ON the amber dashed
  query curve; the root→TLD vertical dashes start inside «الخادم الجذري»; the bottom hint
  «الجذر يُحيل…» touches the frame's bottom centre tick. Matches law rows dns s3 ar@1440.
- dns/before/fl1-dns-s2-ar-1440.png — «استعلام تِكراري» rides the violet dashed chain curve.
- tcp-udp/before/fl1-tcp-udp-s2-ar-1440.png — the device lifelines start inside the
  «العميل»/«الخادم» device labels; the SYN-ACK and ACK wires run behind/through their pills
  unbroken. Matches law rows tcp-udp s2 @1440.
- tcp-udp/before/fl1-tcp-udp-s3-ar-1440.png — same lifeline class; the retransmit wire
  strikes the «seq=2000 ⟳» pill.
- tcp-udp/before/fl1-tcp-udp-s4-ar-1440.png — every datagram caption sits ON its wire
  (text over line, visible strike-through), «العميل»/«الخادم» lifeline class again.
- tcp-udp/before/fl1-tcp-udp-s2-ar-390.png — phone handshake: the wires run behind the
  SYN/SYN-ACK/ACK pills unbroken (occluded class — exempt after the occlusion model, the
  pills' authored widths stay as hygiene).
- dns/before/fl1-dns-s4-ar-390.png (360 pair in the same run) — the phone record card's two
  rows intrude ~2 px at 360 («سجل نوع A» ∩ the record line).

## Fix rounds

(each concept below gets: one commit, before/after PNGs AR+EN at 1440/390/360 for the fixed
steps, every frame read against its step caption, MD5SUMS.txt per folder)

### tcp-udp — FIXED (this commit)
- desktop s2: lifelines start below the device labels (178); SYN-ACK wire broken behind the
  authored-w pill (240) at (608,273)/(352,327); ACK wire broken behind w=150 pill at
  (397,376)/(563,404).
- desktop s3: lifelines 168; retransmit wire broken behind w=140 pill at (402,434)/(558,447);
  «seq=1000 ✓» pill authored w=130 and lifted to y=192 (clears the wire's corner graze).
- desktop s4: lifelines 168; datagram captions move 22 u below their wires (was y+8 — the
  wire ran through the glyphs); the lost row keeps its caption beside the ✗ cross.
- phone: no scene edits — the v2 occlusion model showed the phone wire/pill findings were the
  hidden class (pills painted after the wires); hygiene widths were already authored there.

### dns — FIXED (this commit)
- desktop s2: the recursion caption lifts above the chain curve (556,238 — was (600,250) on
  the curve).
- desktop s3: the referral caption grows leftward via phys="end" at x=776 (the middle anchor
  reached x≈795; the vertical referral dashes struck it); the rootHint lifts to y=506 clear
  of the frame's bottom centre tick (480, 522..534).
- desktop s4: the return stroke breaks behind the pill (519/381 gap edges) — the w3 class on
  the desktop surface.
- phone s4: the record card grows 120→128 and the rows split to a 58 u rhythm (the ~2 px
  intrusion at 360 gone).
