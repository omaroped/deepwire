/*
 * Omar P0 mandates (INSPECTIONS.md) — behavioral proof:
 *   O-1 fullscreen focus mode (Maximize2 toggle, fixed inset-0, Esc exits,
 *       FABs hidden, guided + loop)
 *   O-2 foldable camera dock (collapsed = zoom% pill; hover/tap expands
 *       with spring; canvas interaction folds it back)
 * Run: node tests/qa/omar-mobile-mandates.test.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Omar-P0");
mkdirSync(EVIDENCE, { recursive: true });

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
await page.goto(BASE + "/?m=networking&c=ip-address&mode=guided", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

/* ---------- O-1: fullscreen focus mode ---------- */
const focusBtn = page.locator('button[aria-label="ملء الشاشة"]').first();
check("fullscreen toggle present (AR)", await focusBtn.isVisible());
const stageBefore = await page.locator('[style*="touch-action"] svg').first().boundingBox();
await focusBtn.click();
await page.waitForTimeout(500);
const frame = await page.locator('[role="dialog"] div.fixed').first().boundingBox();
const inViewport = frame && frame.width >= 380 && frame.height >= 800 && Math.abs(frame.x) <= 5 && Math.abs(frame.y) <= 5;
check("stage frame fills the 390×844 viewport", Boolean(inViewport), JSON.stringify(frame));
const stageAfter = await page.locator('[style*="touch-action"] svg').first().boundingBox();
check("canvas grew in focus mode", Boolean(stageAfter && stageBefore && stageAfter.width > stageBefore.width), `${stageBefore?.width} → ${stageAfter?.width}`);
const focusAttr = await page.evaluate(() => document.documentElement.dataset.focus);
check("html[data-focus] set", focusAttr === "1");
const fabGone = await page.locator("[data-feedback-fab]").isHidden();
check("FABs hidden in focus mode", fabGone);
await page.screenshot({ path: resolve(EVIDENCE, "focus-ar-390.png") });

/* Esc exits */
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
const exitAttr = await page.evaluate(() => document.documentElement.dataset.focus ?? "removed");
check("Esc exits focus mode", exitAttr === "removed", exitAttr);
const stageBack = await page.locator('[style*="touch-action"] svg').first().boundingBox();
check("canvas restored after exit", Boolean(stageBack && stageAfter && stageBack.width < stageAfter.width), `${stageAfter?.width} → ${stageBack?.width}`);

/* loop mode: toggle exists too */
await page.goto(BASE + "/?m=networking&c=ip-address&mode=loop", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
check("loop mode has fullscreen toggle", await page.locator('button[aria-label="ملء الشاشة"]').first().isVisible());
await page.locator('button[aria-label="ملء الشاشة"]').first().click();
await page.waitForTimeout(400);
check("loop mode expands to viewport", ((await page.locator('[role="dialog"] > div').first().boundingBox())?.width ?? 0) >= 380);
await page.screenshot({ path: resolve(EVIDENCE, "focus-loop-ar-390.png") });
await page.keyboard.press("Escape");
await page.close();

/* ---------- O-2: foldable camera dock (desktop hover) ---------- */
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desk.goto(BASE + "/?m=networking&c=ip-address&mode=guided", { waitUntil: "networkidle" });
await desk.waitForTimeout(1500);
const pill = desk.locator('button[aria-label="100%"]').first();
check("dock collapsed by default (zoom% pill)", await pill.isVisible());
const zoomOutHidden = await desk.locator('button[aria-label="تبعيد"]').first().isHidden();
check("controls hidden while folded", zoomOutHidden);
await pill.hover();
await desk.waitForTimeout(600);
const zoomOutVisible = await desk.locator('button[aria-label="تبعيد"]').first().isVisible();
check("hover expands the dock (spring)", zoomOutVisible);
await desk.screenshot({ path: resolve(EVIDENCE, "dock-open-en-1440.png") });
/* zoom interaction → canvas interaction → dock folds back */
await desk.locator('button[aria-label="تقريب"]').first().click();
/* R22.3 spring (160/26/0.9) settles slower than the old 420/34 — allow it */
await desk.waitForTimeout(1400);
const folded = await desk.locator('button[aria-label="تبعيد"]').first().isHidden();
check("dock folds back after canvas interaction", folded);
const zoomBadge = await desk.locator('button[aria-label="125%"]').first().isVisible();
check("pill shows updated zoom %", zoomBadge);
await desk.screenshot({ path: resolve(EVIDENCE, "dock-folded-en-1440.png") });

/* touch: tap toggles the dock */
const touchPage = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
await touchPage.goto(BASE + "/?m=networking&c=ip-address&mode=guided", { waitUntil: "networkidle" });
await touchPage.waitForTimeout(1500);
await touchPage.locator('button[aria-label="100%"]').first().tap();
await touchPage.waitForTimeout(500);
check("tap expands the dock on touch", await touchPage.locator('button[aria-label="تبعيد"]').first().isVisible());
await touchPage.screenshot({ path: resolve(EVIDENCE, "dock-open-ar-390.png") });

await browser.close();
console.log(failures === 0 ? "\nALL OMAR-P0 CHECKS GREEN" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
