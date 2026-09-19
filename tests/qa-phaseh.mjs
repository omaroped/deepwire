/**
 * M93/M82/M95 — Phase H visual QA matrix.
 * Screenshots the NEW surfaces at 390/768/1280 × paper/terminal × ar/en:
 *   1. landing (with feedback FAB + header dashboard button)
 *   2. analytics dashboard — empty state
 *   3. analytics dashboard — seeded state (rich charts)
 *   4. feedback panel open (with concept context)
 * Plus programmatic horizontal-overflow detection on every shot.
 *
 * Zustand persist injection law: stores are version 1 — inject
 * { state: {...}, version: 1 } (the version-0 lesson from M93).
 */
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.QA_BASE_URL || "http://localhost:3100";
const OUT = "/tmp/qa-phaseh";
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: "m390", width: 390, height: 844 },
  { name: "t768", width: 768, height: 1024 },
  { name: "d1280", width: 1280, height: 900 },
];
const THEMES = ["paper", "terminal"];
const LANGS = ["ar", "en"];

/* seeded analytics: 3 modules of activity, quizzes, tutor usage, 14 days */
function seedScript(lang, theme) {
  const now = Date.now();
  const daily = {};
  const pattern = [12, 25, 8, 40, 15, 30, 22, 5, 18, 35, 28, 10, 45, 20]; /* 14 days */
  pattern.forEach((m, i) => {
    const d = new Date(now - (13 - i) * 86400000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    daily[key] = { minutes: m, concepts: i % 3, quizzes: i % 4 === 0 ? 1 : 0 };
  });
  const analytics = {
    conceptOpens: { "ip-address": 3, dns: 2, tls: 1, "rb-origins": 2, "py-variables": 1 },
    quizAttempts: { "ip-address": 3, dns: 2, tls: 2, "rb-origins": 1 },
    quizPasses: { "ip-address": 2, dns: 2, tls: 1, "rb-origins": 1 },
    moduleSeconds: { networking: 3600 * 2.4, robotics: 3600 * 1.1, python: 1800 },
    tutorSessions: 7,
    tutorAsks: 12,
    daily,
  };
  const progress = {
    seen: {
      "ip-address": true, dns: true, ports: true, "mac-address": true, packets: true,
      nat: true, dhcp: true, osi: true, subnetting: true, "router-switch": true,
      "tcp-udp": true, "http-https": true, tls: true,
      "rb-origins": true, "rb-laws": true, "rb-industrial": true, "rb-timeline": true,
      "py-variables": true, "py-types": true, "py-operators": true,
    },
  };
  const quiz = { best: { "ip-address": 0.9, dns: 1, tls: 0.7, "rb-origins": 0.8, "py-variables": 0.6 } };
  return `
    localStorage.setItem("deepwire-analytics-v1", ${JSON.stringify(JSON.stringify({ state: analytics, version: 1 }))});
    localStorage.setItem("deepwire-progress-v1", ${JSON.stringify(JSON.stringify({ state: progress, version: 1 }))});
    localStorage.setItem("deepwire-quiz-v1", ${JSON.stringify(JSON.stringify({ state: quiz, version: 1 }))});
    localStorage.setItem("deepwire-theme-v1", ${JSON.stringify(JSON.stringify({ state: { theme }, version: 1 }))});
    localStorage.setItem("deepwire-lang-v1", ${JSON.stringify(JSON.stringify({ state: { lang }, version: 1 }))});
  `;
}

const browser = await chromium.launch();
const shots = [];
let overflowFails = 0;

async function shoot(page, name) {
  await page.waitForTimeout(500);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 0) overflowFails++;
  const file = `${OUT}/${name}.png`;
  await page.screenshot({ path: file, fullPage: false });
  shots.push({ name, overflow });
  console.log(`  📸 ${name}  overflow=${overflow}px`);
}

/* open the dashboard: header button ≥ sm, mobile drawer below */
async function openDashboard(page, lang) {
  const title = lang === "ar" ? "لوحة التقدّم" : "Progress dashboard";
  const headerBtn = page.locator(`header button[title="${title}"]`);
  if (await headerBtn.count() && await headerBtn.isVisible()) {
    await headerBtn.click();
    return;
  }
  /* mobile: hamburger → drawer entry */
  await page.locator('header button[class*="lg:hidden"]').click();
  await page.waitForTimeout(500);
  await page.locator(`div[role="dialog"] button:has-text("${title}")`).first().click();
}

for (const vp of VIEWPORTS) {
  for (const theme of THEMES) {
    for (const lang of LANGS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      const tag = `${vp.name}-${theme}-${lang}`;

      /* 1 — landing (empty analytics → honest first-visit) */
      await page.addInitScript(seedScript(lang, theme));
      await page.goto(`${BASE}/?m=networking`, { waitUntil: "load" });
      await page.waitForTimeout(2200);
      await shoot(page, `landing-${tag}`);

      /* 2 — dashboard seeded */
      await openDashboard(page, lang);
      await page.waitForTimeout(900);
      await shoot(page, `dash-${tag}`);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(400);

      /* 3 — dashboard scrolled to the activity chart */
      await openDashboard(page, lang);
      await page.waitForTimeout(700);
      await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        if (dlg) dlg.scrollTop = 1200;
      });
      await shoot(page, `dash2-${tag}`);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(400);

      /* 4 — feedback panel with concept context */
      await page.goto(`${BASE}/?c=tls&mode=guided&step=2`, { waitUntil: "load" });
      await page.waitForTimeout(2200);
      await page.locator("[data-feedback-fab]").click();
      await page.waitForTimeout(700);
      await shoot(page, `feedback-${tag}`);

      await ctx.close();
    }
  }
}

/* empty-state dashboard (fresh profile) */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "load" });
  await page.waitForTimeout(2200);
  await openDashboard(page, "ar");
  await page.waitForTimeout(800);
  await shoot(page, "dash-empty-m390-paper-ar");
  await ctx.close();
}

await browser.close();
console.log(`\n${shots.length} shots, overflow violations: ${overflowFails}`);
process.exit(overflowFails > 0 ? 1 : 0);
