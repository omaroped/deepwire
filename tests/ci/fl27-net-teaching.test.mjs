/* ============================================================
 * LAW — FL27-net (w3e): FINISH-LINE §3 line 27 for the NETWORKING
 * course ONLY — every step of all 15 net concepts carries the §8
 * teaching text (DIRECTOR.md §8), Arabic first, with no English
 * mixed into the Arabic pages.
 *
 *   Run: bun tests/ci/fl27-net-teaching.test.mjs
 *
 * Unlike the w1 ratchet (tests/ci/teaching-text.test.mjs — networking
 * pinned 14/15 with tcp-udp owed to the dead w5 lane), THIS law
 * enumerates EVERY networking concept × step and, when RED, PRINTS the
 * missing-§8-fields census per concept × step — the exact worklist.
 * BORN RED 2026-11-01 (tip 9a83889b): tcp-udp fails every field on
 * every step (both langs) — its RED output is the born-RED census,
 * kept at docs/evidence/D/FL27-net/law-red.txt; the fix follows w5's
 * ACCEPTED D17-net method and lands after this commit.
 *
 * A. THE RECIPE per concept × step (mirrors w1's law — the two laws
 *    must never disagree): AR الفكرة: / مثال بالأرقام: / في الواقع: on
 *    EVERY step (EN: The idea: / Worked example: / In real life:); the
 *    worked span anchors a real digit on EVERY step; خطأ شائع: /
 *    Common mistake: on ≥ 2 steps; the LAST step carries
 *    سؤال سريع: + الجواب / Quick check: + Answer; AR and EN step
 *    counts match; titles ≤ 6 words (§8.1) in both langs.
 * B. NO ENGLISH IN ARABIC PROSE: every Latin run in an AR narration of
 *    a net concept must be a member of ALLOW = FLOOR ∪ ADD. FLOOR was
 *    derived ONCE (2026-11-01, tip 9a83889b) from the 14 ratcheted net
 *    concepts' AR narrations with w1's exact tokenizer — the frozen
 *    vocabulary of the ACCEPTED net §8 texts (w1's law proves those 14
 *    sit inside its own 679-token ALLOW). ADD holds new tokens of the
 *    tcp-udp weave, each a protocol/header/tool literal added
 *    deliberately; prose English is REFUSED (the py-dicts precedent).
 *    Both sets may only GROW.
 * C. THE TOKENIZER is w1's (D17 extension), copied verbatim so the two
 *    laws never disagree on what a token is; selftests at the tail.
 * ============================================================ */
import { join } from "node:path";
import { strictEq, ok, failures } from "./assert.mjs";

const GEN = join(import.meta.dirname, "..", "..", "src", "generated", "content");

const NET = [
  "dhcp", "dns", "firewall", "http-https", "ip-address", "mac-address",
  "nat", "osi", "packets", "ports", "router-switch", "subnetting",
  "tcp-udp", "tls", "vpn",
];

/* ----- B. the frozen §8 vocabulary (may only grow) ----- */
const ALLOW_FLOOR_COUNT = 151; // derived once 2026-11-01, tip 9a83889b — the ACCEPTED net texts' Latin runs; may only grow
const FLOOR = new Set([
  ".com", "/etc/resolv.conf", "0.0.0.0/0 → WAN", "0x1301",
  "10.0.5.7 → 10.0.1.20 · GET /report", "10.x.x.x", "18:F4:5C:D2:81:9E",
  "192.168.1.0/24 → LAN", "192.168.x.x", "1E", "3C", "3C-5A-B4-9F-1E-02", "3C:5A:B4",
  "3C:5A:B4:9F:1E:02", "5A", "62:C1:08:9B:33:7F", "68:11:7B", "9E:7D:22:44:0A:11", "9F",
  "9F:1E:02", "9F:22:0D", "a", "A", "A = g^a", "A4:E9:1C", "Accept", "ACK", "ACL", "AES",
  "AES-128", "AES-GCM", "Allow", "Anycast", "ARP", "AWS", "b", "B", "B = g^b", "B4", "C",
  "Certificate", "ChaCha20", "CIDR", "ClientHello", "CNAME", "conn 1 · :443 → 93.184.216.34",
  "conntrack", "conntrack -L", "Content-Type", "curl", "default via", "DELETE", "DHCP",
  "DISCOVER", "DNS", "E2:8F:44", "ECDHE", "Ethernet", "example.com",
  "example.com → 93.184.216.34", "F", "FCS", "FF:FF:FF:FF:FF:FF", "Finished", "g", "g^ab",
  "GET", "GET /report", "GET /weather", "GET, HEAD", "Google", "HMAC", "Host", "HTTP",
  "HTTP/1.1 200 OK", "https", "HTTPS", "IANA", "IEEE", "ifconfig", "image/png", "iOS", "IP",
  "ip link", "ip route", "ipcalc", "ipconfig", "IPsec", "iptables", "IPv4", "ISO", "ISO 7498",
  "L1", "L6", "MAC", "MTU", "MX", "NAT", "nftables", "OFFER", "OpenVPN", "OPTIONS", "OSI",
  "OUI", "PAT", "Port Forwarding", "POST", "preflight", "PUT", "Remote Access", "REQUEST",
  "RFC 4632", "RFC 8446", "RFC 9110", "RSA", "RTP", "server_name", "ServerHello", "SHA-256",
  "Site-to-Site", "Socket", "SSH", "Steam", "Switch", "T1", "T2", "TCP", "TCP/IP", "Telnet",
  "text/html", "TLS", "TLS 1.2", "TLS 1.3", "TLS_AES_128_GCM_SHA256", "traceroute", "TTL",
  "TTL 3600s", "UDP", "ufw default deny incoming", "UPnP", "User-Agent", "VLAN", "VPN", "WAN",
  "Wi-Fi", "wikipedia.org", "WireGuard", "Wireshark", "X.509", "X25519", "xx",
]);
/* tcp-udp weave ADD (2026-11-01): protocol/header/tool literals of the new
   §8 text, each reviewed — no prose English (py-dicts precedent). Born
   empty — the born-RED run lists tcp-udp's unknowns first; may only grow. */
