/*
 * R22.1 + R22.3 (AGENT-RULES.md) — presentation deck mode proof:
 *   R22.1 perfect viewport containment in focus mode (letterbox, zero
 *        clipping at 1440x900 AND 390x844), Space/ArrowRight advance,
 *        ArrowLeft returns, Esc exits, floating deck arrows visible.
 *   R22.3 dock fold spring uses the mandated high-damping params.
 * Run: node tests/qa/r22-deck-mode.test.mjs
 */
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();

/* ---------- containment at desktop + phone ---------- */
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844, hasTouch: true, isMobile: true }]) {
  const page = await browser.newPage({ viewport: vp });
  await page.goto(`${BASE}/?m=networking&c=dns&mode=guided&step=1`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const tag = `${vp.width}x${vp.height}`;

  await page.locator('button[aria-label="ملء الشاشة"]').first().click();
  await page.waitForTimeout(500);

  const svgBox = await page.locator(".dw-stage-frame svg.dw-stage-svg:visible").first().boundingBox();
  const contained =
    svgBox && svgBox.x >= -1 && svgBox.y >= -1 &&
    svgBox.x + svgBox.width <= vp.width + 1 && svgBox.y + svgBox.height <= vp.height + 1;
  check(`R22.1 [${tag}] stage fully inside viewport`, Boolean(contained), JSON.stringify(svgBox));
  const grows = svgBox && (svgBox.height >= vp.height * 0.55 || svgBox.width >= vp.width * 0.55);
  check(`R22.1 [${tag}] stage uses the deck (letterboxed, not tiny)`, Boolean(grows), JSON.stringify(svgBox));

  /* deck arrows visible in focus mode */
  const prevBtn = page.locator('button[aria-label="الخطوة السابقة"]').first();
  const nextBtn = page.locator('button[aria-label="الخطوة التالية"]').first();
  check(`R22.1 [${tag}] deck arrows visible`, (await prevBtn.isVisible()) && (await nextBtn.isVisible()));

  /* ---------- keyboard deck controls ---------- */
  const stepLabel = () => page.locator('[role="dialog"] >> text=/\\d\\s*\\/\\s*\\d/').first().textContent();
  const before = await stepLabel();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(700);
  const afterNext = await stepLabel();
  check(`R22.1 [${tag}] ArrowRight advances the step`, before !== afterNext, `${before} → ${afterNext}`);
  await page.keyboard.press("Space");
  await page.waitForTimeout(700);
  const afterSpace = await stepLabel();
  check(`R22.1 [${tag}] Space advances the step`, afterNext !== afterSpace, `${afterNext} → ${afterSpace}`);
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(700);
  const afterBack = await stepLabel();
  check(`R22.1 [${tag}] ArrowLeft returns`, afterSpace !== afterBack, `${afterSpace} → ${afterBack}`);

  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  const focusAttr = await page.evaluate(() => document.documentElement.dataset.focus ?? "removed");
  check(`R22.1 [${tag}] Esc exits focus`, focusAttr === "removed", focusAttr);
  await page.close();
}

/* ---------- R22.3 dock spring params (source of truth = code) ---------- */
const camSrc = readFileSync("src/components/concept/camera-stage.tsx", "utf8");
check(
  "R22.3 dock fold spring uses stiffness 160 / damping 26 / mass 0.9",
  camSrc.includes('stiffness: 160, damping: 26, mass: 0.9'),
  "camera-stage.tsx dock transition"
);
check(
  "R22.3 no legacy 420/34 dock spring remains",
  !camSrc.includes("stiffness: 420"),
  "legacy spring removed"
);

await browser.close();
console.log(failures === 0 ? "R22 deck mode: PASS" : `R22 deck mode: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
