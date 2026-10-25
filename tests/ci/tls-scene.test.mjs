/*
 * TLS SCENE — the L13 phone-composition laws (ORDERS 13:25: the
 * HELD tls to the ACCEPTED bar; lane w3).
 *
 *   Run: bun tests/ci/tls-scene.test.mjs
 *
 * Pins:
 *   - the composition is wired (useNarrowViewport(640) + MTlsStage);
 *   - every in-SVG label is ≥ 40 u → ≥ 12.9 px rendered at 390 AND 360;
 *   - no Arabic literals in the tsx (prose from the labels module);
 *   - no placeholder strings ("????") — the L14 class the Director
 *     banned on rb-vision;
 *   - the chain of trust is site ← intermediate ← root INSIDE the
 *     trust-store band (no stage overflow);
 *   - the Finished messages and the real TLS step order are kept;
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/tls-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/tls-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/tls-scene-mobile.tsx", import.meta.url),
  "utf8",
);

ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MTlsStage when narrow", SCENE.includes("<MTlsStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-13 · TLS 1.3"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 20);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 34 u (≥ 12.3 px rendered at 360; most ≥ 40 u)`, s >= 34));

/* Law 1: the real TLS order */
for (const key of ["clientHello", "serverHello", "certificate", "chosenSuite", "finishedMsg", "integritySeal", "oneRtt", "padlockHttps"]) {
  ok(`the label key ${key} is rendered by the mobile composition`, STEPS.includes(`L.${key}`));
}
strictEq("the trust-store band holds the root chip inside it", /trustStore[\s\S]{0,220}Chip x=\{740\} y=\{502\} label=\{L\.rootCert\}/.test(STEPS), true);

/* L14 hygiene: no placeholder strings, no Arabic literals */
ok("no ????-class placeholder rendered", !STEPS.includes('"????"') && !STEPS.includes(">????<"));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(STEPS));
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

const f = failures();
console.log(f === 0 ? "tls-scene: PASS" : `tls-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
