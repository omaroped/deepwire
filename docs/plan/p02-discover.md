# P02 DISCOVER — Python sweep findings (compiled 2026-10-01)

Scope: 15 Python concepts — 14 guided trios (scene + labels [+ scene-texts]) + 14 ambient loops + 1 content-only concept (py-libraries).
Inputs: P02-W1 specs (docs/plan/anim-specs/py-*.md ×14 + py-ambient-census.md) and P02-W2 capture+VLM sweep (90 shots: en/ar × 1440/390 + 2 fullpage per concept; reports in upload/peers/sweep/reports-p02/ — raw captures are git-ignored working files).

## 1. VLM sweep pattern (page-level, consistent across all 14 reviewed concepts)

- Desktop 1440 (en+ar): 28/28 PASS. Guided stages hold at desktop.
- Mobile 390 (en+ar): 24/28 FLAWED. Recurring: bottom text block clipped at viewport edge; stage labels/captions near-illegible at 390; zoom badge + tooltip crowding the control bar.
- Fullpage (en+ar): 26/28 FLAWED. Recurring: massive empty region between visualizer and lesson list (reads as broken layout); terms "موافق/OK" button floating without a footer wrapper; footer contrast low.
- These match element-inventory worst-10 rows → belong to P01 DEFINE/DEFINE-fix track, not per-scene fixes. Not re-enumerated here.

## 2. Scene-specific defects (must-fix in P02 BUILD)

- **py-sets: Venn geometry lie** — circles r=110 at (360,330)/(600,330) are 240 apart (>2r=220): they never intersect, yet a green intersection lens is drawn at x=480 and union/intersection captions sit under disjoint circles (py-sets-scene.tsx:171-172, 262-270). Teaching a false picture of set intersection.
- **py-exceptions: pseudo-syntax render** — clause column emits `except {name.split("Error")[0]}…` → "except Value…", "except Key…": invalid Python that learners may copy (py-exceptions-scene.tsx:219). Also dead `opacity={0}` path (:301) and drawn timeline stops at 42% while boom marker sits at 50% (:59-64).
- **Narration vs staged numbers conflict (4 instances, SME adjudication before re-staging)**:
  - py-sets: narration `discard(7)` vs scene `discard(9)` (py-sets.ts:74 vs scene:150)
  - py-tuples: narration `a=1, b=2` vs scene `a=5, b=9` (py-tuples.ts:85 vs scene:278,286); narration coords→«الكعبة» vs scene ("جدة","مكة") 79km (py-tuples.ts:91-95 vs scene:343-391)
  - py-loops: narration says counter "يرتفع" (rises) while code decrements and cell freezes at 2 (py-loops.ts:79 vs scene:211,229)
- **EN-context Arabic data values flagged by VLM as localization leak** — `print(رسم)` (py-loops), "تمر/فراولة/موز" list items (py-lists), "اسم/سارة/الرياض/27" dict (py-dicts) on EN pages. Likely intentional RTL-native curriculum choice → NEEDS-OMAR decision (see OPEN_QUESTIONS), not auto-fixed.
- RTL/BiDi nit: footer "2026 ديبواير" ordering spacing (page-level, footer component).

## 3. Structural / systemic

- **400-line law breakers**: py-tuples-scene.tsx 420L, py-oop-scene.tsx 411L, py-exceptions-scene.tsx 401L → P18 (Q8.2-8.4) or local split in P02 BUILD if touched.
- **py-operators is the only trio without -scene-texts.ts** — all staged strings are pure-ASCII code so Q5.4 (Arabic-only AST rules) never forced the split; data literals inline in .tsx (scene:73-76,111-114,158-171,179-183,203-206,238). Enforcement gap: needs a zero-prose-literals rule with data-dw-code exemption (feed to Q-track).
- **EN `Amb title` prose literal in all 14 ambient loop .tsx files** — invisible to Arabic-only lint (ambient census).
- Dead code: py-operators-labels trueChip/falseChip (:32-33,48-49), py-conditions-scene unused `res` (:186-189), no-op `animate={{x:0}}` py-loops:88, zero-length line py-files:316.
- Duplicated INTRO/VISIBLE/EASE consts ×14 → Q6.1 motion tokens.
- Reduced-motion: guided stepT geometry not gated by prefers-reduced-motion (framer entrances only); ambient SMIL engine cannot honor it per-loop → engine-level fix required (Q6.2 scope).
- **py-libraries** renders PythonStory storyboard fallback for guided + PythonAmbient fallback for ambient (lazy-registry.tsx:149-154,241-247; storyboards.tsx:299-309; storyboards-texts.ts:16-19 "Bespoke scene ships later"). Works, but is the only Python concept without bespoke assets.

## 4. UNVERIFIED facts (no repo receipt — SME before re-staging)

- py-tuples: "79 km" Jeddah–Makkah distance (scene:349,391)
- py-types: `0.30000000000000004` tail (scene:184 — IEEE-754 true but unstated in repo)
- py-files: byte salad `D9 85 D8 B1 CD 88` (scene:319-326) — decorative AND wrong: مرحبا = D9 85 D8 B1 D8 AD D8 A8 D8 A7; `CD 88` belongs to no byte of it; only 6 of 9 bytes staged
- py-dicts/py-oop/py-variables: persona 27 / battery 100 / defaults 3,100
- py-modules: Arabic alias جذر legality (Unicode identifiers) — no receipt
- **py-variables has NO quiz at all** (python-a.ts starts at py-types-q1; python-b.ts none) — the only Python concept uncovered; pairs with rb-origins/rb-industrial gap.

## 5. Timing

- All steps ×14 concepts: positive durations 10-13s, no zero/negative/missing; usePlayer clamps ≥0.1s. No timing anomalies.

## Gate prediction (P02 BUILD entry)

- 0 SMIL (verified), no-arabic-literals passes today (violations are EN-side, see §3), guided stage 960×540 / ambient 480×270 respected, no file >420L in python (3 over the 400 law).
- Defect budget for P02 BUILD: 2 geometry/syntax lies (§2), 4 narration conflicts (SME-gated), 5 dead-code sites, byte-salad fix, + whatever DEFINE track assigns.
