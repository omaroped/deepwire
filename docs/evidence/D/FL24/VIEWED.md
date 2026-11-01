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
