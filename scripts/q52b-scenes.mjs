#!/usr/bin/env bun
/*
 * Q5.2b — networking scenes: end-to-end label typing (ADR-0015).
 * For each scene file:
 *   1. main scene props: GuidedSceneProps → GuidedSceneProps<Labels>
 *   2. `const L = labels as unknown as Labels;` → `const L = labels;`
 *      (L keeps the type from the props — zero casts, zero call-site churn)
 *   3. child component props `{ labels: Record<string, string> }` → Labels
 * Prints a per-file report; tsc catches anything left over.
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILES = [
  "ip-address-scene.tsx", "dns-scene.tsx", "tcp-udp-scene.tsx",
  "ports-scene.tsx", "mac-address-scene.tsx", "packets-scene.tsx",
  "nat-scene.tsx", "dhcp-scene.tsx", "osi-scene.tsx",
  "subnetting-scene.tsx", "router-switch-scene.tsx", "http-https-scene.tsx",
  "tls-scene.tsx", "firewall-scene.tsx", "vpn-scene.tsx",
];
const BASE = "src/components/animations/networking/";

for (const f of FILES) {
  const p = BASE + f;
  let src = readFileSync(p, "utf8");
  const report = [f];

  // 1. find the labels type name: file-internal interface, else labels-file import
  let name = null;
  let m = src.match(/export interface (\w+Labels|\w*Labels)\s*\{/) || src.match(/interface (\w*Labels)\s*\{/);
  if (m) name = m[1];
  if (!name) {
    m = src.match(/import type \{ (\w+) \} from "\.\/([\w-]+-labels)"/);
    if (m) name = m[1];
  }
  if (!name) {
    m = src.match(/import type \{ (\w+) \} from "\.\/[\w-]+"/);
    if (m && /Labels$/.test(m[1])) name = m[1];
  }
  if (!name) {
    console.log(`${f}: SKIP — no labels type found`);
    continue;
  }
  report.push(`type=${name}`);

  // 2. main scene props
  const mainRe = new RegExp(`\\(\\{ step, labels \\}: GuidedSceneProps\\)`, "g");
  const mainCount = (src.match(mainRe) || []).length;
  src = src.replace(mainRe, `({ step, labels }: GuidedSceneProps<${name}>)`);
  report.push(`main=${mainCount}`);

  // 3. cast alias → plain binding
  const aliasRe = new RegExp(`const L = labels as unknown as ${name};`, "g");
  const aliasCount = (src.match(aliasRe) || []).length;
  src = src.replace(aliasRe, `const L = labels;`);
  report.push(`alias=${aliasCount}`);

  // 4. child component props carrying the whole labels tree
  const childRe = new RegExp(`\\{ labels \\}: \\{ labels: Record<string, string> \\}`, "g");
  const childCount = (src.match(childRe) || []).length;
  src = src.replace(childRe, `{ labels }: { labels: ${name} }`);
  report.push(`child=${childCount}`);

  writeFileSync(p, src);
  console.log(report.join("  "));
}
