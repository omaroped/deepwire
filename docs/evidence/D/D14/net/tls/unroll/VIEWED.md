# tls unroll evidence — P0b-unroll scene 6 (076aebd0) — VIEWED.md LATE-RECORDED (disclosed)

DISCLOSURE FIRST: the original unroll session crashed before this file was
written — commit 076aebd0 (Oct 30 10:49) landed the 10 shots + the contact
sheet but NOT this VIEWED.md, and the crashed chat was recycled before it
could. The claim's "contact sheet VIEWED by w4" was true in that session and
is re-proven NOW: w4 re-viewed contact-sheet-unroll.png (10 cells, 100%) on
2026-11-01 and records the same verdict below. No file in this directory is
re-shot or edited; the record gap is the only thing this file closes.

The tls scene file is UNTOUCHED in the unroll (commit 076aebd0, zero scene
edits; all 9 resolutions gate-side via the round-5 template machinery). Per
the tcp-udp precedent (scene untouched → the accepted landing set is the
BEFORE reference), the directory holds the post-unroll set only: 10 shots
(s1–s5 AR+EN, 390×844, IHDR+md5) via scripts/d14scene-unroll-shots.mjs
(SHOT_CONCEPT=tls, SHOT_TAG=unroll).

w4 VIEWED contact-sheet-unroll.png (AR row + EN row, s1–s5) at 100% on
2026-11-01 — every frame matches its step:

- s1 «أمن طبقة النقل» / "Transport Layer Security (TLS)": ClientHello arrow,
  the greeting card (cipher suites / TLS_AES_128_GCM_SHA256 / ephemeral key
  (ECDHE)), client+server devices — AR and EN identical modulo locale.
- s2 «الشهادة وهيوية الخادم» / "the certificate and the server's identity":
  ServerHello + Certificate chips, the chosen cipher line, the chain of trust
  (example.com cert ✓ / intermediate cert ✓ / browser trust store + root
  cert), «هوية مؤكدة» / "identity confirmed".
- s3 «المفتاح الذي لم يسافر» / "the key that never traveled": private key a
  (يرسل: A = g^a) + private key b (B = g^b), the shared form A = g^ab,
  «التنصت» / "the tap" and «المفتاح لم يعبر الأسلاك قط» / "the key never
  crossed the wire" — the D16 net-truth caption (3207b61f) rendering true.
- s4 «الجلسة» / "the session": unlocks-on-arrival, the scrambled-contents
  glyph, AES-GCM · symmetric rows for «العميل»/client and «الخادم»/server,
  the session-opens note.
- s5 «الختم والانفكاك» / "Finished and the padlock": Finished·server +
  Finished·client chips, «تاكيد السلامة» / "integrity sealed", the https
  padlock, «رحلة واحدة ذهابًا وعودة: 1-RTT» / "one round trip: 1-RTT".

No blank cells, no overprints, no missing frames; the sheet's own footer
(spot-diffs vs the accepted landing, captured that session) read ~0–4%
animation-phase deltas only. BEFORE = the accepted landing set (tls-s*-390
after-shots in docs/evidence/D/D14/net/tls/), scene byte-identical.

---

# tls — DESKTOP FIX: the s2 identityConfirmed caption clears the verdict check (w4, 2026-11-01, ORDERS 04:40 / FINISH-LINE line 18)

Every PNG below was opened one by one at capture time (the Read tool), not
taken on faith. MD5s in MD5SUMS-s2desk-before.txt / MD5SUMS-s2desk-after.txt.
Captured on a local `next dev -p 3210` server of the working tree (before =
dev tip 956c6f17 + the scene file stashed = the true pre-fix x=510 state;
after = the fix tree x=530) via scripts/w4-net-desktop-shots.mjs (the
w3b-fw-dns-shots capture contract: deep-link ?step=N, transport pause,
settle budget; 1440×900 dsf-1). ?step=2 → the StepCert composition
(the route's ?step is 1-based — the lesson recorded in the http-https
round's VIEWED.md; verified in the frames: pager «2/5»).

## The finding and the fix
scene-overlap-desktop (w4, born red ORDERS 02:40): «L:identityConfirmed»
intrudes 6×16.7u into Check@445,436 — EN ONLY (the AR string
«الهوية مؤكدة» is narrower; the gate's precision selftest keeps guarding
that). Root: the caption Lbl at x=510 (anchor middle, «identity confirmed»
≈ 117u wide → left edge 451.5) met the Check box (r = 11·18/18 + 1.5 =
12.5 → right edge 457.5). Fix: caption x 510 → 530 — EN left edge 471.5,
14u clear; AR clears further; both right edges stay left of the
trust-store box (x=640, y-disjoint anyway). Gate: the live pin retired
into a red-before fixture (x 530 → 510 must fire EN, exact rects) +
green-after (live StepCert zero, both locales). Desktop gate failures
2 → 1 (subnetting StepMath w2b remains — the last live defect). Zero
ALLOWED entries.

## Frames (before / after, AR + EN, 1440×900, ?step=2)
- w4-tls-ar-s2-s2desk-before-1440.png: AR frame, pager «2/5», narration
  «الشهادة وهوية الخادم». Caption verified against tls-labels.ts AR
  («الخادم يجيب — ثم تعرض الشهادة سلسلة الثقة», chain «سلسلة الثقة»,
  store «مخزن الثقة في المتصفح», verdict «الهوية مؤكدة»). The AR verdict
  row is clear of the check (the gate's AR-precision line matches the
  pixels).
- w4-tls-ar-s2-zoom-check-caption-s2desk-before-1440.png: AR zoom
  (380,390 320×100) — ✓ then «الهوية مؤكدة», no intersection.
- w4-tls-ar-s2-zoom-check-caption-s2desk-after-1440.png: AR zoom after —
  the caption 20u further right, a comfortable gap.
- w4-tls-en-s2-s2desk-before-1440.png: EN mirror, pager 2/5, narration
  "The certificate and the server's identity". THE DEFECT VISIBLE: the
  green check circle rides ON "identity" — the leading "i" is swallowed.
- w4-tls-en-s2-zoom-check-caption-s2desk-before-1440.png: EN zoom — the
  circle over the word's first letter.
- w4-tls-en-s2-zoom-check-caption-s2desk-after-1440.png: EN zoom after —
  ✓ then a clear gap, then "identity confirmed" whole.
- w4-tls-en-s2-s2desk-after-1440.png: EN fixed frame — the verdict row
  reads clean; ServerHello/Certificate chips, the chosen-suite chip, the
  three cert cards and the trust-store box are pixel-where-they-were (the
  only delta is the caption row).

Frame-pair deltas: the caption row moves right 20 stage-units; nothing
else moves (read side-by-side, both locales). Red-before proof also
pinned in-gate (selftest fixture x 530 → 510 fires EN).
