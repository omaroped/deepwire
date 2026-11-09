/* net-ports-fields — D16 sub d16b: ports s1 packets carry their REAL
   destination ip:port (browser :51234, video call :5004, game :27015) on the
   desktop cards, the phone table and the narration (EN + AR). */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const N = "src/components/animations/networking/";
const labels = read(N + "ports-labels.ts");
const scene = read(N + "ports-scene.tsx");
const content = read("courses/networking/concepts/ports/content.yaml");
const m = labels.match(/dstSockets: \["[^\n]*/g) || [];
ok("both locales author three destination sockets", m.length === 2 && m.every((r) => ["51234", "5004", "27015"].every((p, i) => (r.match(/192\.168\.1\.10:(\d+)/g) || [])[i] === `192.168.1.10:${p}`)));
ok("desktop s1 draws each socket on its program card", /labels\.dstSockets\[i\]/.test(scene));
for (const f of ["ports-scene-mobile-steps.tsx", "ports-scene-mobile-steps-ar.tsx"])
  ok(`${f}: phone rows render the sockets`, /value=\{L\.dstSockets\[i\]\}/.test(read(N + f)));
ok("narration (EN) states the three sockets", ["51234 for the browser", "5004 for the video call", "27015 for the game"].every((s) => content.includes(`192.168.1.10:${s}`)));
ok("narration (AR) states the three sockets", ["51234", "5004", "27015"].every((p) => content.includes(`⁦192.168.1.10:${p}⁩ ل`)));
process.exit(fail ? 1 : 0);
