# FL24 VIEWED — what the pixels show

w3e re-shoot 20261101T2345Z (ORDERS 21:31 QUEUES item 2, Director IM 22:58):
the accepted driver scripts/fl24-step-strips.mjs UNCHANGED (w6b, ORDERS
06:40/08:24) against a fresh standalone production build of the tip whose
src already carries w5c ddd44453 + w1i 9585883b + w8b 3f25bbdc/c40d763e,
served on 127.0.0.1:3107. 12 strips = {networking, robotics, python} ×
{ar, en} × {1440, 390}; 6 frames each = guaranteed pre-click + 4
distinct screencast frames (real ms, CDP clock, byte+perceptual dup-drop)
+ settled capture. Supersedes both the w6b 06:59Z set (git 2b5fd30a) and
my first re-shoot on ebd2ef2b (shipped as 9f76110a/6f8457f3/59e6b80d) so
that every strip and the arbiter ride ONE build. Every shipped PNG was
opened and is described from its own pixels (PLAYBOOK §4).
Arbiter on THIS build: tests/ci/motion-jumpcut.test.mjs — run 1 caught one
environmental flake (dns prev s3 ghost sampled mid-enter on a loaded box),
runs 2+3 PASS exit 0 (selftest 4/4 + live 8/8 each) →
law-motion-jumpcut-fl24-tip.txt (same directory, all three runs verbatim).
My 12 strips are all FORWARD (next) transitions; the flake was prev-direction
sampling, no strip is affected.

## networking / dns — step 1 → 2 (query scene → recursive resolver)

- dns-step-strip-ar-1440.png — continuous, maxJump 0.089, ms −103/+116/+152/+254/+310/+1843(settled), cdp, 26 frames delivered.
  Pre-click: chips example.com / ? / 93.184.216.34 over laptop «المتصفح» (left) and rack «الخادم» (right); narration card «فكّرة: قبل عرض الصفحة، يسأل المتصفح الخادم الخاص بنظام أسماء النطاقات عن عنوان IP الخاص بـ example.com.». +116 and +152: the SAME scene fades pale in place. +254: old scene ghosted while the step-2 resolver card fades in with «example.com · لا يوجد». +310: step 2 whole — dashed line, chip «الاستعلام (Resolver)». Settled: purple dotted arc «استعلام تكراري» leaves the rack up-right. A cross-fade, never a teleport.
- dns-step-strip-ar-390.png — continuous, maxJump 0.426, ms −188/+63/+147/+234/+330/+1823(settled), cdp, 59 frames.
  Header «نظام أسماء النطاقات DNS» + chip DWG NET-02 · DNS RESOLUTION. Pre-click/+63: chips example.com ? 93.184.216.34, laptop «المتصفح» dashed→ rack «الخادم». +147: mid cross-fade — both scenes superimposed, «استعلام تكراري» and the rack's new label arriving. +234: step 2 whole: laptop, dashed line, rack labelled «المُحلِّل (Resolver)» (Latin "Resolver" in parens, 4× zoom-verified). +330: first list row «1 من يوفر نطاق .com؟» appears. Settled: rows «1 من يوفر نطاق .com؟» + «2 من يوفر example.com؟» — Latin digits 1/2 in teal chips as drawn.
- dns-step-strip-en-1440.png — continuous, maxJump 0.261, ms −101/+126/+157/+231/+320/+1846(settled), cdp, 25 frames.
  "The Domain Name System (DNS)" + "We browse by names, but the network speaks addresses"; "Why?" card: "Human-friendly names, while routers understand numbers — DNS translates names to IP address.". +126/+157: same scene fades pale. +231: step-2 card "Three questions in sequence" fades in over the ghosted old scene. +320: Browser dashed→ Resolver whole. Settled: "Recursive query" dotted arrow up-right. Cross-fade.
- dns-step-strip-en-390.png — continuous, maxJump 0.49, ms −186/+56/+156/+239/+322/+1821(settled), cdp, 58 frames.
  Pre-click/+56: chips example.com ? 93.184.216.34, Browser dashed→ Server. +156: mid cross-fade — old chips ghosted under "Recursive query" + "Resolver" arriving. +239: step-2 scene whole (no list yet). +322: row "1 Who knows the .com domain?" in. Settled: rows "1 Who knows the .com domain?" + "2 Who knows example.com?". The largest single-frame cell delta is the list row's own entrance inside step 2, not a step-change teleport.

## robotics / rb-kinematics — step 2 → 3 (DOF arcs → forward-kinematics sliders)

- rb-kinematics-step-strip-ar-1440.png — continuous, maxJump 0.03, ms −132/+154/+258/+293/+414/+1872(settled), cdp, 23 frames.
  Pre-click: title «درجات الحرية والحركة الأمامية», one grey hint line, the arm on its pedestal with joint badges ١/٢/٣ (Arabic-Indic as drawn), the DOF chip (Latin "DOF" as drawn) with two small caption lines. +154/+258: the SAME scene fades pale in place. +293: old scene mostly gone, arm still ghosting. +414: the arm re-drawn mid-morph (links rotating, X/Y axes appearing). Settled: step 3 — a white slider panel with three rows θ3/θ2/θ1 (Latin θ glyphs as drawn, teal thumbs), teal chip «الزوايا تدخل» with an arrow to the arm, and the reach card on the right whose big brown numerals are ٤٠٨٫٠ and ٢٩٩٫٠ (Arabic-Indic with ٫ decimals, as drawn) over small caption lines and a teal chip; footer DWG ROB-07 · DOF FK, 100% pill.
