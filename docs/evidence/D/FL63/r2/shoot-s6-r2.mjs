/* FL63 w5c r2 — the s6 DOF-readout frames AFTER the one-digit-system fix
   (Director 04:40: 7e14d8a9 PARTIAL — the AR card mixed «٦» with Western
   "6 ← 3"). Same harness as r1 (stage's OWN fullscreen affordance, the
   portrait column clips below the third pair; plain shots kept). Adds the
   00:40 ORDERS digit-probe protocol: code points + font of the AR readout
   and counter as drawn, so the Arabic-Indic claim is checkable in the DOM
   (r2-digit-probe.txt). BEFORE record = r1/after (Western readout). */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const OUT = process.env.OUT ?? ".";
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const cps = (s) => [...s].map((c) => "U+" + c.codePointAt(0).toString(16).padStart(4, "0")).join(" ");
const md5 = [];
const probe = [];
const b = await chromium.launch();
for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=6`, { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 15000 });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${OUT}/rb-kinematics-s6-after-${loc}-390-plain.png` });
  const focusAria = loc === "ar" ? "ملء الشاشة" : "Fullscreen";
  await p.locator(`[aria-label="${focusAria}"]`).first().click();
  await p.waitForTimeout(4500);
  /* digit probe: every SVG text that carries a digit or the ←/→ glyph near the DOF panel */
  const info = await p.evaluate(() => {
    const out = [];
    for (const t of document.querySelectorAll("svg text")) {
      const s = (t.textContent || "").trim();
      if (!s || !/[0-9\u0660-\u0669\u2190\u2192]/.test(s)) continue;
      const cs = getComputedStyle(t);
      out.push({ text: s, ff: cs.fontFamily, fvs: cs.fontFeatureSettings, fvn: cs.fontVariantNumeric });
    }
    return out;
  });
  for (const r of info) probe.push(`${loc}: text=${JSON.stringify(r.text)} | cps=${cps(r.text)} | font=${r.ff} | font-feature-settings=${r.fvs} | font-variant-numeric=${r.fvn}`);
  const bodyHas = await p.evaluate(() => document.body.innerText);
  const needle = loc === "ar" ? bodyHas.includes("٣ ← ٦") : bodyHas.includes("3 → 6");
  await p.screenshot({ path: `${OUT}/rb-kinematics-s6-after-${loc}-390.png` });
  const buf = readFileSync(`${OUT}/rb-kinematics-s6-after-${loc}-390.png`);
  md5.push(`${createHash("md5").update(buf).digest("hex")}  rb-kinematics-s6-after-${loc}-390.png`);
  console.log(`${loc}: needle-in-body=${needle} | svg-digit-texts=${info.length}`);
  await ctx.close();
}
await b.close();
writeFileSync(`${OUT}/MD5SUMS-after.txt`, md5.join("\n") + "\n");
writeFileSync(`${process.env.PROBE ?? "r2-digit-probe.txt"}`, probe.join("\n") + "\n");
console.log("md5 lines:", md5.length, "| probe lines:", probe.length);
