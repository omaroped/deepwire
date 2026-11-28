/* net-nat-narration — D16 sub d16c: the nat-table law (nat-table.test.mjs)
   pins the table's internal truth but never reads the narration. This law
   checks every value the narration (EN + AR) states against the table:
   every ip:port token must be a real row endpoint of nat-table.ts, every
   private address / port / public port quoted must exist in the table, the
   row pairing quoted in steps 3-5 must match (pub port -> its private
   endpoint), and the stray port is NOT in the table. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { NAT_FLOWS, PUB_IP, DST_IP, DST_PORT, STRAY_PORT, rowFor, INVERSE } from "../../src/components/animations/networking/nat-table.ts";
const ROOT = resolve(import.meta.dirname, "../..");
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const text = readFileSync(resolve(ROOT, "courses/networking/concepts/nat/content.yaml"), "utf8").replace(/[⁦-⁩]/g, "");
const rows = NAT_FLOWS.map((f) => rowFor(f.key));
const endpoints = new Set(rows.flatMap((r) => [r.priv, r.pub, r.dst]));
const ips = new Set([PUB_IP, DST_IP, ...rows.map((r) => r.privIp), "192.168.1.1" /* the router admin page the narration names */, "192.168.0.0", "10.0.0.0", "172.16.0.0"]);
const ports = new Set([...rows.flatMap((r) => [r.privPort, r.pubPort]), DST_PORT, STRAY_PORT, "65536"]);
for (const tok of new Set(text.match(/\d+\.\d+\.\d+\.\d+:\d+/g) || [])) ok(`ip:port ${tok} is a table endpoint`, endpoints.has(tok));
for (const ip of new Set(text.match(/(?<![\d.])\d+\.\d+\.\d+\.\d+(?![\d.:])/g) || [])) if (/^(203|93|192\.168\.1|10|172|192\.168\.0)/.test(ip)) ok(`address ${ip} is in the table / RFC 1918 range`, ips.has(ip));
for (const p of new Set((text.match(/(?<![\d.:])\d{5}(?![\d.])/g) || []))) ok(`port ${p} is a table port, stray or 65536`, ports.has(p));
/* pairing: a pub endpoint quoted next to a private endpoint must be its inverse */
for (const m of text.matchAll(/(203\.0\.113\.7:(\d+))[^]{0,160}?(192\.168\.1\.\d+:\d+)/g)) {
  ok(`${m[1]} pairs with ${m[3]} (inverse map)`, INVERSE[m[2]] === m[3] || rows.every((r) => r.pub !== m[1]));
}
for (const r of rows) {
  ok(`${r.key}: private ${r.priv} quoted in step 2 (laptop) or step list`, r.key !== "laptop" || text.includes(r.priv));
  ok(`${r.key}: pub port ${r.pubPort} quoted in the narration`, text.includes(r.pubPort));
  ok(`${r.key}: private port ${r.privPort} quoted in step 2`, text.includes(r.privPort));
}
ok(`stray port ${STRAY_PORT} is quoted and has no inverse entry`, text.includes(STRAY_PORT) && !(STRAY_PORT in INVERSE));
ok("the narration has the same tokens in AR and EN (same count of endpoints)", (() => {
  const ar = text.slice(text.indexOf("\n  ar:")), en = text.slice(text.indexOf("\n  en:"));
  const a = (ar.slice(0, ar.indexOf("\n  en:") > 0 ? ar.indexOf("\n  en:") : undefined).match(/\d+\.\d+\.\d+\.\d+:\d+/g) || []).length;
  const e = (en.match(/\d+\.\d+\.\d+\.\d+:\d+/g) || []).length;
  return a === e && a > 0;
})());
process.exit(fail ? 1 : 0);
