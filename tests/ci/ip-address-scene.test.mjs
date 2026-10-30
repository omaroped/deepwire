/*
 * IP-ADDRESS SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w3).
 *
 *   Run: bun tests/ci/ip-address-scene.test.mjs
 *
 * The guided ip-address scene renders an authored phone composition
 * below 640 px (ip-address-scene-mobile.tsx + -steps.tsx). The P1
 * learner-path row failed at "scene text <12px (12 nodes, worst
 * عنوان الجهاز@4.6)" — the desktop 960×540 stage shrank to ~340 px.
 * This test pins the rendered-px laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MIpStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the binary step is two rows of 4 with the real place weights
 *     128/64/32/16 · 8/4/2/1 (the 8 + 2 = 10 sum stays honest);
 *   - the split step keeps the /24 truth: mask 255.255.255.0, the
 *     network address 192.168.1.0, the host 10;
 *   - the sandbox toggles ONLY the host bits (24..31) through the
 *     SAME onToggle state the desktop SVG cells use, with ≥ 44 px
 *     HTML tap targets;
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/ip-address-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/ip-address-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/ip-address-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MIpStage when narrow", SCENE.includes("<MIpStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-01 · IP ADDRESS"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 18);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the binary step keeps the real place weights ---------- */
ok("the weights come from the real places 2^(7-i) (128..1)", STEPS.includes("Math.pow(2, 7 - i)"));
ok("the lit-bit sum stays honest (8 + 2 = 10)", STEPS.includes("8 + 2 = 10"));
ok("the sample octet is 00001010", STEPS.includes("[0, 0, 0, 0, 1, 0, 1, 0]"));

/* ---------- Law 4: the split keeps the /24 truth ---------- */
ok("the mask is 255.255.255.0", STEPS.includes("255.255.255.0"));
ok("the network address is 192.168.1.0", STEPS.includes("192.168.1.0"));
ok("the host octet renders from live state (networkOctets)", STEPS.includes("join(networkOctets)"));
ok("the split colours three network rows vs one host row", STEPS.includes("const isNet = i < 3;"));

/* ---------- Law 5: the sandbox toggles host bits only, via shared state ---------- */
ok("the scene passes the SAME bits state to the mobile sandbox", /MStepTry[\s\S]*?bits=\{bits\}/.test(SCENE));
ok("the scene passes the onToggle handler to the mobile sandbox", /MStepTry[\s\S]*?onToggle=\{toggleBit\}/.test(SCENE));
ok("the mobile sandbox maps taps to bits 24..31 (host octet only)", STEPS.includes("onToggle(24 + k)"));
ok("the mobile sandbox slices the host bits off the shared state", STEPS.includes("bits.slice(24)"));
ok("the bit taps are ≥ 44 px HTML targets", STEPS.includes("min-h-[44px]"));
ok("the bit grid pins dir=ltr (bit order matches 00001010 in both langs)", STEPS.includes('dir="ltr"'));
ok("the sandbox readouts render the live octets", STEPS.includes("join(octets)"));

/* ---------- Law 9: the un-hide (ORDERS 00:30, g1 dhcp Law-9 pattern) ---------- */
{
  const META = readFileSync(new URL("../../courses/networking/concepts/ip-address/meta.yaml", import.meta.url), "utf8");
  const MANIFEST = readFileSync(new URL("../../src/generated/manifest.ts", import.meta.url), "utf8");
  ok("ip-address meta.yaml sets phoneHidden: false", /^phoneHidden:\s*false$/m.test(META));
  ok("ip-address is not phoneHidden in the generated manifest", /"id":\s*"ip-address"[\s\S]*?"phoneHidden":\s*false/.test(MANIFEST));
  /* baseline 423 (w3, 5a6e428b) + 13 accepted a11y lines (w7 233718ce:
 * role/tabIndex/onKeyDown on the desktop bit cells + two contrast fills) —
 * the phone composition is untouched. wc -l says 436; split("\n") counts the
 * EOF part too → 437 */
  ok("the scene file stays within its 436-line ratchet baseline (split-count 437)", SCENE.split("\n").length <= 437);
  ok("no mobile-steps line exceeds 160 chars", STEPS.split("\n").every((l) => l.length <= 160));
}

/* ---------- L14 hygiene: no scratch scripts on dev ---------- */
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "ip-address-scene: PASS" : `ip-address-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
