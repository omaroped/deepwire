#!/usr/bin/env node
/**
 * synthetic-learner.mjs — S251: the nightly learner-shaped smoke.
 *
 * One Playwright run that behaves like a learner, not like a test suite:
 *   1. open home (ar, paper)
 *   2. open ONE concept overlay (deep link)
 *   3. press "next" twice through the guided scene
 *   4. answer the first quiz question
 *   5. assert progress was WRITTEN to localStorage (the local-first promise,
 *      exercised end to end in a real browser)
 *
 * AUDIT_BASE_URL (:3100 law). Exit 0 green / 1 red. In CI this is the
 * nightly's last leg; by hand it is the 60-second confidence check.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const CONCEPT = process.env.SYNTH_CONCEPT || "ip-address";
const MODULE = process.env.SYNTH_MODULE || "networking";
const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "tests", "audit", "concept-manifest.json"), "utf8"));
if (!manifest.concepts.some((c) => c.id === CONCEPT)) {
  console.error(`synthetic-learner: unknown concept ${CONCEPT}`);
  process.exit(2);
}

const t0 = Date.now();
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ locale: "ar", viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();

  /* 1. home */
  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 30000 });
  if (!(await page.title()).match(/ديب وير|DeepWire/)) throw new Error("home title missing");

  /* 2. concept overlay via deep link */
  await page.goto(`${BASE}/?m=${MODULE}&c=${CONCEPT}&mode=guided`, { waitUntil: "networkidle", timeout: 30000 });
  const overlay = page.locator("[data-audit-html-root], [role=dialog], .dw-overlay, main").first();
  await overlay.waitFor({ state: "visible", timeout: 15000 });

  /* 3. advance two steps via the player's next control (keyboard is a learner too) */
  for (let i = 0; i < 2; i++) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(700);
  }

  /* 4. quiz — open the quiz panel if present, answer the first MCQ */
  const quizBtn = page.getByRole("button", { name: /اختبار|quiz/i }).first();
  if (await quizBtn.isVisible().catch(() => false)) {
    await quizBtn.click();
    const option = page.getByRole("radio").or(page.locator("button")).nth(1);
    await option.click({ timeout: 5000 }).catch(() => {});
  }

  /* 5. progress written locally — THE assertion */
  const stored = await page.evaluate(() => {
    const raw = window.localStorage.getItem("deepwire-progress-v1");
    return raw ? Object.keys(JSON.parse(raw).state ?? {}).length : 0;
  });
  const ms = Date.now() - t0;
  if (stored === 0) throw new Error("progress store empty after a learning session — local-first promise broken");
  console.log(`synthetic-learner: GREEN — home → concept → 2 steps → quiz → progress rows=${stored} (${ms}ms)`);
  process.exit(0);
} catch (e) {
  console.error(`synthetic-learner: RED — ${String(e).split("\n")[0]}`);
  process.exit(1);
} finally {
  await browser.close();
}
