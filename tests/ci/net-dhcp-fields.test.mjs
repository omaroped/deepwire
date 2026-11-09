/* net-dhcp-fields — D16 sub d16b: dhcp s4 shows the REAL REQUEST/ACK fields
   (requested IP, server ID, yiaddr, lease 86400 s) on the stage, in the phone
   table and in the narration (EN + AR). */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const N = "src/components/animations/networking/";
const labels = read(N + "dhcp-labels.ts");
const scene = read(N + "dhcp-scene.tsx");
const content = read("courses/networking/concepts/dhcp/content.yaml");
const n = (re) => (labels.match(re) || []).length;
ok("both locales author reqFields (requested IP + server ID)", n(/reqFields: "[^"]*requested IP 192\.168\.1\.50 · server ID 192\.168\.1\.1/g) === 2);
ok("both locales author ackFields (yiaddr, server ID, lease 86400 s)", n(/ackFields: "[^"]*yiaddr 192\.168\.1\.50 · server ID 192\.168\.1\.1 · lease 86400 s/g) === 2);
ok("both locales author the 4-row phone table", n(/rowsDeal: \[\[/g) === 2 && n(/86400 s = 24/g) === 2);
ok("desktop s4 draws both field lines", /labels\.reqFields/.test(scene) && /labels\.ackFields/.test(scene));
for (const f of ["dhcp-scene-mobile-steps.tsx", "dhcp-scene-mobile-steps-ar.tsx"])
  ok(`${f}: phone table renders`, /L\.rowsDeal\.map/.test(read(N + f)));
ok("narration (EN) states the fields", content.includes("the REQUEST carries requested IP 192.168.1.50 and server ID 192.168.1.1") && content.includes("lease time of 86400 seconds"));
ok("narration (AR) states yiaddr + 86400", content.includes("yiaddr") && content.includes("⁦86400⁩ ثانية"));
process.exit(fail ? 1 : 0);
