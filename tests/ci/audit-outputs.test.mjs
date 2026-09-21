#!/usr/bin/env node
/* S149 — fail-open + output contract fixtures.
 *
 * Proves, with real fixtures (no server, no browser):
 *   1. FAIL-OPEN: any unknown path in the mapper result → outputs say
 *      mode=full (and emitOutputs REFUSES to publish a slice when unknown
 *      paths exist — the mapper's safety direction is enforced again at the
 *      publishing boundary).
 *   2. THE SAMPLING CONFESSION: a slice above the cap publishes
 *      sampled=true — so its report can never masquerade as a
 *      full-catalog proof; a slice at/below the cap publishes sampled=false;
 *      a FULL run is never "sampled" (it IS the proof, whatever triggered it).
 *   3. GITHUB_OUTPUT serialization round-trips (parse-back equality).
 *   4. coverageMeta — the ONE definition run-audit writes into report.json:
 *      full catalog → proven:"full-catalog"; slice → "slice (n/62)".
 *
 * Run: node tests/ci/audit-outputs.test.mjs   (exit 0 = all green)
 */

import assert from "node:assert/strict";
import { emitOutputs, coverageMeta, sliceCap, SLICE_CAP_DEFAULT } from "../../scripts/audit-outputs.mjs";
import { mapPaths } from "../../scripts/concept-of-path.mjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { expectedStates } from "../../tests/audit/state-math.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(HERE, "../../tests/audit/concept-manifest.json"), "utf8"));
const dnsStates = expectedStates(manifest, { concepts: ["dns"] }).total; // canonical math, never hand-typed

let pass = 0;
function ok(label, fn) {
  try {
    fn();
    pass++;
    console.log(`  ✓ ${label}`);
  } catch (e) {
    console.error(`  ✗ ${label}\n    ${e.message}`);
    process.exitCode = 1;
  }
}

console.log("S149 audit-outputs");

/* ---------- 1. fail-open, proven through the REAL mapper ---------- */

ok("FIXTURE A: unknown path → mapper mode=full → outputs mode=full", () => {
  const m = mapPaths(["totally/unknown/file.xyz"]);
  assert.equal(m.mode, "full");
  const { outputs } = emitOutputs(m);
  assert.equal(outputs.mode, "full");
  assert.equal(outputs.sampled, "false"); // a full run is the proof itself
});
ok("FIXTURE B: emitOutputs REFUSES to publish a slice that carries unknown paths", () => {
  const lying = { mode: "slice", concepts: ["dns"], estimatedStates: 144, unknownPaths: ["mystery.txt"] };
  assert.throws(() => emitOutputs(lying), /FAIL-OPEN VIOLATION/);
});
ok("FIXTURE C: mixed known+unknown (the poisoning case) → full", () => {
  const m = mapPaths(["contracts/dns.json", "mystery.bin"]);
  const { outputs } = emitOutputs(m);
  assert.equal(outputs.mode, "full");
});

/* ---------- 2. the sampling confession ---------- */

