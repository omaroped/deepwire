#!/usr/bin/env node
/**
 * Wave R-B1 / UNIT R4 — client heap-growth-over-navigations proof.
 *
 * Boots nothing itself: expects the standalone server on RB1_BASE (default
 * http://localhost:3100) to already be running (R-B1 protocol boots it in the
 * same shell session — background processes do not survive between tool calls).
 *
 * Method:
 *   1. open /ar, wait load + 2s, CDP Performance.getMetrics -> JSHeapUsedSize (sample 1)
 *   2. collect 20 distinct internal hrefs:
 *      a) anchors a[href^="/ar"] on the homepage (spec path — currently 0 on this app:
 *         the home journey graph navigates programmatically, no <a> elements),
 *      b) fallback: real prerendered routes derived from .next/server/app/**\/*.html,
 *      cycle the list if fewer than 20 distinct
 *   3. navigate each (waitUntil load) + 1s dwell; sample every 5 navigations
 *   4. after nav 20: 3s settle, best-effort window.gc(), final sample
 *   5. verdict: final < 2 x heap-at-sample-3 (first reading once 3 samples exist)
 *
 * Exit 0 = PASS, 1 = FAIL (runaway growth), 2 = harness error.
 */
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';
import path from 'node:path';

const BASE = process.env.RB1_BASE || 'http://localhost:3100';
const ROOT = process.env.RB1_ROOT || process.cwd();
const NAVS = parseInt(process.env.RB1_NAVS || '20', 10);
const SAMPLE_EVERY = parseInt(process.env.RB1_SAMPLE_EVERY || '5', 10);
const GC_EACH = !!process.env.RB1_GC_EACH; // force GC before every sample (retainer run)
const ALLOC_SAMPLE = !!process.env.RB1_ALLOC_SAMPLE; // HeapProfiler sampling (retainer suspects)

/** Derive real prerendered routes from the standalone build output. */
function routesFromBuild() {
  const appDir = path.join(ROOT, '.next', 'server', 'app');
  const out = [];
  const walk = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith('.html')) {
        const rel = path.relative(appDir, full).slice(0, -'.html'.length);
        if (rel.split('/').some((seg) => seg.startsWith('_') || seg.startsWith('['))) continue;
        out.push('/' + rel.split(path.sep).join('/'));
      }
    }
  };
  walk(appDir);
  return out;
}

/** Spread a sorted route list across the whole surface deterministically. */
function spreadRoutes(routes, want) {
  const sorted = [...new Set(routes)].sort();
  const picked = [];
  const step = Math.max(1, Math.floor(sorted.length / want));
  for (let i = 0; i < sorted.length && picked.length < want; i += step) picked.push(sorted[i]);
  for (const must of ['/en', '/ar/offline']) {
    if (picked.length < want && sorted.includes(must) && !picked.includes(must)) picked.push(must);
  }
  return picked.slice(0, want);
}

const mb = (bytes) => bytes / (1024 * 1024);
const r1 = (x) => Math.round(x * 10) / 10;

function hr() {
  console.log('+--------------------------------------+');
}

async function sampleHeap(cdp, label) {
  const { metrics } = await cdp.send('Performance.getMetrics');
  const heap = metrics.find((m) => m.name === 'JSHeapUsedSize').value; // bytes
  const nodes = metrics.find((m) => m.name === 'Nodes')?.value;
  const jsEvent = metrics.find((m) => m.name === 'JSEventListeners')?.value;
  return { label, bytes: heap, mbv: mb(heap), nodes, listeners: jsEvent };
}

/** Best-effort forced GC: window.gc() first, then CDP HeapProfiler.collectGarbage. */
async function forceGc(page, cdp) {
  try {
    const viaPage = await page.evaluate(() => {
      if (typeof window.gc === 'function') {
        window.gc();
        return true;
      }
      return false;
    });
    if (viaPage) return 'window.gc()';
  } catch {
    /* fall through */
  }
  try {
    await cdp.send('HeapProfiler.collectGarbage');
    return 'CDP HeapProfiler.collectGarbage';
  } catch {
    return null;
  }
}

