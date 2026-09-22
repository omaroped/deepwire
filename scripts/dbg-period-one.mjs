#!/usr/bin/env node
/* debug: run gate-period logic on ONE file, print every resolved dur + LCM */
import fs from "node:fs";

const f = process.argv[2];
const text = fs.readFileSync(f, "utf8");
const DURdecl = text.match(/const DUR = ([\d.]+)/);
const DUR = DURdecl ? Number(DURdecl[1]) : null;
console.log("DUR =", DUR);

const TAG_RE = /<(animate|animateTransform|animateMotion|set)\b([\s\S]*?)\/?>/g;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function frac(seconds) {
  const num = Number(seconds);
  if (!Number.isFinite(num) || num <= 0) return null;
  let den = 1;
  let n = num;
  while (Math.abs(n - Math.round(n)) > 1e-9 && den < 10000) { n *= 10; den *= 10; }
  const g = gcd(Math.round(n), den);
  return [Math.round(n) / g, den / g];
}
function lcmPair([a1, b1], [a2, b2]) {
  const numL = (a1 * a2) / gcd(a1, a2);
  const denG = gcd(b1, b2);
  return [numL, denG];
}
function durOf(tag, DUR) {
  let m = tag.match(/dur\s*=\s*"([\d.]+)s?"/);
  if (m) return m[1];
  m = tag.match(/dur\s*=\s*\{\s*([\d.]+)\s*\}/);
  if (m) return m[1];
  if (DUR == null) return null;
  m = tag.match(/dur\s*=\s*\{\s*DUR\s*\}/);
  if (m) return String(DUR);
  m = tag.match(/dur\s*=\s*\{\s*`\$\{DUR\}s?`\s*\}/);
  if (m) return String(DUR);
  return null;
}

const durs = [];
let m; const re = new RegExp(TAG_RE.source, "g");
let unresolved = 0;
while ((m = re.exec(text))) {
  const dur = durOf(m[0], DUR);
  if (!dur) { unresolved++; continue; }
  const fd = frac(dur);
  durs.push(fd);
  console.log("tag dur:", dur, "→", fd.join("/"));
}
console.log("unresolved (expression) durs:", unresolved);
if (durs.length) {
  const actual = durs.reduce((acc, d) => lcmPair(acc, d));
  console.log("LCM =", actual.join("/"), "=", actual[0] / actual[1]);
}
