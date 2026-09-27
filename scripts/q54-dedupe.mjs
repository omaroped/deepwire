/* Q5.4 — dedupe companion files after double-append (keeps FIRST occurrence) */
import fs from "fs";

const files = [
  "src/components/animations/ambient/robotics/rb-service-loop-texts.ts",
  "src/components/animations/ambient/robotics/rb-architectures-loop-texts.ts",
  "src/components/animations/ambient/robotics/rb-questions-loop-texts.ts",
  "src/components/animations/python/py-conditions-scene-texts.ts",
  "src/components/animations/python/py-files-scene-texts.ts",
  "src/components/animations/python/py-lists-scene-texts.ts",
  "src/app/proto/phone/portrait-lists-texts.ts",
];

for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  // split into top-level export blocks: "export const NAME = <...>;\n"
  const seen = new Map(); // name -> count
  const out = [];
  const re = /export const ([A-Z_0-9]+)/g;
  // safer: split on /\n(?=export (?:const|type|interface))/ — then drop blocks whose NAME already seen with identical body
  const blocks = src.split(/\n(?=export )/);
  for (const b of blocks) {
    const m = b.match(/^export (?:const|type|interface) ([A-Za-z_0-9]+)/);
    if (!m) { out.push(b); continue; }
    const name = m[1];
    seen.set(name, (seen.get(name) ?? 0) + 1);
    if (seen.get(name) > 1) continue; // duplicate — drop
    out.push(b);
  }
  let res = out.join("\n");
  res = res.replace(/\n{3,}/g, "\n\n");
  if (!res.endsWith("\n")) res += "\n";
  const dups = [...seen.entries()].filter(([, n]) => n > 1).map(([n]) => n);
  fs.writeFileSync(f, res);
  console.log(`${f}: dropped ${dups.length ? dups.join(",") : "nothing"}`);
}
