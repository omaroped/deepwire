# VIEWED — D18-rtl L3 extension: tcp-udp AR mirror (w0b, 2026-11-01)

Law: tests/ci/rtl-arrows.test.mjs L3 pin `startRightOfEnd:العميل|الخادم@2/3/4`
(grow-only ratchet +1 concept — the GAPS §5.4 row's first extension).
- law-red-rtl-tcp-udp.txt: 6 failures on the pre-fix tree — client
  «العميل» cx 68.3 vs server «الخادم» 321.8 at 390 (64.5 vs 295.5 at
  360), all three sequence steps — the dhcp defect class.
- before/: s2 (390+360 AR) and s4 (390 AR) on the rebuilt pre-fix tree:
  the learner's device sits LEFT, SYN/ACK arrows flow left→right against
  the Arabic reading direction; the narration says «العميل ... يبدأ».
- after/: s2 (390+360 AR), s4 (390 AR) + EN s2 regression: «العميل» +
  laptop on the RIGHT (RTL start side), «الخادم» LEFT, SYN flows
  right→left with heads flipped, SYN-ACK returns, the dead datagram and
  its cross mirror in s4; EN byte-identical composition (regression
  frame matches the EN file). The symmetric stacks (s1 cards, s5 rows)
  are shared — no direction content. Panel hints match the step
  captions in every frame.
- MD5SUMS-tcp-udp.txt: 7 frames.
- Next ratchet growth (published, one per commit): vpn (جهازكم 61 vs
  بوابة 329), firewall (طلب خارج left-flowing), http-https verb table
  (LTR column order). Exempt by design (measured): mac/ip token
  decompositions, packets/osi/dns vertical chains, subnetting centered
  math, tls computation column, rb-see-think-act cycle.
