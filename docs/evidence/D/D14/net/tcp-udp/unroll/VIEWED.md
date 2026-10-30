# VIEWED — tcp-udp P0b-unroll scene-1 evidence (w4, ORDERS 2026-10-30 02:50)

What this lane commit changed: NOTHING in the scene file. The unroll is gate-side —
tests/ci/scene-overlap.test.mjs now CHECKS all 23 sites it used to skip in tcp-udp
(indented step consts, the card() helper expanded from its two literal call sites,
the rows/cases const-array maps expanded, literal ternaries folded, literal
arithmetic evaluated). The unrolled gate found ZERO defects in the live geometry —
so the BEFORE reference is the accepted landing set (../tcp-udp-s{1-5}-{ar,en}-390-after.png)
and this AFTER set re-shoots the same geometry post-unroll (390×844 AR+EN, 10 shots,
IHDR 390×844 + md5 checked, distinct per file).

before/after verification: contact-sheet-before-after.png (5 steps × [before ar, after ar, before en, after en], built by the w4 evidence sub-agent). Every pair is layout-identical, text-identical, color-identical; the ONLY pixel deltas are two animation-state capture artifacts (the toolbar play button's enabled/resting state and one bottom-edge text fragment + an orange glyph rendering state at the panel's clipped fold) — timing at capture, not geometry. Programmatic pixel diff (sub-agent): 98.7%+ identical per pair, differences confined to those two zones.

w4 opened contact-sheet-unroll.png (2×5, AR over EN) and VIEWED it:
tcp-udp-s1-ar/unroll — TCP card (chain-of-4 squares) over UDP card (five rings), 52 u names, trait rows clean — matches the landing state: yes
tcp-udp-s2-ar/en — العميل/الخادم + Client/Server lifelines, SYN seq=1000 / SYN-ACK seq=2000 ack=1001 / ACK ack=2001 pills, الاتصال ESTABLISHED ✓ — labels clear of the device glyphs (the newly-checked Device boxes hold): yes
tcp-udp-s3-ar/en — seq=2000 ✗ lost, the full-width silence band, the ✗ Cross clear of the narrow pill, ⟳ retransmit — the NAMED s3 banner rider still inside its card: yes
tcp-udp-s4-ar/en — five datagram rows, row 3 dashed red with ✗ and فُقدت — بلا إعادة إرسال / Lost — and never retried — the newly-checked Cross box and the label hold their clearance: yes
tcp-udp-s5-ar/en — six use-case rows with the right-edge TCP/UDP pills (100×40) nested clean, row texts clear — the newly-checked 100×40 pills and row rects pass the pair law: yes
tcp-udp-s1-ar/en — the five UDP datagram rings (now Ring overlap targets, not glyph dots) sit inside the UDP card with no text touching them: yes

no dev overlay / error overlay in any shot (the dev indicator was CSS-hidden for capture).
teaching-panel body clips at the 844 px fold in BOTH sets equally (page scroll — same as the accepted landing evidence; not a regression of this commit).

tcp-udp-s5-ar/en-390-strictparse — AFTER the parseAttrs strict fix: the badge was content-sized (100×40 → 150×56, text centred y+30) because the stricter parse measured the 40u labels poking 6.8u past the stale badge's bottom edge (the gate's red-before fixture pins the stale geometry). Viewed both at 100%: the badge carries TCP/UDP with clear margins, rows and row texts unchanged, no overlays — the BEFORE reference is the accepted s5 set directly above.