/* the 11 tokens of the tcp-udp weave (2026-11-01): the scene's own chip
   literals (SYN seq=1000 / SYN-ACK seq=2000 ack=1001 / ACK ack=2001 /
   seq=1000 / seq=2000), the protocol names, the connection state word, and
   two real tools/protocols of the في الواقع spans (Wireshark, RTP, SSH) —
   each a protocol/header/tool literal; prose English REFUSED. May only grow. */
const ADD = new Set([
  "TCP", "UDP", "ESTABLISHED", "SYN seq=1000", "SYN-ACK seq=2000 ack=1001",
  "ACK ack=2001", "seq=1000", "seq=2000", "Wireshark", "RTP", "SSH",
  /* w2c5 D17-net-remain (Director IM 01:00; w7c's census 0dfb6023 routed dns
     s4 / firewall s4 / router-switch s4 / vpn s1): the FIVE live ←-span
     tokens of the accepted D17 copy — the arrow DIRECTION of the on-stage
     literals was flipped → to ← when the D17 texts landed, and THIS law's
     FLOOR (derived once 2026-11-01 from the pre-flip copy) still holds the
     five dead → spellings ("0.0.0.0/0 → WAN", "192.168.1.0/24 → LAN",
     "example.com → 93.184.216.34", "conn 1 · :443 → 93.184.216.34",
     "10.0.5.7 → 10.0.1.20 · GET /report"; verified absent from the copy on
     this tree) while the live ← forms were unknown here. FLOOR is frozen
     (may only GROW, never edit) so the catch-up lands in ADD — the SAME five
     strings tests/ci/ar-latin-census.test.mjs and tests/ci/
     teaching-text.test.mjs already freeze verbatim (w7c's Amendment-2
     class). Zero copy/scene/mirror edits: on-stage literal tool output (an
     A-record answer, a conntrack row, the router-switch routing table split
     by the | divider, a proxy-log flow line) — code, not prose to gloss.
     May only GROW. */
  "93.184.216.34 ← example.com",
  "93.184.216.34 ← :443 · conn 1",
  "LAN ← 192.168.1.0/24",
  "WAN ← 0.0.0.0/0",
  "GET /report · 10.0.1.20 ← 10.0.5.7",
  /* D16 networking field literals, flow tuples, and MAC addresses: */
  "yiaddr",
  "NS",
  "com. NS",
  "example.com. NS",
  "example.com. A",
  "a.gtld-servers.net",
  "conn 1 · 192.168.1.20:52113 → 93.184.216.34:443 · TCP",
  "A4:E9:1C:07:5D:33",
  "68:11:7B:2A:C4:90",
  "E2:8F:44:B1:06:7E",
  "198.51.100.23 ← 203.0.113.7 · UDP 51820",
]);
const ALLOW = new Set([...FLOOR, ...ADD]);

/* ----- C. the tokenizer (w1's D17 extension, verbatim) ----- */
const bare = (s) => s.replace(/[\u2066-\u2069]/g, "");
const workedSpan = (n, lang) =>
  lang === "ar"
    ? (n.match(/مثال بالأرقام:([\s\S]*?)(?=خطأ شائع:|في الواقع:|سؤال سريع:|$)/) ?? [])[1] ?? ""
    : (n.match(/Worked example:([\s\S]*?)(?=Common mistake:|In real life:|Quick check:|$)/) ?? [])[1] ?? "";
const MAC_RE = /\b[0-9A-Fa-f]{2}(?:([:-])[0-9A-Fa-f]{2})(?:\1[0-9A-Fa-f]{2}){4}\b/g;
const plainRuns = (s) =>
  (s.match(/[A-Za-z_][A-Za-z0-9_./+()-]*/g) ?? [])
    .map((t) => t.replace(/^[-./()']+|[-./()']+$/g, ""))
    .filter((t) => /[A-Za-z]/.test(t));
const latinRuns = (n) => {
  const out = [];
  const rest = n.replace(/\u2066([^\u2066-\u2069]*)\u2069/g, (_, inner) => {
    const t = inner.trim();
    if (/[A-Za-z]/.test(t)) out.push(t);
    return " ";
  });
  const noMac = bare(rest).replace(MAC_RE, (m) => { out.push(m); return " "; });
  return out.concat(plainRuns(noMac));
};

