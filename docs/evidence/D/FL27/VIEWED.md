# VIEWED — FL27-py evidence (w5b)
## REV 3 — py-types r2 scrolled frames (span in frame) + content dot fix

- **py-types-s3-ar-390-panel-fl27-r2.png** — dw-narr-card scrolled so the new span is fully in frame. The pixels draw, literally: «…يعطي 0.30000000000000004. والمقارنة 0.1 + 0.2 == 0.3 تعطي False. **خطأ شائع: يظن مبتدئٌ أن 0.1 + 0.2 يساوي 0.3 تمامًا، والصحيح أن القيمة المخزنة تقريبية، فالمقارنة 0.1 + 0.2 == 0.3 تعطي False.** في الواقع: لهذا تنصح وثائق بايثون بوحدة decimal في الحسابات المالية التي تحتاج دقة عشرية تامة.» — isolated tokens 0.1 + 0.2 / 0.3 / 0.1 + 0.2 == 0.3 / False all rendered as separate runs; the card's top line is partially clipped by the scroll (honest state); the mistake sentence itself is complete.
- **py-types-s3-en-390-panel-fl27-r2.png** — same scrolled framing, pixels draw: "…0.30000000000000004, and the comparison 0.1 + 0.2 == 0.3 gives False. **Common mistake: Beginners assume 0.1 + 0.2 equals 0.3 exactly — in truth the stored value is approximate, so the comparison 0.1 + 0.2 == 0.3 gives False.** In real life: this is why Python's documentation points financial code that needs exact decimal…" — complete sentence in frame.
- **Content dot fix in the same commit:** the r2 capture exposed a doubled period I had introduced in 957e3840 («تعطي False.. في الواقع» / "gives False.. In real life") — the insertion's closing dot met the anchor's leading dot. Fixed in content.yaml + hand-mirror + generated (one dot removed each); the committed r2 frames above are from the FIXED content. Laws unchanged: py-ss8-line27 2 failures (py-variables only), teaching-text 5 foreign rows.
- Harness: same /tmp/w5b-scroll-shots.mjs (viewport 390×844, needle span ~40 px from the dw-narr-card top, full viewport, no element crop). MD5SUMS.txt appended (2 lines).

## REV 2 — py-libraries corrections (watcher 01:00) + r2 scrolled frames

- **Corrections of the rev-1 rows (I misquoted the pixels):** the s1-ar-390 chrome chip is drawn **«بايثون»** (not «بافلون»); the s1-ar-1440 stage caption is drawn **«نادرًا ما تبدؤون من الصفر — المكتبة شيفرة كتبها آخرون واختبرها ملايين»**. Rev-1 wrote both from memory — PLAYBOOK §4 violation, fixed here.
- **AR/EN parity fixed in the same commit:** the EN s1 Common mistake now carries **math.sqrt(16)** (was math.sqrt), same example as AR — visible in the en r2 frame.
- **py-libraries-s1-ar-390-panel-fl27-r2.png** — the dw-narr-card scrolled so the new span is fully in frame. The pixels draw, literally: «الصفر لكل بطاقة منها شيفرة جاهزة. **خطأ شائع: يظن مبتدئٌ أنه يكتب كل دالة بنفسه من الصفر، والصحيح أنه يبحث أولًا عن مكتبة جاهزة يستدعيها بـ import — فجذر العدد سطر واحد بـ math.sqrt(16) بدل دالة تُكتب من جديد.** في الواقع: المكتبة القياسية نفسها شيفرة بايثون عادية، فالوحدة random ملف اسمه random.py داخل مجلد» — the top line of the card is partially clipped by the scroll (honest state); the mistake sentence itself is complete, isolated tokens import / math.sqrt(16) / random.py visible.
- **py-libraries-s1-en-390-panel-fl27-r2.png** — same scrolled framing, pixels draw: "because each card is ready-made code. **Common mistake: Beginners write every function themselves from zero — in truth you first look for a ready library to call with import: the square root is one line with math.sqrt(16) instead of a function written anew.** In real life: the standard library itself is ordinary Python" — complete sentence, math.sqrt(16) rendered.
- Harness: /tmp/w5b-scroll-shots.mjs (chromium, chromiumSandbox:false, viewport 390×844, deep-link ?step=1, 6.5 s settle, scrollTop on the dw-narr-card scroll container so the needle span sits ~40 px from the card top; full viewport screenshot, no element crop). MD5SUMS.txt appended (2 lines).

## py-types (commit 2 of the python lane, 4 PNGs: 2 fulls 390×844 + 2 desktop fulls 1440×900; MD5SUMS.txt appended)

