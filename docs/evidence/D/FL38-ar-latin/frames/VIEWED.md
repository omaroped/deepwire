# VIEWED — FL38 ar-latin-census AR frames (rev 1)

Served from the standalone production build of the FIXED tree
(`bun run build`, then `bun .next/standalone/server.js` on 127.0.0.1:3271,
`DW_BASE` env), shot by `scripts/w6d-fl38-ar-latin-shots.mjs`:
3 fixed steps × AR × {390×844, 360×740} DPR-2, deep-linked `?step=N`,
terms seeded, 2.5 s settle, full-viewport frames. MD5SUMS.txt covers all 6.

Literal reads (every Latin string visible is quoted verbatim):

## rb-sensors s2 — «المُشفِّر وعد دورات العجلة» (2/5) — the Director's named offenders
- `fl38-rb-sensors-s2-ar-390.png`, `fl38-rb-sensors-s2-ar-360.png`
- Narration card reads: «الفكرة: يقيس المُشفِّر عدد نبضات دوران العجلة لحساب
  المسافة والسرعة التراكمية بحسابات الحركة المجردة. على المسرح كل دورة عجلة
  تدفع نقرات معدودة، والشريحتين تقرآن الممشى والسرعة أمامكم — حسّ داخلي بلا
  عين. مثال بالأرقام: تدور عجلة بنصف قطر 0.06 م تحوي 12 …» —
  the «(Encoder)» and «(Odometry)» glosses are GONE; the Arabic term carries
  the meaning, and the stage legend chip itself reads «المُشفِّر».
- Latin visible on the frame: «IMU» (whitelisted acronym, stage legend),
  «DWG RBT-06 · SENSOR SUITE» (chrome drawing-code header), «1x», «2/5»,
  «داخل الصن» stage chip — no English prose.

## rb-pid s5 — «تطبيقات التحكم المغلق في الواقع» (5/5)
- `fl38-rb-pid-s5-ar-390.png`, `fl38-rb-pid-s5-ar-360.png`
- Narration card reads: «الفكرة: تُحد حافة التحكم المغلق ومتحكمات PID العمود
  الفقري للأنظمة الصناعية وهندسة الروبوتات من ثلاثيات المثال إلى روبوتات
  الفضاء. على المسرح العرض تستقر داخل نطاق السماحية حول خط الهدف والدورة
  تواصل نفسها كل 0.05 ثانية. مثال بالأرقام: تنفذ الروبوتات حافة التحكم كل…» —
  «(Cascaded PID)» and «(P-only)» are GONE; «PID» stays (whitelisted
  acronym, also the stage title «التحكم المغلق و PID»).
- Latin visible: «PID» only (+ chrome «1x», «5/5»).

## vpn s5 — «أنفاق لكل حالة» (5/5)
- `fl38-vpn-s5-ar-390.png`, `fl38-vpn-s5-ar-360.png`
- Narration card reads: «الفكرة: فكرة النفق نفسيا تستخدم حاجتين: موظف متنقل
  واحد ينضم إلى شبكة الشركة، وفرع كامل يتصل بها دائمًا، فتيدو الشبكتان كان
  المسافة بينهما غير موجودة. مثال بالأرقام: نفقان على المسرح: نفق الوصول
  البعيد يصل جهازًا واحدًا (1) بالشركة، ونفق الموقعين يصل شبكة فرع كاملة…» —
  the isolated «Remote Access» / «Site-to-Site» spans are GONE from the
  narration; the quiz options and the worked example now say
  «نفق الوصول البعيد» and «نفق الموقعين».
- DISCLOSED (not this lane): the on-stage tunnel chips themselves still
  render the English literals «Remote Access» / «Site-to-Site» — they come
  from vpn-labels.ts (the networking scene lane, same strings in the AR
  variant). Content mirror is clean; the scene-label Arabicization is a
  separate slice for the net lane under the same FINISH-LINE row.
- Latin visible: stage chips «Remote Access», «Site-to-Site» (scene lane
  literals, disclosed above) + «VPN», «DWG NET-15» (chrome), «1x», «5/5».
