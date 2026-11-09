/* net-firewall-fields — D16 sub d16b: firewall s3/s4 carry the REAL 5-tuple
   (192.168.1.20:52113 -> 93.184.216.34:443, TCP) in the stage, the phone
   table and the narration (EN + AR). */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const N = "src/components/animations/networking/";
const labels = read(N + "firewall-labels.ts");
const scene = read(N + "firewall-scene.tsx");
const content = read("courses/networking/concepts/firewall/content.yaml");
const REQ = "192.168.1.20:52113 → 93.184.216.34:443";
const REP = "93.184.216.34:443 → 192.168.1.20:52113";
ok("both locales author the request tuple", labels.split(`reqFields: "`).slice(1).every((x) => x.includes(REQ)) && labels.includes("reqFields: \""));
ok("both locales author the reply tuple", (labels.match(new RegExp(REP.replace(/[.]/g, "\\."), "g")) || []).length >= 2 && (labels.match(/rowsStateless: \[\[/g) || []).length === 2 && (labels.match(/93\.184\.216\.34:443/g) || []).length >= 8);
ok("connection row names source ip:port, destination ip:port, protocol (x2)", (labels.match(/connRow: "[^"]*192\.168\.1\.20:52113 → 93\.184\.216\.34:443 · TCP/g) || []).length === 2);
ok("desktop s3 draws request and reply fields", /labels\.reqFields/.test(scene) && /labels\.replyFields/.test(scene));
for (const f of ["firewall-scene-mobile-steps.tsx", "firewall-scene-mobile-steps-ar.tsx"]) {
  const m = read(N + f);
  ok(`${f}: phone tables render`, /L\.rowsStateless\.map/.test(m) && /value=\{L\.connRow\}/.test(m));
}
ok("narration (EN) states the s3 and s4 tuples", content.includes("request 192.168.1.20:52113 → 93.184.216.34:443 leaves") && content.includes("conn 1 · 192.168.1.20:52113 → 93.184.216.34:443 · TCP"));
ok("narration (AR) states the reply tuple", content.includes("⁦93.184.216.34:443 → 192.168.1.20:52113⁩"));
process.exit(fail ? 1 : 0);
