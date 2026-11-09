/* net-dns-fields — D16 sub d16a: dns shows REAL query/referral fields.
   s1 already draws example.com + 93.184.216.34 (gap re-checked: gone, pinned
   here). s2: each of the three questions carries its QNAME + QTYPE
   (com. NS, example.com. NS, example.com. A). s3: the root's referral carries
   the NS record a.gtld-servers.net and its A address 192.5.6.30. Desktop = note
   lines / label; phone = field rows in the panel. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const ROOT = resolve(import.meta.dirname, "../..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
const D = "src/components/animations/networking/";
let fail = 0;
const ok = (l, c) => { console.log(`${c ? "✓" : "✗"} ${l}`); if (!c) fail++; };
const labels = read(D + "dns-labels.ts");
const scene = read(D + "dns-scene.tsx");
const mobile = read(D + "dns-scene-mobile-steps.tsx");
const content = read("courses/networking/concepts/dns/content.yaml");
ok("s1 (gap re-check): name card and address card still both on stage", scene.includes('label="example.com"') && scene.includes('label="93.184.216.34"'));
const qd = labels.match(/qDesk: \["[^\n]*/g) || [];
ok("s2 desktop: both locales tag the 3 questions with com. NS / example.com. NS / example.com. A", qd.length === 2 && qd.every((r) => ["com. NS", "example.com. NS", "example.com. A"].every((v) => r.includes(v))));
ok("s2 desktop: the note renders qDesk", scene.includes("lines={labels.qDesk}"));
const rc = labels.match(/rowsChain: \[\[[^\n]*/g) || [];
ok("s2 phone: both locales carry 3 QTYPE rows (NS, NS, A) with com. / example.com. / example.com.", rc.length === 2 && rc.every((r) => /NS/.test(r) && /A⁩?"/.test(r) && r.includes("com.") && (r.match(/example\.com\./g) || []).length === 2));
ok("s2 phone: panel renders rowsChain as MRow", /L\.rowsChain\.map/.test(mobile));
const rn = labels.match(/referralNs: "[^"]*"/g) || [];
ok("s3 desktop: both locales draw the NS record + 192.5.6.30", rn.length === 2 && rn.every((r) => r.includes("a.gtld-servers.net") && r.includes("192.5.6.30")));
ok("s3 desktop: scene draws referralNs", scene.includes("labels.referralNs"));
const rr = labels.match(/rowsRoot: \[\[[^\n]*/g) || [];
ok("s3 phone: both locales carry the NS + A rows", rr.length === 2 && rr.every((r) => r.includes("a.gtld-servers.net") && r.includes("192.5.6.30")));
ok("s3 phone: panel renders rowsRoot as MRow", /L\.rowsRoot\.map/.test(mobile));
ok("narration (EN+AR) names QTYPEs, the NS record and 192.5.6.30", (content.match(/com\. NS/g) || []).length >= 2 && (content.match(/a\.gtld-servers\.net/g) || []).length >= 2 && (content.match(/192\.5\.6\.30/g) || []).length >= 2);
process.exit(fail ? 1 : 0);
