/* net-router-switch-fields — D16 sub d16a: router-switch shows the REAL field
   values its narration names: s1 frame dst MAC 3C:5A:B4, s3 broadcast dst MAC
   FF:FF:FF:FF:FF:FF (all 5 of 5 ports), s4 next hop 192.168.1.1 toward
   93.184.216.34. Desktop = chips; phone = field rows in the panel. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
const D = "src/components/animations/networking/";
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const labels = read(D + "router-switch-labels.ts");
const scene = read(D + "router-switch-scene.tsx");
const mobile = read(D + "router-switch-scene-mobile-steps.tsx");
const content = read("courses/networking/concepts/router-switch/content.yaml");
const val = (k) => (labels.match(new RegExp(`${k}: "([^"]*)"`, "g")) || []);
const need = [["frameDstChip", "3C:5A:B4"], ["bcastDstChip", "FF:FF:FF:FF:FF:FF"], ["nextHopChip", "192.168.1.1"]];
for (const [k, v] of need) {
  const m = val(k);
  ok(`${k}: both locales author it with ${v}`, m.length === 2 && m.every((x) => x.includes(v)));
}
for (const [k, vs] of [["rowsLan", ["3C:5A:B4"]], ["rowsFlood", ["FF:FF:FF:FF:FF:FF"]], ["rowsGateway", ["93.184.216.34", "192.168.1.1"]]]) {
  const m = labels.match(new RegExp(`${k}: \\[\\[[^\\n]*`, "g")) || [];
  ok(`${k}: both locales carry ${vs.join(" + ")}`, m.length === 2 && m.every((r) => vs.every((v) => r.includes(v))));
  ok(`phone panel renders ${k} as MRow`, new RegExp(`L\\.${k}\\.map`).test(mobile));
}
ok("desktop s1 draws the frame dst MAC chip", scene.includes("labels.frameDstChip"));
ok("desktop s3 draws the broadcast dst MAC chip", scene.includes("labels.bcastDstChip"));
ok("desktop s4 draws the next-hop value chip", scene.includes("labels.nextHopChip"));
ok("the broadcast MAC is the all-ones address in the narration too", /FF:FF:FF:FF:FF:FF/.test(content) && /192\.168\.1\.1/.test(content) && /93\.184\.216\.34/.test(content));
process.exit(fail ? 1 : 0);
