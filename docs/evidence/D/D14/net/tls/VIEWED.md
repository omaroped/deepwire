# VIEWED — tls after shots (L10, opened one by one; not from code)

tls-s1-ar-390-after.png — العميل/الخادم lifelines, the ClientHello chip, the message card (أطقم التشفير / TLS_AES_128_GCM_SHA256… / مفتاح مؤقت (ECDHE), the violet drift bar now an UNDERLINE below the label with an 8 u gap — ORDERS 15:10 fix 1) — matches caption (the first greeting): yes
tls-s1-en-390-after.png — client/server, ClientHello, "cipher suites / TLS_AES_128_GCM_SHA256… / ephemeral key (ECDHE)" card — matches caption: yes
tls-s2-ar-390-after.png — ServerHello + Certificate chips on their own row, المختار chip on its OWN row below (fix 2 — no more c|hosen clip), the chain سلسلة الثقة stacked (example.com → وسيطة → جذر), and the trust-store row: مخزن الثقة في المتصفح + شهادة جذر side by side with a 30 u gap (fix 4-class crowding gone) — matches caption (the chain of trust): yes
tls-s2-en-390-after.png — ServerHello/Certificate chips, chosen suite, "chain of trust": example.com cert → intermediate cert → root cert INSIDE the browser trust store band (no overflow) — matches caption: yes
tls-s3-ar-390-after.png — مفتاح خاص a/b cards (يرسل: A = g^a / B = g^b), the A/B chips crossing, the المتنصت box BELOW them with its own dashed leader to the wire (fix 3 — it no longer covers what crosses) — matches caption (the key that never traveled): yes
tls-s3-en-390-after.png — private key a/b cards, A = g^a / B = g^b chips, the tap box; panel rows instead of any ???? placeholder — matches caption: yes
tls-s4-ar-390-after.png — the scrambled packet box mid-wire, مُشفَّر تمامًا chip, ✎ تُفك فور الوصول badge; panel: AES-GCM · symmetric rows for العميل/الخادم — matches caption (the encrypted session): yes
tls-s4-en-390-after.png — the scrambled box, "scrambled contents", ✓ unlocks on arrival badge clear at the top; panel: symmetric rows + the key line — matches caption: yes
tls-s5-ar-390-after.png — Finished · الخادم then Finished · العميل (causal), تأكيد السلامة band, the padlock + https at left and جولة واحدة · 1-RTT chip at right (no crowding) — matches caption (Finished and the padlock): yes
tls-s5-en-390-after.png — Finished · server / Finished · client (the connectors END at the pill edges — fix 4), integrity sealed, padlock + https left, the 1-RTT pill sized from its text (w 440 — "one" no longer outside) — matches caption: yes
tls-loop-ar-390-after.png — the loop at 390: the three causal handshake lanes (ClientHello, ServerHello + Certificate, Finished), 1-RTT, the 17 px data blocks at the bottom — matches the loop caption: yes
tls-loop-en-390-after.png — same loop in English — matches caption: yes

L9 gate: tls-vt.json — checked 30 (1 concept × 3 vps × 2 langs × 5 steps), totals clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 · bidi 0 (exit 0).
D18 rerun: audit-pass-a-tls.json — the tls row lifted to ≥ 12 px rendered at 390 (hOverflow 0).

Re-shot after ORDERS 15:10 (the four collisions): all four named above by step; all 12 re-opened one by one.
