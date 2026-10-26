/*
 * VPN SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/vpn-scene.test.mjs
 *
 * The guided vpn scene renders an authored phone composition below
 * 640 px (vpn-scene-mobile.tsx + -steps.tsx). The P1 learner-path
 * row failed on the shrunk desktop stage (960×540 at ~340 px →
 * ≈ 4–5 px labels). This test pins the rendered-px laws the 390
 * bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MVpnStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the exposed packet keeps its real addresses and path
 *     (10.0.5.7 → 10.0.1.20 · GET /report);
 *   - the nest is honest: the OUTER packet aims at the VPN GATEWAY
 *     203.0.113.7, the INNER original at the server 10.0.1.20 —
 *     both destination rows ride the phone stage;
 *   - the tunnel band stays continuous (24 encryption stripes, no
 *     gap) and the snoop sees scrambled bytes only;
 *   - the unwrap story is complete: wrapper removed at the gateway,
 *     the original forwarded at 10.0.1.20, the reply returns wrapped;
 *   - both tunnel kinds ride the map (Remote Access + Site-to-Site);
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/vpn-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/vpn-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/vpn-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MVpnStage when narrow", SCENE.includes("<MVpnStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-15 · VPN"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 25);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the exposed road keeps its real packet ---------- */
ok("the exposed packet keeps the real addresses + path", STEPS.includes("{L.exposedPacket}"));
ok("the snoop watches the café wire", STEPS.includes("{L.snoop}") && STEPS.includes("MSnoop x={120}"));
ok("the internal server waits in the company zone", STEPS.includes("{L.internalServer}"));

/* ---------- Law 4: the nest is honest (gateway ≠ server) ---------- */
ok("the outer destination row rides the stage (the GATEWAY)", STEPS.includes("{L.outerDst}"));
ok("the inner destination row rides the stage (the SERVER)", STEPS.includes("{L.innerDst}"));
ok("the gateway address 203.0.113.7 stays on the outer row", STEPS.includes("203.0.113.7"));
ok("the server address 10.0.1.20 stays on the inner row", STEPS.includes("10.0.1.20"));
ok("the wrapped-packet glyph exists (outer header + inner)", STEPS.includes("function MWrapped"));

/* ---------- Law 5: the no-gap tunnel ---------- */
ok("the encryption band keeps 24 continuous stripes", (STEPS.match(/length: 24/).length === 1));
ok("the snoop under the tunnel sees scrambled bytes only", STEPS.includes("{L.snoopSees}"));
ok("the band law (no gap) rides the panel", STEPS.includes("{L.noGap}"));

/* ---------- Law 6: the unwrap story is complete ---------- */
ok("the wrapper-removed card sits at the gateway", STEPS.includes("{L.wrapperRemoved}"));
ok("the original forwards at its first address (10.0.1.20 chip)", STEPS.includes('label="10.0.1.20"'));
ok("the reply returns wrapped", STEPS.includes("{L.replyReturns}"));

/* ---------- Law 7: both tunnel kinds on one map ---------- */
ok("Remote Access rides the map", STEPS.includes("{L.remoteAccess}"));
ok("Site-to-Site rides the map", STEPS.includes("{L.siteToSite}"));
ok("the branch office box rides the map", STEPS.includes("{L.branchOffice}"));

/* ---------- Law 8: deterministic + barrel complete ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepOpen", "MStepSeal", "MStepTunnel", "MStepUnwrap", "MStepMap"].every((s) => BARREL.includes(s)));

process.exit(failures() === 0 ? 0 : 1);
