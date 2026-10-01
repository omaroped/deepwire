# ANIMATION SPEC · rb-timeline — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-timeline-scene.tsx` (511 L),
`rb-timeline-labels.ts` (112 L), `src/content/robotics/rb-timeline.ts`,
`src/content/seeds.ts:113-117`, quiz receipt `src/content/quizzes/robotics-a.ts` (rb-timeline block).
SME sheet `docs/sme-review/rb-timeline.md` (seeded, unannotated).

## Concept
Six decades in five scenes: hydraulic force (1961) → electric finesse (1969/1978) → the robot plays (1990s) → the home opens (2002) → fenceless collaboration and humanoids now (scene header rb-timeline-scene.tsx:3-11).

## Learning goal
After watching, the learner can order the milestones and attach each to its meaning-shift: Unimate/hydraulics → Stanford Arm (1969) + SCARA (1978)/electric → AIBO + Furby/companion → Roomba 2002/mass home device → Baxter/Atlas/Optimus/humanoid era (labels.ar sHints 47-76).

## Misconception prevented
"Robot history is only factory arms." Steps 3-5 stage the living room, the home and the humanoid stage. (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 11+12+11+12+12 s, content rb-timeline.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | sixties (11 s) | die-cast machine + heavy 3-joint hydraulic Unimate holding an amber casting with glow halo (54-94), numbered bearings 1/2/3 (96-106), hydraulic hose one-shot opacity pulse → hold (108-116, D-022 comment), gm caption (125-127) | static diorama; the pulsing hose is the only life — "power is muscle" |
| 1 | seventies (12 s) | two panels: Stanford Arm 1969 (thin links, crosshair grid, "laboratory precision" 142-188) and SCARA 1978 (column + horizontal links + z-axis suction + PCB conveyor 190-232); green electric-motor bolt medallion between (234-241) | panels stagger; motor glyph lands last (0.9 s) as the era's thesis |
| 2 | nineties (11 s) | living room: rug, sofa, shelf with 4 Furbys, AIBO on the rug with a FINITE tail-wag keyframe swing [0,28,0,28,0,18,0] then settle (264-272), "from work tool to playmate" Note (322) | wag is one-shot → quiescent; the Note names the psychological shift |
| 3 | home (12 s) | floor plan: sofa + table obstacles, charging dock; survey zigzag path draws 2.0 s ending AT the dock (356-365); Roomba disc arrives at dock at 2.5 s (367-371); sales counter card with hard-coded "1M+" and price chip (377-399) | path → dock arrival ordering: survey behavior causes the dock return; counter enters 1.2 s |
| 4 | today (12 s) | three vignettes: Baxter + fenceless worker (447-478), Atlas mid-leap over a box with dashed arc (480-491), Optimus striding under a spotlight cone (493-503); decades caption (505-507) | vignettes stagger L→R; caption asserts the six-decade span last |

## Facts & numbers shown (labels file:line → receipt)
- 1961 Unimate/GM — labels:47,52,80,85; receipt rb-timeline.ts:13,39 (+ rb-industrial, rb-origins receipts) ✓.
- 1969 Stanford Arm (Victor Scheinman) — labels:55,88; receipt rb-timeline.ts:13,39,23,49 ✓.
- 1978 SCARA (Hiroshi Makino, Yamanashi) — labels:57,90; receipt 13,39,24,50 ✓.
- 1999 AIBO (3000-unit first batch, 20 min sellout), Furby 40M — labels:63,96; receipt 14,40,25,51 ✓ (the scene stages only the entities, not the sub-numbers).
- 2002 Roomba "under $200", "a million vacuums in two years" — labels:69-70,102-103; receipt 14,40 ✓.
- KUKA FAMULUS 1973 (first 6-axis electric), Atlas hydraulic→electric 2024, Optimus Gen 2 — content rb-timeline.ts:57-58 only, not staged UNVERIFIED (needs course constants).
- Bestiary glyphs are stylized (AIBO/Furby/Baxter/Atlas/Optimus as line art) — named-entity claims only; no likeness claim.

## Viewer controls
No bespoke handlers; no `stepT` use — every step is an entrance-choreographed diorama. Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. NUMBERS/PROSE OFF-CONTRACT: "1961" (scene:52), "1999" (295), "2002" (335), "PCB" (230), "1M+" (396) are hard-coded in the component while the sibling years stanfordYear/scaraYear/nowChip live in the labels tree (labels:17-19,88-90,41,109) — INCONSISTENT; move all into labels (with `L.unimate`-style keys) and reuse.
2. DEAD LABEL: `unimate` defined (labels:9,48,81) but never rendered in step 1 — the arm's own caption is missing (only dieCast/hotPart/hydraulic/gm render). Render or delete.
3. NARRATION OVERCLAIM: step 4 "Watch the sales counter climb" (content:88,125) — the counter fades in statically; same claim class as rb-service step 2.
4. SCARA z-axis picks a chip but the chip rect (212) is static — the assembly action is implied, not shown; acceptable, but the narration says "stars of assembly lines" only — no overclaim; note for the motion map.
5. File is 511 L — over the 400-line law (ULTIMATE-VERSION.md:13); split candidate for the CORE BUILD pass (per-step components are already isolated, so extraction is mechanical).
6. Codemod whitespace artifacts inside `<Lbl>` bodies (62-64, 145-147, 229-231, 314-316 etc.).
