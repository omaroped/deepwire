# VIEWED — tls after shots (L10/L23: every line written AFTER opening
# the file listed; nothing here is claimed from code or intent)

tls-s1-ar-390-after.png — العميل/الخادم lifelines, ClientHello chip, the message card (أطقم التشفير / TLS_AES_128_GCM_SHA256… / مفتاح مؤقت (ECDHE)); the violet drift bar is an UNDERLINE below the مفتاح مؤقت (ECDHE) line with a clear gap — no glyph touches it (ORDERS 15:10 fix 1, redo 15:37) — matches caption (the first greeting): yes
tls-s1-en-390-after.png — same card in EN: "cipher suites / TLS_AES_128_GCM_SHA256… / ephemeral key (ECDHE)"; the violet bar underlines the whole "ephemeral key (ECDHE)" line from below with a clear gap (fix 1) — matches caption: yes
tls-s2-ar-390-after.png — ServerHello + Certificate chips, المختار chip on its own row, the chain سلسلة الثقة (example.com → شهادة وسيط), and the trust-store row: مخزن الثقة في المتصفح + شهادة جذر side by side, the root chip ending ~30 u INSIDE the band's right edge — nothing runs past the dashed band (ORDERS 15:37 root-chip fix) — matches caption (the chain of trust): yes
tls-s2-en-390-after.png — "browser trust store" + "root cert" side by side inside the dashed band; the root-cert pill ends clearly inside the band (no overflow past x 880 u) (root-chip fix) — matches caption: yes
tls-s3-ar-390-after.png — مفتاح خاص a/b cards, the A = g^a / B = g^b chips ON the wire (the wire visible in the gap between them), and the المتنصت box BELOW the wire row with its own dashed leader up to it — it covers nothing that crosses (ORDERS 15:10 fix 3, redo 15:37) — matches caption (the key that never traveled): yes
tls-s3-en-390-after.png — private key a/b cards, A/B chips on the wire, "the tap" box below the wire row with its dashed leader through the chip gap; the scrambled-bytes strip sits under the tap label inside the box (fix 3) — matches caption: yes
tls-s4-ar-390-after.png — the scrambled packet box mid-wire, محتوى مبهم chip, تُفك فور الوصول badge; panel rows AES-GCM · تشفير متماثل ×2 + the key line — matches caption (the encrypted session): yes
tls-s4-en-390-after.png — scrambled contents box, "unlocks on arrival" badge, panel rows + the key line — matches caption: yes
tls-s5-ar-390-after.png — Finished · الخادم with the green arrow from the server ENDING at the pill's right edge, then Finished · العميل with the cyan arrow from the client ending at its left edge, تأكيد السلامة, padlock + https, and جولة واحدة · 1-RTT on its own row — the AR text sits fully INSIDE the pill (ORDERS 15:10 fix 4, redo 15:37) — matches caption (Finished and the padlock): yes
tls-s5-en-390-after.png — "Finished · server" / "Finished · client" with the connectors ending at the pill edges (8 u of air, no line through any text), "integrity sealed", padlock + https, and the "one round trip · 1-RTT" pill sized from its text — "one" is inside the pill (fix 4) — matches caption: yes
tls-loop-ar-390-after.png — the loop at 390: the three causal handshake lanes (ClientHello, ServerHello + Certificate, Finished), 1-RTT, the data blocks at the bottom — matches the loop caption: yes
tls-loop-en-390-after.png — same loop in EN — matches the loop caption: yes

Honesty note (L23): s4 ×2 had NO code change in this redo and are
BYTE-IDENTICAL to the committed shots (6b04310d / c01b567b) — untouched,
not fixes. The two loop shots differ in bytes from the committed ones
only because the loop is a live animation (frame phase at capture);
their content matches the captions and no loop code changed in this
redo (git diff: no loop file in the commit's source hunks).

MD5SUMS (first 8 hex, the redo shoot of 15:25Z; s4 = the committed bytes):
967963e6 tls-loop-ar-390-after.png    85b74f87 tls-loop-en-390-after.png
19295f32 tls-s1-ar-390-after.png      1abb9a2d tls-s1-en-390-after.png
9f3d7273 tls-s2-ar-390-after.png      a78391f0 tls-s2-en-390-after.png
d9750132 tls-s3-ar-390-after.png      0895efb4 tls-s3-en-390-after.png
6b04310d tls-s4-ar-390-after.png      c01b567b tls-s4-en-390-after.png
91a3ad34 tls-s5-ar-390-after.png      5e306776 tls-s5-en-390-after.png

L9 gate: tls-vt.json — checked 30 (1 concept × 3 vps × 2 langs × 5 steps),
totals clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 · bidi 0 ·
stageclip 0.
D18 audit: audit-pass-a-tls.json — rendered max 14.08 px at 390, hOverflow 0.
Law gate: tls-scene.test.mjs PASS — now pins the four geometries (s1
underline gap + width, s2 chip inside the band, s3 tap below the wire with
its leader, s5 pill widths from the documented text model + connector tips
4–24 u short of the pill edges).
