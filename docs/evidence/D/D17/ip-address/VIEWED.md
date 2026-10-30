# VIEWED — D17-net / ip-address (w5) — §8 teaching-text weave, networking 1/15

Opened by w5 before push (L10): all 20 full-viewport shots + all 20 narration-card
crops, this machine, this session, via scripts/d17-shots.mjs (card-anchor framing,
DW_COURSE=networking added this commit — same file w1 credited for the rb-* set).
390 titles fully visible below the sticky header; 1440 frames the stage+panel grid.

## Per-frame lines (the crop proves the narration card; 15:07 #3)

- s1 ar 390 — clean. Crop verifies الفكرة (بطاقة 192.168.1.10 فوق جهازكم)/مثال بالأرقام (أربعة أرقام مفصولة بنقاط، لا عنوانين متطابقين)/خطأ شائع (العنوان محفور في الجهاز — لا؛ الشبكة تمنحه)/في الواقع (DHCP تلقائيًا، 127.0.0.1 للحديث المحلي) legible; title «ما هو عنوان الـIP؟» fully visible.
- s1 en 390 — clean; crop verifies full text ("on stage a card reads 192.168.1.10 above your device wired to the router"; DHCP; 127.0.0.1).
- s1 ar 1440 — clean; stage: حاسوبكم + الموجِّه، chip 192.168.1.10، بطاقة العنوان «هوية فريدة لا تتكرر على الشبكة» — digit-exact with the narration.
- s1 en 1440 — clean; "Your device + Router", Address card "192.168.1.10 / A unique identity, never repeated on the network".
- s2 ar 390 — clean. Crop verifies 192 و168 و1 و10 (bidi runs correct, digits attach right)، من 0 إلى 255، 11111111 وهو 255، خطأ شائع (256 — لا؛ تبدأ من الصفر)، في الواقع (ipconfig/ifconfig، IPv4) — no RTL scrambling.
- s2 en 390 — clean; crop verifies ("four cards on stage read 192, 168, 1 and 10"; "0–255"; "11111111 is exactly 255"; 256 vs 255; ipconfig/ifconfig).
- s2 ar 1440 — clean; أربع بطاقات 192/168/1/10 مع «0–255» فوق كل بطاقة وثُمانية 1–4 تحتها، «أربع ثُمانيات · كل واحدة من 0 إلى 255».
- s2 en 1440 — clean; Octet 1–4 cards with 0–255 range labels, "Four octets · each ranging 0–255".
- s3 ar 390 — clean. Crop verifies 00001010 ×2 digit-exact، ⁦8 + 2 = 10⁩ renders LTR inside the isolate (matches the stage sum panel — the old bare form would have visually reversed to "10 = 2 + 8")، الأوزان 128…1 read correctly RTL، خطأ شائع (المواضع متساوية — لا)، في الواقع (32 بتًا خامًا، Wireshark).
- s3 en 390 — clean; crop verifies ("written 00001010"; "8 + 2 = 10"; weights 128, then 64, 32, 16, 8, 4, 2 and 1; Wireshark).
- s3 ar 1440 — clean; صف البتات 00001010 مع الخليتين المضيئتين 8 و2 فوقهما، لوحة الجمع «8 + 2 = 10 — البتات المضاءة تجمع لتكوّن 10».
- s3 en 1440 — clean; bit row 00001010, lit cells 8/2, sum panel "8 + 2 = 10 / Lit bits sum up to 10".
- s4 ar 390 — clean. Crop verifies قناع ⁦255.255.255.0⁩ ×3 (isolates hold)، أول 24 بت/آخر 8 بتات، عنوان الشبكة ⁦192.168.1.0⁩ في البطاقة الزرقاء، خطأ شائع (القناع يُرسل للوجهة — لا؛ يُقرأ محليًا)، في الواقع (⁦192.168.x.x⁩ و⁦10.x.x.x⁩ محجوزة).
- s4 en 390 — clean; crop verifies ("first 24 bits… last 8 bits"; "192.168.1.0 on the blue card, while 10 remains"; 255.255.255.0 ×2; 192.168.x.x and 10.x.x.x).
- s4 ar 1440 — clean; 24 مربعًا أزرق (جزء الشبكة) + 8 مرجانية (جزء المضيف)، شريط 255.255.255 + .0، بطاقتا ⁦192.168.1.0⁩ و10.
- s4 en 1440 — clean; Network/Host portion bit row, mask strip 255.255.255 | .0, Network address 192.168.1.0 + Host 10 chips.
- s5 ar 390 — clean. Crop verifies الفكرة (بتات المضيف وحدها، أي بت من الـ24 الأخرى شبكة جديدة)/مثال (فصير 8 أو 2 بدل 10، عنوان الشبكة يبقى ⁦192.168.1.0⁩)/خطأ شائع/في الواقع (NAT)/سؤال سريع أ) ب) ج) + «الجواب: ب — بتات الشبكة هي هوية الشارع».
- s5 en 390 — clean; crop verifies the quick check a) b) c) + "Answer: b — the network bits are the street's identity; changing them is a different network."
- s5 ar 1440 — clean; المسرح التفاعلي: جزء الشبكة (24) / جزء المضيف (8)، الأرقام 192/168/1/10 تحت الصف، بطاقتا عنوان الجهاز 192.168.1.10 وعنوان الشبكة 192.168.1.0، «انقروا على أي بت وشاهدها الفرق».
- s5 en 1440 — clean; interactive row, Device address 192.168.1.10 / Network address 192.168.1.0, "Click any bit and watch the difference…".

## Honest notes

1. **Number provenance** — every narration number re-verified from the scene module this session (read-only): ip-address-scene.tsx:17 OCTETS [192,168,1,10]; :39–46 bits state + toggleBit (host-bit flip → 8 أو 2 بدل 10 is arithmetic on the weight-8/weight-2 lit bits); :177 bits row [0,0,0,0,1,0,1,0] // 00001010; :232 sum panel " = 10"; :263/:349 isNet = i < 24 (24/8 split); :286–291 mask 255.255.255 + .0. The stage renders the same values digit-for-digit in both languages (checked on the 1440s).
2. **Isolate discipline (rb-frames precedent):** every punctuation-bearing Latin token in AR (192.168.1.10, 255.255.255.0, 192.168.1.0, 127.0.0.1, 192.168.x.x, 10.x.x.x, and the 8 + 2 = 10 expression) is wrapped LRI…PDI; plain tokens (DHCP, NAT, IPv4, Wireshark, ipconfig, ifconfig) ride bare. Balanced pairs verified programmatically on the yaml (U+2066 count == U+2069 count per narration).
3. **1440 crops are partial by design:** at 1440 the narration card starts below the fold, so the crop proves title + first lines only; the tightest-text proof at 1440 width is the full-viewport shot (panel bottom visible at 844+ scroll for 390 — full card text verified on the 390 fulls + crops).
4. **.first compile storm:** dev-mode recompiled the route ~50 s/request under the shared box's memory pressure; the script now waits for the narration h2 to mount (240 s ceiling) before settling — one 90 s re-run loop happened mid-run (the earlier blank-frame defect class), all 20 final PNGs verified non-blank and unique.
5. Census unchanged (no quiz touched): every bank present, 218 questions total — per-module split in the census output quoted in the claim. Parity/generated-registry/no-inline-bilingual/no-arabic-literals/text-dir/plausibility + ip-address-scene/-loop all green pre-push.
