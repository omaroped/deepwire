/*
 * IP-ADDRESS LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/ip-address-loop.test.mjs
 *
 * The loop decomposes ONE private address (192.168.1.10) into its
 * /24 network and host halves on ONE 24 s clock. Every drawn number
 * comes from src/components/animations/ambient/networking/
 * ip-address-loop-samples.ts — the SAME pure module the component
 * renders. This test re-derives every number independently and pins
 * the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the bits ARE 192.168.1.10: derived per octet, parsed
 *         back to the same octets, and RFC 1918 private;
 *   - the /24 split: bits 0–23 network, 24–31 host, the two
 *         highlight rects each cover exactly their half and never
 *         overlap;
 *   - L3  each half's caption holds FULL contrast ≥ 2.5 s;
 *   - L4  the seam closes by construction: the cursor rests at
 *         bit 0 on BOTH cycle ends, both windows rest at 0 across
 *         the wrap;
 *   - L2  the register fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no bits, no geometry
 *         and no AR fallback — it renders the samples module by
 *         reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, OCTETS, ADDR, BITS, NET_BITS, HOST_BITS,
  STAGE_W, TOTAL_W, START_X, BIT_SIZE, BIT_Y,
  NET_WINDOW, HOST_WINDOW, NET_RECT, HOST_RECT,
  OCTET_LABELS, CURSOR, plateauS, MIN_CAPTION_S, xOf,
} from "../../src/components/animations/ambient/networking/ip-address-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/ip-address-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the bits ARE the address ---------- */
const expectedBits = OCTETS.map((o) => o.toString(2).padStart(8, "0")).join("");
strictEq("BITS derives from the octets (32 bits)", BITS, expectedBits);
strictEq("the dotted address", ADDR, "192.168.1.10");
strictEq("BITS length is 32", BITS.length, 32);
for (let i = 0; i < 4; i++) {
  const parsed = parseInt(BITS.slice(i * 8, i * 8 + 8), 2);
  ok(`octet ${i} parses back from its bits (${OCTETS[i]})`, parsed === OCTETS[i]);
}
ok("192.168.x.x is RFC 1918 private (the loop teaches a private address)", OCTETS[0] === 192 && OCTETS[1] === 168);

/* ---------- the /24 split: two halves, no overlap ---------- */
strictEq("the prefix is /24", NET_BITS, 24);
strictEq("the host part is 8 bits", HOST_BITS, 8);
ok("NET_RECT covers bit 0", NET_RECT.x <= xOf(0));
ok("NET_RECT covers bit 23 fully", NET_RECT.x + NET_RECT.w >= xOf(23) + BIT_SIZE);
ok("NET_RECT ends before bit 24", NET_RECT.x + NET_RECT.w <= xOf(24));
ok("HOST_RECT covers bit 24", HOST_RECT.x <= xOf(24));
ok("HOST_RECT covers bit 31 fully", HOST_RECT.x + HOST_RECT.w >= xOf(31) + BIT_SIZE);
ok("the two half rects never overlap", NET_RECT.x + NET_RECT.w <= HOST_RECT.x);
strictEq("both rects are the same height", NET_RECT.h, HOST_RECT.h);
strictEq("the rects sit on the register row", NET_RECT.y, BIT_Y - 12);

/* ---------- L3: full-contrast plateaus ---------- */
const netPlateau = plateauS(NET_WINDOW);
const hostPlateau = plateauS(HOST_WINDOW);
ok(`the NETWORK half holds ${netPlateau.toFixed(2)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, netPlateau >= MIN_CAPTION_S);
ok(`the HOST half holds ${hostPlateau.toFixed(2)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, hostPlateau >= MIN_CAPTION_S);

/* ---------- L4: the seam by construction ---------- */
const xv = CURSOR.xValues.split(";").map(Number);
strictEq("the cursor's x values are 5 stops", xv.length, 5);
strictEq("the cursor starts at bit 0", xv[0], xOf(0) - 2);
strictEq("the cursor rests where it started (palindrome seam)", xv[4], xv[0]);
strictEq("the cursor reaches bit 31", xv[1], xOf(31) - 2);
strictEq("the cursor's return stop is bit 31 again", xv[2], xv[1]);
strictEq("the cursor's home stop is bit 0", xv[3], xOf(0) - 2);
strictEq("the cursor's opacity closes at 1", CURSOR.opValues.split(";")[4], "1");
strictEq("the cursor's opacity opens at 1", CURSOR.opValues.split(";")[0], "1");
ok("the cursor rect covers the last bit fully", CURSOR.x1 + CURSOR.w >= xOf(31) + BIT_SIZE);
ok("both windows rest at the wrap (net ends where host begins)", NET_WINDOW.end === HOST_WINDOW.start);
ok("the windows span exactly one cycle", NET_WINDOW.start === 0 && HOST_WINDOW.end === 1);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- L2: fill the stage ---------- */
const fillPct = (TOTAL_W / STAGE_W) * 100;
ok(`the register spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok(`the register spans ${fillPct.toFixed(1)} % ≥ 80 % for the phone (L2)`, fillPct >= 80);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (7 rendered labels: chip, 2 halves, 4 octets)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes('./ip-address-loop-samples"') || TSX.includes("./ip-address-loop-samples"));
ok("no hand-typed bit string in the tsx (the bits come from the module)", !TSX.includes("11000000"));
ok("no hand-typed octet array in the tsx", !TSX.includes('"192", "168"'));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR fallback in the tsx (EN must render EN)", !TSX.includes("IP_ADDRESS_LOOP_LABELS.ar"));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));
ok("the octet labels come from the module (4 of them)", OCTET_LABELS.length === 4 && OCTET_LABELS.join(".") === ADDR);
strictEq("START_X centres the register", START_X, (STAGE_W - TOTAL_W) / 2);

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "ip-address-loop: PASS" : `ip-address-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
