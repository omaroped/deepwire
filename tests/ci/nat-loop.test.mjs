/*
 * NAT LOOP — the §6 loop laws as a test (D14-net, FINISH-LINE §2.1;
 * GAPS 5daa20f9: "nat is covered only inside nat-table" — owner w3).
 *
 *   Run: bun tests/ci/nat-loop.test.mjs
 *
 * The loop shows ONE translation on ONE 24 s clock: the private
 * packet leaves the host, the row lights and the src field rewrites
 * at the gate, the rewritten packet crosses out, and the reply
 * returns through the SAME row's inverse lookup. Every drawn number
 * comes from src/components/animations/ambient/networking/
 * nat-loop-samples.ts — the SAME pure module the component renders
 * (itself derived at import from nat-table.ts, the D16 truth). This
 * test re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the row IS the story: both endpoints parse as real
 *         IPv4:port (octets 0–255, unprivileged ports), the inside
 *         half is RFC 1918, the outside half is the documented
 *         TEST-NET-3 stand-in, the inverse map round-trips, and the
 *         four legs are CAUSAL (each departs exactly when the
 *         previous state lands; the colour swaps cyan→amber→amber→
 *         cyan AT the gate — the translation is the colour);
 *   - L3  each caption holds full contrast ≥ 2.5 s (recomputed from
 *         the windows, not trusted from the export), three captions
 *         on ONE lane, none overlapping, the calm wraps caption-free;
 *   - L4  the seam closes by construction: every leg's opacity rests
 *         at 0 on BOTH cycle ends with SMIL lists matched
 *         count-for-count (the Ripple real-bug class — SMIL IGNORES
 *         a mismatched keyTimes list), every Timed window lives
 *         strictly inside (0,1), the chip handover straddles the
 *         rewrite, the pulses ripple from rest 0 back to rest 0;
 *   - L2  the journey spans ≥ 55 % of the stage (desktop) and the
 *         composed scene ≥ 80 % (phone), recomputed from the px;
 *   - Law 2 (labels): every fs() prose site is authored ≥ 12 u and
 *         the tsx scales it ×1.42 below 520 px (the seven sibling
 *         loop laws' bar) — BORN RED: six prose sites sat at
 *         10/10.5/11 u and the back-lane ripple poked the very table
 *         it claims to clear; both fixed in the same commit, no
 *         floor lowered anywhere;
 *   - the samples' documented string law: the two table row cells
 *         are the ONLY fixed-size code tokens (11.5 u, never fs());
 *   - ONE source of truth: the tsx declares no addresses, no beats
 *         and no Arabic — it renders the samples module by reference
 *         through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import * as SAMPLES from "../../src/components/animations/ambient/networking/nat-loop-samples.ts";
const {
  DUR, ROW_INSIDE, ROW_OUTSIDE, NAT_ROW, HDR_BEFORE, HDR_AFTER,
  OUT_FLOW, BACK_FLOW, INVERSE_MAP, TABLE_ROWS,
  STAGE_W, STAGE_H, LANE_OUT_Y, LANE_BACK_Y, LANE_X0, LANE_X1,
  GATE_X, GATE_HALF_W, GATE_TOP, GATE_BOT, HOST_X, SRV_X, ENDPOINT_INSET,
  TABLE, TABLE_MID_X, CAPTION_Y, CHIP_BEFORE_POS, CHIP_AFTER_POS, ROW_CODE_U,
  CHIP_BEFORE_WINDOW, CHIP_AFTER_WINDOW, CAPS, CAPS_FULL_S,
  B1_START, REWRITE_AT, OUT_END, BACK_START, INVERSE_AT, RET_END,
  FADE, PULSES, PULSE_RISE, PULSE_FALL, RIPPLES, RIPPLE_R,
  LEGS, KT_LIST, N,
  JOURNEY_SPAN_PCT, SCENE_SPAN_PCT, LANE_SPAN_PCT,
  HOST_POS, SRV_POS, GATE_POS,
} = SAMPLES;
import { NAT_LOOP_TEXTS } from "../../src/components/animations/ambient/networking/nat-loop-texts.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/nat-loop.tsx", import.meta.url),
  "utf8",
);
/* the tsx with comments stripped — source-hygiene checks read CODE,
   not the header's story (the header legitimately quotes the row) */
