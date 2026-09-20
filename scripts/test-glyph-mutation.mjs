/* S102 mutation proof: renderer change must be caught by the glyph-ruler.
   Measures gr-body-arabic with DEFAULT Chromium flags (mutation: the pinned
   text-stack flags removed) and compares against the committed expectation. */
import { chromium } from "playwright";
import crypto from "node:crypto";
import fs from "node:fs";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1100, height: 800 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto("http://localhost:3100/glyph-ruler", { waitUntil: "domcontentloaded" });
await page.waitForFunction("window.__GLYPH_RULER_READY === true");
await page.evaluate(async () => { await document.fonts.ready; });
const el = page.locator("[data-gr-block=gr-body-arabic]");
const buf = await el.screenshot({ type: "png" });
const h = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16);
const expected = JSON.parse(fs.readFileSync("tests/visual/glyph-ruler.expected.json", "utf8")).hashes["gr-body-arabic"];
console.log("unpinned-flags hash:", h, "· expected:", expected);
console.log(h !== expected
  ? "MUTATION CAUGHT — the glyph-ruler bites on renderer change"
  : "no change detected (flags pixel-neutral here — escalation: DPR mutation next)");
await browser.close();
process.exit(h !== expected ? 0 : 1);
