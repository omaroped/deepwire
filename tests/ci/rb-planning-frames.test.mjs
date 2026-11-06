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

    // --- S2: Open vs closed cells + legend ---
    {
      const key = `rbplan-${loc}-${vp.name}-s2-cells-legend`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-planning?step=2`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.waitForTimeout(1000);

        const data = await page.evaluate(() => {
          const closed = Array.from(document.querySelectorAll('[data-kind="closed-cell"]'));
          const open = Array.from(document.querySelectorAll('[data-kind="open-cell"]'));
          const closedFill = closed[0]?.getAttribute("fill") || closed[0]?.style.fill;
          const openFill = open[0]?.getAttribute("fill") || open[0]?.style.fill;
          const closedLegend = document.querySelector('[data-kind="closed-legend"]');
          const openLegend = document.querySelector('[data-kind="open-legend"]');
          return {
            closedCount: closed.length,
            openCount: open.length,
            closedFill,
            openFill,
            hasClosedLegend: !!closedLegend,
            hasOpenLegend: !!openLegend,
          };
        });

        const ok = data.closedCount > 0 &&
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

    // --- S3: Found path element exists ---
    {
      const key = `rbplan-${loc}-${vp.name}-s3-found-path`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-planning?step=3`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.waitForTimeout(1000);

        const data = await page.evaluate(() => {
          const pathEl = document.querySelector('[data-kind="found-path"]');
          const pathCells = document.querySelectorAll('[data-kind="path-cell"]');
          return {
            hasFoundPath: !!pathEl,
            pathPoints: pathEl?.getAttribute("points") || pathEl?.getAttribute("d") || "",
            pathCellCount: pathCells.length,
          };
        });

        const ok = data.hasFoundPath && (data.pathPoints.length > 0 || data.pathCellCount > 0);
        if (!ok) {
          redRows.push(`${key}: foundPath=${data.hasFoundPath}, pointsLen=${data.pathPoints.length}, cells=${data.pathCellCount}`);
          expect(key, false, `— missing found-path element`);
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
        await page.waitForTimeout(1000);

        const check = await page.evaluate(() => {
          // Greedy line or polyline
          const lineEl = document.querySelector('[data-kind="greedy-polyline"]') ||
                         document.querySelector('[data-kind="greedy-line"]') ||
                         document.querySelector('line[stroke="var(--danger)"]');

          const hitMarker = document.querySelector('[data-kind="greedy-hit"]') ||
                            document.querySelector('circle[stroke="var(--danger)"]');

          if (!lineEl) {
            return { ok: false, reason: "greedy line/polyline element not found" };
          }

          // Read line or polyline endpoint
          let x1, y1, x2, y2;
          const targetX = lineEl.getAttribute("data-target-x");
          if (targetX) {
            x2 = parseFloat(targetX);
          } else if (lineEl.tagName.toLowerCase() === "polyline") {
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

          // Also check hit marker cx if line is at rest (stepT=0)
          const hitCx = hitMarker ? parseFloat(hitMarker.getAttribute("cx") || "0") : null;
          const finalX = (x2 && x2 > x1) ? x2 : (hitCx ?? x2);

          return {
            ok: true,
            hasLine: !!lineEl,
            hasHitMarker: !!hitMarker,
            x1, y1, x2, y2,
            hitCx,
            finalX,
          };
        });

        if (!check.ok) {
          redRows.push(`${key}: ${check.reason}`);
          expect(key, false, `— ${check.reason}`);
        } else {
          // Wall B entrance in screen coordinates (viewBox 960x540, col 3 left boundary is x=1.5m -> 326.25 px)
          const wallEntranceScreenX = 326.25;
          const penetrates = check.finalX > wallEntranceScreenX + 1.0;
          if (penetrates) {
            redRows.push(`${key}: greedy line penetrates past wall entrance ${wallEntranceScreenX} (finalX=${check.finalX})`);
            expect(key, false, `— greedy line intersects wall rect (finalX=${check.finalX} > ${wallEntranceScreenX})`);
          } else if (!check.hasLine) {
            redRows.push(`${key}: missing greedy line element`);
            expect(key, false, `— missing greedy line element`);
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