const TSX_CODE = TSX.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ");

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the row IS the story (real endpoints, causal) ---------- */
const EP = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3}):(\d{1,5})$/;
function parseEndpoint(name, s) {
  const m = EP.exec(s);
  ok(`${name} parses as IPv4:port (${s})`, m !== null);
  if (!m) return null;
  const octs = m.slice(1, 5).map(Number);
  const port = Number(m[5]);
  ok(`${name} octets are 0–255 (${octs.join(".")})`, octs.every((o) => o >= 0 && o <= 255));
  ok(`${name} port is unprivileged 1024–65535 (${port})`, port >= 1024 && port <= 65535);
  return { octs, port };
}
const inside = parseEndpoint("ROW_INSIDE", ROW_INSIDE);
const outside = parseEndpoint("ROW_OUTSIDE", ROW_OUTSIDE);
if (inside && outside) {
  ok("the inside half is RFC 1918 private (192.168.x.x)", inside.octs[0] === 192 && inside.octs[1] === 168);
  ok("the outside half is the documented TEST-NET-3 stand-in (203.0.113.x, RFC 5737)",
    outside.octs[0] === 203 && outside.octs[1] === 0 && outside.octs[2] === 113);
}
strictEq("HDR_BEFORE is the src field before the rewrite", HDR_BEFORE, `src ${ROW_INSIDE}`);
strictEq("HDR_AFTER is the src field after the rewrite", HDR_AFTER, `src ${ROW_OUTSIDE}`);
strictEq("the outbound flow rewrites inside → outside", `${OUT_FLOW.from}->${OUT_FLOW.to}`, `${ROW_INSIDE}->${ROW_OUTSIDE}`);
strictEq("the outbound flow rewrites the src field", OUT_FLOW.field, "src");
strictEq("the reply arrives addressed to the OUTSIDE half", BACK_FLOW.from, ROW_OUTSIDE);
strictEq("the inverse lookup resolves the INSIDE half", BACK_FLOW.to, ROW_INSIDE);
strictEq("the inverse map round-trips pub → priv", INVERSE_MAP[ROW_OUTSIDE], ROW_INSIDE);
strictEq("the loop renders exactly ONE translation row", TABLE_ROWS.length, 1);
strictEq("that row is the story's row", `${TABLE_ROWS[0].inside}|${TABLE_ROWS[0].outside}`, `${ROW_INSIDE}|${ROW_OUTSIDE}`);
strictEq("NAT_ROW carries the same pair", `${NAT_ROW.inside}|${NAT_ROW.outside}`, `${ROW_INSIDE}|${ROW_OUTSIDE}`);

/* the beats are causal and ordered */
ok(`B1 ${B1_START} < rewrite ${REWRITE_AT} < out-end ${OUT_END} < back-start ${BACK_START} < inverse ${INVERSE_AT} < ret-end ${RET_END}`,
  B1_START < REWRITE_AT && REWRITE_AT < OUT_END && OUT_END < BACK_START && BACK_START < INVERSE_AT && INVERSE_AT < RET_END);
strictEq("the cyan leg ends exactly at the rewrite", LEGS[0].end, REWRITE_AT);
strictEq("the amber leg departs exactly at the rewrite", LEGS[1].start, REWRITE_AT);
strictEq("the reply departs at BACK_START", LEGS[2].start, BACK_START);
strictEq("the reply lands at the inverse lookup", LEGS[2].end, INVERSE_AT);
strictEq("the delivery departs exactly at the inverse lookup", LEGS[3].start, INVERSE_AT);
strictEq("the delivery ends at RET_END", LEGS[3].end, RET_END);
strictEq("the row pulses at the WRITE and the READ (the same row twice)", PULSES.join(","), `${REWRITE_AT},${INVERSE_AT}`);
strictEq("the ripples fire at the same two instants", RIPPLES.map((r) => r.start).join(","), PULSES.join(","));
ok("both ripples sit on the gate centre", RIPPLES.every((r) => r.x === GATE_X));
ok("each ripple rides its own lane", RIPPLES[0].y === LANE_OUT_Y && RIPPLES[1].y === LANE_BACK_Y);
strictEq("the colour code is private-cyan → public-amber → amber → cyan AT the gate", LEGS.map((l) => l.color).join(","), "cyan,amber,amber,cyan");

