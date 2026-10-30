# VIEWED — D17-net / dns (w5) — §8 teaching-text weave, networking 2/15

Opened by w5 before push (L10): all 20 full-viewport shots + all 20 narration-card
crops, this machine, this session, via scripts/d17-shots.mjs (card-anchor framing,
DW_COURSE=networking). s1–s2 + s4–s5 shot 04:47–05:05Z from the 04:41Z weave;
s3 RE-SHOT 09:59–10:00Z after a worked-example digit fix (note 1). 40/40 PNGs
opened at review time.

## Per-frame lines (the crop proves the narration card; 15:07 #3)

- s1 ar 390 — clean. Crop verifies الفكرة (بطاقة example.com عند جهازكم وبطاقة 93.184.216.34 عند الخادم وعلامة الاستفهام بينهما)/مثال بالأرقام (الوجهة 93.184.216.34 — أربعة أرقام مفصولة بنقاط)/خطأ شائع (المتصفح يعرف العنوان مسبقًا — لا)/في الواقع (/etc/resolv.conf و8.8.8.8) legible; title «من الاسم إلى العنوان» fully visible below the sticky header.
- s1 en 390 — clean; crop verifies the full text ("an example.com card sits at your device and a 93.184.216.34 card at the server"; "four dot-separated numbers"; /etc/resolv.conf; 8.8.8.8).
- s1 ar 1440 — clean; stage: بطاقة example.com عند المتصفح، ؟ في الوسط، 93.184.216.34 عند الخادم؛ بطاقة لماذا: «البشر يحفظون الأسماء، والموجِّهات تفهم الأرقام فقط — DNS هو المترجم بينهما» (verified against dns-labels.ts:40, read-only).
- s1 en 1440 — clean; "We browse by names, but the network speaks addresses", chips example.com / ? / 93.184.216.34, why-card "Humans remember names while routers understand numbers — DNS translates between them."
- s2 ar 390 — clean. Crop verifies الفكرة (المحلِّل يتعهّد بالسلسلة كاملة، شارة الاستعلام التكراري)/مثال بالأرقام (الأسئلة الثلاثة: من يعرف نطاق .com؟ ثم example.com؟ ثم ما عنوانه؟ — والصف السفلي 1 ثم 2 ثم 3)/خطأ شائع (المتصفح يطرح الأسئلة بنفسه — لا)/في الواقع (موجِّه منزلكم هو المحلِّل الأول).
- s2 en 390 — clean; crop verifies "three cards numbered 1, 2 and 3"; "who knows the .com domain? then who knows example.com? then what is its address?"; Common mistake; "your home router is usually the first resolver".
- s2 ar 1440 — clean; بطاقة «ثلاثة أسئلة متتالية» بالأسئلة الثلاثة، سهم متقطع بشارة «استعلام تكراري» فوقه — النص يسير بلا تقاطع مع الخط.
- s2 en 1440 — clean; "Three questions in sequence" card, "Recursive query" badge rides above the dashed arrow — no label/stroke crossing.
- s3 ar 390 — clean (RE-SHOT). Crop verifies the fixed worked example digit-tied to the s2 row: «السؤال رقم 1 من الثلاثة — «من يعرف نطاق .com؟»» + «يعلن الإحالة: اتجاه لا عنوان»؛ خطأ شائع (الجذر يملك كل العناوين — لا)؛ في الواقع (13 مجموعة جذرية، Anycast).
- s3 en 390 — clean (RE-SHOT); "Worked example: this is question 1 of 3 — who knows the .com domain? — and the dashed arrow between root and its next stop announces a referral: a direction, not an address."; "13 groups of root servers … via Anycast".
- s3 ar 1440 — clean; بطاقة الخادم الجذري «لا يعرف العنوان النهائي — لكنه يعرف دائمًا من يسأل»، شارة «.com ?»، سهم الإحالة «إحالة إلى خادم .com» بلا تقاطع نص/خط؛ التذييل «الجذر يُحيل، والخادم المرجعي هو من يجيب».
- s3 en 1440 — clean; "The root server — It never knows the final address — but it always knows who to ask.", ".com ?" chip, "Referral to the .com server" label clear of the stroke; footer "The root refers; the authoritative server answers".
- s4 ar 390 — clean. Crop verifies الفكرة (بطاقة خضراء واحدة: سجل نوع A يربط الاسم بالعنوان نهائيًا لا إحالة)/مثال (البطاقة حرفيًا: example.com → 93.184.216.34)/خطأ شائع (المتصفح يخاطب المرجعي مباشرة — لا؛ السلسلة تمر بالمحلِّل ثم الجذر ثم خادم النطاق الأعلى)/في الواقع (CNAME وMX).
- s4 en 390 — clean; "the card on stage reads literally: example.com → 93.184.216.34"; CNAME points a name to another name, MX routes mail; "the answer you get is always the product of a full chain."
- s4 ar 1440 — clean; سجل نوع A card «example.com → 93.184.216.34» digit-exact، شارة example.com ?، حبّة العودة 93.184.216.34 على السهم المتقطع والخط منكسر خلفها (w3's 04:45 fix holds)؛ ✓ أخضر؛ التذييل «الخادم المرجعي هو المالك الرسمي للسجل — إجابته نهائية» (verified vs dns-labels.ts:56).
- s4 en 1440 — clean; A-type record card, return pill 93.184.216.34 on the dashed arrow with the stroke broken behind it; footer "The authoritative server owns the record — its answer is final".
- s5 ar 390 — clean. Crop verifies الفكرة (المحلِّل يرد فورًا من بطاقة الذاكرة المؤقتة، وعدّاد TTL ينقص)/مثال (البطاقة تحفظ example.com مع 93.184.216.34، وشارة المؤقت تعرض TTL 3600s — صالحة ساعة كاملة)/خطأ شائع (خلل ضد الخصوصية — لا)/في الواقع (ذاكرة المتصفح، 8.8.8.8)/سؤال سريع أ) ب) ج) + «الجواب: ج — الإجابة محفوظة وعدّادها لم ينته، فلا سلسلة».
- s5 en 390 — clean; "the timer chip reads TTL 3600s — the answer stays valid for a full hour"; Quick check a) b) c) + "Answer: c — the answer is stored and its TTL has not expired, so no chain is needed."
- s5 ar 1440 — clean; بطاقة الذاكرة المؤقتة (Cache) «example.com · 93.184.216.34»، شارة TTL 3600s، التذييل «الاستعلام الثاني عن الاسم نفسه يُجاب فورًا من الذاكرة قبل انتهاء مدة TTL».
- s5 en 1440 — clean; Cache card, TTL 3600s chip, footer "A second lookup for the same name is answered instantly from cache until TTL expires".

