/* net-osi-fields — D16 sub d16: OSI encapsulation shows REAL header fields.
   The worked example in the step narration (EN + AR) is 100 B message ->
   +20 TCP = 120 -> +20 IP = 140 -> +14 +4 Ethernet = 158 B frame. The ring
   tags (L6..L1) and the phone size chain must carry exactly those numbers,
   and the narration must no longer say the stage draws no sizes. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };

const labels = read("src/components/animations/networking/osi-labels.ts");
const scene = read("src/components/animations/networking/osi-scene.tsx");
const mobile = read("src/components/animations/networking/osi-scene-mobile-steps.tsx");
const content = read("courses/networking/concepts/osi/content.yaml");

const tags = (labels.match(/ringTags: \["([^\]]*)\]/g) || []);
ok("both locales author six ring tags", tags.length === 2 && tags.every((t) => (t.match(/"[^"]+"/g) || []).length === 6));
for (const t of tags) {
  const items = (t.match(/"([^"]+)"/g) || []).map((x) => x.replace(/["‎]/g, ""));
  const sizes = items.map((x) => (x.match(/(\d+)(?!.*\d)/) || [])[1]);
  ok(`tag sizes run 100,100,120,140,158,158 (${sizes.join(",")})`, sizes.join(",") === "100,100,120,140,158,158");
  const added = items.map((x) => (x.match(/\+(\d+)/) || [])[1]);
  ok(`tag headers added: 0,0,20,20,18 (TCP 20, IP 20, Eth 14+4) (${added.join(",")})`, added.slice(0, 5).join(",") === "0,0,20,20,18");
  ok("L4/L3/L2 tags name TCP/IP/Eth", /TCP/.test(items[2]) && /IP/.test(items[3]) && /Ethernet/.test(items[4]));
}
ok("desktop s4 and s5 draw the ring tags", (scene.match(/<RingTags /g) || []).length === 2);
const rows = (labels.match(/rowsDown: \[\[[^\n]*/g) || []);
ok("phone: both locales author the 4-row byte table down (100,120,140,158)", rows.length === 2 && rows.every((r) => (r.match(/\d+(?=\u2069? (B|بايت)")/g) || []).join(",") === "100,120,140,158"));
const up = (labels.match(/rowsUp: \[\[[^\n]*/g) || []);
ok("phone: up table runs 158,140,120,100", up.length === 2 && up.every((r) => (r.match(/\d+(?=\u2069? (B|بايت)")/g) || []).join(",") === "158,140,120,100"));
ok("phone panel renders both tables as MRow", /L\.rowsDown\.map/.test(mobile) && /L\.rowsUp\.map/.test(mobile));
ok("narration states the same 158 B frame in the worked example", /158-byte frame/.test(content));
ok("narration no longer claims the stage draws no sizes", !/without sizes/.test(content) && !/دون أحجام/.test(content));
ok("narration says the rings are tagged with sizes", /tags each ring with its added bytes/.test(content));

process.exit(fail ? 1 : 0);
