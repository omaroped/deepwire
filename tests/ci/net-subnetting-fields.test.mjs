/* net-subnetting-fields — D16 sub d16b: subnetting s2 shows the dotted mask
   under each prefix chip and s5 shows each subnet's full CIDR, on the desktop
   scene, the phone panel and the narration (EN + AR). */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const N = "src/components/animations/networking/";
const labels = read(N + "subnetting-labels.ts");
const scene = read(N + "subnetting-scene.tsx");
const phone = read(N + "subnetting-scene-mobile-steps.tsx");
const content = read("courses/networking/concepts/subnetting/content.yaml");
ok("both locales author three dotted masks", (labels.match(/maskOf: \(i: number\) => \["255\.255\.255\.0", "255\.255\.255\.128", "255\.255\.255\.192"\]/g) || []).length === 2);
ok("both locales author four /26 CIDRs", (labels.match(/cidrOf: \(i: number\) => \["192\.168\.1\.0\/26", "192\.168\.1\.64\/26", "192\.168\.1\.128\/26", "192\.168\.1\.192\/26"\]/g) || []).length === 2);
ok("desktop s2 draws the masks", [0, 1, 2].every((i) => scene.includes(`labels.maskOf(${i})`)));
ok("desktop s5 draws the CIDR in each quad", /labels\.cidrOf\(q\.i\)/.test(scene));
ok("phone s2 rows render the masks", [0, 1, 2].every((i) => phone.includes(`L.maskOf(${i})`)));
ok("phone s5 rows render the CIDRs", /value=\{L\.cidrOf\(q\.i\)\}/.test(phone));
ok("narration (EN) states /24 mask and the four CIDRs", content.includes("mask 255.255.255.0, one bit") && content.includes("(192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26 and 192.168.1.192/26)"));
ok("narration (AR) states /24 mask and the four CIDRs", content.includes("⁦255.255.255.0⁩ يعطي بت واحد") && ["0", "64", "128", "192"].every((n) => content.includes(`⁦192.168.1.${n}/26⁩`)));
process.exit(fail ? 1 : 0);