const samples = [];
const navErrors = [];

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const client = await page.context().newCDPSession(page);
  await client.send('Performance.enable');

  // --- initial load ---
  await page.goto(`${BASE}/ar`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2000);
  samples.push(await sampleHeap(client, 'initial (load + 2s)'));
  console.log(`base=${BASE} node=${process.version} navs=${NAVS} sampleEvery=${SAMPLE_EVERY} gcEach=${GC_EACH} allocSample=${ALLOC_SAMPLE}`);
  console.log(`initial heap: ${r1(samples[0].mbv)} MB (nodes=${samples[0].nodes})`);

  if (ALLOC_SAMPLE) {
    await client.send('HeapProfiler.enable');
    await client.send('HeapProfiler.startSampling', { samplingInterval: 65536 });
  }

  // --- collect 20 distinct internal hrefs ---
  let hrefs = await page.$$eval('a[href^="/ar"]', (as) =>
    Array.from(
      new Set(
        as
          .map((a) => a.getAttribute('href'))
          .filter((h) => h && h !== '#' && !h.endsWith('#')),
      ),
    ),
  );
  let source = 'homepage anchors a[href^="/ar"]';
  if (hrefs.length === 0) {
    // This app's homepage navigates programmatically (label-free journey graph,
    // zero <a> elements) — fall back to real prerendered routes from the build.
    hrefs = spreadRoutes(routesFromBuild(), NAVS);
    source = 'prerendered routes from .next/server/app (build output)';
  }
  console.log(`distinct internal hrefs found on /ar: ${hrefs.length} (source: ${source})`);
  if (hrefs.length === 0) throw new Error('no internal /ar anchors found');

  const queue = [];
  for (let i = 0; queue.length < NAVS; i = (i + 1) % hrefs.length) {
    queue.push(hrefs[i]);
  }

  // --- 20 navigations ---
  for (let i = 0; i < NAVS; i++) {
    const href = queue[i];
    const url = new URL(href, BASE).toString();
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 30000 });
      await page.waitForTimeout(1000);
      console.log(`nav ${String(i + 1).padStart(2)} -> ${href}  ok`);
    } catch (e) {
      navErrors.push({ href, msg: String(e).slice(0, 120) });
      console.log(`nav ${String(i + 1).padStart(2)} -> ${href}  ERROR ${String(e).slice(0, 80)}`);
    }
    if ((i + 1) % SAMPLE_EVERY === 0) {
      let gcMode = null;
      if (GC_EACH) gcMode = await forceGc(page, client);
      samples.push(await sampleHeap(client, `after nav ${i + 1}${gcMode ? ' [gc]' : ''}`));
    }
  }

  // --- settle + best-effort GC + final sample ---
  await page.waitForTimeout(3000);
  const gcMode = await forceGc(page, client);
  samples.push(await sampleHeap(client, `final (3s settle, gc: ${gcMode ?? 'unavailable'})`));

  if (ALLOC_SAMPLE) {
    const { profile } = await client.send('HeapProfiler.stopSampling');
    const agg = new Map();
    const walk = (node) => {
      const cf = node.callFrame || {};
      const fn = cf.functionName || '(anonymous)';
      const file = (cf.url || '(no url)').replace(/^.*\//, '');
      const key = `${fn} @ ${file}:${cf.lineNumber ?? '?'}:${cf.columnNumber ?? '?'}`;
      agg.set(key, (agg.get(key) || 0) + (node.selfSize || 0));
      for (const c of node.children || []) walk(c);
    };
    walk(profile.head);
    const top = [...agg.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
    console.log('\nTOP ALLOCATION SITES (self-size, sampled @64KB, during 10 navs, incl. garbage):');
    for (const [key, bytes] of top) console.log(`  ${r1(mb(bytes)).toFixed(1).padStart(8)} MB  ${key}`);
  }
} catch (e) {
  console.error('HARNESS ERROR:', e);
  process.exit(2);
} finally {
  await browser.close();
}

// --- report ---
hr();
console.log(` nav#        heap (MB)     nodes   listeners`);
hr();
for (const s of samples) {
  console.log(
    ` ${s.label.padEnd(38)} ${r1(s.mbv).toFixed(1).padStart(8)}   ${String(s.nodes).padStart(7)}   ${String(s.listeners).padStart(7)}`,
  );
}
if (navErrors.length) {
  console.log(`nav errors: ${navErrors.length} (see log above)`);
}
hr();

const initial = samples[0];
const baseline = samples[2]; // sample #3 = first reading once 3 samples exist
const final = samples[samples.length - 1];
const ratioVsBaseline = final.bytes / baseline.bytes;
const ratioVsInitial = final.bytes / initial.bytes;

console.log(`baseline (sample 3) = ${r1(baseline.mbv)} MB | final = ${r1(final.mbv)} MB | final/baseline = ${ratioVsBaseline.toFixed(2)}x | final/initial = ${ratioVsInitial.toFixed(2)}x`);
const pass = final.bytes < 2 * baseline.bytes;
console.log(
  pass
    ? `VERDICT: PASS — final heap ${r1(final.mbv)} MB < 2 x baseline ${r1(baseline.mbv)} MB (no runaway growth over ${NAVS} navigations)`
    : `VERDICT: FAIL — final heap ${r1(final.mbv)} MB >= 2 x baseline ${r1(baseline.mbv)} MB (runaway growth over ${NAVS} navigations)`,
);
process.exit(pass ? 0 : 1);
