# VIEWED — D17 body-gloss lane (w6d), 10 frames opened literally

Walk: Director IM 16:58 + ORDERS c58ed614 (16:50 table, w6d row). Served pages of the
dev server on 127.0.0.1:3100 (dev server killed after the shoot). Every PNG below was
opened at full size and read; the DOM probes in frames/frames-report.json quote the
served strings per frame and assert the parenthetical glosses are gone.

## rb-pid (fix: AR overview[1] «الخطأ (Error)» → «الخطأ.» — the Latin Error stays only in the keyTerms table)

- `frames/d17-body-rb-pid-ar-390.png` (390×844 DPR2, fullPage) — the JS overlay player: chrome header «البروتوكول», deepwire:// strip, stage loop (الهدف المطلوب ⇄ المتحكم PID), s1 narration card «الفكرة: تُقارن حلقة التحكم المغلقة…». The player surface carries no body gloss anywhere.
- `frames/d17-body-rb-pid-ar-1440.png` (1440×900 DPR2, fullPage) — desktop stage: title «التحكم المغلق و PID», loop card «الهدف المطلوب», caption «أُمُّرضج، قياسَ يعود — والدُّورة تَدور», plate DWG RBT-02 · PID LOOP, consent bar at the foot. No Latin outside the whitelisted PID/P/I/D tokens.
- `frames/d17-reading-rb-pid-ar-390.png` (reading brief, fullPage) — **the fix in the pixels**: overview paragraph 2 reads «الفرق بين «ما أريد» و«ما أقيسه» يسمى الخطأ. المتحكم يأخذ هذا الخطأ ويحسب أمر التصحيح…» — the «(Error)» parenthetical is GONE. The المصطلحات الأساسية table carries the Latin terms exactly as the Director ordered: Setpoint — القيمة المطلوبة, Error — الخطأ, Overshoot — التجاوز, Steady-state error — خطأ الحالة المستقرة, Tuning — الضبط. خطة الدرس all Arabic («الضبط بين P و I و D» rides the whitelisted single letters).
- `frames/d17-reading-rb-pid-ar-1440.png` (reading brief, fullPage) — same brief at desktop width: title, tagline, three overview paragraphs (fix visible in paragraph 2), المصطلحات الأساسية (Latin term + Arabic gloss per row), خطة الدرس 1–5, footer «افتح الدرس التفاعلي المُختَار على منصة ديب وير — تقنية تُرى، لا تُقرأ فحسب.». The static consent bar («متابعة») sits mid-page — part of the served page, disclosed.
- `frames/d17-realworld-rb-pid-ar-390.png` (overlay DeepDive #real-world, element shot) — the learner-facing «في الواقع» drawer: 3 rows (ثلاجة 95%, روبوت ذاتي التوازن, ذراع جراحي); the only Latin is the whitelisted acronym PID. No translatable gloss.

## rb-localization (fix: AR overview[0] «(Odometry)»/«(Drift)»/«(GPS)», overview[1] «(Belief)»/«(Landmark)»/«(Resampling)»/«(Particle Filter)», realWorld[1] «(GPS)»/«(Perseverance)» → Arabic gloss / Arabic prose; Latin stays only in keyTerms)

- `frames/d17-body-rb-localization-ar-390.png` (stage player, fullPage) — hero «تحديد الموقع», stage: room outline with four numbered landmark badges, ٢٠٠ فرضية chip, the hidden-rover «?» token, s1 narration card «الفكرة: الاعتقاد سحابة لا نقطة…». Clean.
- `frames/d17-body-rb-localization-ar-1440.png` (stage player, fullPage) — desktop stage: plate DWG RBT-09 · LOCALIZATION, four landmarks, rover ghost, 100% zoom chip, «مساعدة الذات» button. Clean.
- `frames/d17-reading-rb-localization-ar-390.png` (reading brief, fullPage) — **the fix in the pixels**: overview[0] «…هذا هو قياس المسافة. … هذا هو الانجراف. وحيث يتعطل الحل السهل — إشارات الأقمار — داخل المستودعات والمباني…» and overview[1] «…بل احمل اعتقادًا — سحابة من فرضيات… من توقّع مسافات المعلم نفسها… ثم تُجرى إعادة الاشتقاق… هذا هو ترشيح الجسيمات بجملة واحدة…» — all seven parentheticals GONE. المصطلحات الأساسية: Odometry — قياس المسافة, Drift — الانجراف, Belief — الاعتقاد, Particle filter — ترشيح الجسيمات, Landmark — المعلم, Resampling — إعادة الاشتقاق (Latin in keyTerms only). خطة الدرس 1–5 Arabic.
- `frames/d17-reading-rb-localization-ar-1440.png` (reading brief, fullPage) — same brief at desktop width; the three overview paragraphs read clean end to end, keyTerms table Latin-term + Arabic-gloss exactly as above.
- `frames/d17-realworld-rb-localization-ar-390.png` (overlay DeepDive #real-world, element shot) — the learner-facing «في الواقع» drawer, row 2 reads «على سطح المريخ لا تصل إشارات الأقمار؛ يستخدم مسبار المريخ برسبريّنس قياس مسافة بصريًا يقارن صور الكاميرا إطارًا بإطار حتى لا تخدعه عجلاته المنزلقة في الرمال» — «(GPS)» and «(Perseverance)» GONE (برسبريّنس is the concept's own Arabic form, the s2 narration's word). Row 3 keeps «(AMCL)»/«(nav2)»/«(ROS 2)» — frozen-whitelist class-3 untranslatable acronyms (the whitelist is frozen; these are NOT translatable glosses and were never in the born-RED row list) — disclosed, untouched.

## Method disclosures

- Passes: stage (JS overlay player), reading (article.concept-seo — the server-rendered
  AR brief for crawlers/no-JS), real-world (the overlay's DeepDive section). The reading
  brief is hidden while the overlay dialog exists and the dialog's only exits route to
  the catalog, so the reading pass boots with JS, seeds consent, then removes the dialog
  NODE and the data-js attribute — the served text is NOT touched and the probe quotes
  it verbatim; the frames are the real served strings.
- Shooter: `shoot-body.mjs` (one committed script reproduces all 10 frames +
  MD5SUMS.txt + frames-report.json). Chromium: ms-playwright chromium-1200
  (env-only; `bun install` + `npx playwright install` precedent).
- MD5SUMS.txt: 10 rows, `md5sum -c` ALL OK after the final walk.
- The dev server was killed after the runs; no src/gate bytes; only the two concepts'
  content files + their emitted records; identity Omar; dev only, no force.
