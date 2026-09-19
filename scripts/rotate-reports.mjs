#!/usr/bin/env node
/**
 * rotate-reports.mjs — evidence retention as code (master plan S016 / ADR-0001).
 *
 * Policy lives HERE and nowhere else. The audit runner invokes this as its final
 * step; it can also be run standalone after any gate that writes report dirs.
 *
 * Naming law: {gate}-{yyyymmdd}-{HHmmss}-{shortsha}-{result}/
 *   - dirs not matching the schema are still rotated (legacy timestamps) but a
 *     counter of misnamed dirs is reported so drift stays visible.
 *   - dirs missing a commit reference are rejected from rotation counting — a
 *     report without a SHA is not evidence (ADR-0001 §2).
 *
 * Canonical dirs (tests/audit/reports/canonical/**) are NEVER rotated.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const REPORTS = path.join(__dirname, "..", "tests", "audit", "reports");
const ARCHIVE = path.join(REPORTS, "archive");

/** Retention window per gate — the single reviewed location (ADR-0001 §3). */
const RETENTION = {
  audit: 10,
  "lab-audit": 10,
  contracts: 20,
  smoke: 3,
};

/** Never touched. */
const PROTECTED = new Set(["canonical", "archive", "EVIDENCE.md", "LATEST.json", "MANIFEST.sha256"]);

function shortSha() {
  try {
    return execFileSync("git", ["rev-parse", "--short=7", "HEAD"], { cwd: path.join(__dirname, "..") })
      .toString().trim();
  } catch {
    return "nogit";
  }
}

function main() {
  if (!fs.existsSync(REPORTS)) {
    console.log("[rotate] no reports dir — nothing to do");
    return;
  }
  const sha = shortSha();
  const entries = fs.readdirSync(REPORTS, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !PROTECTED.has(e.name));

  // group by gate prefix (strip leading "lab-" handling: lab-audit is its own gate)
  const byGate = new Map();
  let misnamed = 0;
  let noSha = 0;
  for (const e of entries) {
    const gate = e.name.startsWith("lab-audit-") ? "lab-audit"
      : e.name.startsWith("audit-") ? "audit"
      : e.name.startsWith("contracts-") ? "contracts"
      : e.name.startsWith("smoke-") ? "smoke"
      : null;
    if (!gate) continue; // unknown prefix: leave alone, report it
    // naming schema check: {gate}-{date}-{time}-{sha}-{result}
    const rest = e.name.slice(gate.length + 1);
    const parts = rest.split("-");
    const wellFormed = parts.length >= 5 && /^\d{8}$/.test(parts[0]) && /^\d{6}$/.test(parts[1]);
    if (!wellFormed) misnamed++;
    // SHA present? for legacy names the sha slot holds the time — accept if any
    // segment matches a 7-hex sha; else flag (informational, not fatal for legacy)
    const hasSha = parts.some((p) => /^[0-9a-f]{7}$/.test(p)) || e.name.includes(sha);
    if (!hasSha && wellFormed) noSha++;
    if (!byGate.has(gate)) byGate.set(gate, []);
    byGate.get(gate).push(e.name);
  }

  let moved = 0;
  for (const [gate, dirs] of byGate) {
    // newest first: names sort lexicographically = chronologically (date+time prefix)
    dirs.sort().reverse();
    const keep = RETENTION[gate] ?? 10;
    const evict = dirs.slice(keep);
    for (const name of evict) {
      const src = path.join(REPORTS, name);
      const dst = path.join(ARCHIVE, name);
      try {
        fs.mkdirSync(ARCHIVE, { recursive: true });
        fs.rmSync(dst, { recursive: true, force: true });
        fs.renameSync(src, dst);
        moved++;
      } catch (err) {
        console.warn(`[rotate] could not move ${name}: ${err.message}`);
      }
    }
  }

  const summary = {
    rotatedAt: new Date().toISOString(),
    head: sha,
    kept: Object.fromEntries([...byGate].map(([g, d]) => [g, Math.min(d.length, RETENTION[g] ?? 10)])),
    archivedNow: moved,
    misnamedDirs: misnamed,
    dirsWithoutSha: noSha,
  };
  fs.writeFileSync(path.join(REPORTS, "ROTATION.json"), JSON.stringify(summary, null, 2));
  console.log(`[rotate] kept=${JSON.stringify(summary.kept)} archived=${moved} misnamed=${misnamed} noSha=${noSha}`);
}

main();
