# ANIMATION SPEC · py-files — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-files-scene.tsx` (355 L),
`py-files-labels.ts` (67 L), `py-files-scene-texts.ts` (17 L),
`src/content/python/py-files.ts`, quiz receipt
`src/content/quizzes/python-b.ts` (py-files-q1…q5).

## Concept
Three mode keys open a file (r / w / a); write() fills a buffer that flushes
to disk; read/readline/readlines are three grades of reading; `with` closes
for you even on error; encoding="utf-8" keeps Arabic safe (scene header
:3-10).

## Learning goal
Pick the right mode key, predict when buffer reaches disk, choose between
the three readers, and never open a file without with/encoding
(labels s1-s5Hint).

## Misconception prevented
"w means append-ish writing" — the w key is labeled "erase + write" and
colored danger vs append's green "add at end" (scene:75-78); "the file
closes itself eventually" — the close() gate ALWAYS falls on the lifecycle
track, through the danger zone (scene:255-272); "Arabic just works" — the
mojibake panel shows the Ù…Ø±Ø­Ø¨Ø§ fate without encoding (scene:290-326).
(SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 11+11+12+12+12 s, content py-files.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | modes (11 s) | FileGlyph hot at center (delay 0.3); three key shapes r/w/a stagger 0.6+i·0.25 with dashed beams to the file; chip `open("data.txt", mode)` (scene:62-98) | three independent keys — no order story |
| 1 | write (11 s) | code `f.write("سجل اليوم")` (delay 0.25); pipeline: text chip (delay 0.9) → buffer box (delay 1.1) → flush arrow pathLength 0→1 (delay 1.7) → disk data.txt (delay 2.2) + Check (scene:103-158) | text cannot skip the buffer: the flush arrow only draws after the buffer is on stage |
| 2 | read (12 s) | file glyph with 3 Arabic lines (delay 0.3); three reader rows readAll/readLine/readLines with EN descs and result strings (delay 0.6+i·0.25), dashed links to the file (scene:164-207) | one file, three consumers — rows are parallel, not sequential |
| 3 | with (12 s) | with-block code (delay 0.25); lifecycle track: open gate (delay 1.0) → danger zone (delay 1.4) → close() gate falling (delay 1.9, easeIn) with file token sweeping x 0→460 (delay 1.1, dur 1.4, scene:211-276) | the token crosses the danger zone BEFORE the gate falls — close happens after the risky span, regardless |
| 4 | encoding (12 s) | left (danger): `open("f.txt","w")` → mojibake Ù…Ø±Ø­Ø¨Ø§ (delay 1.0), "UTF-8 → cp1252" cause line, 6 byte-salad cells (delay 1.2+i·0.08); right (safe): `open("f.txt","w",encoding="utf-8")` → intact مرحبا (delay 1.3) + utf-8 chip (scene:282-352) | broken pair first, safe pair answers it |

## Facts & numbers shown
- Modes r/w/a with "read only / erase + write / add at end" — scene:75-78; narration content:66-71; quiz py-files-q*.
- "سجل اليوم" written; 3 lines السطر الأول/الثاني/الثالث — texts X1,T2,T3 (:4-8); read grades → full string / one line / list (T5-T7 :12-16).
- "data.txt" — scene:96,148,224.
- Mojibake Ù…Ø±Ø­Ø¨Ø§ and cause "UTF-8 → cp1252" — scene:305,314 (the mojibake string IS the correct cp1252 rendering of مرحبا's UTF-8 bytes — verified by hand).
- Byte salad D9 85 D8 B1 CD 88 — scene:319-326. **UNVERIFIED and PARTLY WRONG**: مرحبا = D9 85 D8 B1 D8 AD D8 A8 D8 A7 (9 bytes); the staged CD 88 belongs to no byte of مرحبا and only 6 of 9 bytes are shown. Decorative, but it is staged data that fails verification.
- "مرحبا" intact — texts X4 (:10).

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. WRONG BYTES (facts ledger): the decorative byte cells end "CD 88" — not bytes of مرحبا — and 3 of 9 bytes are missing (scene:319-326). Fix the const or drop the byte theater.
2. DEAD RENDER: zero-length line `x1=300 y1=356 x2=300 y2=356` (scene:316) draws nothing; leftover from the cause-line layout.
3. Latin prose literals: "read only / erase + write / add at end" (scene:76-78), "one big string / one line per call / a list of lines" (186-188), "buffer" (137) — PROSE in .tsx invisible to the rules; extract.
4. Step 2 result strings replace "\n" with " / " at render time (`r.res.replace("\n"," / ")`, scene:198) — a render-time data mutation that belongs in the texts file.
5. Whitespace artifacts in X4 (texts:10); duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic).
