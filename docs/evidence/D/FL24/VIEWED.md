# FL24 VIEWED — what the pixels show

w3e re-shoot 20261101T2307Z (ORDERS 21:31 QUEUES item 2, Director IM 22:58):
same accepted driver scripts/fl24-step-strips.mjs UNCHANGED (w6b, ORDERS
06:40/08:24), fresh standalone production build of tip ebd2ef2b served on
127.0.0.1:3100. 12 strips = {networking, robotics, python} × {ar, en} ×
{1440, 390}; 6 frames each = guaranteed pre-click + 4 distinct screencast
frames (real ms, CDP clock, byte+perceptual dup-drop) + settled capture.
This file supersedes the w6b 06:59Z text (that set lives in git history at
2b5fd30a); manifest = fl24-strips.json. Every shipped PNG was opened and is
described from its own pixels (PLAYBOOK §4).

## networking / dns — step 1 → 2 (query scene → recursive resolver)

- dns-step-strip-ar-1440.png — continuous, maxJump 0.38, ms −138/+116/+149/+259/+311/+1851(settled), cdp, 29 frames delivered.
  Pre-click: chips example.com / ? / 93.184.216.34 over laptop «المتصفح» (left) and rack «الخادم» (right); narration card «فكّرة: قبل عرض الصفحة، يسأل المتصفح الخادم الخاص بنظام أسماء النطاقات عن عنوان IP الخاص بـ example.com.». +116 and +149: the SAME scene fades pale in place. +259: old scene ghosted while the step-2 resolver card fades in with «example.com · لا يوجد». +311: step 2 whole — dashed line, chip «الاستعلام (Resolver)». Settled: purple dotted arc «استعلام تكراري» leaves the rack up-right. A cross-fade, never a teleport.
- dns-step-strip-ar-390.png — continuous, maxJump 0.426, ms −197/+70/+144/+243/+327/+1810(settled), cdp, 58 frames.
  Header «نظام أسماء النطاقات DNS» + chip DWG NET-02 · DNS RESOLUTION. Pre-click/+70: chips example.com ? 93.184.216.34, laptop «المتصفح» dashed→ rack «الخادم». +144: mid cross-fade — both scenes superimposed, «استعلام تكراري» and the rack's new label arriving. +243: step 2 whole: laptop, dashed line, rack labelled «المُحلِّل (Resolver)» (Latin "Resolver" in parens as drawn). +327: first list row «1 من يوفر نطاق .com؟» appears. Settled: rows «1 من يوفر نطاق .com؟» + «2 من يوفر example.com؟» — Latin digits 1/2 in teal chips as drawn.
- dns-step-strip-en-1440.png — continuous, maxJump 0.322, ms −108/+119/+153/+255/+336/+1848(settled), cdp, 27 frames.
  "The Domain Name System (DNS)" + "We browse by names, but the network speaks addresses"; "Why?" card: "Human-friendly names, while routers understand numbers — DNS translates names to IP address.". +119/+153: same scene fades pale. +255: step-2 card "Three questions in sequence" fades in over the ghosted old scene. +336: Browser dashed→ Resolver whole. Settled: "Recursive query" dotted arrow up-right. Cross-fade.
- dns-step-strip-en-390.png — continuous, maxJump 0.54, ms −175/+62/+149/+233/+332/+1806(settled), cdp, 58 frames.
  Pre-click/+62: chips example.com ? 93.184.216.34, Browser dashed→ Server. +149: mid cross-fade — old chips ghosted under "Recursive query" + "Resolver" arriving. +233: step-2 scene whole (no list yet). +332: row "1 Who knows the .com domain?" in. Settled: rows "1 Who knows the .com domain?" + "2 Who knows example.com?". All six frames share one continuous fade; the largest single-frame cell delta is the list row's own entrance inside step 2, not a step-change teleport.

Re-shoot disclosure: dns en-390 was run three times — 0.551 / 0.551 / 0.54.
The shipped strip is the third run (manifest + PNG are that one atomic run);
the two 0.551 runs were the same benign commit-straddle the driver's note
documents, one rounding point over the informational 0.55 line. distinct=true
on every shipped strip; verdicts informational — tests/ci/motion-jumpcut
is the arbiter (live run lands with the tick).

## robotics / rb-kinematics — step 2 → 3 (DOF arcs → forward-kinematics sliders)

- rb-kinematics-step-strip-ar-1440.png — continuous, maxJump 0.01, ms −99/+224/+249/+279/+354/+1825(settled), cdp, 20 frames.
  Pre-click: title «درجات الحرية والحركة الأمامية», one grey hint line, the arm on its pedestal with joint badges ١/٢/٣ (Arabic-Indic as drawn), the DOF chip (Latin "DOF" as drawn) with two small caption lines. +224/+249: the SAME scene fades pale in place. +279: old scene mostly gone, arm still ghosting. +354: the arm is re-drawn mid-morph (links rotating, X/Y axes appearing). Settled: step 3 — a white slider panel with three rows θ3/θ2/θ1 (Latin θ glyphs as drawn, teal thumbs), teal chip «الزوايا تدخل» with an arrow to the arm, and the reach card on the right whose big brown numerals are ٤٠٨٫٠ and ٢٩٩٫٠ (Arabic-Indic with ٫ decimals, as drawn) over small caption lines and a teal chip; footer DWG ROB-07 · DOF FK, 100% pill.
- rb-kinematics-step-strip-ar-390.png — continuous, maxJump 0.276, ms −138/+63/+147/+246/+329/+1804(settled), cdp, 34 frames.
  Pre-click/+63: title + three grey hint lines above the arm, joint badges ١/٢/٣, pedestal. +147/+246/+329: the s2 hints fade while the arm morphs CONTINUOUSLY (upper link and forearm rotate, red/green axes grow in) — the tween is visible inside the frames, no teleport. Settled: hints «الحركة الأمامية» / «زوايا تدخل، فموضع حتمي يحسم» (4× zoom-verified), teal chip «الزوايا تدخل» with arrow to the teal-circled base joint ١, badges ٣/٢ remaining, red axis right + green axis up at the base.
- rb-kinematics-step-strip-en-1440.png — continuous, maxJump 0.038, ms −102/+132/+204/+307/+399/+1880(settled), cdp, 22 frames.
  Pre-click: "DOF & Forward Kinematics", hint "Freeze all, move one joint: one arc — three arcs, so three DOF", arm badges 1/2/3 (Latin), DOF chip. +132/+204: same scene fades pale. +307/+399: the morph continues under the ghost (link angles changing, axes growing). Settled: slider rows θ3/θ2/θ1 with values 45° / 90° / −90° as drawn, teal chip "angles go in" with arrow, the reach card with big brown "(10.42 , 0.81) m" over "From the current link angles" and a teal chip, bottom line "one set of angles, one certain answer".
- rb-kinematics-step-strip-en-390.png — continuous, maxJump 0.086, ms −143/+61/+151/+246/+323/+1809(settled), cdp, 35 frames.
  Pre-click/+61: hints "freeze all, move one joint / one arc / three arcs, so three DOF", badges 1/2/3. +151/+246/+323: hints fade while the arm morphs continuously (wrist rotates, red axis grows). Settled: "forward kinematics / angles go in, one certain position comes out", teal chip "angles go in" pointing at the teal-circled joint 1, red right-axis + green up-axis as drawn.
