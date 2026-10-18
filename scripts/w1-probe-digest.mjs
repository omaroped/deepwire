#!/usr/bin/env node
/* Condense w1-probe-dump.json into an authoring digest:
   - guided: unique visible texts per (lang, step) at stepT=1
   - loop:   first-seen / last-seen phase per text (window candidates) */
import fs from "node:fs";
const dump = JSON.parse(fs.readFileSync(new URL("./w1-probe-dump.json", import.meta.url), "utf8"));
const out = [];
for (const [concept, d] of Object.entries(dump)) {
  out.push(`\n##### ${concept}`);
  for (const [state, els] of Object.entries(d.guided)) {
    const uniq = [...new Set(els.map((e) => e.txt))];
    out.push(`  [${state}] ${uniq.join(" | ")}`);
  }
  for (const [lang, timeline] of Object.entries(d.loop)) {
    const first = new Map(), last = new Map();
    for (const { t, texts } of timeline) {
      for (const txt of new Set(texts)) {
        if (!first.has(txt)) first.set(txt, t);
        last.set(txt, t);
      }
    }
    const rows = [...first.entries()]
      .filter(([txt]) => txt.length > 1)
      .sort((a, b) => a[1] - b[1])
      .map(([txt, f]) => `    ${f.toFixed(2)}..${(last.get(txt) ?? 0).toFixed(2)}  ${txt.slice(0, 58)}`);
    out.push(`  LOOP(${lang}): phase-window per text (first..last seen)`);
    out.push(...rows.slice(0, 26));
  }
}
fs.writeFileSync(new URL("./w1-probe-digest.txt", import.meta.url), out.join("\n") + "\n");
console.log("digest lines:", out.length);