async function record(cid) {
  const m = await import(join(GEN, `${cid}.ts`));
  const v = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  if (!v) throw new Error(`no generated record for ${cid}`);
  return v;
}

/* ============================================================
   the law, per net concept — the missing-fields census
   ============================================================ */

console.log("FL27-net — §8 teaching text on every step of the 15 networking concepts (AR first, no English in AR)");

const census = [];
let conceptsClean = 0;

for (const cid of NET) {
  const c = await record(cid);
  const ar = c.steps.ar;
  const en = c.steps.en;
  const teach = ar.map((_, i) => i);
  const last = teach[teach.length - 1];
  const rows = [];

  if (ar.length !== en.length) rows.push(`step counts differ (AR ${ar.length} vs EN ${en.length})`);

  for (const i of teach) {
    const a = bare(ar[i].narration);
    const e = en[i].narration;
    const missA = ["الفكرة:", "مثال بالأرقام:", "في الواقع:"].filter((m) => !a.includes(m));
    if (!/\d/.test(workedSpan(a, "ar"))) missA.push("AR worked digit");
    const missE = ["The idea:", "Worked example:", "In real life:"].filter((m) => !e.includes(m));
    if (!/\d/.test(workedSpan(e, "en"))) missE.push("EN worked digit");
    const unknown = [...new Set(latinRuns(ar[i].narration))].filter((t) => !ALLOW.has(t));
    if (unknown.length) rows.push(`s${i + 1} AR unknown Latin: ${unknown.join(" | ")}`);
    if (missA.length || missE.length) rows.push(`s${i + 1} AR missing: ${missA.join(" · ")}${missA.length && missE.length ? "  |  " : ""}${missE.length ? `EN missing: ${missE.join(" · ")}` : ""}`);
  }

  const mistakesA = teach.filter((i) => bare(ar[i].narration).includes("خطأ شائع:")).length;
  const mistakesE = teach.filter((i) => en[i].narration.includes("Common mistake:")).length;
  if (mistakesA < 2 || mistakesE < 2) rows.push(`خطأ شائع on ${mistakesA} AR / Common mistake on ${mistakesE} EN steps (need ≥2)`);

  const b = bare(ar[last].narration);
  if (!(b.includes("سؤال سريع:") && b.includes("الجواب"))) rows.push(`s${last + 1} AR (last) missing سؤال سريع + الجواب`);
  if (!(en[last].narration.includes("Quick check:") && en[last].narration.includes("Answer"))) rows.push(`s${last + 1} EN (last) missing Quick check + Answer`);

  for (const [lang, title] of [["AR", c.ar.title], ["EN", c.en.title]]) {
    const w = String(title).trim().split(/\s+/).length;
    if (w > 6) rows.push(`${lang} title ${w} words (§8.1 caps 6): "${title}"`);
  }

  if (rows.length === 0) {
    conceptsClean++;
    ok(`${cid}: §8 recipe complete on all ${ar.length} steps (AR first, EN mirror, Latin runs in ALLOW)`, true);
  } else {
    for (const r of rows) census.push(`${cid} ${r}`);
  }
}

console.log("— the missing-fields census (the worklist; RED until empty)");
if (census.length === 0) console.log("  (empty — every net concept × step carries the §8 recipe)");
for (const line of census) console.log(`  ✗ ${line}`);

strictEq("ALLOW floor (may only grow)", FLOOR.size, ALLOW_FLOOR_COUNT);

/* ----- C. tokenizer selftests ----- */
{
  const has = (n, t) => latinRuns(n).includes(t);
  ok("selftest: an un-isolated stray English word is a token and fails ALLOW",
    has("الفكرة: هذا hello مثال", "hello") && !ALLOW.has("hello"));
  ok("selftest: a stray English word inside an isolate still fails ALLOW (no code-span exemption)",
    has("نص \u2066hello world\u2069 نص", "hello world") && !ALLOW.has("hello world"));
  ok("selftest: a bare MAC string is one token",
    has("العنوان 3C:5A:B4:9F:1E:02 هنا", "3C:5A:B4:9F:1E:02") && has("و 3C-5A-B4-9F-1E-02", "3C-5A-B4-9F-1E-02"));
  ok("selftest: an isolated code expression is one token",
    JSON.stringify(latinRuns("السطر \u2066x = x + 1\u2069 ينفذ")) === JSON.stringify(["x = x + 1"]));
  ok("selftest: an underscore identifier is one token",
    has("الدالة __init__ هنا", "__init__") && has("المتغير user_name", "user_name"));
}

strictEq("every networking concept audited", NET.length, 15);

console.log("— summary");
if (census.length > 0 || failures() > 0) {
  console.log(`fl27-net-teaching: ${census.length} missing-field row(s) across ${NET.length - conceptsClean} concept(s) — RED`);
  process.exit(1);
}
console.log(`fl27-net-teaching: PASS — all 15 networking concepts carry the §8 recipe on every step (AR first, no English in AR)`);
process.exit(0);
