/*
 * FL63 w6d — the r3 DIGIT PROBE (ORDERS 00:40, step 1): in the 390 AR
 * dns ?step=2 page, dump for one stage row badge and for the panel
 * value: the text, the CODE POINTS ([...text].map(codePointAt)),
 * getComputedStyle().fontFamily / font-feature-settings /
 * font-variant-numeric, and the loaded document.fonts families —
 * to distinguish (a) a stale build serving Western code points from
 * (b) Arabic-Indic code points whose glyphs are substituted Western.
 * Output: docs/evidence/D/FL63/r3-digit-probe.txt (committed).
 *
 * Run: bun docs/evidence/D/FL63/probe-digits.mjs
 */
import { ensureStandaloneServer, launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const outPath = path.resolve(import.meta.dirname, "r3-digit-probe.txt");
const framePath = path.resolve(import.meta.dirname, "r2/dns-s2-390-ar.png");
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();

const probeNode = ` (el) => {
  const cp = (t) => [...t].map((c) => "U+" + c.codePointAt(0).toString(16).padStart(4, "0") + " '" + c + "'");
  const cs = getComputedStyle(el);
  return {
    text: el.textContent,
    codePoints: cp(el.textContent.trim()),
    fontFamily: cs.fontFamily,
    fontFeatureSettings: cs.fontFeatureSettings,
    fontVariantNumeric: cs.fontVariantNumeric,
    dir: cs.direction,
  };
}`;
const AR_URL = `${server.base}/ar/networking/dns?step=2`;
const EN_URL = `${server.base}/en/networking/dns?step=2`;

const lines = [];
lines.push("FL63 w6d — r3 DIGIT PROBE (ORDERS 00:40 step 1) — " + new Date().toISOString());
lines.push("url(ar): " + AR_URL);
lines.push("viewport: 390x844 @2x (the r2/r3 frame geometry), terms seeded, born-paused deep link");
lines.push("frame under review: docs/evidence/D/FL63/r2/dns-s2-390-ar.png md5 " + createHash("md5").update(fs.readFileSync(framePath)).digest("hex"));
lines.push("");

/* ---------- AR page ---------- */
await page.goto(AR_URL, { waitUntil: "load", timeout: 30000 });
await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
await page.waitForTimeout(6000);

const badges = await page.evaluate(`(() => {
  const dlg = document.querySelector('[role="dialog"]');
  return [...dlg.querySelectorAll("svg text")]
    .filter((t) => /^[\\u0660-\\u0669\\d]$/.test((t.textContent || "").trim()))
    .map((t) => t.textContent.trim());
})()`);
lines.push("AR stage: svg <text> nodes whose trimmed content is a single digit — count: " + badges.length + ", contents: " + JSON.stringify(badges));
for (let i = 0; i < badges.length; i++) {
  const r = await page.evaluate(`(() => {
    const probe = ${probeNode};
    const dlg = document.querySelector('[role="dialog"]');
    const el = [...dlg.querySelectorAll("svg text")]
      .filter((t) => /^[\\u0660-\\u0669\\d]$/.test((t.textContent || "").trim()))[${i}];
    return probe(el);
  })()`);
  lines.push(`AR stage row-badge[${i}]:`);
  for (const [k, v] of Object.entries(r)) lines.push(`  ${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`);
}

const panel = await page.evaluate(`(() => {
  const probe = ${probeNode};
  const cap = document.querySelector(".dw-scene-cap");
  if (!cap) return null;
  const el = [...cap.querySelectorAll("span, p")]
    .filter((e) => e.childElementCount === 0)
    .find((e) => (e.textContent || "").includes("←") || /[\\u0660-\\u0669]/.test(e.textContent || ""));
  return el ? probe(el) : null;
})()`);
lines.push("");
lines.push("AR panel value (.dw-scene-cap row carrying ← or Arabic-Indic digits):");
if (panel) for (const [k, v] of Object.entries(panel)) lines.push(`  ${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`);
else lines.push("  NOT FOUND");

const arFonts = await page.evaluate(`[...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family + " [" + f.style + "]")`);
lines.push("");
lines.push("AR document.fonts loaded families: " + JSON.stringify(arFonts));
lines.push("");

/* ---------- EN page (the contrast side of the boundary) ---------- */
await page.goto(EN_URL, { waitUntil: "load", timeout: 30000 });
await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
await page.waitForTimeout(6000);
const enPanel = await page.evaluate(`(() => {
  const probe = ${probeNode};
  const cap = document.querySelector(".dw-scene-cap");
  if (!cap) return null;
  const el = [...cap.querySelectorAll("span, p")]
    .filter((e) => e.childElementCount === 0)
    .find((e) => (e.textContent || "").includes("→"));
  return el ? probe(el) : null;
})()`);
lines.push("EN panel value (contrast — must stay Western 0x0030..):");
if (enPanel) for (const [k, v] of Object.entries(enPanel)) lines.push(`  ${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`);
else lines.push("  NOT FOUND");

await ctx.close();
await browser.close();
await server.stop();

fs.writeFileSync(outPath, lines.join("\n") + "\n");
console.log(lines.join("\n"));
console.log("\nwrote", outPath);