/* the legs ride the two straight lanes and meet the gate box edges */
const PP = /^M (-?[\d.]+) (-?[\d.]+) L (-?[\d.]+) (-?[\d.]+)$/;
const wantLegs = [
  { id: "out-in", y: LANE_OUT_Y, x1: LANE_X0, x2: GATE_X - GATE_HALF_W + 2 },
  { id: "out-out", y: LANE_OUT_Y, x1: GATE_X + GATE_HALF_W - 2, x2: LANE_X1 },
  { id: "back-in", y: LANE_BACK_Y, x1: LANE_X1, x2: GATE_X + GATE_HALF_W - 2 },
  { id: "back-out", y: LANE_BACK_Y, x1: GATE_X - GATE_HALF_W + 2, x2: LANE_X0 },
];
LEGS.forEach((leg, i) => {
  const w = wantLegs[i];
  strictEq(`leg ${i} is ${w.id}`, leg.id, w.id);
  const m = PP.exec(leg.path);
  ok(`leg ${w.id} path is a straight lane segment`, m !== null);
  if (!m) return;
  const [x1, y1, x2, y2] = m.slice(1).map(Number);
  ok(`leg ${w.id} rides y=${w.y} start→end`, y1 === w.y && y2 === w.y);
  ok(`leg ${w.id} spans x ${w.x1} → ${w.x2}`, x1 === w.x1 && x2 === w.x2);
});

/* the static rewrite arrows stay inside the gate box (the rewrite
   happens INSIDE the box — never out on the lanes) */
const arrows = [...TSX.matchAll(/<Arrow from=\{(\d+)\} to=\{(\d+)\} y=\{LANE_(OUT|BACK)_Y\}/g)].map((m) => ({
  from: Number(m[1]), to: Number(m[2]), lane: m[3],
}));
strictEq("the gate holds four static direction arrows", arrows.length, 4);
strictEq("two arrows ride the OUT lane", arrows.filter((a) => a.lane === "OUT").length, 2);
strictEq("two arrows ride the BACK lane", arrows.filter((a) => a.lane === "BACK").length, 2);
ok(`every arrow stays inside the gate box [${GATE_X - GATE_HALF_W}, ${GATE_X + GATE_HALF_W}]`,
  arrows.every((a) => a.from >= GATE_X - GATE_HALF_W && a.from <= GATE_X + GATE_HALF_W
    && a.to >= GATE_X - GATE_HALF_W && a.to <= GATE_X + GATE_HALF_W));

/* ---------- L3: readable captions ---------- */
strictEq("three captions, one per beat", CAPS.length, 3);
CAPS.forEach(([s, e], i) => {
  ok(`caption ${i + 1} lives strictly inside the cycle (0 < ${s} ≤ ${e} < 1)`, s > 0 && e < 1 && s < e);
  if (i > 0) ok(`caption ${i + 1} starts after caption ${i} ends (no overlap)`, CAPS[i - 1][1] <= s);
});
const recomputedFull = CAPS.map(([s, e]) => +(((e - s) - 2 * FADE) * DUR).toFixed(2));
strictEq("the exported full-contrast spans match the recomputation", JSON.stringify(CAPS_FULL_S), JSON.stringify(recomputedFull));
recomputedFull.forEach((f, i) => ok(`caption ${i + 1} holds ${f} s at full contrast ≥ 2.5 s (L3)`, f >= 2.5));
ok(`the last caption ends at ${CAPS[2][1]} before the delivery (${RET_END}) — the calm wraps caption-free`, CAPS[2][1] <= RET_END);
strictEq("the captions share ONE lane (3 caption Timed groups)",
  (TSX.match(/motionMap="caption-\d+:nat-translate\+caption-beats"/g) || []).length, 3);