ok("FIXTURE D: small real slice (dns) → mode=slice, sampled=false, states = canonical math", () => {
  const m = mapPaths(["contracts/dns.json"]);
  const { outputs } = emitOutputs(m);
  assert.equal(outputs.mode, "slice");
  assert.equal(outputs.concepts, "dns");
  assert.equal(outputs.sampled, "false");
  assert.equal(outputs.estimated_states, String(dnsStates)); // loop period makes dns ≠ the 144 average — derived, not typed
});
ok("FIXTURE E: slice above the cap → sampled=true (never masquerades)", () => {
  const big = { mode: "slice", concepts: Array.from({ length: 30 }, (_, i) => `x${i}`), estimatedStates: 4320 };
  const { outputs, sampled } = emitOutputs(big);
  assert.equal(sampled, true);
  assert.equal(outputs.sampled, "true");
});
ok("FIXTURE F: slice exactly AT the cap → sampled=false (boundary)", () => {
  const at = { mode: "slice", concepts: Array.from({ length: SLICE_CAP_DEFAULT }, (_, i) => `x${i}`), estimatedStates: 0 };
  const { sampled } = emitOutputs(at);
  assert.equal(sampled, false);
});
ok("FIXTURE G: full catalog → never sampled even above cap", () => {
  const m = mapPaths(["src/components/animations/shared.tsx"]); // 62 concepts
  const { outputs } = emitOutputs(m);
  assert.equal(outputs.mode, "full");
  assert.equal(outputs.sampled, "false");
});
ok("cap override: SLICE_CAP env is parsed strictly (garbage → throw)", () => {
  assert.equal(sliceCap({ SLICE_CAP: "10" }), 10);
  assert.equal(sliceCap({}), SLICE_CAP_DEFAULT);
  assert.throws(() => sliceCap({ SLICE_CAP: "zero" }), /positive integer/);
  assert.throws(() => sliceCap({ SLICE_CAP: "0" }), /positive integer/);
});

/* ---------- 3. GITHUB_OUTPUT serialization round-trip ---------- */

ok("GITHUB_OUTPUT lines round-trip through a parser", () => {
  const m = mapPaths(["contracts/dns.json", "src/components/animations/ambient/networking/tls-loop.tsx"]);
  const { outputs } = emitOutputs(m);
  const text = Object.entries(outputs).map(([k, v]) => `${k}=${v}`).join("\n");
  const back = Object.fromEntries(text.split("\n").map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]));
  assert.deepEqual(back, outputs);
  assert.equal(back.mode, "slice");
  assert.equal(back.sampled, "false");
});
ok("emitOutputs writes the file when --out is given (tmp round-trip)", () => {
  const writes = [];
  const fake = (p, data) => writes.push([p, data]);
  emitOutputs(mapPaths(["contracts/dns.json"]), { out: "/tmp/fake-gh-output", writeFile: fake });
  assert.equal(writes.length, 1);
  assert.match(writes[0][1], new RegExp(`^mode=slice\\nconcepts=dns\\nsampled=false\\nestimated_states=${dnsStates}\\n$`));
});

/* ---------- 4. coverageMeta — the report.json confession ---------- */

ok("full catalog → proven:'full-catalog', concepts:['*']", () => {
  const meta = coverageMeta({ catalogSize: 62, requested: Array.from({ length: 62 }, (_, i) => `c${i}`) });
  assert.equal(meta.mode, "full");
  assert.equal(meta.proven, "full-catalog");
  assert.deepEqual(meta.concepts, ["*"]);
});
ok("slice → proven carries the n/catalog confession", () => {
  const meta = coverageMeta({ catalogSize: 62, requested: ["dns", "tls"] });
  assert.equal(meta.mode, "slice");
  assert.equal(meta.proven, "slice (2/62)");
  assert.equal(meta.sampled, false);
});
ok("slice + sampled flag → sampled:true recorded", () => {
  const meta = coverageMeta({ catalogSize: 62, requested: ["dns"], sampled: true });
  assert.equal(meta.sampled, true);
  assert.equal(meta.proven, "slice+sampled (1/62)");
});
ok("coverageMeta refuses nonsense (catalogSize 0, missing requested)", () => {
  assert.throws(() => coverageMeta({ catalogSize: 0, requested: [] }), /positive integer/);
  assert.throws(() => coverageMeta({ catalogSize: 62 }), /requested/);
});
ok("empty requested → mode none", () => {
  const meta = coverageMeta({ catalogSize: 62, requested: [] });
  assert.equal(meta.mode, "none");
  assert.equal(meta.proven, "none (0/62)");
});

console.log(`\n${pass} fixtures green${process.exitCode ? " — FAILURES ABOVE" : ""}`);
process.exit(process.exitCode ?? 0);
