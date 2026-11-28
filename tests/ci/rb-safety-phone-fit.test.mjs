/*
 * RB-SAFETY phone fit — verifies that the rb-safety stage svg fits
 * inside the .dw-stage-frame window on phones (390x844 and 360x740) across
 * all steps (1..5) and locales (ar, en) at rest (scrollTop 0).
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
  { width: 1440, height: 900 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = VIEWPORTS.filter((v) => !process.env.RB_SAFETY_VW || process.env.RB_SAFETY_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.RB_SAFETY_LOC || process.env.RB_SAFETY_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.RB_SAFETY_STEPS || process.env.RB_SAFETY_STEPS.split(",").map(Number).includes(s));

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

  if (step === 2) {
    const isPhoneStage = svg.getAttribute("viewBox")?.includes("228");
    if (isPhoneStage) {
      const allTexts = Array.from(svg.querySelectorAll("text"))
        .map(e => ({
          text: e.textContent.trim(),
          y: parseFloat(e.getAttribute("y") || "0")
        }))
        .filter(l => l.y >= 0);
      const cobotMatches = allTexts.filter(l => l.text.includes("collaborative") || l.text.includes("تعاونية"));
      out.cobotMatchesCount = cobotMatches.length;
      out.crossesGround = cobotMatches.some(l => l.y >= 185 && l.y <= 215);
    }
  }

  if (step === 4) {
    const badgeTexts = Array.from(svg.querySelectorAll("text")).filter(t => /^[1-2١-٢]$/.test(t.textContent.trim()));
    const badgePositions = badgeTexts.map(t => ({
      text: t.textContent.trim(),
      x: parseFloat(t.getAttribute("x") || "0"),
      y: parseFloat(t.getAttribute("y") || "0"),
    }));
    let minBadgeDist = Infinity;
    for (let i = 0; i < badgePositions.length; i++) {
      for (let j = i + 1; j < badgePositions.length; j++) {
        const d = Math.hypot(badgePositions[i].x - badgePositions[j].x, badgePositions[i].y - badgePositions[j].y);
        if (d < minBadgeDist) minBadgeDist = d;
      }
    }
    out.minBadgeDist = minBadgeDist;
    out.badgeCount = badgePositions.length;

    // Gripper to mobile robot cart air gap (Director REOPEN 18:00 R2)
    const cart = svg.querySelector('[data-kind="cart-robot"]') || svg.querySelector('rect[fill="var(--mod-robotics)"][stroke="var(--ink)"]')?.parentElement;
    const gripper = svg.querySelector('[data-kind="gripper"]');
    if (cart && gripper) {
      const cr = cart.getBoundingClientRect();
      const gr = gripper.getBoundingClientRect();
      const overlap = !(gr.right <= cr.left || gr.left >= cr.right || gr.bottom <= cr.top || gr.top >= cr.bottom);
      const gapX = cr.left - gr.right;
      out.gripperCartGap = overlap ? -Math.max(gr.right - cr.left, cr.right - gr.left) : gapX;
    }

    // Subtitle crossing check at 1440 (Director REOPEN 18:40 R3)
    const subtitle = Array.from(svg.querySelectorAll("text")).find(t => 
      t.textContent.includes("سريع في الفراغ") || t.textContent.includes("slowing as you approach") ||
      t.textContent.includes("يقف عند الاقتراب") || t.textContent.includes("before contact occurs")
    );
    const worker = svg.querySelector('path[d*="Q"]')?.closest("g");
    const dashed = Array.from(svg.querySelectorAll("circle")).filter(c => c.getAttribute("stroke-dasharray"));
    if (subtitle) {
      const subR = subtitle.getBoundingClientRect();
      const conflicts = [];
      if (worker) {
        const wr = worker.getBoundingClientRect();
        const overlap = !(subR.right <= wr.left || subR.left >= wr.right || subR.bottom <= wr.top || subR.top >= wr.bottom);
        if (overlap) conflicts.push("person figure");
      }
      for (const d of dashed) {
        const dr = d.getBoundingClientRect();
        const overlap = !(subR.right <= dr.left || subR.left >= dr.right || subR.bottom <= dr.top || subR.top >= dr.bottom);
        if (overlap) conflicts.push("cart dashed zone circle");
      }
      if (conflicts.length > 0) {
        out.subtitleCrossed = conflicts.join(", ");
      }
    }
  }

  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-safety-phone-fit — chromium unavailable in this environment");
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
  const isMob = vp.width < 640;
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: isMob ? 2 : 1, isMobile: isMob, hasTouch: isMob, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const key = `rbsafety-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-safety?step=${step}`, { waitUntil: "load", timeout: 45000 });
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
          if (step === 2 && m.cobotMatchesCount > 1) {
            ok = false;
            why.push(`collaborative zone appears multiple times (${m.cobotMatchesCount})`);
          }
          if (step === 2 && m.crossesGround) {
            ok = false;
            why.push("collaborative zone label crosses ground line (y=185)");
          }
          if (step === 4 && m.badgeCount >= 2 && m.minBadgeDist < 29) {
            ok = false;
            why.push(`arm badges touch/overlap: min dist ${m.minBadgeDist.toFixed(1)} < 29 px (air < 1 px)`);
          }
          if (step === 4 && m.gripperCartGap !== undefined && m.gripperCartGap < 8) {
            ok = false;
            why.push(`gripper touches/overlaps cart: air ${m.gripperCartGap.toFixed(1)} < 8 px`);
          }
          if (step === 4 && m.subtitleCrossed) {
            ok = false;
            why.push(`subtitle line crossed by: ${m.subtitleCrossed}`);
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

console.log(`\nrb-safety-phone-fit: ${failures === 0 ? "PASS" : "FAIL"} (${rows - failures}/${rows} passed, ${failures} red)`);
if (failures > 0) {
  for (const r of redRows) console.log(`  RED: ${r}`);
  process.exit(1);
}
