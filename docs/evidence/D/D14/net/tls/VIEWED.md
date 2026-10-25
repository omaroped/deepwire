# VIEWED — tls after shots (L10/L23: every line written AFTER opening
# the file listed; nothing here is claimed from code or intent)
# Shoot of 15:51Z from the fresh build (ORDERS 16:33 fixes included).

tls-s1-ar-390-after.png — العميل/الخادم lifelines, ClientHello chip, the message card (أطقم التشفير / TLS_AES_128_GCM_SHA256… / مفتاح مؤقت (ECDHE)); the violet drift bar is an UNDERLINE below the مفتاح مؤقت (ECDHE) line with a clear gap — no glyph touches it (ORDERS 15:10 fix 1) — matches caption (the first greeting): yes
tls-s1-en-390-after.png — same card in EN: "cipher suites / TLS_AES_128_GCM_SHA256… / ephemeral key (ECDHE)"; the violet bar underlines the whole "ephemeral key (ECDHE)" line from below with a clear gap (fix 1) — matches caption: yes
tls-s2-ar-390-after.png — ServerHello + Certificate chips, المختار chip on its own row with the suite token rendering in order (now LRI…PDI-isolated — bytes unchanged vs the 15:25Z shoot: the token was already visually correct; the isolation pins it), the chain سلسلة الثقة, and the trust-store row: مخزن الثقة في المتصفح + شهادة جذر with the chip ~30 u inside the band — matches caption (the chain of trust): yes
tls-s2-en-390-after.png — "browser trust store" + "root cert" side by side inside the dashed band; the root-cert pill ends clearly inside the band (root-chip fix) — matches caption: yes
tls-s3-ar-390-after.png — مفتاح خاص a/b cards, the A/B chips ON the wire (wire visible in the gap), المتنصت box BELOW the wire row; the dashed leader stops with clear air ABOVE the box (chipTop − 4) and the strike-through byte bars are GONE — no dash touches any glyph (ORDERS 16:33 must-fix 1; zoomed x 110–290, y 380–440 to verify) — matches caption (the key that never traveled): yes
tls-s3-en-390-after.png — private key a/b cards, A/B chips on the wire, "the tap" box below with the leader stopping short of the box top; the box holds only the label now (must-fix 1; zoom verified) — matches caption: yes
tls-s4-ar-390-after.png — the scrambled packet box mid-wire, محتوى مبهم chip, تُفك فور الوصول badge; panel rows AES-GCM · تشفير متماثل ×2 + the key line — matches caption (the encrypted session): yes
tls-s4-en-390-after.png — scrambled contents box, "unlocks on arrival" badge, panel rows + the key line — matches caption: yes
tls-s5-ar-390-after.png — Finished · الخادم / Finished · العميل with connectors ending at the pill edges, تأكيد السلامة, padlock + https, and «جولة واحدة · 1-RTT» on its own row — the Latin token now reads 1-RTT in correct order (was "RTT-1"; ORDERS 16:33 must-fix 2, LRI…PDI isolation; zoom verified) — matches caption (Finished and the padlock): yes
tls-s5-en-390-after.png — "Finished · server" / "Finished · client" connectors ending at the pill edges, "integrity sealed", padlock + https, "one round trip · 1-RTT" pill sized from its text — matches caption: yes
tls-loop-ar-390-after.png — the loop at 390: three causal handshake lanes (ClientHello, ServerHello + Certificate, Finished), 1-RTT, the data blocks — matches the loop caption: yes
tls-loop-en-390-after.png — same loop in EN — matches the loop caption: yes

Honesty note (L23): the 16:33 fixes touch s3 (leader stop + bars removed)
and the AR labels (LRI…PDI). Byte deltas vs the 15:25Z shoot: s3-ar
(d9750132→820f64f0), s3-en (0895efb4→a9ccca5c), s5-ar (91a3ad34→e3aa7a5a).
s2-ar is byte-IDENTICAL (9f3d7273): the suite token was already visually
correct, the isolation only pins it — listed as unchanged, not a fix.
s1 ×2 / s4 ×2 / s5-en byte-identical (no code path touches them). The two
loop shots differ in bytes only by animation frame phase (live loop; no
loop code in the diff).

MD5SUMS (first 8 hex, shoot of 15:51Z):
19295f32 tls-s1-ar-390-after.png      1abb9a2d tls-s1-en-390-after.png
9f3d7273 tls-s2-ar-390-after.png      a78391f0 tls-s2-en-390-after.png
820f64f0 tls-s3-ar-390-after.png      a9ccca5c tls-s3-en-390-after.png
6b04310d tls-s4-ar-390-after.png      c01b567b tls-s4-en-390-after.png
e3aa7a5a tls-s5-ar-390-after.png      5e306776 tls-s5-en-390-after.png
95c92c4c tls-loop-ar-390-after.png    46e37eb7 tls-loop-en-390-after.png

L9 gate: tls-vt.json — checked 30 (1 concept × 3 vps × 2 langs × 5 steps),
totals clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 · bidi 0 ·
stageclip 0.
D18 audit: audit-pass-a-tls.json — rendered max 14.08 px at 390, hOverflow 0.
Law gate: tls-scene.test.mjs PASS — the four 15:37 geometry laws PLUS the
16:33 pins: s3 leader y2 ≤ chipTop − 4 + box painted after the leader +
no byte bars; law E: every Latin token with a hyphen or digit inside an
AR rtl string is LRI…PDI isolated (3 tokens: chosenSuite, oneRtt,
symmetricChip).
