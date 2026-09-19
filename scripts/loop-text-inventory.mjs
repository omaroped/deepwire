#!/usr/bin/env node
/* Full inventory of ALL text elements in the 26 new-wave ambient loops */
import fs from "node:fs";
import path from "node:path";

const dirs = [
  "src/components/animations/ambient/robotics",
  "src/components/animations/ambient/python",
];

const CODE_TOKEN = /^(TCP|UDP|IP|MAC|DNS|HTTP|A\*|BFS|g|h|f|x|y|r\d|n|i|q|s|v|m|k|OUT|IN)$/;

for (const d of dirs) {
  for (const f of fs.readdirSync(d).sort()) {
    if (!f.endsWith("-loop.tsx")) continue;
    const src = fs.readFileSync(path.join(d, f), "utf8");
    // ALbl/text contents (static strings only)
    const texts = [...src.matchAll(/<(ALbl|text)\b[^>]*>([\s\S]*?)<\/\1>/g)]
      .map((m) => m[2].trim())
      .filter((t) => t.length && !t.includes("{") && !CODE_TOKEN.test(t));
    // also tspan
    const tspans = [...src.matchAll(/<tspan[^>]*>([^<{}]+)<\/tspan>/g)].map((m) => m[1].trim()).filter((t) => t.length && !CODE_TOKEN.test(t));
    const all = [...new Set([...texts, ...tspans])];
    if (all.length) console.log(f.padEnd(28), JSON.stringify(all));
  }
}