Step choice: **s3 (float) is the step this commit fixed** (خطأ شائع:/Common mistake: was missing — the law's `s3:mis` row). Every PNG opened by w5b at 100 % and read against the generated record.

- **s3 ar 390** — phone, AR RTL, Arabic-only chrome (الأنواع / بافلون button / متوسط / 6 دقائق / deepwire://python/py-types/visualizer). Card anchored under the sticky header: «3/5» + «عشري بدقة 64 بت» + الفكرة: العدد العشري float يُخزَّن في 64 بت وفق معيار IEEE 754… على المسرح القرصان 0.1 و0.2… النتيجة 0.30000000000000004 رقمًا رقمًا، ويُعلَّم ذيلها بعبارة «ذيل غير متوقع» — the fold cuts inside the worked example; the added خطأ شائع span (0.1 + 0.2 == 0.3 تعطي False) and في الواقع continue below the fold (law-after-py-types.txt proves the spans; PNGs prove rendering). No English prose in the AR page.
- **s3 en 390** — LTR phone, English-only chrome (Python / Types / 6 min / Beginner). Card: 3/5 + "A 64-bit decimal" + The idea: The float is stored in 64 bits under the IEEE 754 standard… result 0.30000000000000004 types out digit… — fold same cut.
- **s3 ar/en 1440** — desktop stage+panel grid, player paused 3/5, decimal adding-machine scene; cards read «عشري بدقة 64 بت» / "A 64-bit decimal".
- Honest note: the en shots needed one harness retry (transient net::ERR_ABORTED on the cold route, same as py-libraries); kept frames are from the clean passing run.


## py-libraries (commit 1 of the python lane, 8 PNGs: 4 fulls 390×844 + 4 desktop fulls 1440×900; MD5SUMS.txt carries all lines + the two law files)

Step choice: **s1 is the step this commit fixed** (خطأ شائع:/Common mistake: was missing on stdlib — the law's `s1:mis` row); s2 kept as the worked-example step per the FL27-net convention. Every PNG below was opened by w5b at 100 % and read against the generated record.

- **s1 ar 390** — phone, AR RTL, Arabic-only chrome (المكتبات / button بافلون / متوسط / 7 دقائق / deepwire://python/py-libraries/visualizer). Narration card anchored under the sticky header: «1/5» + title «الوقوف على أكتاف الآخرين» + الفكرة: المكتبة شيفرة كتبها غيرك… على المسرح مبرمج وحيد… مثال بالأرقام: بين المبرمج والرف 3 بطاقات… — the fold cuts inside the worked example; the added خطأ شائع span and في الواقع continue below the fold (law-after-py-libraries.txt proves the full spans; these PNGs prove the rendering).
- **s1 en 390** — LTR phone, English-only chrome (Python / Libraries / 7 min / Intermediate). Card: 1/5 + "Standing on others' shoulders" + The idea: A library is code someone else wrote… On stage a lone coder… — fold cuts the same way; Common mistake span below the fold.
- **s1 ar 1440** — desktop stage+panel grid, player paused 1/5; left card repeats «الوقوف على أكتاف الآخرين» + الفكرة first line; stage renders the shoulders staircase: مبرمج وحيد card, 3 empty shoulder cards climbing to the shelf placeholder, editor line `import requests`, المتغيرات card `requests module`, caption «نادرة ما يُكتب من الصفر — المكتبة شيفرة كتبها آخرون واختبرها ملايين».
- **s1 en 1440** — same desktop surface in English, paused 1/5, card "Standing on others' shoulders".
- **s2 ar 390** — card «2/5» + «البطاريات مرفقة» + الفكرة… على المسرح رف عليه math وrandom وdatetime… مثال بالأرقام: على الرف 3 وحدات وعدد ما نُزّل منها 0، وجذر 16 يعطي 4.0 — fold; خطأ شائع (NameError) span below fold. Arabic-only chrome.
- **s2 en 390** — card 2/5 + "Batteries included" + The idea… Worked example: … 4.0 — fold; Common mistake below fold.
- **s2 ar/en 1440** — desktop stage+panel, paused 2/5, shelf scene; cards read «البطاريات مرفقة» / "Batteries included".
- All 8: no English prose inside the AR page (code tokens render as isolated runs: import, math.sqrt(16), 4.0); AR pages carry Arabic chrome only, EN pages English only; no clipped card title under the header (ORDERS 16:44 L21 framing holds).

Harness: scripts/d17-shots.mjs (DW_COURSE=python DW_STEPS=1,2 DW_TAG=fl27, DW_BASE=http://localhost:3200, next dev -p 3200, terms flow, 6.5 s settle). One honest retry note: en-1440 needed a second harness run once (transient net::ERR_ABORTED / target-closed on the cold dev server); the kept frames are from the clean passing runs.
