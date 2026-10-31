/* ============================================================
   net-truth — D16 header/table truth (FINISH-LINE §1, ORDERS 02:16)
   ============================================================
   Every networking header and table must show REAL field values.
   The law flags, in any header/table/value string literal of a
   networking scene, label catalog or loop sample module:

     R1  whole-value placeholder tokens  ("?", "؟", "????", "…",
         "-", "N/A", "TBD", … as the ENTIRE value)
     R2  value paths that trail off in an ellipsis where a real
         address belongs ("192.168.1.20 → 10.0.0.5 → …")
     R3  empty string values (blank cells)

   Scope: the 13 networking concepts whose scenes/labels/loop
   samples w2 guards. nat is covered by nat-table.test.mjs (the
   lead's D16-nat law — table round-trip + real ranges); tcp-udp
   is w5's D16 slice and is added here when w5 lands it.

   RED FIRST (ORDERS 02:16): the birth run flagged firewall ×2
   (ruleMore "…"), tls ×2 (tapSees "؟؟؟؟"/"????") and mac-address ×1
   (the ip-card row ends "→ …"). Captured verbatim in
   docs/evidence/D/D16/law-red-strict.txt. The allow-list below was
   born EMPTY and stays empty — violations are fixed, not pinned.
   ============================================================ */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const NET = "src/components/animations/networking";
const LOOP = "src/components/animations/ambient/networking";

const CONCEPTS = [
  "dhcp", "dns", "firewall", "http-https", "ip-address", "mac-address",
  "osi", "packets", "ports", "router-switch", "subnetting", "tls", "vpn",
];

function filesFor(c) {
  const f = [
    `${NET}/${c}-scene.tsx`,
    `${NET}/${c}-scene-mobile-steps.tsx`,
    `${NET}/${c}-scene-mobile-steps-ar.tsx`,
    `${NET}/${c}-labels.ts`,
    `${LOOP}/${c}-loop-samples.ts`,
    `${LOOP}/${c}-loop-texts.ts`,
  ];
  return f;
}

const PLACEHOLDERS = new Set([
  "?", "؟", "??", "؟؟", "???", "؟؟؟", "????", "؟؟؟؟",
  "...", "…", "-", "--", "—", "–", "N/A", "n/a", "TBD", "TODO", "xxx", "XX",
]);

/* the allow-list is born EMPTY (D16: violations are fixed). Any future
   entry needs why + owner + the Director's order, like scene-overlap's. */
const ALLOW = [];

let failures = 0;
const hits = [];
function ok(label, cond, detail = "") {
  if (cond) { console.log(`✓ ${label}`); return; }
  failures++;
  console.log(`✗ ${label}${detail ? ` — ${detail}` : ""}`);
}

/* selftest: the rules must fire on the reject shapes and stay silent on
   real values (the scene-overlap house pattern: prove the detector) */
{
  const fires = (s) =>
    PLACEHOLDERS.has(s.trim()) || (/→[^→]*[….]$/.test(s.trim()) && s.trim().includes("→")) || s.trim() === "";
  const rejects = ["?", "؟", "????", "…", "N/A", "192.168.1.20 → 10.0.0.5 → …", ""];
  const reals = ["192.168.1.10", "3C:5A:B4:9F:1E:02", "203.0.113.7", "3 · رفض كل الباقي",
    "… مهلة … لا حزمة #3", "g^a و g^b فقط", "only g^a and g^b", "TLS_AES_128_GCM_SHA256 …", "10.0.0.5 → 203.0.113.7"];
  ok("selftest: every reject shape fires", rejects.every((s) => fires(s)), rejects.filter((s) => !fires(s)).join(" | "));
  ok("selftest: every real value stays silent", reals.every((s) => !fires(s)), reals.filter((s) => fires(s)).join(" | "));
}

for (const c of CONCEPTS) {
  for (const rel of filesFor(c)) {
    let src;
    try { src = readFileSync(resolve(ROOT, rel), "utf8"); } catch { continue; }
    /* whole-file comment stripper: block comments and line comments become
       spaces, every newline inside them is kept — so line numbers in the
       report stay honest and no commented-out reject (or the D16 notes
       themselves, which quote the reject shapes) can ever fire */
    src = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
    const lines = src.split("\n");
    lines.forEach((line, i) => {
      const code = line.replace(/\/\/.*$/, "");
      const lits = [...code.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
      for (const raw of lits) {
        const s = raw.trim();
        if (s === "") continue; /* JSX shorthand attrs are not cells; R3 covers real blanks below via explicit value/text/label keys */
        const file_line = `${rel}:${i + 1}`;
        const isWhole = PLACEHOLDERS.has(s);
        const isTrail = s.includes("→") && /[….]\s*$/.test(s);
        if (!isWhole && !isTrail) continue;
        hits.push({ concept: c, at: file_line, value: raw, rule: isWhole ? "R1" : "R2" });
      }
      /* R3: blank cells — an explicit value/text/label bound to "" */
      for (const m of code.matchAll(/\b(value|text|label)\s*[:=]\s*""/g)) {
        hits.push({ concept: c, at: `${rel}:${i + 1}`, value: `${m[1]}=""`, rule: "R3" });
      }
    });
  }
}

const kept = hits.filter((h) => !ALLOW.some((a) => a.at === h.at && a.value === h.value));
for (const h of kept) console.log(`✗ ${h.rule} ${h.concept}: ${h.at} → "${h.value}"`);

ok(
  "every networking header/table value is a real value (no placeholder, no trailing ellipsis, no blank cell)",
  kept.length === 0,
  `${kept.length} placeholder site(s) across ${new Set(kept.map((h) => h.concept)).size} concept(s)`
);
ok(
  "the D16 allow-list stays empty (violations are fixed, never pinned)",
  ALLOW.length === 0,
  "remove the entry by fixing the value instead"
);

console.log(`net-truth: ${CONCEPTS.length} concepts · ${kept.length} violation(s) · allow-list ${ALLOW.length}`);
if (failures > 0) {
  console.log(`net-truth: ✗ ${failures} failure(s)`);
  process.exit(1);
}
console.log("net-truth: ✓ headers and tables show real field values");
