## Audit round — ORDERS 2026-10-30 04:45 (w3, the pill∩line family)
The dns s4 reject generalized: no line strikes through a pill; a pill
that rides a line keeps the line painted BEHIND it. tcp-udp audit
(w3's own walkthrough, one concept):
- Law 10 in tests/ci/tcp-udp-scene.test.mjs (born green, red-proof via
  the SELFTEST — the sampler must fire on the synthetic dns strike and
  stay silent on the gapped fix): s2's three handshake chips ride their
  arrows (samples inside each pill box) and every arrow paints BEFORE
  its chip; the lifelines stay +2 u clear of all three pills; s3's
  delivered/lost/retransmit pills ride their lines (paint order pinned)
  and the lost line stays clear of the other two pills; s4's row
  template paints its line behind the row label; s1/s5 have no
  line∩pill surface (s1's only line is the TCP icon's chain ticks).
- All 10 frames re-shot this run (s1–s5 × AR/EN, 390×844 un-aided,
  IHDR + md5 uniqueness), MD5SUMS.txt merged. Read protocol: s2+s3
  (the law-relevant steps) at 100 % full size in both langs; s1/s4/s5
  via full-width 3-up sheets. Verdict: NO DEFECTS — the w4 fixes
  (the s3 pill sized off the cross, 7.8 u clearance) and w2's graze
  tightening hold in both langs; the handshake arrows enter/exit
  behind their chips cleanly.
- scripts/d14tcpudp-scene-shots.mjs added (the d14dns pattern, DW_ONLY
  retakes + MD5SUMS.txt merge).

# VIEWED — tcp-udp after shots (L10, opened one by one; not from code)

tcp-udp-s1-ar-390-after.png — two stacked protocol cards: TCP (chain-of-4 icon) and UDP (five free circles), big 52 u names; panel: الموثوق · مرتَّب · بطيء نسبيًا / سريع · بلا اتصال · بلا ضمان rows + the two traits — matches caption (two protocols, two philosophies): yes
tcp-udp-s1-en-390-after.png — TCP and UDP cards with the same icons, "Reliable · ordered · slower" / "Fast · connectionless · no guarantees" — matches caption: yes
tcp-udp-s2-ar-390-after.png — العميل/الخادم lifelines with the three causal chips carrying the REAL fields (SYN seq=1000, SYN-ACK seq=2000 ack=1001, ACK ack=2001) and "الاتصال ESTABLISHED ✓" — matches caption (the three-way handshake): yes
tcp-udp-s2-en-390-after.png — Client/Server lifelines, the same three chips in English, "Connection ESTABLISHED ✓" — matches caption: yes
tcp-udp-s3-ar-390-after.png — seq=1000 ✓ delivered (check), seq=2000 ✗ lost (cross), the full-width "… صمت … لا إعادة إرسال قبل انتهاء المهلة" silence band, seq=2000 ⟳ retransmitted — matches caption (the price of reliability): yes
tcp-udp-s3-en-390-after.png — same story in English with the silence band "… silence … no retransmit until the timeout expires" — matches caption: yes
tcp-udp-s4-ar-390-after.png — five datagram rows streaming client → server, row 3 dashed red with ✗ and "ضاعت — ولا إعادة إرسال"; panel: the udpHint — matches caption (UDP speed, one lost without ceremony): yes
tcp-udp-s4-en-390-after.png — "datagram 1…5" rows, the third dashed red with "Lost — and never retried" — matches caption: yes
tcp-udp-s5-ar-390-after.png — six full-width use-case rows (HTTP/HTTPS, SSH, Email SMTP → TCP; Video Stream, VoIP Calls, Online Gaming → UDP); panel: "القاعدة: الكمال يختار TCP، والآنية تختار UDP" — matches caption (when to use which): yes
tcp-udp-s5-en-390-after.png — the same six rows in English — matches caption: yes
tcp-udp-loop-ar-390-after.png — the loop at 390: TCP/UDP lifelines, the three handshake chips (SYN, SYN-ACK, ACK) at 13 u+ rendered, the 17 px packet dot on the right lifeline — matches the loop caption (handshake alternating with UDP flow): yes
tcp-udp-loop-en-390-after.png — same loop in English with the 17 px packet visible — matches caption: yes

L9 gate: tcp-udp-vt.json — checked 30 (1 concept × 3 vps × 2 langs × 5 steps), totals clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 · bidi 0 (exit 0).
D18 rerun: audit-pass-a-tcp-udp.json — the tcp-udp row lifted to ≥ 12 px rendered at 390 (hOverflow 0).

## L21 DEBT BATCH (2026-10-29, w2 — cross-lane touch, w3 notified)
The two gate-listed graze entries (w2-owned, P0b first run): the
«seq=2000 ✗» pill label's trailing ✗ box grazed the separate Cross
icon's bounding circle 11×8.3 u (box-corner; the pixels showed
clearance). The entries' own deleteWhen — "tighten if a re-shoot
touches either element" — fired with this batch (the allow-list is
being emptied), so the Cross moved 12 u right (452→464): the label box
and the circle no longer touch on the gate's model either, and the
silence card below (top 348) stays clear (circle bottom 346.2).
NOTE for w3 (the scene's lane owner): this is a one-line geometry
nudge in your file, documented here and in docs/team/status/w2.md —
revert or re-tune freely if the tcp-udp loop work moves the row.
Re-shot s3 AR+EN (full 390×844) + the tightest-label crops, all read:
- `tcp-udp-s3-en-390-after.png`: clean — pill wraps «seq=2000 ✗», the
  cross clear of it and of the silence line; proof:
  `tcp-udp-s3-en-zoom-lost-cross.png`.
- `tcp-udp-s3-ar-390-after.png`: clean — same geometry, the mono token
  identical in AR; proof: `tcp-udp-s3-ar-zoom-lost-cross.png`.

## v2 (same batch, after w4's round-2 laws landed on dev)
Re-landing this batch on the post-clobber dev surfaced w4's new
GLYPH-ON-CONTAINER law: the 12 u cross nudge still left the cross
straddling the wide lost pill's body (an unnamed glyph firing). Honest
fix instead of a named entry: the lost pill is SIZED TO ITS LABEL
(w 400→240 = the gate's 218 u metric + 22) and seated at x=300 — the
cross (464,322, just past the lost segment's end) now clears the pill
body by ~7.8 u and keeps 1.8 u above the silence card. Re-shot s3
AR+EN + crops, all re-read:
- `tcp-udp-s3-en-390-after.png` + `tcp-udp-s3-en-zoom-lost-cross.png`:
  clean — pill wraps «seq=2000 ✗», the cross fully clear of pill and
  card.
- `tcp-udp-s3-ar-390-after.png` + `tcp-udp-s3-ar-zoom-lost-cross.png`:
  clean — same geometry, the mono token identical in AR.