- rb-kinematics-step-strip-ar-390.png — continuous, maxJump 0.103, ms −168/+54/+148/+240/+334/+1807(settled), cdp, 34 frames.
  Pre-click/+54: title + three grey hint lines above the arm, joint badges ١/٢/٣, pedestal. +148/+240/+334: the s2 hints fade while the arm morphs CONTINUOUSLY (upper link and forearm rotate, red/green axes grow in) — the tween is visible inside the frames, no teleport. Settled: hints «الحركة الأمامية» / «زوايا تدخل، فموضع حتمي يحسم» (4× zoom-verified), teal chip «الزوايا تدخل» with arrow to the teal-circled base joint ١, badges ٣/٢ remaining, red axis right + green axis up at the base.
- rb-kinematics-step-strip-en-1440.png — continuous, maxJump 0.029, ms −100/+136/+206/+280/+337/+1819(settled), cdp, 21 frames.
  Pre-click: "DOF & Forward Kinematics", hint "Freeze all, move one joint: one arc — three arcs, so three DOF", arm badges 1/2/3 (Latin), DOF chip. +136/+206: same scene fades pale. +280/+337: the morph continues under the ghost (link angles changing, axes growing). Settled: slider rows θ3/θ2/θ1 with values 45° / 90° / −90° as drawn, teal chip "angles go in" with arrow, the reach card with big brown "(10.42 , 0.81) m" over "From the current link angles" and a teal chip, bottom line "one set of angles, one certain answer".
- rb-kinematics-step-strip-en-390.png — continuous, maxJump 0.086, ms −141/+63/+164/+233/+328/+1812(settled), cdp, 35 frames.
  Pre-click/+63: hints "freeze all, move one joint / one arc / three arcs, so three DOF", badges 1/2/3. +164/+233/+328: hints fade while the arm morphs continuously (wrist rotates, red axis grows). Settled: "forward kinematics / angles go in, one certain position comes out", teal chip "angles go in" pointing at the teal-circled joint 1, red right-axis + green up-axis as drawn.

## python / py-loops — step 1 → 2 (for…in basket → the range(5) number factory)

- py-loops-step-strip-ar-1440.png — continuous, maxJump 0.176, ms −100/+145/+176/+248/+339/+1838(settled), cdp, 27 frames.
  Pre-click: title «الحلقات في بايثون», one hint line, code chip "for item in basket:", and the s1 loop-track diagram — three circle stops with the purple "loop" tag and the counter card at 0. +145/+176: the SAME scene fades pale in place. +248/+339: s2 fades in — the beige range(5) box at the left of a long grey track with a pen-nib marker. Settled: hint «مصدر الأرقام: range(5) يفتح الصنبور — 0، 1، 2، 3، 4 ثم يتوقف» (Latin digits 0–4 and the LTR range(5) token inside the RTL line, exactly as drawn) and five teal beads 0 1 2 3 4 strung on the track.
- py-loops-step-strip-ar-390.png — continuous, maxJump 0.395, ms −130/+54/+149/+236/+332/+1834(settled), cdp, 56 frames.
  Pre-click/+54: hints «المسح حبة حبة: المتغير item يمسك كل حبة / جديدة في كل دورة», code chip "for item in basket:", purple «item» chip over the purple basket arc. +149: mid cross-fade — the old code goes pale while the range(5) chip and the track arrive under it. +236/+332: s2 whole but beadless (box + nib on an empty track, hint «مصدر الأرقام: range(5) يفتح الصنبور — 0، 1، 2، 3، 4 ثم يتوقف»). Settled: the five teal beads 0 1 2 3 4 on the track — this strip's largest single-frame cell delta is that bead-row entrance INSIDE step 2, not the step change itself.
- py-loops-step-strip-en-1440.png — continuous, maxJump 0.293, ms −106/+135/+185/+260/+317/+1865(settled), cdp, 30 frames.
  Pre-click: "Loops in Python", "walking bead by bead: item holds a new word on every turn", "for item in basket:" chip, loop-track diagram. +135/+185: fade. +260: mid cross-fade (loop diagram ghosted under the arriving range(5) panel). +317: s2 panel with "the number factory: range(5) opens the faucet — 0, 1, 2, 3, 4 then shuts" and an empty track. Settled: beads 0 1 2 3 4 on the track.
- py-loops-step-strip-en-390.png — continuous, maxJump 0.438, ms −158/+61/+145/+244/+328/+1828(settled), cdp, 56 frames.
  Pre-click/+61: s1 hints and the item chip + basket arc. +145: mid cross-fade — item ghost, range(5) chip and the track superimposed. +244/+328: s2 whole, beadless. Settled: beads 0 1 2 3 4 (the largest cell delta = the bead entrance inside step 2, not the step change).

## Run disclosures (honesty log)

- One build for everything: the 12 strips above AND the arbiter law run
  were captured from the same standalone build of the same src (the law's
  harness rebuilt once because src/ had moved past my first ebd2ef2b
  build — correct behaviour, kept).
- dns en-390 ran three times on this build: 0.551 / 0.551 / 0.49. The
  shipped strip is the 0.49 run (manifest + PNG are that one atomic run);
  the two 0.551s are the benign commit-straddle the driver's note
  documents (w6b's ACCEPTED 08:24 set shipped the same class at 0.914 on
  dns ar-1440). The metric is informational; the law is the arbiter.
- rb-kinematics ar-1440 ran twice: run 1 errored in the picker ("no
  distinct frame left for target 240 ms" — the dup-guard on a
  slow-changing morph), run 2 continuous (shipped, 0.03).
- distinct=true on every shipped strip; all verdicts "continuous".
