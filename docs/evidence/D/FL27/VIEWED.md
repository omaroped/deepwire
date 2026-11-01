# VIEWED — FL27-py evidence (w5b)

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
