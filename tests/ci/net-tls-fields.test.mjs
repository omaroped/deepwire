/* net-tls-fields — D16 sub d16c: the TLS stage shows the REAL values the
   narration (EN + AR) states: suite code 0x1301 (s1), toy DH A=8 B=19 key=2
   from g=5 p=23 a=6 b=15 (s3, recomputed here), the 122 B record = 5+100+1+16
   (s4), Finished HMAC 32 B (s5). Labels, desktop scene and phone panel carry
   them; the narration says the same numbers. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const D = "src/components/animations/networking/";
const labels = read(D + "tls-labels.ts");
const scene = read(D + "tls-scene.tsx");
const mob = read(D + "tls-scene-mobile-steps.tsx");
const content = read("courses/networking/concepts/tls/content.yaml");
const mod = (b, e, m) => { let r = 1n; for (let i = 0n; i < e; i++) r = (r * b) % m; return r; };
const A = mod(5n, 6n, 23n), B = mod(5n, 15n, 23n), K1 = mod(B, 6n, 23n), K2 = mod(A, 15n, 23n);
ok(`toy DH recomputed: A=${A} B=${B} key=${K1}=${K2}`, A === 8n && B === 19n && K1 === 2n && K2 === 2n);
for (const lang of ["ar", "en"]) {
  const i = labels.indexOf(`  ${lang}: {`);
  const blk = labels.slice(i, lang === "ar" ? labels.indexOf("  en: {") : undefined);
  const g = (k) => (blk.match(new RegExp(`${k}: "([^"]*)"`)) || [])[1] || "";
  ok(`${lang}: suite shows 0x1301`, /0x1301/.test(g("suitesValue")));
  ok(`${lang}: wire A=8, B=19`, /= 8$/.test(g("aWire")) && /= 19$/.test(g("bWire")));
  ok(`${lang}: shared key = 2`, /g\^ab = 2$/.test(g("sharedSecret")));
  ok(`${lang}: tap sees A=8 B=19`, /8/.test(g("tapSees")) && /19/.test(g("tapSees")));
  ok(`${lang}: record line 5+100+1+16=122`, g("recordLine").replace(/[⁦⁩]/g, "").startsWith("5 + 100 + 1 + 16 = 122"));
  ok(`${lang}: scrambled chip says 122`, /122/.test(g("scrambledPacket")));
  const rows = ((blk.match(/recordRows: (\[\[.*\]\])/) || [])[1] || "").replace(/[⁦⁩]/g, "");
  const nums = (rows.match(/"(\d+)\s/g) || []).map((x) => +x.replace(/\D/g, ""));
  ok(`${lang}: phone rows 5,100,1,16 sum to 122 (${nums})`, nums.join(",") === "5,100,1,16,122" && nums[0] + nums[1] + nums[2] + nums[3] === nums[4]);
  ok(`${lang}: Finished chip says HMAC 32`, /HMAC/.test(g("finishedMac")) && /32/.test(g("finishedMac")));
}
ok("desktop uses wire/record/finished labels", /labels\.aWire/.test(scene) && /labels\.bWire/.test(scene) && /labels\.recordLine/.test(scene) && (scene.match(/labels\.finishedMac/g) || []).length === 2);
ok("desktop no longer hardcodes g^a chips", !/label="A = g\^a"/.test(scene));
ok("phone renders record rows + MAC row + wire values", /L\.recordRows\.map/.test(mob) && /L\.macRow/.test(mob) && /L\.aWire/.test(mob));
ok("narration EN: 0x1301, A = 8, B = 19, 122-byte record, 32 bytes", /0x1301/.test(content) && /A = 8/.test(content) && /B = 19/.test(content) && /122-byte record/.test(content) && /32 bytes long/.test(content));
ok("narration AR: same numbers", /122/.test(content) && /A = 8/.test(content) && /B = 19/.test(content));
process.exit(fail ? 1 : 0);
