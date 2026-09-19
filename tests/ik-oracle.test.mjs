/* ============================================================
   M80 — IK oracle verification test.
   Proves the TypeScript solver matches the numpy oracle
   (scripts/ik-oracle.py → oracle.json) on every fixture.
   Run: bun tests/ik-oracle.test.mjs
   ============================================================ */

import { verifyAgainstOracle, ORACLE, fk, solveIk } from "../src/lib/playground/robotics/ik.ts";

const { passed, failed, maxDiff } = verifyAgainstOracle();

/* extra: live FK round-trip on a sample of reachable fixtures */
let fkWorst = 0;
for (const c of ORACLE.cases) {
  if (!c.reachable || !c.angles) continue;
  const p = fk([c.angles[0], c.angles[1], c.angles[2]]);
  const err = Math.hypot(p.x - c.x, p.y - c.y);
  fkWorst = Math.max(fkWorst, err);
}

console.log(`oracle cases : ${ORACLE.caseCount}`);
console.log(`passed       : ${passed}`);
console.log(`failed       : ${failed}`);
console.log(`max angle diff vs numpy : ${maxDiff.toExponential(3)} rad`);
console.log(`max FK round-trip error : ${fkWorst.toExponential(3)} units`);

/* sanity: a stretched unreachable target */
const far = solveIk(400, 60, Math.atan2(60, 400), true);
if (far.reachable) {
  console.error("✗ 400,60 must be unreachable");
  process.exit(1);
}

if (failed > 0 || maxDiff > 1e-9 || fkWorst > 1e-9) {
  console.error("✗ IK TS solver diverges from the numpy oracle");
  process.exit(1);
}
console.log("✓ TS IK solver == numpy oracle (all fixtures, ≤1e-9)");
