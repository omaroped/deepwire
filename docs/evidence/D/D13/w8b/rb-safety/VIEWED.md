# VIEWED — D13 rb-safety verification closure + the body «(Cobot)» fix (w8b, Director 16:58 queue)

Every PNG below was OPENED and read literally (Read tool, full frame). Frames
by scripts/w8b-d13-vision-safety-shots.mjs (same contract as the rb-vision
set: consent pre-paint, fonts capped, rest 3.5 s, loop SMIL-seeked, md5 from
disk — MD5SUMS.txt 23/23 OK). The standalone build carries THIS commit's
content fix (BUILD_ID UXQepT1qiI_cOn11t6hhk1793898133).

## The D17 fix in this commit (all three mirrors)

`courses/robotics/concepts/rb-safety/content.yaml` ar.body.paragraphs[1]:
«لهذا وُلد الروبوت التعاوني (Cobot): …» → «لهذا وُلد الروبوت التعاوني: …» —
the Latin parenthetical dropped; the Arabic term (the keyTerms gloss
«روبوت تعاوني») carries the meaning and the Latin term lives in the keyTerms
glossary table (term: Cobot) — the exact census vocabulary. Re-emitted:
emit-robotics-records (15 records) + gen:registry (49 files) → the fix rides
byte-identical in all three mirrors (yaml → src/content/robotics/rb-safety.ts
→ src/generated/content/rb-safety.ts; course-content-parity PASS —
laws/course-content-parity.txt). Served-HTML proof:
../rb-safety-served-brief-proof.txt (the fixed paragraph fetched from the
standalone server; «Cobot» ×3 remaining = the keyTerms glossary rows only,
ZERO in the body).

The Director-named D17 row «rb-safety s2 (Cobot)» (birth census 440be01b) was
already retired from the AR narration slice by w6d's data fixes (the census
is GREEN); this commit retires the last Latin gloss of the concept — the
reading-brief body row. Whitelist untouched (ar-latin-census GREEN 0/755).

## Guided 1440 (AR)

- **s1 ar** `d13-rb-safety-s1-ar-1440.png`: the hatched fence zone with posts,
  the kit ArmGlyph's swing arcs inside, the worker figure outside on the line;
  chip «خطر — منطقة الإقفال»; labels «الذراع الصناعية» / «العامل»; note «أي
  دخول إلى منطقتها يعني توقفًا فوريًا أو حادثًا». 1/5 «العملاق خلف السياج».
- **s2 ar** `d13-rb-safety-s2-ar-1440.png` (the Director-named row): the
  collaborative zone — the cobot's TRUE warning ring (dashed, metre radius
  from rb-safety-zones) around the kit arm base, the worker stepping to it;
  chip «منطقة تعاون»; note «تقترب يدك فيبطئ ثم يقف — زميل متأني لا آلة
  عمياء»; narration card «الروبوت التعاوني بلا سياج». **The stage and the
  narration carry NO «(Cobot)» Latin gloss — the row reads clean.** 2/5.
- **s3 ar** `d13-rb-safety-s3-ar-1440.png`: the safety certificate card —
  badges «ISO 10218» / «TS 15066» (standards numbers, the census-whitelisted
  class), «شهادة السلامة», «نسخة 2025: السلامة تُقاس في مكان العمل لا على
  الورق», «معتمد» + the seal; chip «الشهادة تُمنح للتطبيق كله لا لآلة وحدها».
  3/5.
- **s4 ar** `d13-rb-safety-s4-ar-1440.png` (SSM): BOTH ring sets at true metre
  radii — the arm's amber warning + red stop rings (Arabic-Indic badges ١/٢)
  around the kit ArmGlyph on its pedestal, AND the rover's dashed warning ring
  around the kit MobileRobotGlyph with the worker beside it; the speed card
  «سرعة الروبوت» green «سريع»; separation readout «0.70 m · 1.00 m/s»; zone
  chips «تحذير ٩٠ سم · ٦٠ سم» / «توقف ٥٠ سم · ٣٠ سم» — the fmtLen cm
  presentation of the 0.9/0.6/0.5/0.3 m module radii, units TRUE (crop read
  at full resolution; EN s4 shows "warning 90 cm · 60 cm" for the same
  numbers). Caption «سريع في الفراغ، يبطئ عند اقترابك، يقف عند الاقتراب الكامل».
  4/5 «مراقبة السرعة والمسافة بالأرقام».
