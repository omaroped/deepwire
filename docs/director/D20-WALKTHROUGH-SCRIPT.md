# D20 — Final walkthrough: narration + action script (AR, 390 viewport)

> FINISH-LINE line 145 / DIRECTOR.md §9 D20: one continuous 2–3 min screen capture,
> one concept per course, Arabic UI, 390×844. This script is the recording plan;
> the shot-level production table is `docs/director/D20-SHOT-LIST.md`.
> Every claim the walkthrough shows is a claim from `docs/director/RELEASE-NOTES-AR.md` —
> the video is the notes, proven on camera.

## Ground rules

- ONE continuous take per attempt; up to 3 attempts per shot allowed in the rig, best
  full take wins; the take count is disclosed in VIEWED. No editing, no splices.
- Arabic locale forced via explicit `/ar/…` routes (no locale-detection surprise on camera).
- Every on-screen string the narration quotes must be quoted FROM THE PIXELS at review
  time and written literally into `VIEWED.md` (ORDERS 22:30 lesson — chrome is read
  from the frame, never from memory).
- Total 2:50 — inside the 2–3 min spec. Each segment carries its own fail-safe.

## The script

### S1 — Home + search (0:00–0:22) — 22 s

- **Route:** `/ar` (fresh load, light theme).
- **On screen:** the home page: three course cards (الشبكات، الروبوتات، بايثون).
- **Action:** pause 3 s on the full home; then tap the search field and type `شبكات`
  slowly; results narrow as you type; clear it.
- **Narration:**
  «موقعٌ يشرح كيف تعمل الأشياء من حولنا: الشبكات، والروبوتات، ولغة بايثون —
  خمسة وأربعون درسًا، كل درس رسمٌ متحركٌ يتحرك خطوةً بخطوة. وهنا البحث:
  اكتب، فتظهر النتائج وأنت تكتب.»

### S2 — Networking: dns (0:22–1:02) — 40 s

- **Route:** two taps from home: card الشبكات → concept dns. Then `التالي` to step 2.
- **On screen:** the resolver chain stage; panel readout «٣ ← ٢ ← ١» (Arabic-Indic,
  RTL — the r3-pinned truth), stage rows ١ / ٢.
- **Action:** land on step 1 (born-paused), tap `التالي` once to step 2, let the
  animation play ~10 s, tap `السابق` then `التالي` once more to show free navigation.
- **Narration:**
  «أول مسار: الشبكات. عندما تكتب اسم موقع، يسأل جهازك نظامَ الأسماء: ما عنوانه؟
  شاهد الجواب يقفز من مصدرٍ إلى مصدر — وكل خطوة مكتوبة أمامك، بالأرقام العربية.
  تتحرك بين الخطوات كما تريد: التالي، السابق، وتعود برابطٍ مباشر.»

### S3 — Robotics: rb-see-think-act (1:02–1:47) — 45 s

- **Route:** back to home (header), card الروبوتات → concept rb-see-think-act, step 1.
- **On screen:** the See → Think → Act loop stage with the draggable target.
- **Action:** let the loop play ~8 s; then drag the target to a new spot with one
  finger; release; let the robot re-plan and drive to the new target (~12 s hold).
  Drag once more, shorter.
- **Narration:**
  «الروبوت يرى، فيفكر، ثم يتحرك — في حلقةٍ واحدةٍ لا تتوقف. هنا يمكنك أن
  تجرّب بيدك: اسحب الهدف بإصبعك، وشاهد الروبوت يعيد حسابه ويقود نحوه.
  ليس فيديو تشاهدَه فقط — مشهدٌ تحرّكه.»

### S4 — Python: py-variables (1:47–2:22) — 35 s

- **Route:** back to home, card بايثون → concept py-variables, jump via `التالي`
  taps to the live-table step (s5) — the same step the vars-table round landed.
- **On screen:** the running code line + the live variables table; steppers; the
  x+y result readout updating live.
- **Action:** tap the two steppers to change x and y; hold on the result line so
  the table row and the readout are both visible changing.
- **Narration:**
  «في دروس بايثون تُشغِّل الكود بيدك: حرِّك الأرقام في الأزرار، وشاهد
  المتغيرات تتغيّر في الجدول لحظةً بلحظة — الحاسبة نفسها التي تراها هي
  التي تعمل.»

### S5 — Quiz + close (2:22–2:50) — 28 s

- **Route:** continue py-variables to its end — the short quiz.
- **On screen:** the quiz question; on a wrong tap, the inline explanation.
- **Action:** deliberately tap one wrong answer; hold 4 s on the explanation
  («الخطأ هنا درسٌ لا عقوبة» claim on camera); then tap the correct one; end on
  the home header (or freeze on the course grid) for the last 3 s.
- **Narration:**
  «وفي نهاية كل درس اختبارٌ قصير. جرب إجابةً خاطئة عمدًا: لا عقوبة هنا،
  بل شرحٌ يقول لك لماذا أخطأت — فالخطأ درس. من جهازك، ابدأ من المسار
  الذي يعجبك.»

## After the take (the checklist that makes it evidence)

1. Open the final WebM, scrub EVERY segment, and write `docs/evidence/D/D20/VIEWED.md`
   — literal per-frame descriptions, chrome strings quoted from the pixels.
2. `MD5SUMS.txt` for the WebM + takes log.
3. REPORTS entry + `docs/team/claims/D20-w0b.md`; tick FINISH-LINE 145 and the D20
   status cell ONLY after the recording + notes exist and the Director has reviewed
   (the row's rule: "file exists; I review").
4. If any frame contradicts the narration claim (chrome wording, numerals, layout):
   retake that attempt — never reword the narration to match a wrong frame, and
   never describe a frame as what it should have shown.
