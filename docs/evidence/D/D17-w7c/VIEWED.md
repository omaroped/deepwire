# VIEWED — D17-w7c frames (Director IM 00:24: "open the AR frames of each changed step")

Standalone build of dev tip (rebased, incl. 889f2b9b): BUILD_ID T2S8wpWZeRKa7sRS2rx-3,
server localhost:3200, freshness = this build. Driver: scripts/w7c-d17-shots.mjs (the
accepted d17-shots driver verbatim, OUT re-pointed to this lane dir). Viewports 390×844
+ 1440×900, AR first. EVERY frame below opened literally from the pixels.

## rb-ik (changed steps s1+s4: the AR worked-digit rows)

- rb-ik-s1-ar-390-panel-after.png — AR phone, card «اسأل بالعكس: ما الزوايا؟»: الفكرة span
  (العمليات تأخذ الزوايا وتعطيك الموضع… الهدف بين يديك) + مثال بالأرقام: «اسحبوا الهدف إلى
  ٠٫٣٨ م يمينًا و٠٫٢٨ م لأعلى، فتصير المسافة d ≈ ٠٫٤٧ م» — the worked numbers ON THE PAGE in
  Arabic-Indic; خطأ شائع + في الواقع spans below; stepper 1/5 bottom, RTL intact.
- rb-ik-s1-ar-1440-panel-after.png — AR desktop, the drag-me stage: target inside the reach
  circle, readings card الهدف x (م) ٠٫٣٨ / الهدف y (م) ٠٫٢٨ / المسافة d ٠٫٤٧ / الزاوية θ1
  ٨٥٫٤° / θ2 −١١٨٫٠° — the SAME numbers the narration anchors (the Arabic-Indic boundary
  rendering of the EN card's 0.38/0.28/0.47/85.4/−118.0); narration card bottom: الفكرة span.
- rb-ik-s1-en-390-panel-after.png — EN phone, card "Ask it backwards: which angles?" —
  "The idea: forward kinematics takes angles and gives you a position; here it is reversed —
  the target is in your hands: drag it anywhere…" (worked span below the fold; digits
  verified in the record + the 1440 panel).
- rb-ik-s1-en-1440-panel-after.png — EN desktop, "which angles put the gripper here?" card:
  target x (m) 0.38 m / target y (m) 0.28 m / distance d 0.47 m / angle θ1 85.4° / θ2 −118.0°,
  "solvable — see the two angles"; narration "The idea: forward kinematics…" — EN ASCII
  digits, the mirror of the AR frame.
- rb-ik-s4-ar-390-panel-after.png — AR phone, card «حين يخيف الحل»: مثال بالأرقام «أقصى
  امتداد هنا ٠٫٩٠ م؛ ضعوا الهدف عند ٠٫٩٥ م فلا حل، وثقبٌ داخلي نصف قطره ٠٫١٠ م…» —
  Arabic-Indic digits ON THE PAGE; 4/5 stepper.
- rb-ik-s4-ar-1440-panel-after.png — AR desktop, the unreachable stage: red dashed reach
  circle, target outside, verdict card «لا حل — خارج المدى»: المسافة d ١٫٠٦ م / أقصى مدى
  ٠٫٩٠ م / أدنى مدى ٠٫١٠ م + «الثقب الداخلي — أقرب مما يظنه المبتدئون: |l2 − l1| = ٠٫١٠» —
  the worked example's numbers ARE the stage's own taught values.
- rb-ik-s4-en-390-panel-after.png — EN phone, "When the solution vanishes": "…On stage the
  0.90 m reach circle and an inner hole of radius 0.10 m around the base:" (ASCII digits).
- rb-ik-s4-en-1440-panel-after.png — EN desktop, "no solution — out of reach": distance d
  1.06 m / max reach 0.90 m / min reach 0.10 m, "the inner hole — closer than beginners
  think: |l2 − l1| = 0.10".
