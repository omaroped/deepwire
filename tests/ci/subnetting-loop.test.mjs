/*
 * SUBNETTING LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/subnetting-loop.test.mjs
 *
 * The mask walks /24 → /25 → /26; the address space re-blocks
 * (1 × 256 → 2 × 128 → 4 × 64) and the bar's colouring follows the
 * ACTIVE prefix. Every drawn number comes from
 * src/components/animations/ambient/networking/subnetting-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the IPv4 math: sizes 2^(32−p), counts 2^(p−24), the
 *         /26 usable-hosts claim 62 = 64 − 2, and the bar's colour
 *         split equals the ACTIVE prefix in every window (the
 *         original taught a /26 split during the /24 window);
 *   - the divider positions derive from the prefix (between cells);
 *   - L4  the seam closes by construction: every window rests at 0
 *         across the wrap, the ticks are 0.10-span pulses strictly
 *         inside (0,1), and NO animateTransform exists (the
 *         divider is three static lines swapping per-window opacity);
 *   - L2  the bar fills ≥ 80 % of the stage (the original 79.7 %
 *         sat under the phone bar);
 *   - L3  each state holds full contrast ≥ 2.5 s;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no math, no geometry
 *         and no AR-only strings — it renders the samples module by
 *         reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, BASE_PREFIX, PREFIXES, blockSize, blockCount, USABLE_26,
  STAGE_W, CELL, GAP, PITCH, CELLS, BAR_SPAN_PX, X0,
  divX, bitIsNetwork, PREFIX_WINDOWS, BLOCKS, blockRects,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, PULSE_SPAN, TICKS,
  USABLE_LABEL, plateauS, MIN_CAPTION_S,
} from "../../src/components/animations/ambient/networking/subnetting-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/subnetting-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the IPv4 math (re-derived here) ---------- */
strictEq("the walk covers /24 → /26", PREFIXES.join(","), "24,25,26");
strictEq("the base block is /24", BASE_PREFIX, 24);
[24, 25, 26].forEach((p) => {
  strictEq(`2^(32−${p}) = ${2 ** (32 - p)} addresses`, blockSize(p), 2 ** (32 - p));
  strictEq(`2^(${p}−24) = ${2 ** (p - 24)} subnets`, blockCount(p), 2 ** (p - 24));
});
strictEq("62 usable at /26 (64 − network − broadcast)", USABLE_26, 62);
ok("the usable-hosts label IS the derived truth", USABLE_LABEL.text === "62 usable / 64");
strictEq("the bar has 32 cells", CELLS, 32);
strictEq("PITCH = cell + gap", PITCH, CELL + GAP);

/* ---------- the colouring follows the ACTIVE prefix ---------- */
ok("at /24 exactly 24 bits are network-coloured", Array.from({ length: 32 }, (_, i) => bitIsNetwork(i, 24)).filter(Boolean).length === 24);
ok("at /25 exactly 25 bits are network-coloured", Array.from({ length: 32 }, (_, i) => bitIsNetwork(i, 25)).filter(Boolean).length === 25);
ok("at /26 exactly 26 bits are network-coloured", Array.from({ length: 32 }, (_, i) => bitIsNetwork(i, 26)).filter(Boolean).length === 26);

/* ---------- the divider geometry ---------- */
[24, 25, 26].forEach((p) => {
  const x = divX(p);
  ok(`the /${p} divider sits between cells ${p - 1} and ${p}`, x > X0 + (p - 1) * PITCH && x < X0 + p * PITCH);
});
ok("the dividers step right (/24 < /25 < /26)", divX(24) < divX(25) && divX(25) < divX(26));

/* ---------- the windows (L3) + the re-blocks ---------- */
strictEq("one window per prefix", PREFIX_WINDOWS.length, 3);
PREFIX_WINDOWS.forEach((w, i) => {
  const plateau = plateauS(w.start, w.end);
  ok(`the /${w.p} state holds ${plateau.toFixed(2)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, plateau >= MIN_CAPTION_S);
  if (i > 0) ok(`the /${w.p} window opens after /${PREFIX_WINDOWS[i - 1].p} closes (no overlap)`, w.start >= PREFIX_WINDOWS[i - 1].end);
});
ok("the /24 window rests at 0 across the wrap", PREFIX_WINDOWS[0].end < 1 && PREFIX_WINDOWS[2].end === 1);
[24, 25, 26].forEach((p) => {
  const rects = blockRects(p);
  strictEq(`/${p} draws ${blockCount(p)} blocks`, rects.length, blockCount(p));
  ok(`/${p} blocks carry the derived size ${blockSize(p)}`, rects.every((r) => r.size === blockSize(p)));
  ok(`/${p} blocks stay inside the bar`, rects.every((r) => r.x >= BLOCKS.x - 1e-9 && r.x + r.w <= BLOCKS.x + BLOCKS.w + 1e-9));
});

/* ---------- L4: the seam by construction ---------- */
const maxTick = Math.max(...TICKS.map((t) => t.at));
ok(
  `every tick window closes by t=1 (max ${maxTick} + span ${PULSE_SPAN} ≤ 1) — no wrap-clamped pulse`,
  maxTick + PULSE_SPAN <= 1 + 1e-9,
);
strictEq("the tick span is rise+hold+fall", PULSE_SPAN, PULSE_RISE + PULSE_HOLD + PULSE_FALL);
strictEq("the tick count is 2 (one per jump)", TICKS.length, 2);
ok("NO animateTransform anywhere (the divider is opacity-swapped static lines)", !TSX.includes("<animateTransform"));

/* ---------- L2: fill the stage ---------- */
const fillPct = (BAR_SPAN_PX / STAGE_W) * 100;
ok(`the bar spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok(`the bar spans ${fillPct.toFixed(1)} % ≥ 80 % for the phone (L2) — the original was 79.7 %`, fillPct >= 80);
strictEq("the blocks span the same width as the bar", BLOCKS.w, BAR_SPAN_PX);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (chips, blocks, ratios, usable)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./subnetting-loop-samples"));
ok("no hand-typed divider math in the tsx", !TSX.includes("const DIV_24"));
ok("no hand-typed block geometry in the tsx", !TSX.includes("const BLOCKS"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("SUBNETTING_LOOP_T1"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));
ok("the usable-hosts token comes from the module", TSX.includes("{USABLE_LABEL.text}"));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "subnetting-loop: PASS" : `subnetting-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
