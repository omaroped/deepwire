/*
 * OSI SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/osi-scene.test.mjs
 *
 * The guided OSI scene renders an authored phone composition below
 * 640 px (osi-scene-mobile.tsx + -steps.tsx). This test pins the
 * rendered-px laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MOsiStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the tower is honest: seven floors, L7 summit → L1 base, one
 *     number + one name per floor, all at the phone floor;
 *   - the worlds: the upper step lights L7–L5, the lower lights L4–L1;
 *   - the onion is honest: seven rings, core = the message, ring tags
 *     L6..L1 on the tower side, the descent/climb arrows present;
 *   - the chips keep the real terms (Encapsulation / Decapsulation);
 *   - the s5 check icon sits in its own gutter, clear of the bare
 *     message card (the vpn s4 law);
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/osi-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/osi-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/osi-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MOsiStage when narrow", SCENE.includes("<MOsiStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-08 · OSI"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 9);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the tower is honest ---------- */
ok("the floors ride the labels contract (one map over labels.floors)", (STEPS.match(/labels\.floors\.map/g) || []).length === 1);
ok("the phone floor is 56 u tall (7 floors + gaps fit 540)", STEPS.includes("const FLOOR_H = 56;"));
ok("the tower reads L7 summit → L1 base (num = 7 - i)", STEPS.includes("const num = 7 - i;"));
ok("every floor carries a number and a name at the floor", (STEPS.match(/Lbl x=\{x \+ 34\}/g) || []).length === 1 && (STEPS.match(/Lbl x=\{x \+ w \/ 2 \+ 16\}/g) || []).length === 1);

/* ---------- Law 4: the two worlds ---------- */
ok("the upper step lights L7–L5", STEPS.includes('litFrom={0} litTo={2}'));
ok("the lower step lights L4–L1", STEPS.includes('litFrom={3} litTo={6}'));
ok("lit floors carry the callout anchor dot", STEPS.includes("cx={x + w - 16}"));

/* ---------- Law 5: the onion is honest ---------- */
strictEq("seven rings (core + 6 wrappers)", (STEPS.match(/k < 7/g) || []).length, 1);
ok("the core is the message", STEPS.includes("{L.message}"));
ok("the phone omits the ring tags — 26 u ring spacing cannot carry the 38 u text floor; the tower's color match (same scheme, same order) carries the mapping", !STEPS.includes(">L6</Lbl>"));
ok("the descent arrow rides the tower's left edge", STEPS.includes("M 20 ${floorY(0) + 24}"));
ok("the climb arrow rides between onion and tower", STEPS.includes("M 620 ${floorY(6) + 24}"));
ok("the peel fades outer rings first", STEPS.includes("animate={{ opacity: [1, 1, 0, 0] }}"));

/* ---------- Law 6: the chips keep the real terms ---------- */
ok("the encapsulation chip rides the onion", STEPS.includes("{L.encapsChip}"));
ok("the decapsulation chip rides the peel", STEPS.includes("{L.decapsChip}"));
ok("the bare message arrives exactly as written", STEPS.includes("{L.bareMessage}") && STEPS.includes("{L.asWritten}"));

/* ---------- Law 7 (R7): authored geometry stays disjoint ---------- */
{
  const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
  const CHIP_HALF = 27; /* the 54 u chip */
  /* s4: the onion bottom (280 + 184) must clear the encaps chip */
  const onionBottom = 280 + (56 + 2 * 6 * 26) / 2;
  const encapsChipY = Number(STEPS.match(/Chip x=\{660\} y=\{(\d+)\} label=\{L\.encapsChip\}/)[1]);
  ok("the onion clears the encapsulation chip (onion bottom < chip top)", onionBottom < encapsChipY - CHIP_HALF, `bottom ${onionBottom} vs top ${encapsChipY - CHIP_HALF}`);
  /* s4: the enlarged onion must stay clear of the phone tower (x-disjoint) */
  ok("the onion clears the phone tower (onion left > tower right 320)", 660 - (240 + 2 * 6 * 26) / 2 > 320, `left ${660 - (240 + 2 * 6 * 26) / 2}`);
  /* s5: the bare-message card bottom must clear the decaps chip */
  const card = STEPS.match(/x=\{(\d+)\} y=\{240\} width=\{(\d+)\} height=\{100\}/);
  ok("the s5 bare-message card is authored (x, y=240, w, h=100)", !!card);
  if (card) {
    const [, cardXs, cardWs] = card;
    const cardX = Number(cardXs), cardW = Number(cardWs);
    const cardRight = cardX + cardW;
    const decapsChipY = Number(STEPS.match(/Chip x=\{300\} y=\{(\d+)\} label=\{L\.decapsChip\}/)[1]);
    ok("the bare-message card clears the decapsulation chip (card bottom < chip top)", 240 + 100 < decapsChipY - CHIP_HALF, `bottom ${240 + 100} vs top ${decapsChipY - CHIP_HALF}`);
    /* un-hide audit 2026-10-30: the EN asWritten line measures 408.5 u — the
       card must carry it with ≥ 20 u per side (the old 340 u card poked 35 u) */
    const EN_ASWRITTEN_U = 408.5;
    ok("the bare-message card fits the EN asWritten line with ≥ 20 u per side", cardW >= EN_ASWRITTEN_U + 40, `card w ${cardW} vs line ${EN_ASWRITTEN_U}`);
    /* the two s5 labels ride the card centre (onion centre 300) */
    ok("the s5 labels are centred on the card", cardX + cardW / 2 === 300, `centre ${cardX + cardW / 2}`);
    /* the check icon must clear the bare-message card (the vpn s4 law) */
    const checkX = Number(STEPS.match(/Check x=\{(\d+)\} y=\{290\} size=\{38\}/)[1]);
    const ICON_R = 11 * (38 / 18);
    ok("the s5 check icon clears the bare-message card (icon left > card right)", checkX - ICON_R > cardRight, `icon left ${checkX - ICON_R} vs card right ${cardRight}`);
    ok("the s5 check icon clears the climb arrow (icon right < arrow 620)", checkX + ICON_R < 620, `icon right ${checkX + ICON_R}`);
    ok("the s5 check icon clears the tower (icon right < tower left 640)", checkX + ICON_R < 640, `icon right ${checkX + ICON_R}`);
  }
}

/* ---------- Law 8: deterministic + barrel complete + budgets ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepTower", "MStepUpper", "MStepLower", "MStepDown", "MStepUp"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
ok("no mobile-steps line exceeds 160 chars (readable headers law)", STEPS.split("\n").every((l) => l.length <= 160));

process.exit(failures() === 0 ? 0 : 1);
