#!/usr/bin/env node
/**
 * repo-size-check.mjs — the size tripwire (master plan S066).
 *
 * Records pack size + tracked-file counts into docs/baseline/repo-size.json and
 * fails if the pack grew > 5% week-over-week (binary creep caught at commit time,
 * not when "GitHub feels slow" six months later).
 *
 * The stored snapshot carries its date; a weekly scheduled job (ci.yml schedule
 * lands with the W1 CI factory) runs this and commits the updated snapshot.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.join(import.meta.dirname, "..");
const SNAP = path.join(ROOT, "docs", "baseline", "repo-size.json");
const WEEKLY_BUDGET = 0.05; // 5% growth per week is the alarm line

const git = (a) => execSync(`git ${a}`, { cwd: ROOT, encoding: "utf8" }).trim();

function measure() {
  const counts = git("count-objects -vH").split("\n").reduce((acc, l) => {
    const [k, v] = l.split(": ").map((s) => s.trim());
    acc[k] = v;
    return acc;
  }, {});
  const sizePackBytes = (() => {
    const s = counts["size-pack"] ?? "0";
    return /KiB$/.test(s) ? parseFloat(s) * 1024 : /MiB$/.test(s) ? parseFloat(s) * 1024 * 1024 : parseFloat(s);
  })();
  const tracked = git("ls-files").split("\n").length;
  const biggest = git("ls-files -z | xargs -0 du -b 2>/dev/null | sort -rn | head -5");
  return { packBytes: Math.round(sizePackBytes), packHuman: counts["size-pack"], tracked, biggest: biggest.split("\n") };
}

const now = new Date().toISOString();
const cur = measure();
const prev = fs.existsSync(SNAP) ? JSON.parse(fs.readFileSync(SNAP, "utf8")) : null;

console.log(`repo-size: pack ${cur.packHuman} · ${cur.tracked} tracked files`);

if (!prev || !prev.packBytes) {
  fs.writeFileSync(SNAP, JSON.stringify({ date: now, ...cur }, null, 2) + "\n");
  console.log("repo-size: baseline recorded (first run)");
  process.exit(0);
}

const days = (Date.now() - new Date(prev.date).getTime()) / 86400000;
const growth = days >= 1 ? (cur.packBytes - prev.packBytes) / prev.packBytes : 0;
const weeklyRate = days >= 1 ? growth * (7 / days) : 0;

fs.writeFileSync(SNAP, JSON.stringify({ date: now, ...cur }, null, 2) + "\n");

if (weeklyRate > WEEKLY_BUDGET) {
  console.error(`repo-size: FAIL — pack grew ${(weeklyRate * 100).toFixed(1)}%/week (> ${(WEEKLY_BUDGET * 100).toFixed(0)}% budget)`);
  console.error(`  ${prev.packHuman} → ${cur.packHuman} in ${days.toFixed(1)} days`);
  console.error("  biggest tracked files:");
  for (const b of cur.biggest) console.error(`    ${b}`);
  console.error("  → find the binary that crept in: git diff --stat <prev-tag>..HEAD | tail -20");
  process.exit(1);
}
console.log(`repo-size: PASS (${(weeklyRate * 100).toFixed(2)}%/week vs ${(WEEKLY_BUDGET * 100).toFixed(0)}% budget)`);
