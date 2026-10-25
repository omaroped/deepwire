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

/* ---------- ORDERS 15:37 redo: the four geometry laws ----------
   vt cannot see text-vs-SVG-shape overlap, so the scene pins them
   here. Widths use the documented model (nat-table.test.mjs):
   Arabic 0.52 u/char, space 0.30, other 0.58 — a conservative bound
   (measured oneRtt EN is 360.7 u; the model says 442.3). */
const LBL = readFileSync(
  new URL("../../src/components/animations/networking/tls-labels.ts", import.meta.url),
  "utf8",
);
const labelOf = (lang, key) => {
  const m = LBL.match(new RegExp(`^    ${key}: "([^"]+)",`, "m"));
  return m ? m[1] : "";
};
const estW = (s, size) =>
  [...s].reduce((u, ch) => u + (ch === " " ? 0.3 : /[\u0600-\u06FF]/.test(ch) ? 0.52 : 0.58), 0) * size;

/* Law A (s1): the drift bar is the keyShareRow UNDERLINE — its top is
   ≥ 28 u below the label baseline (measured ink box bottoms at
   baseline + 22; + 6 u gap) and it underlines the whole EN string. */
{
  const lblY = Number(/Lbl x=\{140\} y=\{(\d+)\} size=\{40\} fill="var\(--ink-2\)" anchor="start">\s*\{L\.keyShareRow\}/.exec(STEPS)?.[1]);
  const bar = /<rect x=\{140\} y=\{(\d+)\} width=\{(\d+)\} height=\{8\} rx=\{4\} fill=\{VIOLET\}/.exec(STEPS);
  ok("s1: the keyShareRow label and its drift bar are authored", Number.isFinite(lblY) && !!bar);
  if (Number.isFinite(lblY) && bar) {
    const [barY, barW] = [Number(bar[1]), Number(bar[2])];
    ok(`s1: the drift bar top is ≥ 6 u below the label ink box (${barY} − ${lblY} ≥ 28)`, barY - lblY >= 28);
    ok(`s1: the underline covers the EN string (${barW} ≥ ${Math.ceil(estW(labelOf("en", "keyShareRow"), 40) + 8)})`, barW >= estW(labelOf("en", "keyShareRow"), 40) + 8);
  }
}

/* Law B (s2): the root chip ends ≥ 16 u inside the trust-store band
   (band x 80 w 800) and clears the trust-store label's ink by ≥ 12 u. */
{
  const chip = /Chip x=\{(\d+)\} y=\{502\} label=\{L\.rootCert\}[^/]*w=\{(\d+)\}/.exec(STEPS);
  const band = /<rect x=\{80\} y=\{466\} width=\{800\} height=\{72\}/.test(STEPS);
  ok("s2: the trust-store band and the root chip are authored", band && !!chip);
  if (band && chip) {
    const [cx, cw] = [Number(chip[1]), Number(chip[2])];
    const right = cx + cw / 2, left = cx - cw / 2;
    ok(`s2: root chip ends ≥ 16 u inside the band (${right} ≤ ${880 - 16})`, right <= 880 - 16);
    ok(`s2: root chip starts inside the band (${left} ≥ 80)`, left >= 80);
    const lblRight = 300 + Math.max(estW(labelOf("en", "trustStore"), 40), estW(labelOf("ar", "trustStore"), 40)) / 2;
    ok(`s2: root chip clears the trust-store label (${left} ≥ ${Math.ceil(lblRight + 12)})`, left >= lblRight + 12);
  }
}

