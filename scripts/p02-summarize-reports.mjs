#!/usr/bin/env node
// Summarize VLM reports: per-concept verdict counts + issue headline tags
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const dir = "/home/z/my-project/upload/peers/sweep/reports-p02";
const files = readdirSync(dir).filter(f => f.endsWith(".txt") && !f.includes("libraries"));
for (const f of files.sort()) {
  const txt = readFileSync(join(dir, f), "utf8");
  const blocks = txt.split(/IMG:\s*/).slice(1);
  const pass = blocks.filter(b => /^VERDICT:\s*PASS/m.test(b)).length;
  const flawed = blocks.filter(b => /^VERDICT:\s*FLAWED/m.test(b)).length;
  const fail = blocks.filter(b => /^VERDICT:\s*FAIL/m.test(b)).length;
  const tags = new Map();
  for (const b of blocks) {
    if (!/^VERDICT:\s*(FLAWED|FAIL)/m.test(b)) continue;
    const m = b.match(/ISSUES:([\s\S]*)/);
    if (!m) continue;
    for (const line of m[1].split("\n")) {
      const t = line.match(/^\s*\d+\.\s*\*?\*?([A-Z][A-Za-z /-]+):/);
      if (t) tags.set(t[1].trim(), (tags.get(t[1].trim()) || 0) + 1);
    }
  }
  const tagStr = [...tags.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}×${v}`).join(", ") || "-";
  console.log(`${f.replace(".txt", "")}: PASS=${pass} FLAWED=${flawed} FAIL=${fail} | ${tagStr}`);
}
