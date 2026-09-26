/* Q4.8 codemod — bump sub-floor scene text sizes to 12px nominal.
 *
 * The desktop floor law (Q4.8): no scene text below 12px EFFECTIVE at 1440.
 * With the stage rendering at scale ~1.12 (max-w-6xl container), any nominal
 * size >= 11 passes; sizes <= 10.5 still violate. This codemod rewrites
 * size={X} / fontSize={X} where X <= 10.5 to 12 across scene sources.
 *
 * Safety: every match was audited — all same-line matches sit on text tags
 * (Lbl/MixedLbl/Chip/ALbl/AChip/Note/SceneText/CodeTspan/text/tspan);
 * glyph props (Check/Cross/BitCell size) never appear with sub-11 values.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const files = execSync(
  `rg -l "(size|fontSize)=\\\\{(8|8\\\\.5|9|9\\\\.5|10|10\\\\.5)\\\\}" src/components/animations/ -g "*.tsx"`,
  { encoding: "utf8", cwd: "/home/z/my-project" },
)
  .trim()
  .split("\n");

const RE = /(size|fontSize)=\{(8|8\.5|9|9\.5|10|10\.5)\}/g;
let total = 0;
const perFile = [];
for (const f of files) {
  const p = `/home/z/my-project/${f}`;
  const src = readFileSync(p, "utf8");
  let n = 0;
  const out = src.replace(RE, (_m, prop, val) => {
    n++;
    return `${prop}={12}`;
  });
  if (n > 0) {
    writeFileSync(p, out);
    perFile.push(`${f}: ${n}`);
    total += n;
  }
}
console.log(perFile.join("\n"));
console.log(`TOTAL replaced: ${total} across ${perFile.length} files`);
