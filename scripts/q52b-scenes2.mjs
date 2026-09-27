#!/usr/bin/env bun
/*
 * Q5.2b — robotics/python/drones scenes: end-to-end label typing.
 * Same transform as the networking pass, plus the multi-property child
 * pattern `labels: Record<string, string>;` inside object types.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { globSync } from "node:fs";

const COURSES = ["robotics", "python", "drones"];

let total = 0;
for (const course of COURSES) {
  const files = globSync(`src/components/animations/${course}/*-scene.tsx`);
  for (const p of files) {
    let src = readFileSync(p, "utf8");
    const name0 = p.split("/").pop();
    const report = [name0];

    // labels type name: labels-file import first, else in-file interface
    let name = null;
    let m = src.match(/import type \{ (\w+Labels) \} from "\.\/[\w-]+-labels"/);
    if (m) name = m[1];
    if (!name) m = src.match(/(?:export )?interface (\w+Labels)\s*\{/);
    if (m && !name) name = m[1];
    if (!name) {
      console.log(`${name0}: SKIP — no labels type`);
      continue;
    }
    report.push(`type=${name}`);

    const needsImport = !new RegExp(`import type \\{ ${name} \\}`).test(src) &&
      !new RegExp(`export interface ${name}`).test(src) && !new RegExp(`interface ${name}`).test(src);
    const importAnchor = 'import type { GuidedSceneProps } from "../registry";';
    if (needsImport && src.includes(importAnchor)) {
      src = src.replace(importAnchor, `${importAnchor}\nimport type { ${name} } from "./${name0.replace("-scene.tsx", "-labels")}";`);
      report.push("import+");
    }

    // main scene props (any destructuring shape)
    const mainRe = /: GuidedSceneProps\)/g;
    const mainCount = (src.match(mainRe) || []).length;
    src = src.replace(/: GuidedSceneProps\)/g, `: GuidedSceneProps<${name}>)`);
    report.push(`main=${mainCount}`);

    // cast alias → plain binding
    const aliasRe = new RegExp(`const L = labels as unknown as ${name};`, "g");
    const aliasCount = (src.match(aliasRe) || []).length;
    src = src.replace(aliasRe, `const L = labels;`);
    report.push(`alias=${aliasCount}`);

    // whole-tree child props: both the standalone and multi-property forms
    let childCount = 0;
    let childRe = new RegExp(`\\{ labels \\}: \\{ labels: Record<string, string> \\}`, "g");
    childCount += (src.match(childRe) || []).length;
    src = src.replace(childRe, `{ labels }: { labels: ${name} }`);
    childRe = new RegExp(`labels: Record<string, string>;`, "g");
    childCount += (src.match(childRe) || []).length;
    src = src.replace(childRe, `labels: ${name};`);
    report.push(`child=${childCount}`);

    writeFileSync(p, src);
    total++;
    console.log(report.join("  "));
  }
}
console.log("files rewritten:", total);
