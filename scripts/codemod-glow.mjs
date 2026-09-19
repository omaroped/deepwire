#!/usr/bin/env node

/* Step 8 codemod — add color-matched glowClass to every flowing
   <Wire> that lacks one. Idempotent. Maps:
     net-cyan / CYAN       → dw-glow-net
     net-green / GREEN     → dw-glow-green
     net-amber / AMBER     → dw-glow-amber
     net-violet / VIOLET   → dw-glow-violet
     accent / ACC          → dw-glow-accent
     danger / DANGER       → dw-glow-accent
     ink-3 (neutral bus)   → dw-glow-net
     mod-networking        → dw-glow-net
     mod-robotics          → dw-glow-rb
     mod-python            → dw-glow-py
   Usage: node scripts/codemod-glow.mjs file1 file2 … */

import fs from "node:fs";

const MAP = [
  [/CYAN\b|net-cyan|mod-networking/, "dw-glow-net"],
  [/GREEN\b|net-green/, "dw-glow-green"],
  [/AMBER\b|net-amber/, "dw-glow-amber"],
  [/VIOLET\b|net-violet/, "dw-glow-violet"],
  [/ACC\b|accent(?!-)|DANGER\b|danger/, "dw-glow-accent"],
  [/mod-robotics/, "dw-glow-rb"],
  [/mod-python/, "dw-glow-py"],
  [/ink-3|ink-2/, "dw-glow-net"],
];

let changed = 0;
for (const file of process.argv.slice(2)) {
  let src = fs.readFileSync(file, "utf8");
  const before = src;
  src = src.replace(/<Wire\b[^>]*?flow\b[^>]*?\/>/gs, (tag) => {
    if (/glowClass/.test(tag)) return tag;
    let cls = "dw-glow-net";
    for (const [re, c] of MAP) {
      if (re.test(tag)) {
        cls = c;
        break;
      }
    }
    changed++;
    return tag.replace(/\s*\/>$/, ` glowClass="${cls}" />`);
  });
  if (src !== before) {
    fs.writeFileSync(file, src);
    console.log(`✓ ${file}`);
  }
}
console.log(`${changed} glowClass insertions`);
