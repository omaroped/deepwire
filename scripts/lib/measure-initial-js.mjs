// S129 — shared initial-route JS measurement (the ONE definition).
// Consumed by scripts/measure-initial-js.mjs (CLI) and
// scripts/bundle-delta.mjs (delta engine) — a third copy is forbidden.
import { gzipSync } from "node:zlib";

export const WARN_KB = 190; // S129: warn at 190 KB
export const FAIL_KB = 200; // S129: fail at 200 KB (the old hard budget)

export async function measureInitialJS(base = "http://localhost:3100") {
  const html = await (await fetch(`${base}/`)).text();

  // Collect script srcs from the HTML (link preloads + script tags)
  const srcs = new Set();
  for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) srcs.add(m[1]);
  for (const m of html.matchAll(/<link[^>]+rel="preload"[^>]+as="script"[^>]+href="([^"]+)"/g)) srcs.add(m[1]);
  for (const m of html.matchAll(/<link[^>]+href="([^"]+)"[^>]+rel="preload"[^>]+as="script"/g)) srcs.add(m[1]);

  // Detect noModule polyfill scripts (excluded from modern-browser cost).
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
    const res = await fetch(`${base}${src}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const gz = gzipSync(buf).length;
    total += gz;
    rows.push([gz, src]);
  }
  rows.sort((a, b) => b[0] - a[0]);
  return { totalBytes: total, kb: total / 1024, chunks: rows.length, polyfills: nomodule.size, top: rows.slice(0, 8) };
}

/* S129 — the exact comment format the plan mandates:
   "187.9 KB (+3.2 KB ⚠️)" — the delta is the information, the
   absolute number is context. */
export function formatLine(kb, baselineKb) {
  const cur = kb.toFixed(1);
  if (baselineKb == null) return `${cur} KB (no baseline yet)`;
  const delta = kb - baselineKb;
  const sign = delta >= 0 ? "+" : "−";
  const mark = delta > 0 ? " ⚠️" : delta < 0 ? " ✓" : "";
  return `${cur} KB (${sign}${Math.abs(delta).toFixed(1)} KB${mark})`;
}

/* S129 — verdict thresholds. Returns { verdict, exit, mark }:
   fail  > 200 KB → exit 1 (the build does not ship)
   warn  > 190 KB → exit 0 (visible ⚠, budget conversation owed)
   pass  ≤ 190 KB → exit 0 */
export function verdict(kb) {
  if (kb > FAIL_KB) return { verdict: "fail", exit: 1, mark: "✗" };
  if (kb > WARN_KB) return { verdict: "warn", exit: 0, mark: "⚠️" };
  return { verdict: "pass", exit: 0, mark: "✓" };
}
