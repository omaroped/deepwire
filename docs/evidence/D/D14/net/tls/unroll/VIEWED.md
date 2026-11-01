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
