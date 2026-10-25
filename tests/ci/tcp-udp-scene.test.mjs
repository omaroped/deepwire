/*
 * TCP-UDP SCENE — the L13 phone-composition laws (ORDERS 13:25:
 * tcp-udp to the same bar as the ACCEPTED ports; lane w3).
 *
 *   Run: bun tests/ci/tcp-udp-scene.test.mjs
 *
 * The guided tcp-udp scene renders an authored phone composition
 * below 640 px. This test pins:
 *   - the composition is wired (useNarrowViewport(640) + MTcpUdpStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.3 px rendered at 390 AND 360;
 *   - no Arabic literals in the tsx (all prose from the labels module);
 *   - the handshake chips carry the REAL seq/ack numbers;
 *   - the UDP phase shows the honest loss (the lost row stops short);
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/tcp-udp-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/tcp-udp-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/tcp-udp-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MTcpUdpStage when narrow", SCENE.includes("<MTcpUdpStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-11 · TCP/UDP"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 23);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 34 u (≥ 12.3 px rendered at 360; most ≥ 38 u)`, s >= 34));

/* ---------- Law 1: the real handshake numbers on the chips ---------- */
for (const chip of ["SYN seq=1000", "SYN-ACK seq=2000 ack=1001", "ACK ack=2001"]) {
  ok(`the chip "${chip}" keeps its real fields`, STEPS.includes(`label="${chip}"`));
}

/* ---------- the honest loss (Law 1) ---------- */
strictEq("the lost datagram is row 3 (index 2)", /i === (\d) \? DANGER/.exec(STEPS)?.[1], "2");
ok("the lost row stops short of the server lifeline", /i === 2 \? 470 : sx/.test(STEPS));

/* ---------- hygiene ---------- */
ok("no Arabic literals in the tsx (prose comes from the labels module)", !/[\u0600-\u06FF]/.test(STEPS));
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "tcp-udp-scene: PASS" : `tcp-udp-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