ok("the caption lane sits below the table", CAPTION_Y > TABLE.y + TABLE.h);
ok("the caption lane stays inside the stage", CAPTION_Y < STAGE_H);

/* ---------- L4: the seam by construction ---------- */
LEGS.forEach((leg) => {
  const ov = leg.opValues.split(";");
  const kt = leg.keyTimes.split(";");
  const kp = leg.keyPoints.split(";");
  strictEq(`leg ${leg.id}: SMIL lists match count-for-count (mismatched lists are IGNORED)`,
    `${ov.length},${kt.length},${kp.length}`, `${kt.length},${kt.length},${kt.length}`);
  strictEq(`leg ${leg.id}: opacity rests at 0 on BOTH cycle ends (L4)`, `${ov[0]}|${ov[ov.length - 1]}`, "0|0");
  strictEq(`leg ${leg.id}: keyTimes span the whole cycle`, `${kt[0]}|${kt[kt.length - 1]}`, "0.0000|1.0000");
  strictEq(`leg ${leg.id}: keyPoints rest at the path ends`, `${kp[0]}|${kp[kp.length - 1]}`, "0.000|1.000");
  ok(`leg ${leg.id}: the opacity ramps live strictly inside (0,1)`, kt.slice(1, -1).every((t) => Number(t) > 0 && Number(t) < 1));
});
for (const [name, w] of [
  ["chip-before", CHIP_BEFORE_WINDOW],
  ["chip-after", CHIP_AFTER_WINDOW],
  ...CAPS.map((c, i) => [`caption-${i + 1}`, c]),
]) {
  ok(`the ${name} window lives strictly inside (0,1) — the wrap is invisible by construction`, w[0] > 0 && w[1] < 1 && w[0] < w[1]);
}
ok("the chip handover straddles the rewrite (crossfade AT the rewrite instant)",
  CHIP_AFTER_WINDOW[0] < REWRITE_AT && REWRITE_AT < CHIP_BEFORE_WINDOW[1]);
ok(`the handover overlap is a crossfade (≤ 0.05), not a double-show`, CHIP_BEFORE_WINDOW[1] - CHIP_AFTER_WINDOW[0] <= 0.05);
ok("pulse 1 closes before the cycle ends (no wrap-clamped flash)", REWRITE_AT + PULSE_FALL <= 1);
ok("pulse 2 closes before the cycle ends (no wrap-clamped flash)", INVERSE_AT + PULSE_FALL <= 1);
ok("the pulse rise/fall survive the shared clamp unclamped", PULSE_RISE >= 0.01 && PULSE_FALL >= 0.01);
ok("both ripples close inside the cycle (shared 0.25 window)", REWRITE_AT + 0.25 <= 1 && INVERSE_AT + 0.25 <= 1);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));
/* the base glow is the ONE continuous element — it must be static */
const glowIdx = TSX.indexOf('opacity={0.35}');
const pulseIdx = TSX.indexOf('pulse 1', glowIdx);
ok("the base glow rect is STATIC (no animate child — the entry persists)",
  glowIdx > -1 && pulseIdx > glowIdx && !TSX.slice(glowIdx, pulseIdx).includes("<animate"));

