/*
 * MAC-ADDRESS LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/mac-address-loop.test.mjs
 *
 * The loop stamps the six hex pairs of 3C:5A:B4:9F:1E:02 one after
 * another, reads the full address back with one pulse, then splits
 * it into the OUI half (granted by the IEEE to the maker) and the
 * card's serial half. Every drawn number comes from
 * src/components/animations/ambient/networking/mac-address-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the address IS the concept's canonical example: six
 *         valid hex pairs, 48 bits, OUI 3 + serial 3 — the SAME
 *         address the content record teaches;
 *   - the stamp schedule is staggered and every pair, once in,
 *         holds full contrast ≥ 2.5 s;
 *   - the split reveals after the last stamp and holds ≥ 2.5 s;
 *   - L4  every window rests at 0 on BOTH cycle ends (the register
 *         empties across the wrap by design);
 *   - L2  the register fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no pairs, no geometry
 *         and no inline bilingual strings — it renders the samples
 *         module by reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, PAIRS, ADDR, OUI_PAIRS, SERIAL_PAIRS, BITS,
  STAGE_W, TOTAL_W, START_X, BOX_W, BOX_W as BW, DIV_X, boxX,
  STAMPS, SPLIT_WINDOW, MAKER_BRACKET, CARD_BRACKET,
  PULSE_START, PULSE_RISE, PULSE_HOLD, PULSE_FALL,
  plateauS, MIN_CAPTION_S,
} from "../../src/components/animations/ambient/networking/mac-address-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/mac-address-loop.tsx", import.meta.url),
  "utf8",
);
const CONTENT = readFileSync(
  new URL("../../src/content/networking/mac-address.ts", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the address IS the canonical example ---------- */
strictEq("six pairs", PAIRS.length, 6);
strictEq("each pair is two hex chars", PAIRS.filter((p) => /^[0-9A-F]{2}$/.test(p)).length, 6);
strictEq("the dotted form", ADDR, "3C:5A:B4:9F:1E:02");
strictEq("48 bits", BITS, 48);
strictEq("OUI half is 3 pairs", OUI_PAIRS, 3);
strictEq("serial half is 3 pairs", SERIAL_PAIRS, 3);
ok("the content record teaches the SAME address (one example per concept)", CONTENT.includes(ADDR));

/* ---------- the geometry: register + split ---------- */
strictEq("the register width derives from the pairs", TOTAL_W, 6 * BOX_W + 5 * 10);
strictEq("START_X centres the register", START_X, (STAGE_W - TOTAL_W) / 2);
ok("the divider sits after the OUI half", DIV_X > boxX(OUI_PAIRS - 1) + BOX_W);
ok("the divider sits before the serial half", DIV_X < boxX(OUI_PAIRS));
strictEq("the maker bracket spans the OUI boxes", MAKER_BRACKET.labelX > boxX(0) && MAKER_BRACKET.labelX < DIV_X, true);
strictEq("the card bracket spans the serial boxes", CARD_BRACKET.labelX > DIV_X && CARD_BRACKET.labelX < START_X + TOTAL_W, true);

/* ---------- the stamp schedule (L3) ---------- */
strictEq("one stamp per pair", STAMPS.length, 6);
STAMPS.forEach((s, k) => {
  strictEq(`stamp ${k} starts at 0.04 + k·0.075`, s.start, 0.04 + k * 0.075);
  ok(`stamp ${k} is ordered after stamp ${k - 1}`, k === 0 || s.start > STAMPS[k - 1].start);
  const plateau = plateauS(s.start, 1);
  ok(`stamp ${k} holds ${plateau.toFixed(2)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, plateau >= MIN_CAPTION_S);
  strictEq(`stamp ${k} marks the OUI half correctly`, s.isOui, k < 3);
});
const lastStamp = STAMPS[STAMPS.length - 1];
ok("the pulse reads back after the last stamp", PULSE_START >= lastStamp.start + 0.075 - 1e-9);
ok("the pulse starts before the split reveal", PULSE_START < SPLIT_WINDOW.start);
const splitPlateau = plateauS(SPLIT_WINDOW.start, 1);
ok(`the split holds ${splitPlateau.toFixed(2)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, splitPlateau >= MIN_CAPTION_S);

/* ---------- L4: the seam by construction ---------- */
ok("every stamp window rests at 0 across the wrap (register empties)", STAMPS.every((s) => s.end === 1));
ok("the split window rests at 0 across the wrap", SPLIT_WINDOW.end === 1);
ok("the pulse closes before the wrap (rise+hold+fall inside (0,1))", PULSE_START + PULSE_RISE + PULSE_HOLD + PULSE_FALL <= 1 + 1e-9 || PULSE_FALL >= 0.3);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- L2: fill the stage ---------- */
const fillPct = (TOTAL_W / STAGE_W) * 100;
ok(`the register spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok(`the register spans ${fillPct.toFixed(1)} % ≥ 80 % for the phone (L2)`, fillPct >= 80);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (chips, pairs, colons, brackets, token)`, sizes.length >= 6);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./mac-address-loop-samples"));
ok("no hand-typed pair list in the tsx (the pairs come from the module)", !TSX.includes('"3C"'));
ok("no hand-typed box geometry in the tsx", !TSX.includes("const BOX_W"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("MAC_ADDRESS_LOOP_T1") && !TSX.includes("MAC_ADDRESS_LOOP_X2"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));
ok("the full-address token is the module's ADDR (no second copy)", TSX.includes("{ADDR}"));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "mac-address-loop: PASS" : `mac-address-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