- crops/rb-ik-s1-ar-390-narration-crop.png — zoom of the s1 AR card: ٠٫٣٨/٠٫٢٨/٠٫٤٧ legible.
- crops/rb-ik-s4-ar-390-narration-crop.png — zoom of the s4 AR card: ٠٫٩٠/٠٫٩٥/٠٫١٠ legible.
- crops/rb-ik-s1-en-390-narration-crop.png / crops/rb-ik-s4-en-390-narration-crop.png —
  EN card zooms ("The idea: …" spans; s4 shows 0.90/0.10 in the idea's stage reference).

## rb-planning (changed steps s2+s3+s5: the A*/f = g + h isolate rows)

- rb-planning-s2-ar-390-panel-after.png — AR phone, card «الحدود المفتوحة والمغلقة»: الفكرة
  span with the isolate spans VERBATIM («A*», «f = g + h», «h.») embedded in the Arabic
  prose + مثال بالأرقام numbers; 2/5.
- rb-planning-s2-ar-1440-panel-after.png — AR desktop, the A* grid: walls, cell A البدء
  (g·/h·), cell B الهدف, legend مقفلة/مفتوحة 1, the golden «f = g + h» pill, hint «الحذ
  الأقصى بنفذ الشبكة؛ f = g + h يختار» — the narration's isolates ARE the stage's own chips.
- rb-planning-s2-en-390-panel-after.png — EN phone, "Open and closed cells": "The idea: A*
  expands its search layer by layer… with the smallest f, where f = g + h…".
- rb-planning-s2-en-1440-panel-after.png — EN desktop: "the frontier floods the grid —
  f = g + h picks next", the f = g + h pill, start g 0 / h 18 (the frontier numbers class
  the narration's g=1/h=17/f=18 anchors), closed 0 / open 1.
- rb-planning-s3-ar-390-panel-after.png — AR phone, card «المسار يضيق بين الفتّيتين»: الفكرة
  span («من أن جئت» pointers); 3/5.
- rb-planning-s3-ar-1440-panel-after.png — AR desktop: verdict chips «التكلفة ٢٤ خطوة» /
  «مستقبلًا ١٨ خطوة», قراءة الجواب card, hint «البنفسجي هو جوار A*: أقل عدد خطوات يمثل
  البدء» — «A*» on the stage.
- rb-planning-s3-en-390-panel-after.png — EN phone, "The S path through both gaps".
- rb-planning-s3-en-1440-panel-after.png — EN desktop: "violet is A*'s answer: fewest steps
  to the goal", cost 24 steps / straight 18 steps, reading-the-answer card.
- rb-planning-s5-ar-390-panel-after.png — AR phone, card «الجنيح يصطدم بالجدار»: «العبثية:
  فشل» عند الجدار و«A*: 24 خطوة» عند الهدف — the «A*: 24» isolate IN THE CARD; مثال
  بالأرقام 4 خطوات…; 5/5.
- rb-planning-s5-ar-1440-panel-after.png — AR desktop: the violet route around both walls,
  verdict chips «الجنيح: فشل» + «A*: ٢٤ خطوة» (the A*: 24 token as the stage's own chip),
  في الواقع card (nav2 / ROS 2 / Dijkstra).
- rb-planning-s5-en-390-panel-after.png — EN phone, "Greedy slams into the wall": "…the two
  verdict chips are clear: greedy: failed at the wall, and A*: 24".
- rb-planning-s5-en-1440-panel-after.png — EN desktop: "the straight line slams into wall B —
  A* went around", chips "greedy: failed" + "A*: 24 steps", in-real-life card (nav2's global
  planner in ROS 2 runs A* or Dijkstra on the costmap).
- crops/rb-planning-s2-ar-390-narration-crop.png — zoom: «A*», «f = g + h», «h.» isolates
  legible in the AR prose.
- crops/rb-planning-s3-ar-390-narration-crop.png / crops/rb-planning-s5-ar-390-narration-crop.png —
  s3 idea span + s5 «A*: 24» spans legible.
- crops/rb-planning-s2-en-390-narration-crop.png / crops/rb-planning-s3-en-390-narration-crop.png /
  crops/rb-planning-s5-en-390-narration-crop.png — EN zooms ("The idea: A*…", "f = g + h",
  "A*: 24").

## Disclosures

- First rb-ik take: s4 EN at both viewports timed out on the h2 mount (server cold-cache
  NoFallbackError transients in /tmp server log; the AR s4 + all s1 shots were clean) — the
  s4 take was re-shot fresh and complete on the same build; the re-shot frames replace the
  take (takes-replace precedent, same build, disclosed).
- cardBox h2 titles read "" during shots (the title probe raced the mount) — harmless: the
  crops/panels carry the full card pixels, read above from the pixels.
- The py-operators s4 frame rides the python push (next commit).

## py-operators (changed step s4: the truthiness-line isolate row)

- py-operators-s4-ar-390-panel-after.png — AR phone, card «المنطق والصدقية»: الفكرة span
  (and تصدق إذا صدق الطرفان…) + تحتها السطر ⁦False ← 0 · "" · [] · True ← "hi" · 1⁩ — THE
  EXACT isolate the law now ALLOWs, rendered in the card; خطأ شائع (القائمة الفارغة ⁦[]⁩ أو
  النص الفارغ ⁦""⁩) + في الواقع (⁦if items:⁩); 4/5 stepper, RTL intact.
- py-operators-s4-ar-1440-panel-after.png — AR desktop, the gates stage: and/or/not gates
  with the truth dots, verdicts False ⊗ / True ✓ / False ⊗, المتغيرات panel (p True / q
  False / a False / o True / n False), وthe stage's own truthiness line in its LTR stage
  form 0 · "" · [] → False · "hi" · 1 → True — the narration's ⁦←⁩ span is the RTL reading
  of this line; BOTH forms are frozen census tokens (the → form was already in the law's
  ALLOW; the ← form joins in this slice).
- py-operators-s4-en-390-panel-after.png — EN phone, "Logic and truthiness": "The idea: and
  is true when both sides are true, or is true when either side is, and not flips the
  value. On stage truth dots flow through the gates: True and False comes out False…".
- py-operators-s4-en-1440-panel-after.png — EN desktop: "truthiness: a non-zero, non-empty
  value counts as True" + the line 0 · "" · [] → False · "hi" · 1 → True under the gates;
  variables panel mirrors المتغيرات.

## Disclosures (python take)

- The FIRST py-operators take (4 frames) is DISCARDED — it was served by a dying socket:
  the pkill of the previous standalone left the port half-held, the fresh server failed
  EADDRINUSE (/tmp d17-server2.log), and the shots caught the error boundary («حدث خطأ غير
  متوقع») ×2 + a pre-hydration overview shell ×1 + error ×1. Root cause environmental
  (port lifecycle), NOT the page: the port was freed (ss verified), the fresh server
  started clean on build MXRXIQt8PfPOcjI9N5J2w of the CURRENT rebased tip, and the
  re-shot take (4 frames above) replaced it — takes-replace precedent, disclosed. The
  discarded frames were never committed.
- Freshness: python take on BUILD_ID MXRXIQt8PfPOcjI9N5J2w (the rebased tip incl. w8b
  py-lists + w3e census); robotics take on T2S8wpWZeRKa7sRS2rx-3 (its tip) — both builds
  clean `bun run build` exit 0, py-operators narrations byte-identical across both tips.
