/* net-tcp-udp-fields — D16 sub d16c: TCP/UDP stages carry the REAL header
   values the narration states: TCP minimum header 20 B, UDP header 8 B
   (step 1 cards + step 4 datagrams), and the service ports on the step-5
   chips (443, 22, 25 over TCP; 5004, 5060, 27015 over UDP). The narration
   (EN + AR) must state the same numbers; the phone panel renders them. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const D = "src/components/animations/networking/";
const labels = read(D + "tcp-udp-labels.ts");
const scene = read(D + "tcp-udp-scene.tsx");
const mob = read(D + "tcp-udp-scene-mobile-steps.tsx");
const mobAr = read(D + "tcp-udp-scene-mobile-steps-ar.tsx");
const content = read("courses/networking/concepts/tcp-udp/content.yaml");

for (const lang of ["ar", "en"]) {
  const blk = labels.slice(labels.indexOf(`${lang}: {`));
  ok(`${lang}: tcpHeader says 20`, /tcpHeader: "[^"]*\b20\b/.test(blk));
  ok(`${lang}: udpHeader says 8`, /udpHeader: "[^"]*\b8\b/.test(blk));
  const ports = (blk.match(/portTags: \[([^\]]*)\]/) || [])[1] || "";
  ok(`${lang}: portTags = 443,22,25,5004,5060,27015 (${ports.replace(/\s+/g, "")})`,
    (ports.match(/\d+/g) || []).join(",") === "443,22,25,5004,5060,27015");
}
ok("desktop s1 draws both header lines", /labels\.tcpHeader/.test(scene) && /labels\.udpHeader/.test(scene));
ok("desktop s4 datagram captions carry the 8 B UDP header", /datagramHdr|udpHeader/.test(scene.slice(scene.indexOf("function StepSpeed"), scene.indexOf("function StepUseCases"))));
ok("desktop s5 chips carry the port", /portTags\[i\]/.test(scene));
ok("phone s1 panel rows carry header sizes", /L\.tcpHeader/.test(mob) && /L\.udpHeader/.test(mob));
ok("phone s4 (EN+AR) panel carries the UDP header row", /L\.udpHeader/.test(mob.slice(mob.indexOf("MStepSpeed"))) && /L\.udpHeader/.test(mobAr));
ok("phone s5 badges carry the port", /portTags\[i\]/.test(mob));
const nar = content;
ok("narration EN states 20-byte TCP header and 8-byte UDP header", /20-byte TCP header/.test(nar) && /8-byte UDP header/.test(nar));
ok("narration EN states the six ports", ["443", "22", "25", "5004", "5060", "27015"].every((p) => new RegExp(`\\b${p}\\b`).test(nar.slice(nar.indexOf("ports on the chips")))) && /ports on the chips/.test(nar));
ok("narration AR states 20 and 8 bytes headers", /ترويسة TCP من 20 بايت/.test(nar) && /ترويسة UDP من 8 بايت/.test(nar));
ok("narration AR names the port chips", /المنافذ على الشارات/.test(nar));
process.exit(fail ? 1 : 0);
