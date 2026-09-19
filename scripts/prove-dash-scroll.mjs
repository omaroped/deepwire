// Prove the dashboard content is scrollable (not clipped): all sections
// exist in the DOM and the dialog's scrollHeight exceeds the viewport.
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const browser = await chromium.launch();
for (const vp of [{ w: 390, h: 844 }, { w: 768, h: 1024 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.addInitScript(`
    localStorage.setItem("deepwire-analytics-v1", ${JSON.stringify(JSON.stringify({ state: {
      conceptOpens: { "ip-address": 3, dns: 2, tls: 1 },
      quizAttempts: { "ip-address": 3, dns: 2 },
      quizPasses: { "ip-address": 2, dns: 2 },
      moduleSeconds: { networking: 8640, robotics: 3960, python: 1800 },
      tutorSessions: 7, tutorAsks: 12, daily: {},
    }, version: 1 }))});
  `);
  await page.goto(`${BASE}/`, { waitUntil: "load" });
  await page.waitForTimeout(2200);
  await page.locator('header button[class*="lg:hidden"]').click();
  await page.waitForTimeout(500);
  await page.locator('div[role="dialog"] button:has-text("لوحة التقدّم")').first().click();
  await page.waitForTimeout(900);
  const proof = await page.evaluate(() => {
    const dlg = document.querySelector('[role="dialog"][aria-label="لوحة تقدّمي"]');
    if (!dlg) return { error: "dashboard dialog not found" };
    const sections = ["التقدّم في الوحدات", "الوقت النشط لكل وحدة", "أداء الاختبارات", "استخدام المساعد الذكي", "نشاط آخر 14 يومًا"];
    const found = sections.map((s) => ({ s, present: dlg.textContent.includes(s) }));
    /* scroll to the bottom to prove every bar is reachable */
    dlg.scrollTop = dlg.scrollHeight;
    const bars = dlg.querySelectorAll('[role="progressbar"]').length;
    const timeBarLabels = [...dlg.querySelectorAll("p")].filter((p) => /الروبوتات|بايثون/.test(p.textContent || "")).length;
    return {
      scrollable: dlg.scrollHeight > dlg.clientHeight,
      scrollHeight: dlg.scrollHeight,
      clientHeight: dlg.clientHeight,
      allSections: found.every((f) => f.present),
      progressBars: bars,
      moduleRowsVisibleAfterScroll: timeBarLabels,
    };
  });
  console.log(`${vp.w}px:`, JSON.stringify(proof));
  await ctx.close();
}
await browser.close();
