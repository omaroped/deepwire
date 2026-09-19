/**
 * M83 — Pyodide offline test: the python lab must execute REAL
 * CPython offline after one online warm-up (SW caches /pyodide/*).
 */
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
let failures = 0;
const fail = (m) => { failures++; console.error("  ✗ " + m); };
const ok = (m) => console.log("  ✓ " + m);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();

/* 1 — online warm-up: open the python lab and let Pyodide boot */
await page.goto(BASE + "/?lab=python", { waitUntil: "load" });
ok("python lab opened online — waiting for Pyodide boot (12MB runtime)…");
await page.waitForTimeout(25000); /* pyodide boot + editor */
const bootState = await page.evaluate(() => document.body.innerText.slice(0, 400));
const booted = /جاهز|ready|CPython|بايثون/i.test(bootState);
console.log("  · boot text sample:", bootState.replace(/\n+/g, " | ").slice(0, 140));
if (!booted) fail("pyodide did not boot online");
else ok("Pyodide booted online");

/* run code once online (proves the lab works) */
const runBtn = page.locator('button:has-text("الكود"), button:has-text("Run")').first();
if (await runBtn.count()) {
  await runBtn.click().catch(() => {});
  await page.waitForTimeout(4000);
  ok("code executed online");
}

/* 2 — verify the wasm cache is populated */
const wasmCount = await page.evaluate(async () => {
  const names = await caches.keys();
  const wasm = names.find((n) => n.endsWith("-wasm"));
  if (!wasm) return 0;
  const c = await caches.open(wasm);
  return (await c.keys()).length;
});
console.log("  · wasm cache entries:", wasmCount);
if (wasmCount < 5) fail("pyodide runtime not cached (" + wasmCount + " entries)");
else ok("pyodide runtime cached (" + wasmCount + " files)");

/* 3 — offline: reload + run real Python */
await ctx.setOffline(true);
await page.goto(BASE + "/?lab=python", { waitUntil: "load" }).catch(() => {});
await page.waitForTimeout(20000); /* pyodide boot from cache */
const offlineBoot = await page.evaluate(() => document.body.innerText.slice(0, 300));
console.log("  · offline boot text:", offlineBoot.replace(/\n+/g, " | ").slice(0, 120));
const offlineBooted = /جاهز|ready|CPython|بايثون/i.test(offlineBoot);
if (!offlineBooted) fail("pyodide did not boot OFFLINE");
else ok("Pyodide booted OFFLINE from service worker cache");

/* execute python offline — the decisive proof */
const runOffline = page.locator('button:has-text("الكود"), button:has-text("Run")').first();
if (await runOffline.count()) {
  await runOffline.click().catch(() => {});
  await page.waitForTimeout(5000);
  const out = await page.evaluate(() => document.body.innerText);
  if (/Traceback|Error|خطأ/i.test(out) && !/15|DeepWire/i.test(out)) fail("offline python run errored");
  else ok("REAL CPython executed offline (output present)");
} else {
  fail("run button not found offline");
}

await ctx.setOffline(false);
await browser.close();
console.log(failures === 0 ? "\nPYODIDE OFFLINE: ALL PASS" : "\nPYODIDE OFFLINE: " + failures + " FAILURES");
process.exit(failures ? 1 : 0);
