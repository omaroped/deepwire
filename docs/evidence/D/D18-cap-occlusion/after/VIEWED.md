# VIEWED — D18 cap-occlusion after-frames (w0b)

Law: card bbox ∩ (nodes ∪ connectors ∪ labels) = ∅, every phone-visible
concept × step 1–5, 390×844 + 360×740, AR+EN
(tests/ci/d18-cap-occlusion.test.mjs — ORDERS 08:58; born red unwired
f5e4034e: 880 rows / 313 red; green after the fix 449ba31e: 880 rows /
0 red, wired a69707a2 as test:ci's last link).

**Fix (layout, never text):** the caption card docks BELOW the stage —
MPanel portals it to the end of the narration card (the side column
sits below the stage column on the phone); globals.css §7b r2 retired
the r1 sticky band. No scene svg byte, no authored viewBox unit, no
font size changed.

These 30 frames are the AFTER state of the Director's three named
offenders, shot on the PUSHED fix commit 449ba31e (standalone build,
device scale 2, serviceWorkers blocked, full-hash terms seed — no
consent banner in any frame). Per case: `-sN.png` at rest, 
`-sN-caption.png` with the narration card scrolled to its end (the
docked panel fully legible; internal scroll only), and — for the six
360 cases, where the bounded 154 px frame shows only the scene's top —
`-sN-stagescroll.png` with the STAGE's internal scroller at its end,
proving the whole scene reachable. Every frame was VIEWED at 100 % and
checked against its own caption; MD5SUMS in MD5SUMS-after.txt.

## dns s3 — «The root refers, never answers» / «الجذر يُحيل ولا يجيب»

- after-ar-390-dns-s3.png — stage whole: resolver, root server, «؟ .com»
  pill, the referral dash, «إجابة إلى خادم .com». Nothing under any
  card — the card is not over the stage at all. Narration matches
  (root refers, answers with a referral). Docked panel below the
  card's fold (long narration).
- after-ar-390-dns-s3-caption.png — panel legible: «لا يعرف العنوان
  النهائي — لكنه يعرف من يسأل عنه دائمًا.» / «الجذر يُحيل، والمُحلِّل
  … هو من يجيب» — matches the referral dash to .com in the scene.
- after-en-390-dns-s3.png / -caption.png — scene: Resolver, Root
  server, «.com ?», dashed referral + "Referral to the .com server" —
  exactly the caption's promise ("a dashed arrow labelled: referral to
  the .com server"). Panel: "It never knows the final address — but it
  always knows who to ask." / "The root refers; the authoritative
  server answers". Match.
- after-{ar,en}-360-dns-s3.png — the bounded 360 frame shows the
  scene's top (AR: resolver row; EN: the wrapped in-scene header);
  the rest is ONE STAGE-SCROLL away — no card covers anything.
- after-{ar,en}-360-dns-s3-stagescroll.png — the whole referral chain
  visible in frame (root → dash → .com server + label + pill). Match.
- after-{ar,en}-360-dns-s3-caption.png — docked panel legible, same
  teaching lines as 390. Match.

## tcp-udp s2 — «The three-way handshake» / «المصافحة الثلاثية»

- after-ar-390-tcp-udp-s2.png — ALL THREE arrows visible: «SYN
  seq=1000», «SYN-ACK seq=2000 ack=1001», «ACK ack=2001» + «✓ الاتصال
  ESTABLISHED». The 08:58 finding ("at 390 it clips the ACK pill") is
  gone — the ACK pill is whole. Narration matches (SYN → SYN-ACK →
  ACK → ESTABLISHED).
- after-en-390-tcp-udp-s2.png / -caption.png — same, EN; panel:
  "Connection ESTABLISHED ✓" — matches the scene's green line.
- after-{ar,en}-360-tcp-udp-s2.png — at rest the 360 frame shows the
  lifelines + the SYN pill; SYN-ACK/ACK are one stage-scroll away
  (no card anywhere).
- after-{ar,en}-360-tcp-udp-s2-stagescroll.png — ALL THREE arrows +
  «✓ الاتصال ESTABLISHED» / "Connection ESTABLISHED ✓" fully visible
  IN the 360 frame — the exact arrows the Director said the card used
  to cover. Match with the caption.
- after-{ar,en}-360-tcp-udp-s2-caption.png — panel: «الاتصال
  ESTABLISHED ✓» / "Connection ESTABLISHED ✓". Match.

## router-switch s3 — «Broadcast reaches everyone» / «البث يصل إلى الجميع»

- after-ar-390-router-switch-s3.png / after-en-390-router-switch-s3.png
  — the WHOLE scene at rest: the switch, all five device spokes,
  «رسالة بث» / "a broadcast message", «البث لا يمر» ✗ / "broadcasts
  don't cross", the router + cloud, and the «سياح نطاق البث» /
  "broadcast-domain fence" pill — the 08:18 victims (the fence label,
  the lower devices) all visible. Narration matches (broadcast leaves
  the switch toward the five devices at once; only the router stops
  it).
- after-{ar,en}-390-router-switch-s3-caption.png — panel: «البث يخرج
  من كل المنافذ في أن واحد — ولا يتوقف إلا عند الموجّه» / "broadcast
  leaves every port at once — and stops only at the router" — the
  exact caption the 08:18 order said was hidden. Match.
- after-{ar,en}-360-router-switch-s3.png — at rest the fence pill, the
  switch, the message pill, ✗, router and cloud are visible; the two
  lower device spokes are one stage-scroll away (no card).
- after-{ar,en}-360-router-switch-s3-stagescroll.png — the whole
  scene, including the two lower devices and the fence pill, in frame.
  Match.
- after-{ar,en}-360-router-switch-s3-caption.png — docked panel
  legible, same lines as 390. Match.

## Numbers cross-check (machine, from the green census)

- 880 rows green / 0 red; the 560 no-card rows are SET-IDENTICAL to
  the red census's (no card silently vanished with the fix — checked
  programmatically); the 320 card rows are 100 % `docked`.
- the red catalog's named rows are among the fixed: dns s3 (13 shapes
  under the card at 390 EN → 0), tcp-udp (the handshake arrows → 0),
  router-switch (14/20 → 0/20).

## Disclosures (row-level, honest)

- The docked panel's at-rest visibility depends on the step's
  narration length: short narrations show the panel's top edge at
  rest; long ones leave it one internal scroll away — the
  `-caption.png` frames prove it fully legible. This is the
  Director's sanctioned layout class («put the card below the stage
  or collapse it on phones»), strictly more accessible than collapse:
  no interaction to discover, it sits in the reading flow below the
  narration.
- At 360 the stage frame is 154 px and the portrait-authored scenes
  scroll INSIDE it at full authored scale (the d18-fit debtTallComp
  class — never covered, never shrunk; a scene redraw at a shorter
  aspect remains the scene owners' debt). The `-stagescroll.png`
  frames prove the whole scene reachable.
- The scene svgs keep their authored scale everywhere (the ≥ 12 px
  text floor and w2c's authored viewBox units untouched —
  d18-phone re-ran green).
