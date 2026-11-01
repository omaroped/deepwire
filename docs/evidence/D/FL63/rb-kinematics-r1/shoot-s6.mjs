/* FL63 w5c — the s6 DOF-readout frames (AR+EN 390), through the stage's
   OWN fullscreen focus affordance («ملء الشاشة», one tap): the portrait
   stage column hard-clips the 390×680 composition (the DOF readout row
   sits below the clip — the w6d py-dicts r2 disclosure, same class);
   focusing letterboxes the whole step so the readout is in the pixels.
   Also writes the plain (unfocused) shot for the disclosure record. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const OUT = process.env.OUT ?? ".";
const TAG = process.env.TAG ?? "after";
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const md5 = [];
const b = await chromium.launch();
for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=6`, { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 15000 });
  await p.waitForTimeout(2500);
  /* the plain shot — the readout clipped, kept for the disclosure */
  await p.screenshot({ path: `${OUT}/rb-kinematics-s6-${TAG}-${loc}-390-plain.png` });
  const focusAria = loc === "ar" ? "ملء الشاشة" : "Fullscreen";
  await p.locator(`[aria-label="${focusAria}"]`).first().click();
  await p.waitForTimeout(4500);
  const hasArrow = await p.evaluate(() => document.body.innerText.includes("3 → 6") || document.body.innerText.includes("3 ← 6"));
  await p.screenshot({ path: `${OUT}/rb-kinematics-s6-${TAG}-${loc}-390.png` });
  const buf = (await import("node:fs")).readFileSync(`${OUT}/rb-kinematics-s6-${TAG}-${loc}-390.png`);
  md5.push(`${createHash("md5").update(buf).digest("hex")}  rb-kinematics-s6-${TAG}-${loc}-390.png`);
  console.log(`${loc}: focused shot; readout string in body: ${hasArrow}`);
  await ctx.close();
}
await b.close();
writeFileSync(`${OUT}/MD5SUMS-${TAG}.txt`, md5.join("\n") + "\n");
console.log("md5 lines:", md5.length);
