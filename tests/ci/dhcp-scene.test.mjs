/*
 * DHCP SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/dhcp-scene.test.mjs
 *
 * The guided dhcp scene renders an authored phone composition
 * below 640 px (dhcp-scene-mobile.tsx + -steps.tsx). The P1
 * learner-path row failed on the shrunk desktop stage (960×540 at
 * ~340 px → ≈ 4–5 px labels). This test pins the rendered-px laws
 * the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MDhcpStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the empty identity card keeps its three rows (IP / mask /
 *     server) with the dashed empties;
 *   - the DISCOVER header keeps the real header truth: source
 *     0.0.0.0, destination 255.255.255.255;
 *   - the Offer bundle keeps all five lines with their real values
 *     (192.168.1.50 · 255.255.255.0 · 192.168.1.1 · the DNS pair ·
 *     the 24-hour lease);
 *   - the REQUEST → ACK causality survives: ONE shared timeline
 *     (t0/t1/t2) with the ACK departing exactly at t1;
 *   - the lease bar is a pure function of stepT (drain 1 → 0.5,
 *     T1 at the halfway mark, the same desktop math);
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/dhcp-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/dhcp-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/dhcp-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired (stepT rides to the lease) ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MDhcpStage when narrow", SCENE.includes("<MDhcpStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-07 · DHCP"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);
ok("stepT reaches the mobile lease bar", SCENE.includes("<MStepLease stepT={stepT}"));

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 22);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the empty identity card ---------- */
for (const row of ["L.ipRow", "L.maskRow", "L.serverRow"]) {
  ok(`the identity card keeps the ${row} row`, STEPS.includes(row));
}
ok("the empty mark rides the dashed rows", (STEPS.match(/L\.empty/g) || []).length === 1);

/* ---------- Law 4: the DISCOVER header truth ---------- */
ok("the source is all zeros", STEPS.includes("0.0.0.0"));
ok("the destination is the broadcast address", STEPS.includes("255.255.255.255"));
ok("the DISCOVER chip rides the cone", STEPS.includes('label="DISCOVER"'));

/* ---------- Law 5: the Offer bundle, five real lines ---------- */
for (const row of ["L.bundleAddress", "L.bundleMask", "L.bundleGateway", "L.bundleDns", "L.bundleLease"]) {
  ok(`the bundle keeps the ${row} line`, STEPS.includes(row));
}
ok("the offered address is 192.168.1.50", SCENE.includes("192.168.1.50") && STEPS.includes("{L.leaseOfficial}"));

/* ---------- Law 6: the REQUEST → ACK causality ---------- */
ok("one shared timeline (t0/t1/t2) drives both arrows", STEPS.includes("const t0 = 250;") && STEPS.includes("const t1 = 330;") && STEPS.includes("const t2 = 410;"));
ok("the ACK departs exactly at the REQUEST arrival (t1)", STEPS.includes("x1={830} y1={t1} x2={130} y2={t2}"));
ok("both chips ride the arrows", STEPS.includes("{L.requestChip}") && STEPS.includes("{L.ackChip}"));

/* ---------- Law 7: the lease bar is a pure fn of stepT ---------- */
ok("the drain math matches the desktop (1 → 0.5, T1 halfway)", STEPS.includes("Math.max(0.5, 1 - t / 2)"));
ok("the bar changes colour past the T1 mark", STEPS.includes("fillW > BAR.w / 2 + 2 ? GREEN : AMBER"));
ok("the lease address card keeps 192.168.1.50", STEPS.includes("192.168.1.50"));

/* ---------- Law 8: deterministic + barrel complete ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepGuest", "MStepDiscover", "MStepOffer", "MStepRequest", "MStepLease"].every((s) => BARREL.includes(s)));

process.exit(failures() === 0 ? 0 : 1);
