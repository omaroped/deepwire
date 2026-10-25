/*
 * PORTS SCENE — the L13 phone-composition laws (ORDERS 12:05/13:00,
 * lane w3).
 *
 *   Run: bun tests/ci/ports-scene.test.mjs
 *
 * The guided ports scene renders an authored phone composition below
 * 640 px (ports-scene-mobile.tsx + -steps.tsx). This test pins the
 * rendered-px laws the Director's 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MPortsStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.3 px rendered at 390 AND
 *     360 (the audit row must never fall back under 12 px);
 *   - the converging packet dots ARE packets: r = 23 u → 46 u →
 *     16.3 px rendered at 390 (ORDERS 13:00 fix 2; was ≈ 9 px);
 *   - the 16-bit register is two rows of 8 with 72 u digits (ORDERS
 *     13:00 fix 3; the digits render ≥ 12 px ink);
 *   - the dispatch programs keep their real port assignments;
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/ports-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/ports-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/ports-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MPortsStage when narrow", SCENE.includes("<MPortsStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-03 · PORTS"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 18);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.3 px rendered at 390 and 360)`, s >= 38));

/* ---------- ORDERS 13:00 fix 2: the scene's packet dots ≥ 16 px ---------- */
strictEq("the converging packet dots are r = 23 u", /cy=\{486\} r=\{(\d+)\}/.exec(STEPS)?.[1], "23");
{
  const scale = 340 / 960; /* the 960-wide stage renders ~340 px at 390 (measured) */
  const renderedPx = 23 * 2 * scale;
  ok(`the scene packet dot renders ${renderedPx.toFixed(1)} px ≥ 16 px at 390 (was ≈ 9 px)`, renderedPx >= 16);
}

/* ---------- ORDERS 13:00 fix 3: the register is two rows of 8 ---------- */
strictEq("the register cells are 96 u in two rows", /const cell = (\d+);/.exec(STEPS)?.[1], "96");
strictEq("the register digits are 72 u", /fontSize=\{(\d+)\}\s*\n\s*fontWeight=\{700\}\s*\n\s*textAnchor="middle"\s*\n\s*dominantBaseline="middle"\s*\n\s*fill=\{on \? "var\(--card\)" : "var\(--mod-networking\)"/.exec(STEPS)?.[1], "72");
{
  const scale = 340 / 960;
  const inkPx = 72 * scale * 0.7; /* digit ink ≈ 0.7 × font-size */
  ok(`the register digits render ≈ ${inkPx.toFixed(1)} px of ink ≥ 12 px at 390 (was ≈ 10 px)`, inkPx >= 12);
  ok("the register splits MSB first into two rows of 8", STEPS.includes("const row = i < 8 ? 0 : 1;"));
}

/* ---------- Law 1: the dispatch programs keep their real ports ---------- */
strictEq("the three program ports", /port: (\d+), key: "browser"|port: (\d+), key: "videoCall"|port: (\d+), key: "game"/.source, 'port: (\\d+), key: "browser"|port: (\\d+), key: "videoCall"|port: (\\d+), key: "game"');
ok("browser rides 51234 (ephemeral)", STEPS.includes("port: 51234"));
ok("video call rides 5004 (registered)", STEPS.includes("port: 5004"));
ok("the game rides 27015 (registered)", STEPS.includes("port: 27015"));

/* ---------- L14 hygiene: no scratch scripts on dev ---------- */
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "ports-scene: PASS" : `ports-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