- **s5 ar** `d13-rb-safety-s5-ar-1440.png`: the ethics scale with the three
  question chips «المسؤولية؟» / «الوظائف؟» / «الخصوصية؟»; caption «أسموف أدب
  لا هندسة — والسؤال باقٍ: من المسؤول حين تخطئ الآلة؟»; chip «السلامة صفة
  للتطبيق كله لا لآلة». 5/5.

## Guided 1440 (EN)

- s1 `…-s1-en-1440.png`: danger — keep out / industrial arm / worker / any
  entry into its zone means an instant stop or an accident. 1/5 The giant
  behind the fence.
- s2 `…-s2-en-1440.png`: collaborative zone ring + the kit arm + your hand
  nears — it slows, then stops: a considerate colleague. (The EN narration
  correctly says "collaborative robot (cobot)" — English mirror.)
- s3 `…-s3-en-1440.png`: the safety certificate / ISO 10218 / TS 15066 / the
  2025 edition: measured in the workplace / certified.
- s4 `…-s4-en-1440.png`: warning 90 cm · 60 cm / stop 50 cm · 30 cm chips,
  robot speed fast, separation 0.70 m · 1.00 m/s — the same truth as AR.
- s5 `…-s5-en-1440.png`: accountability? / jobs? / privacy? around the scale;
  safety is a property of the application.

## Guided 390 (AR, DPR 2)

- s1: fence + worker + the ١/٢ badges riding the arm; narration 1/5 cites the
  0.42 m arm («ذراع بتفصيلين طولها 0.42 م»).
- s2: «منطقة تعاون» chip with the ring entering at the rest frame; narration
  2/5 «الروبوت التعاوني بلا سياج» — NO Latin gloss.
- s3: the certificate card + ISO 10218 / TS 15066 badges; narration cites
  both standards.
- s4: «تحذير ٩٠ سم · ٦٠ سم» / «توقف ٥٠ سم · ٣٠ سم» chips at full legibility,
  both ring sets + the worker; narration cites 1.00 m open-space speed, 0.45 m
  inside the warning ring, full stop at the stop ring, and SSM.
- s5: the three ethics chips stacked; narration 5/5 «أخلاقيات الروبوتات
  والمسؤولية التشغيلية».

## Loop strip (AR @1440, one 12 s cycle, 8 frames)

The two facing panels + one verdict, one clock:
- `-0-` (t≈0.35 s): LEFT the fenced giant at full speed (amber kit arm, hatched
  zone, «خلف السياج: سرعة كاملة دائمًا») vs RIGHT the fenceless cobot (teal kit
  arm, wide motion arcs, «بلا سياج: يبطئ ثم يستأنف»).
- `-1-`: the worker dot enters from the right edge.
- `-2-` (t≈3.35 s): the dot advances; the teal arm's arcs SHRINK.
- `-3-` (t≈4.85 s): arcs nearly gone — the arm slowing.
- `-4-` (t≈6.35 s): the dot at its closest — the teal arm STOPPED (arcs gone).
- `-5-` (t≈7.85 s): the dot recedes; the arcs regrow.
- `-6-` (t≈9.35 s): the verdict chip «السلامة صفة للتطبيق» fades in.
- `-7-` (t≈10.85 s): the verdict whole under both panels — the cycle's claim
  delivered, then the seamless reset.

Cause → effect is the loop itself: proximity shrinks speed to a full stop and
gives it back. One 12 s SMIL clock; no Latin outside the accepted chrome.

## Laws (banked in ../laws/)

- rb-safety.test.mjs EXIT 0 · rb-kit-only EXIT 0 (ArmGlyph + MobileRobotGlyph
  are the kit's — both scenes import from ./rb-kit) · ar-latin-census EXIT 0
  (0/755, whitelist frozen) · course-content-parity EXIT 0 (the three mirrors
  byte-identical) · rb-d13 file-budget EXIT 0.
