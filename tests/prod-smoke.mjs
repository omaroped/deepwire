/**
 * M85 — production smoke test (against :3100 standalone build)
 * Exercises the lazy boundaries the bundle surgery created:
 * landing → concept overlay (lazy chunk) → loop mode → palette →
 * glossary → lab surface. Fails on any page error or hydration
 * mismatch, and on any surface failing to appear.
 */
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
let failures = 0;
const fail = (m) => { failures++; console.error("  ✗ " + m); };
const ok = (m) => console.log("  ✓ " + m);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const pageErrors = [];
page.on("pageerror", (e) => pageErrors.push(String(e)));
const consoleErrors = [];
page.on("console", (msg) => { if (msg.type() === "error") consoleErrors.push(msg.text()); });

/* 1 — landing */
await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const heroH1 = await page.locator("h1").first().textContent();
if (!heroH1 || heroH1.length < 4) fail("hero h1 missing");
else ok("landing renders (h1: " + heroH1.slice(0, 30) + "…)");

const cardCount = await page.locator("article .dw-card-btn").count();
if (cardCount < 10) fail("journey cards missing (" + cardCount + ")");
else ok("journey renders " + cardCount + " concept cards");

const loops = await page.locator("svg").count();
if (loops < 5) fail("ambient loops not mounted (" + loops + " svgs)");
else ok("ambient loop previews mounted (" + loops + " svgs)");

/* horizontal scroll check (M93 early probe) */
const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
if (scrollW > 1280) fail("horizontal scroll on landing: " + scrollW + "px");
else ok("no horizontal scroll at 1280px");

/* 2 — concept overlay via click (lazy chunk path) */
await page.locator("article .dw-card-btn").first().click();
await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 15000 });
await page.waitForTimeout(2500); /* chunk fetch + mount + first paint */
const overlayTitle = await page.locator('[role="dialog"] h1').first().textContent();
if (!overlayTitle) fail("overlay h1 missing after click");
else ok("concept overlay opens via lazy chunk (title: " + overlayTitle.slice(0, 24) + "…)");

const stageSvgs = await page.locator('[role="dialog"] svg').count();
if (stageSvgs < 3) fail("overlay scene SVGs missing (" + stageSvgs + ")");
else ok("guided scene renders (" + stageSvgs + " svgs)");

/* player controls present */
const playBtn = await page.locator('[role="dialog"] button[aria-label*=" "], [role="dialog"] button').count();
if (playBtn < 5) fail("player controls missing");
else ok("player controls present (" + playBtn + " buttons)");

/* deep-dive below */
await page.evaluate(() => {
  const dlg = document.querySelector('[role="dialog"]');
  if (dlg) dlg.scrollTop = 2000;
});
await page.waitForTimeout(600);
const deepDiveText = await page.locator('[role="dialog"]').textContent();
if (deepDiveText.length < 400) fail("deep-dive content missing");
else ok("deep-dive + quiz content present");

/* 3 — deep link (query) */
await page.goto(BASE + "/?c=tls&mode=guided", { waitUntil: "networkidle" });
await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 15000 });
await page.waitForTimeout(2000);
const tlsTitle = await page.locator('[role="dialog"] h1').first().textContent();
if (!tlsTitle) fail("deep-link overlay failed");
else ok("deep-link ?c=tls opens (title: " + tlsTitle.slice(0, 20) + "…)");

/* 4 — palette (⌘K lazy chunk) */
/* Regression (first ⌘K lost after an overlay closes): closing the
   overlay navigates back to the landing, which re-mounts behind a
   Suspense boundary. Press ONCE as soon as the overlay is gone — often
   while the landing is still suspended — and never press again: a
   retry would hide a dropped press. The palette must open from that
   single press. */
await page.keyboard.press("Escape");
await page.waitForSelector('[role="dialog"][aria-modal="true"]', { state: "detached", timeout: 10000 });
const landingMounted = (await page.locator("main h1").count()) > 0;
await page.keyboard.press("Control+k");
const cmdInput = await page
  .waitForSelector("[cmdk-input]", { timeout: 8000 })
  .then(() => 1)
  .catch(() => 0);
console.log("    (single ⌘K press; landing " + (landingMounted ? "already mounted" : "still re-mounting") + " at the press)");
if (cmdInput < 1) fail("command palette did not open (single ⌘K after the overlay closed)");
else {
  ok("⌘K palette opens (lazy chunk)");
  await page.keyboard.type("tls");
  await page.waitForTimeout(500);
  const opts = await page.locator('[cmdk-item], [role="option"]').count();
  if (opts < 1) fail("palette search returned no results for 'tls'");
  else ok("palette live search works (" + opts + " results)");
}
await page.keyboard.press("Escape");
await page.waitForTimeout(400);

/* 5 — lab surface (full lazy stack: shell + registry + workbench) */
await page.goto(BASE + "/?lab=network", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const labSvg = await page.locator("svg").count();
const labText = await page.evaluate(() => document.body.innerText);
if (labSvg < 5 || labText.length < 200) fail("network lab did not mount (svgs: " + labSvg + ")");
else ok("network lab mounts via lazy stack (" + labSvg + " svgs)");

/* 6 — theme + language toggles (shell interactivity) */
await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const themeBefore = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
/* Q1.1 moved PauseButton ahead of the theme toggle in the header row, so
   the FIRST aria-pressed button is pause, not theme — target the theme
   toggle by its Sun/Moon lucide glyph instead (language-independent). */
const themeBtn = page.locator('button[aria-pressed]:has(svg[class*="lucide-sun"], svg[class*="lucide-moon"])').first();
if ((await themeBtn.count()) === 0) fail("theme toggle button not found in header");
else {
  await themeBtn.click();
  await page.waitForTimeout(500);
  const themeAfter = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  if (themeBefore === themeAfter) fail("theme toggle dead (" + themeBefore + ")");
  else ok("Paper/Terminal toggle works (" + themeBefore + " → " + themeAfter + ")");
}

/* hydration mismatch surface: React 19 logs warnings to console.error */
const hydration = consoleErrors.filter((e) => /hydrat|did not match/i.test(e));
if (hydration.length) fail("HYDRATION MISMATCH: " + hydration[0].slice(0, 120));
else ok("no hydration mismatch errors");

if (pageErrors.length) fail("page errors: " + pageErrors[0].slice(0, 120));
else ok("zero page errors");

/* real console errors (not hydration) — report but allow none fatal */
const fatal = consoleErrors.filter((e) => !/favicon|Download the React DevTools/i.test(e));
if (fatal.length) console.error("  ⚠ console errors (" + fatal.length + "): " + fatal[0].slice(0, 140));
else ok("zero console errors");

await browser.close();
console.log(failures === 0 ? "\nPROD SMOKE: ALL PASS" : "\nPROD SMOKE: " + failures + " FAILURES");
process.exit(failures ? 1 : 0);
