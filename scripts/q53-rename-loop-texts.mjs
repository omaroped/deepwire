/* Q5.3 fixup — the codemod generated tree consts named *_LOOP_LABELS which
   collide with the pre-existing flat desc exports consumed by the registry.
   Rename the generated trees (typed form) to *_LOOP_TEXTS; the flat desc
   exports (untyped { ar, en } string pairs) stay as-is. */
import fs from "fs";
import path from "path";

const ROOTS = [
  "src/components/animations/ambient/python",
  "src/components/animations/ambient/robotics",
];

let n = 0;
for (const root of ROOTS) {
  for (const f of fs.readdirSync(root)) {
    if (!f.endsWith("-loop.tsx")) continue;
    const p = path.join(root, f);
    let src = fs.readFileSync(p, "utf8");
    const orig = src;

    // 1. generated typed const: export const X_LOOP_LABELS: Record<"ar" | "en", LoopLabels>
    src = src.replace(
      /export const (\w+)_LOOP_LABELS: Record<"ar" \| "en", LoopLabels>/g,
      "export const $1_LOOP_TEXTS: Record<\"ar\" | \"en\", LoopTexts>"
    );
    // 2. generated type
    src = src.replace(/type LoopLabels = \{/g, "type LoopTexts = {");
    // 3. the pick line
    src = src.replace(/const L = (\w+)_LOOP_LABELS\[lang \?\? "ar"\];/g, "const L = $1_LOOP_TEXTS[lang ?? \"ar\"];");

    if (src !== orig) {
      fs.writeFileSync(p, src);
      n++;
      console.log("renamed tree →", p);
    }
  }
}
console.log(`${n} files fixed`);
