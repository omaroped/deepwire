# TASKS & INCOMING INSTRUCTIONS LEDGER — DeepWire

> Autonomous agent: read this file at the start of every cycle BEFORE touching any code.

> **⚠️ DIRECTOR ORDERS IN FORCE (2026-10-23):** read [`DIRECTOR.md`](DIRECTOR.md) and
> [`docs/director/ORDERS.md`](docs/director/ORDERS.md) FIRST. The D-queue in DIRECTOR.md §9
> outranks every row below; report in [`docs/director/REPORTS.md`](docs/director/REPORTS.md).

---

## 🚨 Priority Injections (Active Tasks)

| ID | Priority | Description | Target | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Q4.3** | **P0** | **Grow-aware cards**: `Note` and `Card` in `shared.tsx` must call `useDeclareSize(h)` so an enclosing `Stack`/`Column` can position siblings after the actual measured height. Add `onMeasuredHeight?: (h: number) => void` prop as the escape hatch for scenes that can't yet use `Box`. Add 8 unit assertions to `tests/ci/layout.test.mjs`. Run `bun run gates:commit` — must exit 0. | `shared.tsx / layout` | `DONE` |
| **Q4.4** | **P1** | **Layering contract**: Add `layer` prop to `Lbl`, `Note`, `Device`, `Chip` etc. Values: `"bg" \| "mid" \| "fg" \| "chrome"`. Derive SVG render order from layer (bg first). The occlusion detector (Q2.3) uses `layer` to skip intentional overlaps. Add ADR-0014 documenting the layer taxonomy. | `shared.tsx / layout` | `DONE` |
| **Q4.5** | **P1** | **Dev overlay `?debug=layout`**: When the URL has `?debug=layout`, render semi-transparent bounding boxes for every `Box`, `Stack`, `Slot` zone, plus safe-zone margins. Collision warnings (red outline) when `bestAnchorSide` had to pick a suboptimal side. Never visible in production/audit mode. | `layout / debug` | `DONE` |
| **Q4.6** | **P2** | **Phone composition** (ACCEPTED: Option B — camera framing): Wire the spring `FocusCamera` from the Q4.1 prototype into the shared stage for real Focus Mode (R22.1). Per-step `focusRect` authored in the worst-first scenes (Q2 ranking). HTML narration panel below stage with RTL/LTR support. Toolbar moves outside the SVG. | `stage / phone` | `DONE` |
| **Q4.7** | **P0** | **Worst-first primitive migration** — one concept per commit, Q2 rank order. **7a DONE (dr-four-forces)**: kit text floors 13.5, Box/Column primitives, authored rects ≤340×200 (k 2.59–2.60), all six detectors 0 at 390+1440, module regression clean. **7b DONE (dr-power-grid)**: text floors 13.5, care cards tightened + lifespan up, rects ≤360×200 (k 2.56–2.60), all six detectors 0. **7c DONE (dr-rc-chain)**: text floors 13.5 (ESC pills 58 wide, medallions r11), rects ≤360×200, all six detectors 0 first-pass. **7d DONE (dr-propulsion-choice)**: text floors 13.5 (weight chips, gauge ticks 0/2/4 + kg, thrust/per-motor verdicts, KV chips + side captions, prop chips + law captions, S-badge/servo/PWM), scale beat tightened to a 360-band (pans 370/590), 2:1 law rebuilt as the hover triangle (weight block 90×80, quad arm=30, gauge 90×96 ticks 0/2/4, 2:1 chip below), KV builds stacked into two 340×84 cards (rotor contrast r24-slow vs r13-fast), prop trio pulled to a 130-pitch core with short arrows (thrust 30/40/50, amps 18/25/32), datasheet card tightened to 356 wide; 5 rects ≤360×202 (k 2.56–2.59), all six detectors 0 first-pass. **7e DONE (dr-gcs)**: text floors 13.5 (USB chip, tmGround, MISSION PLANNER, attitudeTag, gs/vs/bat tags, noFlyTag, homeTag, fam captions, openTag stamps, rc/gcs link tags, safety caption), Notes size 13.5; desk pair tightened (ground unit 640, USB chip under it), planner screen rebuilt at 360×230 (attitude r36, readings col x=525, map strip 330×42), software cards re-composed into ONE stacked panel 360×182 (rows: name 14.5 + fam 13.5 + open-source stamp, hairline separators; summary chip dropped), manual pair pulled together (RC scale 1.3 at 250, quad arm=32 at 455, diagonal link + link chip); 5 rects ≤360×196 (k 2.56–2.60), all six detectors 0 first-pass. **7f DONE (dr-anatomy)**: text floors 13.5 (zone chips, PLA/carbon/ESC chips, fcChip, groundLabel, FPV, screenLabel, phase captions, mapHint), Notes size 13.5; five-zone ring tightened onto a smaller quad (arm 58→38, chips at 480/582/565/395/378), material chips pulled in flanking the ring (340/620) with the ESC bus below (388), power stack compressed (battery 168 + ring arm 36 + fcChip beside the ring at 620), comms links pulled around the quad (cmd/data/fpv short arrows; RC/ground/FPV screen ride narration), unit-map ring + hub r38 tightened (mapHint moved under the hub); fixed the sweep-caught groundLabel×rcLabel collision (groundLabel → 335); 5 rects ≤360×203 (k 2.55–2.57), all six detectors 0. **7g DONE (dr-control-modes)**: text floors 13.5 (source chips, latencyTag, planTag Lbl+chip, rangeTag, wp numbers, code lines, codeTag, COMPANION/FC/noLink chips, table headers + cells + names, cmpHint), Notes size 13.5; s1 re-composed as three source chips converging on the quad (glyph trio retired from the beat), s2 manual pair pulled together (RC 1.1 @270, quad arm=48 @510, three instant arrows), s3 relay chain tightened (laptop left of core, antennas 320/395, waypoint route beside the quad), s4 code→companion→FC→quad chain framed (code card left of core, loop r66, dead-link chip below), s5 comparison table tightened to 360×180 with 38px rows; 5 rects ≤360×190 (k 2.56–2.60), all six detectors 0 first-pass. **7h DONE (dr-flight-controller, the last of the eight)**: text floors 13.5 (≈Arduino caption, layer names, fn chips + numbers + functionsHint, GYRO/ACCEL, 1kHz, updateTag, X·Y·Z, BARO/MAG/GPS/AIR + caps + N, ASPD, shape captions, brand chips, choiceHint), Notes size 13.5; s1 board core framed (layers ride narration), s2 duties tightened (y 175/345), s3 streams core (glyphs outside, wires + FC + tags in), s4 crew as four 90-pitch columns (FC above, wires enter from top), s5 form factors (brand shelf rides the panel); 5 rects ≤360×203 (k 2.55–2.60), all six detectors 0 first-pass. **Q4.7 COMPLETE — 8/8 worst-first concepts green (Phase Q4 has no OPEN tasks left).** Recipe per concept: raise sub-13.5 scene text, re-compose the dense beat with primitives, author rects ≤348×194 (k=2.6 cap), sweep all six detectors both vps+langs, sheets under `docs/evidence/Q4.7/`. | `scenes / layout / focus-rects` | `DONE (8/8)` |
| **Q5.1** | **P1** | **ADR-0015: single i18n model** — typed catalogs per namespace (`ui`, `course/<id>`, `concept/<id>`), AR source of truth with `typeof ar`-derived types (EN mirror `const en: Catalog` → missing key = compile error), zero-dep ICU-style `t()` interpolation, ESLint laws `no-inline-bilingual` + `no-arabic-literals` (allowlist: catalog + content), migration ladder Q5.2→Q5.4 per-course gated commits. **NEEDS-OMAR** for approval (done-when = "ADR approved"); Q5.2 advances under the proposal per loop constitution, rollback = `git revert`. | `docs/adr / i18n` | `DONE (NEEDS-OMAR)` |

