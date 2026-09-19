// Dissect initial-route JS: script tags (hydration-critical) vs preload-only links
import { gzipSync } from "node:zlib";

const BASE = "http://localhost:3100";
const html = await (await fetch(`${BASE}/`)).text();

const scriptTags = new Set();
for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) scriptTags.add(m[1]);
const preloadOnly = new Set();
for (const m of html.matchAll(/<link[^>]+rel="preload"[^>]+as="script"[^>]+href="([^"]+)"/g)) preloadOnly.add(m[1]);
for (const m of html.matchAll(/<link[^>]+href="([^"]+)"[^>]+rel="preload"[^>]+as="script"/g)) preloadOnly.add(m[1]);
for (const s of scriptTags) preloadOnly.delete(s);

async function gz(url) {
  const buf = Buffer.from(await (await fetch(`${BASE}${url}`)).arrayBuffer());
  return gzipSync(buf).length;
}

let tagTotal = 0;
const tagRows = [];
for (const s of scriptTags) { const g = await gz(s); tagTotal += g; tagRows.push([g, s]); }
tagRows.sort((a, b) => b[0] - a[0]);

let preTotal = 0;
const preRows = [];
for (const s of preloadOnly) { const g = await gz(s); preTotal += g; preRows.push([g, s]); }
preRows.sort((a, b) => b[0] - a[0]);

console.log(`<script> tags (hydration-critical): ${(tagTotal / 1024).toFixed(1)} KB gz / ${scriptTags.size} files`);
for (const [g, s] of tagRows.slice(0, 6)) console.log(`   ${(g / 1024).toFixed(1).padStart(6)} KB  ${s.replace(/.*\/chunks\//, "")}`);
console.log(`preload-only links (lazy/prefetch hints): ${(preTotal / 1024).toFixed(1)} KB gz / ${preloadOnly.size} files`);
for (const [g, s] of preRows.slice(0, 6)) console.log(`   ${(g / 1024).toFixed(1).padStart(6)} KB  ${s.replace(/.*\/chunks\//, "")}`);

// Probe big chunks for library markers
console.log("\n--- marker probe (top 3 script-tag chunks) ---");
for (const [g, s] of tagRows.slice(0, 3)) {
  const body = await (await fetch(`${BASE}${s}`)).text();
  const markers = {
    "framer-motion": /framer|motion\.dom|AnimatePresence/.test(body),
    "react-dom": /react-dom|ReactSuspense|onRecoverableError/.test(body),
    "radix": /radix|DropdownMenu|Popover/.test(body),
    "lucide": /lucide/.test(body),
    "scene-registry": /SceneLabels|_SCENE\b|AmbientLoop/.test(body),
    "pyodide": /pyodide/i.test(body),
    "monaco": /monaco/i.test(body),
    "zustand": /zustand/.test(body),
    "content-model": /keyTerms|lessonPlan|studentBrief/.test(body),
  };
  const hits = Object.entries(markers).filter(([, v]) => v).map(([k]) => k);
  console.log(`${s.replace(/.*\/chunks\//, "")} (${(g / 1024).toFixed(1)}KB gz): ${hits.join(", ") || "framework/core"}`);
}