## Honest notes

1. **s3 re-shoot (self-caught, law-first):** the first s3 worked example said «السلسلة هنا ثلاث محطات…» / "the chain here is three stops…" — three SPELLED out, no digit, while the teaching-text law (tests/ci/teaching-text.test.mjs, w1's) requires a real number in every worked span. Fixed in content.yaml (AR+EN) to «السؤال رقم 1 من الثلاثة — من يعرف نطاق .com؟» (digit-tied to s2's 1/2/3 row and to the referral arrow on stage), record re-emitted, gen:registry re-run, s3 re-shot (8 PNGs, 09:59–10:00Z); the law-mirror self-check on the generated record now exits 0. The other 32 PNGs were untouched by the fix (their steps' text did not change) and their mtimes (04:47–05:05Z) postdate the 04:41Z weave.
2. **Number provenance** — every narration number re-verified read-only from the scene modules this session: dns-labels.ts + dns-scene-mobile-steps.tsx (example.com → 93.184.216.34, A record, the three-questions row 1/2/3, referral label, TTL 3600s chip, cache card example.com · 93.184.216.34). The stage renders the same values digit-for-digit in both languages (checked on the 1440s).
3. **Isolate discipline (rb-frames precedent):** punctuation-bearing Latin tokens (example.com, .com, 93.184.216.34, /etc/resolv.conf, 8.8.8.8, example.com → 93.184.216.34, TTL 3600s) are LRI…PDI-wrapped; plain tokens (DNS, A, CNAME, MX, TTL, Anycast) ride bare. Balance verified programmatically (LRI count == PDI count on all 5 AR narrations).
4. **ALLOW growth owed to w1's law:** the AR narrations introduce 10 Latin runs — example.com, DNS, etc/resolv.conf, com, Anycast, A, CNAME, MX, TTL, s (the bare "s" is the stage chip's own unit in «TTL 3600s», quoted verbatim). Disclosed here + in the claim so the ALLOW set grows in one reviewable diff when the net concepts are pinned; the set may only grow.
5. **Viewport chrome + 1440 crops:** on the 390 panels the floating feedback/AI-tutor buttons graze the panel's bottom line on some steps (s5 most visible) — pre-existing chrome, narration text fully legible in every crop (the L10 surface this lane is held to). The 1440 crops are partial by design (title + first lines below the fold); the full card text is verified on the 390 fulls + crops. Census unchanged (dns/quiz.yaml untouched): 218 = 218.
