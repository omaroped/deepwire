/*
 * DNS SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w3).
 *
 *   Run: bun tests/ci/dns-scene.test.mjs
 *
 * The guided dns scene renders an authored phone composition
 * below 640 px (dns-scene-mobile.tsx + -steps.tsx). The P1
 * learner-path row failed in the shrunk-desktop class (the
 * 960×540 stage at ~340 px puts 13 px labels at ≈ 4.6 px).
 * This test pins the laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MDnsStage)
 *     while the desktop scene keeps its own DWG NET-02 stage;
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - mixed Arabic+Latin strings (".com", "example.com") ride
 *     MixedLbl — per-string direction + isolate, never a bare text;
 *   - the causal truth survives the re-layout: the three resolver
 *     questions render from the label keys q1/q2/q3, the referral
 *     root→TLD keeps its dashed hand-off, the A record reads
 *     "example.com → 93.184.216.34", the cache keeps the TTL chip;
 *   - the flowing query wires survive (flow on s1/s2/s3/s4/s5);
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/dns-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/dns-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/dns-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MDnsStage when narrow", SCENE.includes("<MDnsStage"));
ok("the desktop scene keeps its own DWG stage", SCENE.includes('dwg="DWG NET-02 · DNS RESOLUTION"'));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-02 · DNS RESOLUTION"));
ok("the barrel header title renders at 16 px", BARREL.includes("text-[16px]"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 20);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: mixed strings ride MixedLbl (bidi contract) ---------- */
ok("the mixed-string rows use MixedLbl (isolate, per-string dir)", (STEPS.match(/<MixedLbl/g) || []).length >= 6);
ok("q1 (contains .com) is a MixedLbl", /MStepChain[\s\S]*?MixedLbl[\s\S]*?text=\{q\}/.test(STEPS));
ok("the referral is a MixedLbl", /text=\{L\.referral\}/.test(STEPS));
ok("the TLD label (خادم .com) is a MixedLbl", /text=\{L\.tld\}/.test(STEPS));
ok("the record type (سجل نوع A) is a MixedLbl", /text=\{L\.recordType\}/.test(STEPS));

/* ---------- Law 4: the causal truth survives the re-layout ---------- */
ok("the three questions render from the q1/q2/q3 keys", STEPS.includes("[L.q1, L.q2, L.q3]"));
ok("the A record keeps the real mapping", STEPS.includes("example.com → 93.184.216.34"));
ok("the cache card keeps the real mapping", STEPS.includes("example.com · 93.184.216.34"));
ok("the TTL chip keeps the real lease", STEPS.includes("TTL 3600s"));
ok("the root's answer chip keeps .com ?", STEPS.includes('label=".com ?"'));
ok("the answer rides back to the resolver (dashed return)", STEPS.includes('strokeDasharray="7 7"'));
ok("the query wires still flow (the live-traffic teaching)", (STEPS.match(/flow\b/g) || []).length >= 4);
ok("the resolver keeps its questions-panel hint", STEPS.includes("L.chainHint"));
ok("the cache step keeps the TTL hint", STEPS.includes("L.cacheHint"));
ok("the root step keeps both root notes", STEPS.includes("L.rootNoteText") && STEPS.includes("L.rootHint"));
ok("the name step keeps the why prose", STEPS.includes("L.whyText") && STEPS.includes("L.nameHint"));

/* ---------- Law 9: the un-hide (ORDERS 00:30, g1 dhcp Law-9 pattern) ---------- */
{
  const META = readFileSync(new URL("../../courses/networking/concepts/dns/meta.yaml", import.meta.url), "utf8");
  const MANIFEST = readFileSync(new URL("../../src/generated/manifest.ts", import.meta.url), "utf8");
  ok("dns meta.yaml sets phoneHidden: false", /^phoneHidden:\s*false$/m.test(META));
  ok("dns is not phoneHidden in the generated manifest", /"id":\s*"dns"[\s\S]*?"phoneHidden":\s*false/.test(MANIFEST));
  ok("the scene file stays within its 218-line ratchet baseline (split-count 219)", SCENE.split("\n").length <= 219);
  ok("no mobile-steps line exceeds 160 chars", STEPS.split("\n").every((l) => l.length <= 160));
}

/* ---------- L14 hygiene: no scratch scripts on dev ---------- */
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "dns-scene: PASS" : `dns-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
