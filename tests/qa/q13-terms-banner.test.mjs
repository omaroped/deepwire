/*
 * Q1.3 — Terms banner: single-language, compact, FABs hidden while shown.
 * Done-when: AR/EN × 390/1440 screenshots show controls fully visible;
 * notice is single-language; FABs return after acceptance.
 * Run: node tests/qa/q13-terms-banner.test.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.3");
mkdirSync(EVIDENCE, { recursive: true });

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();

async function freshPage(viewport, lang) {
  const ctx = await browser.newContext({ viewport });
  const p = await ctx.newPage();
  if (lang) {
    await p.addInitScript((l) => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
    }, lang);
  }
  return p;
}

/* AR 390 — banner visible, single-language, FAB hidden */
const ar = await freshPage({ width: 390, height: 844 }, null);
await ar.goto(BASE + "/", { waitUntil: "networkidle" });
const banner = ar.locator('[role="region"][aria-label="إشعار الشروط"]');
await banner.waitFor({ state: "visible", timeout: 5000 });
const arNotice = (await banner.locator("span").textContent())?.trim() ?? "";
check("AR notice is Arabic-only", /[\u0600-\u06FF]/.test(arNotice) && !/[A-Za-z]{3,}/.test(arNotice), arNotice);
const fabHidden = await ar.locator("[data-feedback-fab]").isHidden();
check("feedback FAB hidden while banner shows", fabHidden);
await ar.screenshot({ path: resolve(EVIDENCE, "terms-ar-390.png") });

/* after accept: banner gone, FAB back */
await banner.locator("button").click();
await ar.waitForTimeout(400);
check("banner dismissed after accept", await banner.isHidden().catch(() => true));
check("feedback FAB returns after accept", await ar.locator("[data-feedback-fab]").isVisible());
await ar.screenshot({ path: resolve(EVIDENCE, "accepted-ar-390.png") });
await ar.context().close();

/* EN 390 — English-only notice */
const en = await freshPage({ width: 390, height: 844 }, "en");
await en.goto(BASE + "/", { waitUntil: "networkidle" });
const enBanner = en.locator('[role="region"][aria-label="terms notice"]');
await enBanner.waitFor({ state: "visible", timeout: 5000 });
const enNotice = (await enBanner.locator("span").textContent())?.trim() ?? "";
check("EN notice is Latin-only", /[A-Za-z]{3,}/.test(enNotice) && !/[\u0600-\u06FF]/.test(enNotice), enNotice);
await en.screenshot({ path: resolve(EVIDENCE, "terms-en-390.png") });
await en.context().close();

/* EN 1440 + AR 1440 — controls fully visible beside the notice */
const enD = await freshPage({ width: 1440, height: 900 }, "en");
await enD.goto(BASE + "/", { waitUntil: "networkidle" });
await enD.screenshot({ path: resolve(EVIDENCE, "terms-en-1440.png") });
await enD.context().close();
const arD = await freshPage({ width: 1440, height: 900 }, null);
await arD.goto(BASE + "/", { waitUntil: "networkidle" });
await arD.screenshot({ path: resolve(EVIDENCE, "terms-ar-1440.png") });
await arD.context().close();

await browser.close();
console.log(failures === 0 ? "\nALL Q1.3 CHECKS GREEN" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
