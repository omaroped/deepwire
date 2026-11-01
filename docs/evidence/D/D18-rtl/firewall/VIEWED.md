# VIEWED — D18-rtl L3 extension: firewall AR mirror (w4d, 2026-11-01)

Law: tests/ci/rtl-arrows.test.mjs L3 pin `startRightOfEnd:الشبكة
الداخلية|الإنترنت@1` (grow-only ratchet +1 concept — the tcp-udp claim note's
second published item; the "طلب خارج left-flowing" defect).

- law-red-rtl-firewall.txt: **2 failures on the pre-fix tree** (the vpn fix
  intentionally stashed for this round — its 4 rows re-red in this log and are
  re-proven green in law-green-rtl-vpn.txt + the final all-green run) — s1
  «الشبكة الداخلية» cx 89.4 LEFT of «الإنترنت» 307.7 at 390 (83.8 vs 282.7 at
  360): the wall's inside sits on the LTR start side and «طلب خارج» flows
  left→right.
- law-green-rtl-firewall.txt (same file as law-red-rtl-http-https.txt — one
  run, two roles, disclosed): post-fix — firewall ✓ both viewports; the
  http-https pins RED (6 rows) as that commit was not yet applied.

## Fix

`firewall-scene-mobile-steps-ar.tsx` (NEW, the vpn/tcp-udp/dhcp precedent):
AR renders the point-mirror — the internal network + the learner's devices on
the RIGHT (RTL start), the internet cloud LEFT; «طلب خارج» flows right→left
through the arch; replies return left→right and stop at the wall's LEFT face;
the deny bin mirrors to the wall's RIGHT. Every horizontal coordinate is
960 − x (rects mirror by their right edge); prose anchors swap start/end; the
wall glyph and the centred chips are horizontal-symmetric and stay. The
switcher firewall-scene-mobile.tsx picks by `L.lang` (labels tree carries the
lang key). EN steps file byte-untouched; desktop scenes untouched.

## Every frame, read against its caption and its code line

Probes are live DOM measurements (shots-audit-*.jsonl); dsf 2,
reducedMotion=reduce (END-state stills), terms pre-seeded, fonts awaited.

### before/ (8 frames — pre-fix tree rebuilt from stashed src)

- before-390-ar-s1 — DEFECT VISIBLE: «الشبكة الداخلية» zone + its 3 devices
  LEFT (cx 89.4), «الإنترنت» cloud RIGHT (cx 307.7); «بوابة واحدة» chip +
  «جدار الحماية» wall centred; caption card «الحارس عند البوابة» 1/5 with
  its narration (three devices outside… one gate) matching the frame.
  Code: firewall-scene-mobile-steps.tsx s1 (zone rect@78, devs@68–72,
  wire@108, cloud@109–111).
- before-360-ar-s1 — same defect at 360 (83.8 vs 282.7); the at-rest r4
  stage card shows the clipped sliver state (pairs with after).
- before-ss-360-ar-s1 — the stage CENTRED in its card: internal zone LEFT,
  cloud RIGHT (probes 83.8/282.7 cy 240.1/324.1); caption card unclipped.
- before-390-ar-s3 — DEFECT VISIBLE: «طلب خارج» chip cx 121.1 at the
  laptop's LEFT side; the request flows LEFT→RIGHT through the arch toward
  the cloud on the RIGHT; the reply stops at the wall's RIGHT face with the
  red ✗; caption «الحارس النسي» 3/5 narration matches («…يعود الرد الأحمر
  المتقطّع فيُوقَف عند الجدار بعلامة ✗»). Code: firewall-scene-mobile-steps.tsx
  s3 (laptop@206, wire@211–214, chip@215, reply@219–221).
- before-1440-ar-s1 / before-1440-en-s1 — the DESKTOP scene (LTR-locked by
  design, GAPS §5.4): internal LEFT / cloud RIGHT, DWG NET-14 · FIREWALL
  plate, caption card matches. Regression baselines.
- before-390-en-s1 / before-360-en-s1 — EN phone: "the internal network"
  LEFT, "the internet" RIGHT — the LTR reference that must not move.

### after/ (8 frames — the fix tree)

- after-390-ar-s1 — FIXED: «الشبكة الداخلية» zone RIGHT (rect x=620 w=320,
  firewall-scene-mobile-steps-ar.tsx:73; label :74), devices 860/860/720
  with their funnel wires mirrored (M ${d.x−30} … C 660 … 498−i·4 :86),
  «الإنترنت» cloud LEFT (cx 82.3; Device 160,300 :104, label :105), the
  outgoing wire M 438 300 L 220 300 flows right→left (:103). Law ✓
  (300.6 > 82.3). Caption card 1/5 unclipped, text matches.
- after-360-ar-s1 — the mirror holds at 360 (276.3 vs 77.3, law ✓).
- after-ss-360-ar-s1 — VIEWED whole: zone RIGHT, wall centred with «بوابة
  واحدة», cloud LEFT, caption card below unclipped (screenshot read).
- after-390-ar-s3 — FIXED: laptop RIGHT (850 :195), «طلب خارج» chip cx 268.9
  riding the request's right→left path (M 800 300 C 680 400 580 424 494 424
  M 466 424 C 340 424 240 380 204 320 :201 — the EN path point-mirrored, so
  the flow dots travel device→arch→cloud), the reply returns from the LEFT
  cloud and stops at the wall's LEFT face (M 200 350 C 300 400 380 396 432
  382 :208) with the ✗ at 416,380 (:209) and «الرد أُوقفت» chip LEFT
  (230,455 :210). Caption 3/5 «الحارس النسي» + narration matches the frame.
- after-1440-ar-s1 / after-1440-en-s1 / after-390-en-s1 / after-360-en-s1 —
  **byte-identical to their before twins** (cmp: 0) — desktop + EN phone
  compositions untouched, proven at the byte level.

## Honest notes

- s2/s4/s5 carry no pin and no frame (composition-only mirrors — the rules
  card's rows now end-anchor at :142 with the evaluation arrow on the card's
  RIGHT edge (:152–153) and the verdict column LEFT (:160,168); the stateful
  ledger is symmetric, the request/reply/fake-reply wires mirror (:256,
  :263–264, :268–270); s5's port chips read from the cloud side at cx 200
  (:305) with flows rightward into the wall (:306) and the deny bin on the
  wall's RIGHT (:327)). Their truth: the law renders every pinned page green
  + net-label-crossing below. The tcp-udp precedent framed a subset too.
- Label-crossing gate: CONCEPTS=vpn A/B (the vpn commit's evidence) proved
  the s1-s4 phone-corpus rows pre-existing (w2c4's claimed lane, messaged
  20261101T1420Z). firewall's own rows are untouched by this diff — its
  4 rows (net truth s5 addendum) were fixed by w2c4 earlier; my diff changes
  only the AR phone composition, and the pin's own render is the law's.

MD5SUMS: MD5SUMS-firewall.txt (16 PNG frames + 2 audit jsonl + the 390 label-crossing run log).
