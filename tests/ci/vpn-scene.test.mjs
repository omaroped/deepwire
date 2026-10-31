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

/* ---------- Law 7b (R7): the s4 chip clears the server; the packet clears the pill ----------
 * The Director's L10 reject on 9bd93e48: the 10.0.1.20 chip sat on the server
 * glyph and the returning packet sat on the reply pill. RED on the rejected
 * geometry, GREEN after the re-layout. The 16:49 Oct 29 review rejected the
 * same frame again (the pill's authored w=440 vs the 443.8 u EN label; the
 * glyph grazing the pill top) — the pill now takes its MEASURED width (no
 * authored w, the Chip contract; the scene-overlap gate's P0b selftest pins
 * the rejected w=440 as its fixture) and the glyph rides the wire at y=432. */
{
  const chipY = Number(STEPS.match(/Chip x=\{800\} y=\{(\d+)\} label=\"10\.0\.1\.20\"/)[1]);
  const packetY = Number(STEPS.match(/MWrapped x=\{480\} y=\{(\d+)\}/g).slice(-1)[0].match(/y=\{(\d+)\}/)[1]);
  const pillY = Number(STEPS.match(/Chip x=\{415\} y=\{(\d+)\} label=\{L\.replyReturns\}/)[1]);
  const SERVER = { x: 840, halfW: 50, y: 280, halfH: 48 }; /* the 1.5-scale glyph bbox */
  const CHIP_HALF = 27; /* the 54 u chip */
  const PACK_HALF = 29; /* the scaled wrapped packet */
  const PILL_HALF = 26; /* the 52 u pill */
  const chipTop = chipY - CHIP_HALF;
  const serverBottom = SERVER.y + SERVER.halfH;
  ok(
    'the 10.0.1.20 chip sits fully below the server glyph (y-disjoint)',
    chipTop > serverBottom,
    `chip top ${chipTop} vs server bottom ${serverBottom}`
  );
  ok(
    'the returning packet clears the reply pill (packet bottom < pill top)',
    packetY + PACK_HALF < pillY - PILL_HALF,
    `packet bottom ${packetY + PACK_HALF} vs pill top ${pillY - PILL_HALF}`
  );
}

/* ---------- Law 7c (R7): the s4 check icon clears the wrapper-removed label ----------
 * The Director's 14:07 PARTIAL on 0e3c1ab1: in w2-vpn-m-en-s4-390.png the s4
 * check icon covered the "w" of «wrapper removed». The icon's circle bbox and
 * the label's text bbox must stay horizontally disjoint in BOTH languages.
 * The label width is modelled conservatively at 0.52 em per code point (a UI
 * sans average; the rendered evidence shows ~0.41 em) so the law stays green
 * with real slack. RED on the old geometry (icon 604 / label 740), GREEN after. */
{
  const iconX = Number(STEPS.match(/Check x=\{(\d+)\} y=\{172\} size=\{38\} color=\{GREEN\}/)[1]);
  const lblX = Number(STEPS.match(/Lbl x=\{(\d+)\} y=\{172\} size=\{38\} weight=\{700\} anchor="middle" fill=\{GREEN\}/)[1]);
  const ICON_R = 11 * (38 / 18); /* Check renders r=11, scaled by size/18 */
  const CHAR = 38 * 0.52; /* conservative per-code-point advance */
  const LABELS = readFileSync(
    new URL("../../src/components/animations/networking/vpn-labels.ts", import.meta.url),
    "utf8",
  );
  const strings = [...LABELS.matchAll(/wrapperRemoved: "([^"]+)"/g)].map((m) => m[1]);
  strictEq("wrapperRemoved is authored for both languages", strings.length, 2);
  for (const s of strings) {
    const half = (s.length * CHAR) / 2;
    ok(
      `the s4 check icon clears the «${s}» label (icon right ${iconX + ICON_R} < label left ${lblX - half})`,
      iconX + ICON_R < lblX - half,
    );
  }
}

/* ---------- Law 8: deterministic + barrel complete ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepOpen", "MStepSeal", "MStepTunnel", "MStepUnwrap", "MStepMap"].every((s) => BARREL.includes(s)));

/* ---------- Law 9 (R7, un-hide audit 2026-10-31): every desktop vpn
   Chip carries an explicit calibrated w — the measure hook does not
   fire in the guided step view (the nat s1 defect class), so a w-less
   chip SSRs at the 46 u min pill and the AR/EN labels overhang both
   ends. RED on the live tree: the s4 reply chip renders without w.
   The floor: 4 desktop chip sites, all with w=«number». ---------- */
{
  const chips = [...SCENE.matchAll(/<Chip x=\{\d+\} y=\{\d+\} label=[^\n]*?\/?>/g)].map((m) => m[0]);
  ok(`the desktop scene renders ${chips.length} chip sites (≥ 4)`, chips.length >= 4);
  const bare = chips.filter((c) => !/ w=\{/.test(c));
  ok(
    `every desktop vpn chip carries an explicit w (bare: ${bare.length})`,
    bare.length === 0
  );
}

process.exit(failures() === 0 ? 0 : 1);