/* ---------- L2: fill the stage (recomputed from the px) ---------- */
const journeyPct = +(((SRV_X - HOST_X) / STAGE_W) * 100).toFixed(1);
const scenePct = +(((SRV_X + ENDPOINT_INSET - (HOST_X - ENDPOINT_INSET)) / STAGE_W) * 100).toFixed(1);
const lanePct = +(((LANE_X1 - LANE_X0) / STAGE_W) * 100).toFixed(1);
strictEq("the exported journey pct matches the px", JOURNEY_SPAN_PCT, journeyPct);
strictEq("the exported scene pct matches the px", SCENE_SPAN_PCT, scenePct);
strictEq("the exported lane pct matches the px", LANE_SPAN_PCT, lanePct);
ok(`the journey spans ${journeyPct} % of the stage ≥ 55 % (L2 desktop)`, journeyPct >= 55);
ok(`the composed scene spans ${scenePct} % ≥ 80 % (L2 phone)`, scenePct >= 80);
ok(`the lanes alone span ${lanePct} % ≥ 55 %`, lanePct >= 55);
ok("both endpoints sit fully inside the stage", HOST_X - ENDPOINT_INSET >= 0 && SRV_X + ENDPOINT_INSET <= STAGE_W);
ok("the two lanes are ordered inside the stage", 0 < LANE_OUT_Y && LANE_OUT_Y < LANE_BACK_Y && LANE_BACK_Y < STAGE_H);
ok("the gate box straddles both lanes (the rewrite sits between them)", GATE_TOP < LANE_OUT_Y && GATE_BOT > LANE_BACK_Y);
ok(`the gate box clears the table (bottom ${GATE_BOT} ≤ table top ${TABLE.y})`, GATE_BOT <= TABLE.y);
ok(`the table sits inside the stage (x ${TABLE.x}..${TABLE.x + TABLE.w} in 0..${STAGE_W})`, TABLE.x >= 0 && TABLE.x + TABLE.w <= STAGE_W);
ok("the table divider stays on the gate centre line", TABLE.x + TABLE.w / 2 === TABLE_MID_X);
ok("the chips stack above the gate, before over after", CHIP_BEFORE_POS.y < CHIP_AFTER_POS.y && CHIP_AFTER_POS.y < GATE_TOP);
strictEq("both chips hang on the gate centre", `${CHIP_BEFORE_POS.x},${CHIP_AFTER_POS.x}`, `${GATE_X},${GATE_X}`);
strictEq("the table divider continues the gate centre line", TABLE_MID_X, GATE_X);
strictEq("host, server and gate share one centre height", `${HOST_POS.y},${SRV_POS.y},${GATE_POS.y}`, `${GATE_POS.y},${GATE_POS.y},${GATE_POS.y}`);

/* ---------- Law 2: labels render ≥ 12 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/fs\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} prose label sites through fs() (≥ 8: col headers, names, NAT title, chips, captions)`, sizes.length >= 8);
sizes.forEach((s, i) => ok(`prose site ${i} is authored ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));
/* the row's code tokens: the ONLY fixed-size sites. The shared ALbl
   shell floor (LOOP_FLOOR_U = 17) inflates any smaller authored size
   at narrow widths, so the tokens are authored AT the floor: 17 u is
   the ONE size that both renders ≥ 12 px at the 390 loop stage
   (340/480) AND fits its 200 u cell (18 chars × 0.6 advance). Born
   red twice: the old 11.5 u contract silently rendered 17 u on the
   phone and the two tokens overprinted at the divider (caught
   frame-by-frame in the evidence, not by the old law — this
   containment is the new pin). */
strictEq("the samples export the row-token size", ROW_CODE_U, 17);
ok(`the row tokens render ${(ROW_CODE_U * (340 / 480)).toFixed(2)} px at the 390 stage ≥ 12 px`, ROW_CODE_U * (340 / 480) >= 12);
ok(`the token fits its cell (18 × 0.6 × ${ROW_CODE_U} = ${(18 * 0.6 * ROW_CODE_U).toFixed(1)} u ≤ cell ${(TABLE.w / 2).toFixed(0)} − 16)`,
  18 * 0.6 * ROW_CODE_U <= TABLE.w / 2 - 16);
