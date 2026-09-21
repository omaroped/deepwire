// Measure true initial-route JS (gzipped) for the landing page on :3100
// CLI wrapper — the measurement itself lives in scripts/lib/measure-initial-js.mjs
// (S129: ONE definition shared with the bundle-delta engine).
import { measureInitialJS, FAIL_KB } from "./lib/measure-initial-js.mjs";

const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const { totalBytes, kb, chunks, polyfills, top } = await measureInitialJS(BASE);

console.log(`Initial-route JS (modern browser): ${kb.toFixed(1)} KB gz across ${chunks} chunks`);
console.log(`Polyfill chunks excluded (noModule): ${polyfills}`);
for (const [gz, src] of top) console.log(`  ${(gz / 1024).toFixed(1).padStart(7)} KB  ${src.replace(/.*\/_next\//, "_next/")}`);
const BUDGET = FAIL_KB * 1024;
console.log(totalBytes < BUDGET ? `PASS — under ${FAIL_KB}KB budget (headroom: ${((BUDGET - totalBytes) / 1024).toFixed(1)} KB)` : `FAIL — over budget by ${((totalBytes - BUDGET) / 1024).toFixed(1)} KB`);
process.exit(totalBytes < BUDGET ? 0 : 1);
