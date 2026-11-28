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
ok("every floor carries a number and a name at the floor", (STEPS.match(/Lbl x=\{x \+ 34\}/g) || []).length === 1 && (STEPS.match(/Lbl x=\{x \+ w \/ 2 \+ 18\}/g) || []).length === 1);
/* ORDERS 03:05 debt — the name column: at +16 with the 280 u rows the EN
   «Presentation» (230.3 u at 38/700, canvas advance model) landed 4.6 u
   UNDER the digit and the row read «6Presentation». The rows widen to
   320 u and the column moves to +18: the widest EN and AR names must
   keep ≥ 12 u off the digit and ≥ 20 u off the rect, in EVERY step. */
{
  const PRES_W = 230.3, AR_LINK_W = 210.6; /* 38/700 + AR shaping 0.85 */
  const towers = [...STEPS.matchAll(/MTower x=\{(\d+)\} w=\{(\d+)\}/g)].map((m) => ({ x: Number(m[1]), w: Number(m[2]) }));
  ok("all five tower compositions are authored (s1/s2/s3 + s4 + s5)", towers.length === 5, towers.map((t) => `${t.x}×${t.w}`).join(", "));
  for (const t of towers) {
    const centre = t.w / 2 + 18;
    const digitGap = centre - PRES_W / 2 - (34 + (0.6 * 38) / 2);
    const rectMargin = t.w - (centre + PRES_W / 2);
    ok(`the ${t.x}×${t.w} tower carries «Presentation» ≥ 12 u off the digit, ≥ 20 u off the rect`, digitGap >= 12 && rectMargin >= 20, `gap ${digitGap.toFixed(1)}, margin ${rectMargin.toFixed(1)}`);
    const arGap = centre - AR_LINK_W / 2 - (34 + (0.6 * 38) / 2);
    const arMargin = t.w - (centre + AR_LINK_W / 2);
    ok(`the ${t.x}×${t.w} tower carries «ربط البيانات» ≥ 12 u off the digit, ≥ 20 u off the rect`, arGap >= 12 && arMargin >= 20, `gap ${arGap.toFixed(1)}, margin ${arMargin.toFixed(1)}`);
  }
  ok("the s4 and s5 rows are widened to 320 (ORDERS 03:05: the tower filled under half the scene width)", towers.some((t) => t.x === 40 && t.w === 320) && towers.some((t) => t.x === 600 && t.w === 320));
}

/* ---------- Law 4: the two worlds ---------- */
ok("the upper step lights L7–L5", STEPS.includes('litFrom={0} litTo={2}'));
ok("the lower step lights L4–L1", STEPS.includes('litFrom={3} litTo={6}'));
ok("lit floors carry the callout anchor dot", STEPS.includes("cx={x + w - 16}"));

/* ---------- Law 5: the onion is honest ---------- */
strictEq("seven rings (core + 6 wrappers)", (STEPS.match(/k < 7/g) || []).length, 1);
ok("the core is the message", STEPS.includes("{L.message}"));
ok("the phone omits the ring tags — 27 u ring spacing cannot carry the 38 u text floor; the tower's color match (same scheme, same order) carries the mapping", !STEPS.includes(">L6</Lbl>"));
ok("the descent arrow rides the tower's left edge", STEPS.includes("M 20 ${floorY(0) + 24}"));
ok("the climb arrow rides the tower's RIGHT edge — the exact s4 mirror (ORDERS 03:05: it read glued to row 6 at x=620)", STEPS.includes("M 940 ${floorY(6) + 24}"));
ok("the peel fades outer rings first", STEPS.includes("animate={{ opacity: [1, 1, 0, 0] }}"));

/* ---------- Law 6: the chips keep the real terms ---------- */
ok("the encapsulation chip rides the onion", STEPS.includes("{L.encapsChip}"));
ok("the decapsulation chip rides the peel", STEPS.includes("{L.decapsChip}"));
ok("the bare message arrives exactly as written", STEPS.includes("{L.bareMessage}") && STEPS.includes("{L.asWritten}"));

