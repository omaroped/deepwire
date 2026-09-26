/* Q4.8 merge — combine the four official shard summaries into the single
 * evidence report docs/evidence/Q4.8/visual-truth.json.
 */
import { readFileSync, writeFileSync } from "node:fs";

const paths = [0, 1, 2, 3].map((s) => `docs/evidence/Q4.8/shard-${s}/visual-truth.json`);
const shards = paths.map((p) => JSON.parse(readFileSync(p, "utf8")));

const totals = {};
for (const k of Object.keys(shards[0].totals)) totals[k] = shards.reduce((n, d) => n + (d.totals[k] ?? 0), 0);
const merged = {
  checked: shards.reduce((n, d) => n + d.checked, 0),
  vps: shards[0].vps,
  langs: shards[0].langs,
  steps: shards[0].steps,
  mode: shards[0].mode,
  checks: shards[0].checks,
  shards: 4,
  totals,
  findings: shards.flatMap((d) => d.findings),
};
writeFileSync("docs/evidence/Q4.8/visual-truth.json", JSON.stringify(merged, null, 2));
console.log("merged checked:", merged.checked, "totals:", JSON.stringify(merged.totals));
console.log("findings:", merged.findings.length ? JSON.stringify(merged.findings.slice(0, 10)) : "none");
