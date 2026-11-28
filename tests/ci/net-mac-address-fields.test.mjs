/* net-mac-address-fields — D16 sub d16a: mac-address s4 (local vs routed) shows
   REAL MAC hex, never "phone MAC"/"router MAC" placeholders. Chips + table rows
   carry the first 3 of 6 bytes (OUI shorthand); the phone field rows carry the
   full 6-byte MACs, and each OUI is the prefix of its full MAC. The narration
   (EN+AR) names the same values. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
const D = "src/components/animations/networking/";
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const labels = read(D + "mac-address-labels.ts");
const mobile = read(D + "mac-address-scene-mobile-steps.tsx");
const content = read("courses/networking/concepts/mac-address/content.yaml");
const FULL = { phone: "3C:5A:B4:9F:1E:02", laptop: "A4:E9:1C:07:5D:33", router: "68:11:7B:2A:C4:90", gateway: "E2:8F:44:B1:06:7E" };
const oui = (m) => m.slice(0, 8);
const line = (k) => (labels.match(new RegExp(`${k}: "([^"]*)"`, "g")) || []);
const spec = { tableRowPhone: [FULL.phone], tableRowLaptop: [FULL.laptop], frameLan: [FULL.phone, FULL.laptop], frameHop1: [FULL.phone, FULL.router], frameHop2: [FULL.router, FULL.gateway] };
for (const [k, macs] of Object.entries(spec)) {
  const m = line(k);
  ok(`${k}: both locales carry ${macs.map(oui).join(" + ")}`, m.length === 2 && m.every((x) => macs.every((v) => x.includes(oui(v)))));
  ok(`${k}: no placeholder wording ("MAC الهاتف", "phone MAC", "router MAC"...)`, m.length === 2 && m.every((x) => !/phone MAC|laptop MAC|router MAC|gateway MAC|MAC (الهاتف|الحاسوب|الموجِّه|البوابة)/.test(x)));
}
const rows = labels.match(/rowsMacs: \[\[[^\n]*/g) || [];
ok("phone rowsMacs: both locales carry the four full MACs", rows.length === 2 && rows.every((r) => Object.values(FULL).every((v) => r.includes(v))));
ok("phone panel renders rowsMacs as MRow", /L\.rowsMacs\.map/.test(mobile));
ok("narration (EN) names the shorthand hops and full MACs", ["3C:5A:B4", "A4:E9:1C", "68:11:7B", "E2:8F:44", ...Object.values(FULL)].every((v) => content.includes(v)));
process.exit(fail ? 1 : 0);
