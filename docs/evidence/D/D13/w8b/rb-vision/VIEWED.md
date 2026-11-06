# VIEWED — D13 rb-vision verification closure (w8b, Director 16:58 queue)

Every PNG below was OPENED and read literally (Read tool, full frame). The
frames are the shooter's own output (scripts/w8b-d13-vision-safety-shots.mjs,
consent seeded before paint, fonts capped 6 s, guided rest 3.5 s, loop frames
SMIL-seeked via pauseAnimations + setCurrentTime, md5 re-read from disk —
MD5SUMS.txt 23/23 OK). Standalone production build of the pulled tip
(7e7136a9 tree + this lane's evidence; no src bytes changed by this commit).

## Verdict

D13 §5 for rb-vision is IMPLEMENTED AND TRUE on stage; the D17 Latin row
«rb-vision s3 (Visual SLAM)» (birth census 440be01b) is RETIRED — the AR
stage, AR narration and AR served body carry no Latin gloss. Whitelist
untouched (ar-latin-census GREEN 0 / 755 tokens, laws/ar-latin-census.txt).

## Guided 1440 (AR)

- **s1 ar** `d13-rb-vision-s1-ar-1440.png`: the mug dissolved into the 10×7
  brightness grid; the three SAMPLE cells print their own real values «1» «0»
  «2» where they were read (the §5 pixel-values-on-focus note — the printed
  number IS the cell's brightness, D13 §5 comment in-scene); hint «الكاميرا لا
  ترى كوبًا؛ ترى شبكة أرقام: سطوع كل نقطة صغيرة»; chip «أرقام خام»; note «كل
  بكسل رقم سطوع واحد — عين بلا عقل بعد»; DWG plate «DWG RBT-12 · VISION»
  bottom-left; narration card «الكاميرا ترى شبكة من الأرقام» 1/5. The only
  Latin on stage is the drawing plate — the fleet-wide DWG RBT chrome.
- **s2 ar** `d13-rb-vision-s2-ar-1440.png`: the REAL Sobel edge map (the
  computed magnitudes fill the grid, violet = high gradient); the mug contour
  relights amber exactly on the jumps; legend «داكن/مضيء»; chip «كاشف
  الحواف»; note «الحافة خط يتغير عنده السطوع بحدة — هناك حدود الشيء». 2/5.
- **s3 ar** `d13-rb-vision-s3-ar-1440.png`: corner stars on the live frame
  matched by teal lines to the reference chip «من ذاكرة النموذج» (the mug
  drawn at 0.42 scale in the mini-frame); labels «الإطار الحالي» / note
  «الملامح نفسها في إطارين = الشيء نفسه». **NO «(Visual SLAM)» anywhere —
  the retired D17 row reads clean on stage** (the served AR narration s3 is
  the Arabic §8 text; census PASS). 3/5.
- **s4 ar** `d13-rb-vision-s4-ar-1440.png`: the detection box rises around the
  mug with chip «كوب · 0.94»; the confidence card «درجة الثقة» reads 0.00 at
  the rest frame (the ramp rides stepT — the shipped entrance state, recorded
  as-is); note «الصندوق باسمه ودرجته — الأرقام صارت معنى». 4/5.
- **s5 ar** `d13-rb-vision-s5-ar-1440.png`: the decision chain «يرى → يقرر →
  يفعل» pills, the mug on the line, and **the rb-kit 2-link arm
  (VisionArmPose from rb-kit/vision-arm) reaching over the mug on its
  pedestal** — the §5 robot-swap IS the kit's arm on stage. Caption «فوق
  درجة الثقة: أمسك. تحتها: تابع البحث». 5/5.

## Guided 1440 (EN)

- `d13-rb-vision-s1-en-1440.png` … `d13-rb-vision-s5-en-1440.png`: the same
  five compositions in English (raw numbers / edge detector + dark→light /
  live frame + from model memory / mug · 0.94 + confidence + low confidence —
  keep searching / see → decide → act + the kit arm). EN s3 narration is the
  English mirror — "Visual SLAM" rides ONLY in the EN «In real life» §8 row
  where English is the correct language; the AR mirror carries the Arabic.

## Guided 390 (AR, DPR 2)

- **s1** `d13-rb-vision-s1-ar-390.png`: mobile composition — title, hint,
  «كائن واحد» chip, the grid with REAL values printed in the cells (5/6/4…),
  narration card 1/5 with the §8 weave; the worked example pins the served
  array («شبكة الاستشعار المصفوفة هنا 10×7 تحوي 70 بكسلًا»). Text ≥ 12 px,
  no horizontal scroll, player at the bottom.
- **s2** `d13-rb-vision-s2-ar-390.png`: Sobel values in the cells + «كاشف
  الحواف»; narration cites the 3×3 kernel (|Gx| + |Gy| — math-letter
  whitelist class).
- **s3** `d13-rb-vision-s3-ar-390.png`: the two mini-frames + the match lines
  + check badge; narration 3/5 «مطابقة الملامح والزوايا المميزة».
- **s4** `d13-rb-vision-s4-ar-390.png`: the dashed detection box on the grid;
  narration cites 0.94.
- **s5** `d13-rb-vision-s5-ar-390.png`: the decision cards «يرى → يقرر» (the
  chain rides into the fold); narration cites the 0.85 threshold.

## Loop strip (AR @1440, one 12 s cycle, 8 frames)

- `d13-rb-vision-loop-0-ar-1440.png` (t≈0.35 s): the photo card slides in
  (W1) — the mug whole.
- `-1-` (t≈1.85 s): the photo settles; caption fading «إطار جديد يدخل».
- `-2-` (t≈3.35 s): the pixel grid fills in two waves (W2) — «شبكة البكسلات
  تمتلئ».
- `-3-` (t≈4.85 s): grid full, violet cells — «الحواف تظهر حيث يقفز السطوع».
- `-4-` (t≈6.35 s): the mug's outline glows violet (W3 edges).
- `-5-` (t≈7.85 s): feature crosses ride the dashed match lines to the
  reference card (W4) — «الملامح تتطابق مع المرجع».
- `-6-` (t≈9.35 s): the green detection box snaps on + chip «كوب · 0.9» —
  «الصندوق يلتقط الكوب فيُطلَق القرار» (W5).
- `-7-` (t≈10.85 s): the decision arrow fires to the green node — the cycle's
  cause→effect complete, then the board fades for the seamless reset.

One clock (12 s SMIL), one idea per cycle (photo → numbers → edges → matches
→ detection/decision), captions whole, no Latin outside the accepted chrome.

## Laws (banked in ../laws/)

- rb-vision.test.mjs EXIT 0 · rb-kit-only EXIT 0 (ALLOWED empty — the kit is
  the only robot drawing code; VisionArmPose + visionFk2 live in
  rb-kit/vision-arm.tsx) · ar-latin-census EXIT 0 (0 / 755, whitelist frozen)
  · rb-d13 file-budget EXIT 0.