/* ---------- Law 7 (R7): authored geometry stays disjoint ---------- */
{
  const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
  const CHIP_HALF = 27; /* the 54 u chip */
  /* s4: the onion bottom (280 + 190 at STEP 27) must clear the encaps chip */
  const onionBottom = 280 + (56 + 2 * 6 * 27) / 2;
  const encapsChipY = Number(STEPS.match(/Chip x=\{660\} y=\{(\d+)\} label=\{L\.encapsChip\}/)[1]);
  ok("the onion clears the encapsulation chip (onion bottom < chip top)", onionBottom < encapsChipY - CHIP_HALF, `bottom ${onionBottom} vs top ${encapsChipY - CHIP_HALF}`);
  /* the enlarged onion (STEP 27, outer 564) must stay clear of BOTH towers */
  ok("the onion clears the s4 tower (onion left > tower right 360)", 660 - (240 + 2 * 6 * 27) / 2 > 360, `left ${660 - (240 + 2 * 6 * 27) / 2}`);
  ok("the onion clears the s5 tower (onion right < tower left 600)", 300 + (240 + 2 * 6 * 27) / 2 < 600, `right ${300 + (240 + 2 * 6 * 27) / 2}`);
  /* s5: the bare-message card bottom must clear the decaps chip.
     FL121 REV 2 punch row 2 (owner w2c5) — the stale-law closure: the
     FL1 s5 addendum (34b29a76) grew the card 100 -> 112 and spaced the
     baselines 276/318 -> 272/326 (the size-38 Arabic descender/ascender
     boxes overlapped ~3-8 u), but this law kept pinning h=100 — the
     regex went false AND the whole dependent block below silently
     skipped since. The law re-pins the ACCEPTED geometry (h = 112) and
     every dependent row reads the captured card again. Zero scene
     bytes — the pin stays exact, nothing loosened. */
  const card = STEPS.match(/x=\{(\d+)\} y=\{240\} width=\{(\d+)\} height=\{(\d+)\}/);
  ok("the s5 bare-message card is authored (x, y=240, w, h captured)", !!card);
  if (card) {
    const [, cardXs, cardWs, cardHs] = card;
    const cardX = Number(cardXs), cardW = Number(cardWs), cardH = Number(cardHs);
    const cardRight = cardX + cardW;
    ok("the s5 card keeps the FL1 addendum height (h = 112 — the Arabic-box fix)", cardH === 112, `h ${cardH}`);
    const decapsChipY = Number(STEPS.match(/Chip x=\{300\} y=\{(\d+)\} label=\{L\.decapsChip\}/)[1]);
    ok("the bare-message card clears the decapsulation chip (card bottom < chip top)", 240 + cardH < decapsChipY - CHIP_HALF, `bottom ${240 + cardH} vs top ${decapsChipY - CHIP_HALF}`);
    /* un-hide audit 2026-10-30: the EN asWritten line measures 408.5 u — the
       card must carry it with ≥ 20 u per side (the old 340 u card poked 35 u) */
    const EN_ASWRITTEN_U = 408.5;
    ok("the bare-message card fits the EN asWritten line with ≥ 20 u per side", cardW >= EN_ASWRITTEN_U + 40, `card w ${cardW} vs line ${EN_ASWRITTEN_U}`);
    /* the two s5 labels ride the card centre (onion centre 300) */
    ok("the s5 labels are centred on the card", cardX + cardW / 2 === 300, `centre ${cardX + cardW / 2}`);
    /* the check icon must clear the bare-message card (the vpn s4 law)
       and the widened s5 tower */
    const checkX = Number(STEPS.match(/Check x=\{(\d+)\} y=\{290\} size=\{38\}/)[1]);
    const ICON_R = 11 * (38 / 18);
    ok("the s5 check icon clears the bare-message card (icon left > card right)", checkX - ICON_R > cardRight, `icon left ${checkX - ICON_R} vs card right ${cardRight}`);
    ok("the s5 check icon clears the widened s5 tower (icon right + 12 ≤ tower left 600)", checkX + ICON_R + 12 <= 600, `icon right ${checkX + ICON_R}`);
    /* ORDERS 03:05 law — the climb arrow's x-extent (head 932..948) must
       keep ≥ 20 u off the row numbers AND the widest row name (it used to
       read glued to row 6's «6Presentation» at x=620) */
    const arrowLine = Number(STEPS.match(/M (9\d\d) \$\{floorY\(6\) \+ 24\}/)[1]);
    const arrowHeadLeft = Number(STEPS.match(/M (9\d\d) \$\{floorY\(0\) \+ 36\}/)[1]);
    const arrowHeadRight = arrowLine + 8;
    const nameCentre = 600 + 320 / 2 + 18;
    const nameRight = nameCentre + 230.3 / 2;
    const numberRight = 600 + 34 + (0.6 * 38) / 2;
    ok("the climb arrow keeps ≥ 20 u off the widest row name («Presentation»)", arrowHeadLeft - nameRight >= 20, `head ${arrowHeadLeft} vs name right ${nameRight.toFixed(1)}`);
    ok("the climb arrow keeps ≥ 20 u off the row numbers", arrowHeadLeft - numberRight >= 20, `head ${arrowHeadLeft} vs number right ${numberRight.toFixed(1)}`);
    ok("the climb arrow head stays inside the viewBox (head right ≤ 952)", arrowHeadRight <= 952, `head right ${arrowHeadRight}`);
  }
}

/* ---------- Law 8: deterministic + barrel complete + budgets ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepTower", "MStepUpper", "MStepLower", "MStepDown", "MStepUp"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
ok("no mobile-steps line exceeds 160 chars (readable headers law)", STEPS.split("\n").every((l) => l.length <= 160));

process.exit(failures() === 0 ? 0 : 1);