const rawSizes = [...TSX.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
strictEq("no raw numeric size left in the tsx (the tokens ride ROW_CODE_U)", rawSizes.length, 0);
strictEq("exactly TWO row cells ride ROW_CODE_U", (TSX.match(/size=\{ROW_CODE_U\}/g) || []).length, 2);

/* ---------- the ripple must clear what it claims to clear ---------- */
ok(`the out-lane ripple clears the chips above (top ${LANE_OUT_Y - RIPPLE_R} ≥ chip bottom ${CHIP_AFTER_POS.y + 12}; AChip h=24)`,
  LANE_OUT_Y - RIPPLE_R >= CHIP_AFTER_POS.y + 12);
ok(`the back-lane ripple clears the table below (bottom ${LANE_BACK_Y + RIPPLE_R} ≤ table top ${TABLE.y})`,
  LANE_BACK_Y + RIPPLE_R <= TABLE.y);

/* ---------- the beat captions the strip script prints ---------- */
if (typeof SAMPLES.phaseOf === "function") {
  ok("phaseOf(0) is the calm", SAMPLES.phaseOf(0).includes("calm"));
  ok("just after B1_START is BEAT 1", SAMPLES.phaseOf(B1_START + 0.01).includes("BEAT 1"));
  ok("just after the rewrite is BEAT 2", SAMPLES.phaseOf(REWRITE_AT + 0.01).includes("BEAT 2"));
  ok("just after BACK_START is BEAT 3", SAMPLES.phaseOf(BACK_START + 0.01).includes("BEAT 3"));
  ok("after RET_END the cycle breathes again (calm)", SAMPLES.phaseOf(RET_END + 0.01).includes("calm"));
  ok("phaseOf(0.999) is still the calm", SAMPLES.phaseOf(0.999).includes("calm"));
} else {
  ok("the samples module exports phaseOf (the strip captions' beat truth)", false);
}

/* ---------- the master clock's stops ---------- */
ok(`the clock holds ${N} unique stops (≥ 9 documented)`, N >= 9);
ok("the stops start at 0 and end at 1", KT_LIST[0] === 0 && KT_LIST[N - 1] === 1);
ok("the stops strictly increase (valid SMIL keyTimes)", KT_LIST.every((t, i) => i === 0 || t > KT_LIST[i - 1]));

/* ---------- AR/EN texts: AR first, no English in the AR captions ---------- */
for (const lang of ["ar", "en"]) {
  const t = NAT_LOOP_TEXTS[lang];
  for (const k of ["ariaTitle", "hostName", "srvName", "colInside", "colOutside", "capBeat1", "capBeat2", "capBeat3"]) {
    ok(`${lang}.${k} is a non-empty string`, typeof t[k] === "string" && t[k].length > 0);
  }
}
ok("the AR captions differ from the EN captions", NAT_LOOP_TEXTS.ar.capBeat1 !== NAT_LOOP_TEXTS.en.capBeat1);
ok("no Latin letters in the AR captions (English-in-Arabic class)",
  [NAT_LOOP_TEXTS.ar.capBeat1, NAT_LOOP_TEXTS.ar.capBeat2, NAT_LOOP_TEXTS.ar.capBeat3].every((s) => !/[A-Za-z]/.test(s)));

/* the column centres are DERIVED from the table geometry in the tsx
   (never re-typed x literals) */
strictEq("the col headers derive their x from the table", (TSX.match(/x=\{TABLE\.x \+ TABLE\.w \/ 4\}/g) || []).length, 2);
strictEq("the row cells derive their x from the table", (TSX.match(/x=\{TABLE\.x \+ \(3 \* TABLE\.w\) \/ 4\}/g) || []).length, 2);

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./nat-loop-samples"));
ok("no hand-typed private address in the tsx CODE (the row comes from the module)", !TSX_CODE.includes("192.168.1.10"));
ok("no hand-typed public address in the tsx CODE", !TSX_CODE.includes("203.0.113.7"));
ok("no hand-typed port in the tsx CODE", !TSX_CODE.includes("51034") && !TSX_CODE.includes("40001"));
ok("no literal beat instant in the tsx props (the beats come from the module)",
  !/start=\{0?\.\d/.test(TSX_CODE) && !/end=\{0?\.\d/.test(TSX_CODE));
ok("the loop takes the lang prop", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("the texts resolve per lang with the AR default", /NAT_LOOP_TEXTS\[lang \?\? "ar"\]/.test(TSX));
ok("the tsx re-exports the loop labels (the journey grid's aria)", /export \{ NAT_LOOP_LABELS \}/.test(TSX));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "nat-loop: PASS" : `nat-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