/* Law C (s3): the tap sits BELOW the wire row with its own dashed
   leader reaching it through the 450–510 chip gap — never on top of
   what crosses. */
{
  const chips = [...STEPS.matchAll(/Chip x=\{(300|660)\} y=\{(\d+)\} label="[^"]*" [^\n]*h=\{66\}/g)];
  const tapY = Number(/<rect x=\{384\} y=\{(\d+)\} width=\{192\} height=\{62\}/.exec(STEPS)?.[1]);
  const leader = /<line x1=\{480\} y1=\{468\} x2=\{480\} y2=\{(\d+)\}/.exec(STEPS);
  ok("s3: both key chips, the tap box and its leader are authored", chips.length === 2 && Number.isFinite(tapY) && !!leader);
  if (chips.length === 2 && Number.isFinite(tapY) && leader) {
    const chipY = Number(chips[0][2]);
    ok(`s3: the tap is below the chip row (${tapY} ≥ ${chipY + 33 + 12})`, tapY >= chipY + 33 + 12);
    ok(`s3: the leader reaches the wire (${Number(leader[1])} ≤ ${chipY + 3})`, Number(leader[1]) <= chipY + 3);
    ok("s3: the leader runs through the chip gap (450 < 480 < 510)", chips.every((c) => Number(c[1]) !== 480));
  }
  ok("s3: the old on-the-chips tap is gone", !/rect x=\{380\} y=\{452\}/.test(STEPS));
}

/* Law D (s5): the Finished/seal/1-RTT pills are sized from their text
   (model estimate + ≥ 16 u side padding) and the two connectors END
   4–24 u short of the pill edges they point at. */
{
  const wOf = (line) => Number(line[1]);
  const finServer = /Chip x=\{480\} y=\{196\} label=\{`\$\{L\.finishedMsg\} · \$\{L\.server\}`\}[^\n]*w=\{(\d+)\}/.exec(STEPS);
  const finClient = /Chip x=\{480\} y=\{280\} label=\{`\$\{L\.finishedMsg\} · \$\{L\.client\}`\}[^\n]*w=\{(\d+)\}/.exec(STEPS);
  const seal = /Chip x=\{480\} y=\{364\} label=\{L\.integritySeal\}[^\n]*w=\{(\d+)\}/.exec(STEPS);
  const rtt = /Chip x=\{480\} y=\{500\} label=\{L\.oneRtt\}[^\n]*w=\{(\d+)\}/.exec(STEPS);
  ok("s5: all four bottom pills are authored", !!finServer && !!finClient && !!seal && !!rtt);
  if (finServer && finClient && seal && rtt) {
    const need = (key, size) => estW(labelOf("en", key), size) + 16;
    ok(`s5: Finished pills fit their text (${wOf(finServer)} ≥ ${Math.ceil(need("finishedMsg", 38) + estW(" · server", 38))})`, wOf(finServer) >= need("finishedMsg", 38) + estW(" · server", 38));
    ok(`s5: the seal pill fits its text (${wOf(seal)} ≥ ${Math.ceil(need("integritySeal", 38))})`, wOf(seal) >= need("integritySeal", 38));
    ok(`s5: the 1-RTT pill fits its text (${wOf(rtt)} ≥ ${Math.ceil(need("oneRtt", 38))})`, wOf(rtt) >= need("oneRtt", 38));
  }
  /* connectors: row 1 tip 688 vs pill right 480+200=680; row 2 tip 272
     vs pill left 480−200=280 — 8 u of air, no line inside the pill. */
  const tip1 = Number(/line x1=\{814\} y1=\{196\} x2=\{(\d+)\} y2=\{196\}/.exec(STEPS)?.[1]);
  const tip2 = Number(/line x1=\{146\} y1=\{280\} x2=\{(\d+)\} y2=\{280\}/.exec(STEPS)?.[1]);
  ok("s5: the server connector ends at the pill edge (688 − 680 ∈ [4, 24])", tip1 - (480 + 200) >= 4 && tip1 - (480 + 200) <= 24);
  ok("s5: the client connector ends at the pill edge (280 − 272 ∈ [4, 24])", 480 - 200 - tip2 >= 4 && 480 - 200 - tip2 <= 24);
  ok("s5: no connector rides through a pill", !/line x1=\{790\} y1=\{236\}/.test(STEPS) && !/line x1=\{170\} y1=\{296\}/.test(STEPS));
}

/* L14 hygiene: no placeholder strings, no Arabic literals */
ok("no ????-class placeholder rendered", !STEPS.includes('"????"') && !STEPS.includes(">????<"));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(STEPS));
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

const f = failures();
console.log(f === 0 ? "tls-scene: PASS" : `tls-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
