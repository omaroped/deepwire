/* S129 — the delta engine's contract, proven on fixtures + real CLI exits.
   Run: bun tests/bundle-delta.test.mjs */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatLine, verdict, WARN_KB, FAIL_KB } from "../scripts/lib/measure-initial-js.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let failures = 0;
const ok = (m) => console.log("  ✓ " + m);
const assert = (cond, m) => { if (cond) ok(m); else { failures++; console.error("  ✗ " + m); } };

console.log("1 — formatLine (the plan's mandated shape)");
assert(formatLine(187.9, 184.7) === "187.9 KB (+3.2 KB ⚠️)", `upward delta renders "187.9 KB (+3.2 KB ⚠️)" — got "${formatLine(187.9, 184.7)}"`);
assert(formatLine(180.2, 184.7) === "180.2 KB (−4.5 KB ✓)", `downward delta renders with ✓ — got "${formatLine(180.2, 184.7)}"`);
assert(formatLine(184.7, 184.7) === "184.7 KB (+0.0 KB)", "zero delta has no mark");
assert(formatLine(187.9, null) === "187.9 KB (no baseline yet)", "missing baseline is named, never faked");

console.log("2 — verdict thresholds (warn 190 / fail 200)");
assert(WARN_KB === 190 && FAIL_KB === 200, "thresholds are the plan's numbers");
assert(verdict(189.9).verdict === "pass" && verdict(189.9).exit === 0, "189.9 passes");
assert(verdict(190.1).verdict === "warn" && verdict(190.1).exit === 0, "190.1 warns but does NOT fail");
assert(verdict(200.1).verdict === "fail" && verdict(200.1).exit === 1, "200.1 fails");

console.log("3 — CLI exit codes (real subprocess)");
const cli = (args) => spawnSync("bun", [path.join(__dirname, "..", "scripts", "bundle-delta.mjs"), ...args], { encoding: "utf8" });
let r = cli(["--kb=205", "--baseline-kb=184"]);
assert(r.status === 1, "--kb=205 exits 1 (fail)");
assert(r.stdout.includes("(+21.0 KB ⚠️)") && r.stdout.includes("FAIL"), "fail line still carries the delta + FAIL verdict");
r = cli(["--kb=191", "--baseline-kb=184"]);
assert(r.status === 0 && r.stdout.includes("⚠️"), "--kb=191 exits 0 with ⚠️ (warn)");
r = cli(["--kb=187.9", "--baseline-kb=184.7"]);
assert(r.status === 0 && r.stdout.includes("187.9 KB (+3.2 KB ⚠️)"), "the plan's exact example renders through the real CLI");

console.log(failures === 0 ? "\nBUNDLE-DELTA CONTRACT: PASS" : `\nBUNDLE-DELTA CONTRACT: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
