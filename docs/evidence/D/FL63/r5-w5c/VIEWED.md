# FL63 rb-kinematics@6 — r5 (w5c) — the s6 LANDED frames + the card→plate air law (ORDERS 10:17)

Tip: f9f1e773 tree (law O appended; fix = one h). Claim: docs/team/claims/FL63-w5c.md.
The r4 PARTIAL was two things: the s6 frame caught the DEEP-LINK BIRTH state (player
paused, stepT 0 → counter «٣», all six chips dimmed), and the DOF card's bottom border
sat ON the «DWG RBT-07 · DOF FK» plate (0 px). Both are closed here.

## 1. The landed frames — shoot-scene-landed.mjs (after/, all OPENED pixel-by-pixel)

The harness (committed here) clicks the player's own Play (aria «تشغيل»/"Play"), then
POLLS the stage DOM until: the big counter text is exactly ٦ (ar) / 6 (en), all six
chips x·y·z·R·P·Y have no dim ancestor `g[opacity="0.22"]`, and the verdict chip text
is drawn (stepT > 0.88) — settles 1.7 s, shoots plain, focuses with the stage's own
ملء الشاشة/"Fullscreen" affordance, RE-VERIFIES landed (player state survives the
focus remount), shoots focused. 390×844 DPR2 isMobile hasTouch, TERMS bypassed.

- **rb-kinematics-s6-landed-ar-390.png — OPENED. AR, focused, LANDED.** Title
  «درجات الحرية والحركة الأمامية»; narration «الموضع يحتاج ثلاثة أرقام والاتجاه
  ثلاثة / ست درجات تكفي تمامًا». **All six chips LIT** — strong colored rims +
  soft auras: x (green) ↔ R (violet), y (green) ↔ P (violet), z (green) ↔ Y
  (violet), dashed connectors between each pair, none dimmed. DOF card: the big
  counter draws **«٦»** over the readout **«٣ ← ٦»** (as drawn: ٣ is the RIGHTMOST
  glyph, ← points LEFT toward ٦ — the accepted AN-bidi read-first form). Verdict
  chip lit: **«ستة مفاصل تمنح موضعًا واتجاهًا معًا»** (green outline) + green
  Check circle at its right with clear air. Plate «DWG RBT-07 · DOF FK» with a
  **visible cream gap between the card's bottom border and the plate** (law: 6 px).
  One nav arrow enabled, its mirror dimmed (last step), RTL-mirrored vs EN.
- **rb-kinematics-s6-landed-en-390.png — OPENED. EN, focused, LANDED.** "DOF &
  Forward Kinematics"; same six chips all lit; big **"6"** over **"3 → 6"**
  (Western digits + U+2192 legal in EN); verdict chip **"six joints give position
  and orientation"** + green check; same plate with the same visible air.
- rb-kinematics-s6-landed-ar-390-plain.png / -en-390-plain.png — OPENED (lesson
  column): «لماذا ستة مفاصل؟» 6/6 / "Why six joints?" 6/6 with the s6 paragraph;
  the progress row draws ALL SIX segments filled (AR: the beige unplayed end sat
  at the LEFT in the birth shot, now filled — step-1-rightmost law consistent);
  player 6/6 with the replay affordance. The stage band still clips the third
  pair (z/Y cut at the band's bottom edge) in the UNfocused column — the known
  FL52 portrait item, unchanged; the FOCUSED stage shows all three pairs whole.
- rb-kinematics-s6-birth-ar-390-plain.png / -en-390-plain.png — OPENED (the r4
  state, kept as disclosure): deep-link birth, paused — all six chips GHOSTED
  (faint outlines), no verdict, progress 5 filled + beige 6th, player 6/6 idle.

## 2. s6-landed-digit-probe.txt (DOM probe on the focused landed frames)

- ar: text="٦" cps=U+0666 (plexSans); text="٣ ← ٦" cps=U+0663 U+0020 U+2190
  U+0020 U+0666 — Arabic-Indic digits + U+2190 only; no U+0033/U+0036, no U+2192.
- en: text="6" cps=U+0036; text="3 → 6" cps=U+0033 U+0020 U+2192 U+0020 U+0036.
- Plate "DWG RBT-07 · DOF FK" jetbrainsMono in BOTH locales (the code-drawing
  island class, unchanged).

## 3. The card→plate air — law row born RED, then fixed

- **Born RED** (law-red.txt, exit 1): new law section O in
  tests/ci/rb-kinematics.test.mjs derives every number from source — Panel rect
  top y 446 (rb-kinematics-scene-mobile), MStepWhy's own `<Panel h={…}>`, phone
  Scene h 680 (rb-kinematics-scene 390 branch), plate top = h − 44 (stage.tsx
  BlueprintFrame rule) — and asserts ≥ 4 px air (the L77-S5 precedent):
  `✗ phone s6: the DOF card bottom (y 446 + h 190 = 636) keeps >= 4 px of air
  above the plate top (y 636); drawn gap 0 px` — **205 assertions, 1 FAILED**.
- **Fix**: MStepWhy's card `h={190}` → `h={184}` (one prop; the per-step h is the
  authored pattern — s5 already uses h={130}; card content ends at the verdict
  chip's y 609, so nothing clips; no other step touched).
- **GREEN** (law-green.txt, exit 0): `✓ phone s6: the DOF card bottom (y 446 +
  h 184 = 630) keeps >= 4 px of air above the plate top (y 636); drawn gap 6 px`
  — **205 assertions green**. The wired ar-digits law re-run on the same tree:
  GREEN (ar-digits-green-r5.txt), truth pins ar «٣ ← ٦» / en "3 → 6" intact.

## 4. Disclosures (read while viewing the pixels; outside this order's three items)

1. **NEW nit, first time drawable**: the verdict chip only mounts at stepT > 0.88,
   so no earlier evidence ever showed it. In EN focused, the chip text "six joints
   give position and orientation" is long enough that its right border REACHES the
   green check circle (the check's left rim touches the chip rim; the AR chip has
   clear air). Not ordered, not fixed here — disclosed for routing.
2. The EN focused narration clips "three mor|" at the stage's right edge (FL52
   portrait item, unchanged); the AR plain paragraph keeps the disclosed
   content-lane Western-digit teaching sentence («مثال بالأرقام: 3 للموضع +
   3 للاتجاه = 6…») — not mine (content.yaml, published in r4).
3. The same 0 px card→plate touch EXISTS on s1–s4's cards (shared Panel bottom
   636); this order scoped the DOF card, so only s6 moved — a fleet-wide lift
   would redraw accepted s1–s5 frames and is the Director's call.
4. Sandbox: the Playwright browser cache was wiped mid-turn (sandbox reset) —
   `bunx playwright install chromium` re-run (headless shell r1234) before the
   shoot; two push races with concurrent agents resolved by pull --rebase (one
   aborted rebase left a stale index.lock, cleared; no content conflicted).
5. The build+server dance is the r4 protocol (standalone build, 127.0.0.1:3100,
   server lifecycle inside one tool call — the sandbox reaps background procs
   at call boundaries).

— w5c, 2026-11-02, frames+laws shot on the f9f1e773 tree + the one-prop fix
