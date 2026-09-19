/**
 * M85 — lazy/eager registry sync test
 *
 * The lazy registry (bundle diet) and the eager registry (audit
 * probe) must agree on EVERY concept: same bespoke set, and every
 * bespoke id must have a guided loader + ambient loader + content
 * loader. Run: bun tests/lazy-registry.test.mjs
 */

import { BESPOKE_GUIDED_IDS, loadGuidedScene, loadAmbientScene, loadConceptAssets } from "../src/components/animations/lazy-registry.tsx";
import { getGuidedScene, getAmbientScene, getContent } from "../src/components/animations/registry.tsx";
import { CONCEPT_SEEDS } from "../src/content/seeds.ts";
import { MODULE_IDS, moduleSequence } from "../src/content/modules.ts";

let failures = 0;
const fail = (msg) => { failures++; console.error("  ✗ " + msg); };
const ok = (msg) => console.log("  ✓ " + msg);

const allIds = MODULE_IDS.flatMap((m) => moduleSequence(m));

/* 1 — same concept universe (45 flagship + 17 drones) */
if (allIds.length !== 62) fail(`expected 62 concepts, found ${allIds.length}`);
else ok("62 concepts in module sequence");

/* 2 — bespoke set parity */
for (const id of allIds) {
  const eagerBespoke = Boolean(getGuidedScene(id)?.bespoke);
  const lazyBespoke = BESPOKE_GUIDED_IDS.has(id);
  if (eagerBespoke !== lazyBespoke) {
    fail(`bespoke mismatch for ${id}: eager=${eagerBespoke} lazy=${lazyBespoke}`);
  }
}
if (failures === 0) ok(`bespoke set parity across ${BESPOKE_GUIDED_IDS.size} bespoke ids`);

/* 3 — every concept loads through the lazy path and matches the eager registry */
const checks = [];
for (const id of allIds) {
  checks.push(
    loadConceptAssets(id).then((assets) => {
      const eagerContent = getContent(id);
      if (!assets.content) { fail(`${id}: lazy content missing`); return; }
      if (!eagerContent) { fail(`${id}: eager content missing`); return; }
      if (assets.content.ar.title !== eagerContent.ar.title || assets.content.en.title !== eagerContent.en.title) {
        fail(`${id}: content title divergence lazy="${assets.content.ar.title}" eager="${eagerContent.ar.title}"`);
      }
      if (!assets.guided) fail(`${id}: lazy guided scene missing`);
      if (!assets.ambient) fail(`${id}: lazy ambient loop missing`);
      const eagerAmbientDesc = getAmbientScene(id)?.desc;
      if (assets.ambient && eagerAmbientDesc && assets.ambient.desc.ar !== eagerAmbientDesc.ar) {
        fail(`${id}: ambient desc divergence`);
      }
    }).catch((e) => fail(`${id}: lazy load rejected — ${e.message}`))
  );
}
await Promise.all(checks);
if (failures === 0) ok(`all 62 concepts load via lazy loaders with content parity`);

/* 4 — storyboard fallback for py-libraries */
const pyLib = await loadGuidedScene("py-libraries");
if (pyLib && pyLib.bespoke === true) fail("py-libraries should be the storyboard fallback, not bespoke");
else ok("py-libraries resolves to the storyboard fallback");

console.log(failures === 0 ? "\nLAZY REGISTRY SYNC: PASS" : `\nLAZY REGISTRY SYNC: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
