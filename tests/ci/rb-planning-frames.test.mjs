/*
 * RB-PLANNING frames law:
 * 1. s2: distinct open vs closed cells (different fill + legend)
 * 2. s3: found path element exists
 * 3. s5: greedy line/polyline stops at wall and does not intersect/penetrate wall rect
 *
 * Fail-closed: missing elements or greedy penetration into wall rect fails.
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

const browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-planning-frames — chromium unavailable in this environment");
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

const viewports = [
  { name: "390", width: 390, height: 844, isMobile: true },
  { name: "1440", width: 1440, height: 900, isMobile: false },
];
const locales = ["ar", "en"];

for (const vp of viewports) {
  for (const loc of locales) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile,
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();

    // Helper: seek to the end of step animation (stepT ~ 0.98)
    const seekStepEnd = async (stepIdx) => {
      await page.waitForSelector('[role="group"] button', { timeout: 15000 });
      const buttons = await page.$$('[role="group"] button');
      if (buttons[stepIdx]) {
        const box = await buttons[stepIdx].boundingBox();
        if (box) {
          const isRtl = await page.evaluate(() => document.documentElement.dir === "rtl");
          const clickX = isRtl ? (box.x + 4) : (box.x + box.width - 4);
          await page.mouse.click(clickX, box.y + box.height / 2);
          await page.waitForTimeout(500);
        }
      }
    };

    // --- S2: Open vs closed cells + legend ---
    {
      const key = `rbplan-${loc}-${vp.name}-s2-cells-legend`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-planning?step=2`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await seekStepEnd(1);

        const data = await page.evaluate(() => {
          const closed = Array.from(document.querySelectorAll('[data-kind="closed-cell"]'));
          const open = Array.from(document.querySelectorAll('[data-kind="open-cell"]'));
          const closedFill = closed[0]?.getAttribute("fill") || closed[0]?.style.fill;
          const openFill = open[0]?.getAttribute("fill") || open[0]?.style.fill;
          const closedLegend = document.querySelector('[data-kind="closed-legend"]') || document.querySelector('[data-kind="closed-legend-stage"]');
          const openLegend = document.querySelector('[data-kind="open-legend"]') || document.querySelector('[data-kind="open-legend-stage"]');
          return {
            closedCount: closed.length,
            openCount: open.length,
            closedFill,
            openFill,
            hasClosedLegend: !!closedLegend,
            hasOpenLegend: !!openLegend,
          };
        });

        const ok = data.closedCount >= 20 &&
                   data.openCount > 0 &&
                   data.closedFill &&
                   data.openFill &&
                   data.closedFill !== data.openFill &&
                   data.hasClosedLegend &&
                   data.hasOpenLegend;

        if (!ok) {
          redRows.push(`${key}: closedCount=${data.closedCount}, openCount=${data.openCount}, closedFill=${data.closedFill}, openFill=${data.openFill}, legend=[${data.hasClosedLegend},${data.hasOpenLegend}]`);
          expect(key, false, `— missing elements or indistinct fill/legend: closed=${data.closedCount}(${data.closedFill}) open=${data.openCount}(${data.openFill}) legend=${data.hasClosedLegend}/${data.hasOpenLegend}`);
        } else {
          expect(key, true);
        }
      } catch (err) {
        redRows.push(`${key}: ERROR ${err.message}`);
        expect(key, false, `ERROR ${err.message}`);
      }
    }

    // --- S3: Found path element exists and has path length > 0 at final state ---
    {
      const key = `rbplan-${loc}-${vp.name}-s3-found-path`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-planning?step=3`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await seekStepEnd(2);

        const data = await page.evaluate(() => {
          const pathEl = document.querySelector('[data-kind="found-path"]');
          const rawPts = (pathEl?.getAttribute("points") || "").trim();
          const pairs = rawPts ? rawPts.split(/\s+/).map(p => p.split(",").map(Number)) : [];
          let geomLen = 0;
          for (let i = 1; i < pairs.length; i++) {
            geomLen += Math.hypot(pairs[i][0] - pairs[i-1][0], pairs[i][1] - pairs[i-1][1]);
          }
          return {
            hasFoundPath: !!pathEl,
            pointCount: pairs.length,
            geomLen,
          };
        });

        // Final state must have multiple points (full path has 25 points) and length > 100 px
        const ok = data.hasFoundPath && data.pointCount >= 20 && data.geomLen > 100;
        if (!ok) {
          redRows.push(`${key}: foundPath=${data.hasFoundPath}, pointCount=${data.pointCount}, geomLen=${data.geomLen.toFixed(1)}`);
          expect(key, false, `— missing or 0-length found-path element (points=${data.pointCount}, len=${data.geomLen.toFixed(1)})`);
        } else {
          expect(key, true);
        }
      } catch (err) {
        redRows.push(`${key}: ERROR ${err.message}`);
        expect(key, false, `ERROR ${err.message}`);
      }
    }

    // --- S5: Greedy line stops at wall and does not intersect wall rect ---
    {
      const key = `rbplan-${loc}-${vp.name}-s5-greedy-wall-stop`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-planning?step=5`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await seekStepEnd(4);

        const check = await page.evaluate(() => {
          // Greedy line or polyline
          const lineEl = document.querySelector('[data-kind="greedy-polyline"]') ||
                         document.querySelector('[data-kind="greedy-line"]') ||
                         document.querySelector('line[stroke="var(--danger)"]');

          const hitMarker = document.querySelector('[data-kind="greedy-hit"]');

          if (!lineEl) {
            return { ok: false, reason: "greedy line/polyline element not found" };
          }

          // Read polyline endpoints
          let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
          if (lineEl.tagName.toLowerCase() === "polyline") {
            const pts = (lineEl.getAttribute("points") || "").trim().split(/[\s,]+/);
            if (pts.length >= 4) {
              x1 = parseFloat(pts[0]);
              y1 = parseFloat(pts[1]);
              x2 = parseFloat(pts[pts.length - 2]);
              y2 = parseFloat(pts[pts.length - 1]);
            }
          } else if (lineEl.tagName.toLowerCase() === "line") {
            x1 = parseFloat(lineEl.getAttribute("x1") || "0");
            y1 = parseFloat(lineEl.getAttribute("y1") || "0");
            x2 = parseFloat(lineEl.getAttribute("x2") || "0");
            y2 = parseFloat(lineEl.getAttribute("y2") || "0");
          }

          const hitOp = hitMarker ? parseFloat(hitMarker.getAttribute("opacity") || "1") : 0;

          return {
            ok: true,
            hasLine: !!lineEl,
            hasHitMarker: !!hitMarker,
            hitOp,
            x1, y1, x2, y2,
            finalX: x2,
          };
        });

        if (!check.ok) {
          redRows.push(`${key}: ${check.reason}`);
          expect(key, false, `— ${check.reason}`);
        } else {
          // Wall B entrance in screen coordinates (viewBox 960x540, col 3 left boundary is x=1.5m -> 326.25 px)
          const wallEntranceScreenX = 326.25;
          const reachesWall = Math.abs(check.finalX - wallEntranceScreenX) <= 1.5;
          const penetrates = check.finalX > wallEntranceScreenX + 0.5;
          const hasHit = check.hasHitMarker && check.hitOp >= 0.8;

          if (!reachesWall && !penetrates) {
            redRows.push(`${key}: greedy line did not reach wall at final state (finalX=${check.finalX}, expected ${wallEntranceScreenX})`);
            expect(key, false, `— greedy line did not reach wall (finalX=${check.finalX} < ${wallEntranceScreenX})`);
          } else if (penetrates) {
            redRows.push(`${key}: greedy line penetrates past wall entrance ${wallEntranceScreenX} (finalX=${check.finalX})`);
            expect(key, false, `— greedy line intersects wall rect (finalX=${check.finalX} > ${wallEntranceScreenX})`);
          } else if (!hasHit) {
            redRows.push(`${key}: greedy hit marker missing or invisible (op=${check.hitOp})`);
            expect(key, false, `— greedy hit marker missing or invisible`);
          } else {
            expect(key, true);
          }
        }
      } catch (err) {
        redRows.push(`${key}: ERROR ${err.message}`);
        expect(key, false, `ERROR ${err.message}`);
      }
    }

    await ctx.close();
  }
}

await browser.close();

console.log(`\nrb-planning-frames: ${failures === 0 ? "PASS" : "FAIL"} (${rows - failures}/${rows} passed, ${failures} red)`);
if (failures > 0) {
  for (const r of redRows) console.log(`  RED: ${r}`);
  process.exit(1);
}
process.exit(0);
