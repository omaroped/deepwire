/* net-vpn-fields — D16 sub d16c: the VPN outer header shows the REAL
   addresses the narration (EN + AR) states: source 198.51.100.23 (the
   cafe's public address), destination 203.0.113.7 (gateway), UDP 51820
   (WireGuard default). Step 2 outer packet carries the source; step 3
   (the snoop) carries the readable outer header; the phone panel too. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const D = "src/components/animations/networking/";
const labels = read(D + "vpn-labels.ts"), scene = read(D + "vpn-scene.tsx");
const mob = read(D + "vpn-scene-mobile-steps.tsx"), mobAr = read(D + "vpn-scene-mobile-steps-ar.tsx");
const content = read("courses/networking/concepts/vpn/content.yaml");
for (const lang of ["ar", "en"]) {
  const i = labels.indexOf(`  ${lang}: {`);
  const blk = labels.slice(i, lang === "ar" ? labels.indexOf("  en: {") : undefined);
  const g = (k) => (blk.match(new RegExp(`${k}: "((?:[^"\\\\]|\\\\.)*)"`)) || [])[1] || "";
  ok(`${lang}: outerSrc names 198.51.100.23`, /198\.51\.100\.23/.test(g("outerSrc")));
  const h = g("snoopHdr").replace(/[⁦⁩]/g, "");
  ok(`${lang}: snoop header = src, gateway dst, UDP 51820`, /198\.51\.100\.23/.test(h) && /203\.0\.113\.7/.test(h) && /UDP 51820/.test(h));
  ok(`${lang}: outerDst is the same gateway 203.0.113.7`, /203\.0\.113\.7/.test(g("outerDst")));
}
ok("desktop s2 draws outerSrc, s3 draws snoopHdr", /labels\.outerSrc/.test(scene) && /labels\.snoopHdr/.test(scene));
ok("phone s2 shows outerSrc; s3 (EN+AR) shows snoopHdr", /L\.outerSrc/.test(mob) && /L\.snoopHdr/.test(mob) && /L\.snoopHdr/.test(mobAr));
const n = content.replace(/[⁦⁩]/g, "");
ok("narration EN: source 198.51.100.23 + UDP port 51820 + outer header line", /public address 198\.51\.100\.23/.test(n) && /UDP packet to port 51820/.test(n) && /198\.51\.100\.23 → 203\.0\.113\.7 · UDP 51820/.test(n));
ok("narration AR: same source and header", /198\.51\.100\.23 ← 203\.0\.113\.7 · UDP 51820/.test(n) && /العنوان العام للمقهى 198\.51\.100\.23/.test(n));
process.exit(fail ? 1 : 0);
