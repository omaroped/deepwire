/* Q7.2 pre-flight — measure phase coverage vs seeds before extraction. */
import { MODULES, MODULE_IDS } from "../src/content/modules";
import { CONCEPT_SEEDS } from "../src/content/seeds";

const phaseCids = new Set<string>();
for (const id of MODULE_IDS) {
  const m = MODULES[id];
  const counts = m.phases.map((p) => p.conceptIds.length);
  console.log(`${id}: ${m.phases.length} phases, sizes ${counts.join("+")} = ${counts.reduce((a, b) => a + b, 0)}`);
  for (const p of m.phases) for (const c of p.conceptIds) {
    if (phaseCids.has(c)) console.log(`  DUP concept in phases: ${c}`);
    phaseCids.add(c);
  }
}
const seedIds = Object.keys(CONCEPT_SEEDS);
console.log(`seeds: ${seedIds.length}; phase-listed: ${phaseCids.size}`);
const missing = seedIds.filter((s) => !phaseCids.has(s));
console.log("seeds not in any phase:", JSON.stringify(missing));
const ghosts = [...phaseCids].filter((c) => !seedIds.includes(c));
console.log("phase ids with no seed:", JSON.stringify(ghosts));