---

## 📋 Autonomous Loop Constitution

```
[1. git pull --rebase origin main]
[2. Read TASKS.md — pick the lowest-numbered OPEN task]
[3. Read the relevant source files BEFORE writing any code]
[4. Implement → bun run gates:commit (must exit 0)]
[5. Update Q-PROGRESS.md: mark task DONE with commit hash and evidence]
[6. Append ≤15 line summary to worklog.md (append-only, never edit old entries)]
[7. git commit as "Omar <omaroped1@gmail.com>"]
[8. git push origin main]
[9. Loop immediately]
```

---

## 📥 User Instructions

- [ ] Git commits MUST use `Omar <omaroped1@gmail.com>`
- [ ] Phone strategy decision: **Option B ACCEPTED** (spring camera framing — see `docs/adr/0013-phone-strategy.md`)
- [ ] NEVER touch Q3 files — Q3 is frozen and fully verified (0 bidi/clip/overlap)
- [ ] Stack: Next.js, TypeScript, Bun, SVG animations, Playwright
- [ ] Remote: `https://github.com/omaroped/deepwire.git`

---

## ✅ Completed Tasks Archive

| Task | Commit | Description |
| :--- | :--- | :--- |
| Q1–Q3 | Multiple | Typography, bidi, primitives — Phase Q3 100% complete (0 violations) |
| Q4.1 | ebec9d1 | Phone strategy ADR-0013: **Option B ACCEPTED** (spring camera + HTML narration) |
| Q4.2 | 0fb1a57 | Layout primitives: geometry.ts, Box/Stack/Grid/Slot/Anchor, 46 unit tests, specimen + prototypes |
| Q4.3 | 9500b87 | Grow-aware cards: Note + new Card declare measured height (useDeclareSize + onMeasuredHeight), pure noteHeight/cardHeight/afterHeight laws, rb-origins s3 reflow proven AR/EN, 54 unit assertions |
| Q4.4 | this commit | Layering contract: ADR-0014 (bg/mid/fg/chrome), layer props + data-dw-layer on primitives, Layers bucket renderer, layer-aware Q2.3 detector, 10 scenes tagged keyGlyph — 0 occlusion on 50 states, 60 unit assertions |
| Q4.5 | this commit | Dev overlay `?debug=layout`: activation law unit-pinned (never in production/audit), registry + paint-last overlay in Scene, marks for Box/content/Stack/Slot-zones/host-margins, red Anchor flip/blocked warnings — evidence docs/evidence/Q4.5/, 72 unit assertions |
| Q4.6 | this commit | Phone composition: spring FocusCamera in CameraStage (phone <640 + authored rect only), focus-rects.ts (py-lists prototype rects + dr-battery/dr-sky authored from renders/geometry; 8 dense worst-first concepts correctly left camera-free — their text-union spans the zone, k≈1, Q4.7 portrait candidates), dock + honest ×k badge + pan hint below the stage on phone (Q2.4 chrome class fixed), desktop untouched — 14/14 QA, 0 clip/overlap/occlusion/chrome/bidi on 30 states, ratchet holds |
| Q4.7 | 55c2ca6 | Worst-first primitive migration 8/8: dr-four-forces → dr-flight-controller, text floors 13.5, primitives re-composition, authored rects ≤360×203 (k 2.55–2.60), all six detectors 0 first-pass at 390+1440, sheets docs/evidence/Q4.7/ |
| Q4.8 | cb5a77a | Desktop floor: stage column max-w-6xl + codemod 374 sub-10.5px literals → 12; full-catalog 1440 sweep textsize 0/620; ratchet baseline 2658 → 0; sheets docs/evidence/Q4.8/ |
| Q5.1 | this commit | ADR-0015 single i18n model: typeof-ar derived catalogs (ui/course/concept), EN mirror compile-checked, zero-dep t() interpolation, lint laws no-inline-bilingual + no-arabic-literals, migration ladder Q5.2–Q5.4 — PROPOSED, NEEDS-OMAR |
| Q5.2 | this commit | Typed labels end-to-end: GuidedSceneProps<L> + guided()/GL() constructors, all 62 scenes GuidedSceneProps<XxxLabels>, casts 118 → 10 (≤ 10 justified: pyodide/zustand/window/xyflow/CodeMirror boundaries listed in Q-PROGRESS); tsc + gates exit 0; sheet-dns zero drift |
