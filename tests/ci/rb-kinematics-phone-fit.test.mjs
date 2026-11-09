/*
 * RB-KINEMATICS phone fit — verifies that the rb-kinematics stage svg fits
 * inside the .dw-stage-frame window on phones (390x844 and 360x740) across
 * all steps (1..6) and locales (ar, en) at rest (scrollTop 0).
 */
import { launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

let failures = 0;
let rows = 0;
const redRows = [];
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5, 6];

const vws = VIEWPORTS.filter((v) => !process.env.RB_KIN_VW || process.env.RB_KIN_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.RB_KIN_LOC || process.env.RB_KIN_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.RB_KIN_STEPS || process.env.RB_KIN_STEPS.split(",").map(Number).includes(s));

const MEASURE = (step) => {
  const out = {};
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  out.frame = { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), ch: frame.clientHeight, sh: frame.scrollHeight };
  out.svg = { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), l: +sr.left.toFixed(1), r: +sr.right.toFixed(1), h: +sr.height.toFixed(1) };
  out.clipPx = +(frame.scrollHeight - frame.clientHeight).toFixed(1);
  out.svgOver = +(sr.bottom - fr.bottom).toFixed(1);

  // Measure badge clearance and required elements
  const badgeTexts = Array.from(svg.querySelectorAll("text")).filter(t => /^[1-3١-٣]$/.test(t.textContent.trim()));
  const badgePositions = badgeTexts.map(t => ({
    text: t.textContent.trim(),
    x: parseFloat(t.getAttribute("x") || "0"),
    y: parseFloat(t.getAttribute("y") || "0"),
  }));
  out.badgePositions = badgePositions;

  let minBadgeDist = Infinity;
  for (let i = 0; i < badgePositions.length; i++) {
    for (let j = i + 1; j < badgePositions.length; j++) {
      const d = Math.hypot(badgePositions[i].x - badgePositions[j].x, badgePositions[i].y - badgePositions[j].y);
      if (d < minBadgeDist) minBadgeDist = d;
    }
  }
  out.minBadgeDist = minBadgeDist;

  if (step === 3) {
    out.hasAnglesCard = !!svg.querySelector('[data-kind="angles-card"]');
  }

  if (step === 5) {
    const greenMarker = Array.from(svg.querySelectorAll("circle")).find(c => {
      const fill = c.getAttribute("fill") || "";
      return fill.includes("green");
    });
    if (greenMarker) {
      const gx = parseFloat(greenMarker.getAttribute("cx") || "0");
      const gy = parseFloat(greenMarker.getAttribute("cy") || "0");
      const b3 = badgePositions.find(b => b.text === "3" || b.text === "٣");
      if (b3) {
        out.b3MarkerDist = Math.hypot(b3.x - gx, b3.y - gy);
      }
    }
  }

  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-kinematics-phone-fit — chromium unavailable in this environment");
  process.exit(0);
}
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  const ss = await import("./standalone-server.mjs");
  server = await ss.ensureStandaloneServer();
}
if (!server.up && !process.env.AUDIT_BASE_URL) {
  console.log("⊘ SKIP standalone server did not come up — environment, not code");
  process.exit(0);
}
const BASE = server.base;
const census = { rows: [] };

for (const vp of vws) {
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const key = `rbkin-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2200);
        const m = await page.evaluate(MEASURE, step);
        const row = { key, m };
        let ok = true;
        const why = [];
        if (m.noFrame || m.noSvg) { ok = false; why.push("no stage frame/svg (fail-closed)"); }
        else {
          if (!(m.svg.t >= m.frame.t - 0.5 && m.svg.b <= m.frame.b + 0.5 && m.svg.l >= 0 && m.svg.r > 0)) {
            ok = false;
            why.push(`svg ${m.svg.t}..${m.svg.b} escapes the first view ${m.frame.t}..${m.frame.b} (svgOver ${m.svgOver})`);
          }
          if (m.clipPx > 1) {
            ok = false;
            why.push(`frame hides ${m.clipPx} px at rest (scrollHeight ${m.frame.sh} > clientHeight ${m.frame.ch})`);
          }
          if (step === 3 && !m.hasAnglesCard) {
            ok = false;
            why.push("angles card missing on stage in s3");
          }
          if (m.badgePositions && m.badgePositions.length >= 2 && m.minBadgeDist < 29) {
            ok = false;
            why.push(`badges overlap: min dist ${m.minBadgeDist.toFixed(1)} < 29 px (air < 1 px)`);
          }
          if (step === 5 && m.b3MarkerDist !== undefined && m.b3MarkerDist < 19.5) {
            ok = false;
            why.push(`badge 3 sits on target marker: dist ${m.b3MarkerDist.toFixed(1)} < 19.5 px`);
          }
        }
        if (!ok) {
          redRows.push(`${key}: ${why.join(" | ")}`);
          expect(key, false, `— ${why.join(" | ")}`);
        } else {
          expect(key, true);
        }
        census.rows.push(row);
      } catch (e) {
        redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
        expect(key, false, String(e).slice(0, 100));
      }
    }
    await ctx.close();
  }
}

await browser.close();
if (server) await server.stop();

console.log(`\nrb-kinematics-phone-fit: ${failures === 0 ? "PASS" : "FAIL"} (${rows - failures}/${rows} passed, ${failures} red)`);
if (failures > 0) {
  for (const r of redRows) console.log(`  RED: ${r}`);
  process.exit(1);
}
