// Measure true initial-route JS (gzipped) for the landing page on :3100
// Only counts scripts a modern browser would fetch (skips noModule polyfills).
import { gzipSync } from "node:zlib";

const BASE = "http://localhost:3100";
const html = await (await fetch(`${BASE}/`)).text();

// Collect script srcs from the HTML (link preloads + script tags)
const srcs = new Set();
for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) srcs.add(m[1]);
for (const m of html.matchAll(/<link[^>]+rel="preload"[^>]+as="script"[^>]+href="([^"]+)"/g)) srcs.add(m[1]);
for (const m of html.matchAll(/<link[^>]+href="([^"]+)"[^>]+rel="preload"[^>]+as="script"/g)) srcs.add(m[1]);

// Detect noModule polyfill scripts (excluded from modern-browser cost).
// Attribute is camelCase `noModule` and may appear anywhere in the tag.
const nomodule = new Set();
for (const m of html.matchAll(/<script\b([^>]*)>/g)) {
  if (/\bnoModule\b/i.test(m[1])) {
    const src = m[1].match(/src="([^"]+)"/);
    if (src) nomodule.add(src[1]);
  }
}

let total = 0;
const rows = [];
for (const src of srcs) {
  if (nomodule.has(src)) continue;
  const res = await fetch(`${BASE}${src}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const gz = gzipSync(buf).length;
  total += gz;
  rows.push([gz, src]);
}
rows.sort((a, b) => b[0] - a[0]);
console.log(`Initial-route JS (modern browser): ${(total / 1024).toFixed(1)} KB gz across ${rows.length} chunks`);
console.log(`Polyfill chunks excluded (noModule): ${nomodule.size}`);
for (const [gz, src] of rows.slice(0, 8)) console.log(`  ${(gz / 1024).toFixed(1).padStart(7)} KB  ${src.replace(/.*\/_next\//, "_next/")}`);
const BUDGET = 200 * 1024;
console.log(total < BUDGET ? `PASS — under 200KB budget (headroom: ${((BUDGET - total) / 1024).toFixed(1)} KB)` : `FAIL — over budget by ${((total - BUDGET) / 1024).toFixed(1)} KB`);
