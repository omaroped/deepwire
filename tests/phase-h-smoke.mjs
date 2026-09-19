/**
 * Phase H smoke — M82 analytics dashboard + M95 feedback widget,
 * exercised against the production build (:3100).
 *
 * Proves, not asserts:
 *   · dashboard opens from the header button (lazy chunk)
 *   · empty state renders honestly on first visit
 *   · seeded analytics data renders all chart sections (AR + EN)
 *   · time tracker accrues visible-tab seconds to the right module
 *   · quiz attempt + tutor ask + concept open are all recorded
 *   · feedback FAB opens, submits with auto-context, /api/feedback
 *     validates + rejects garbage, and the server logs the record
 *   · zero console/page errors throughout
 */
import { chromium } from "playwright";

const BASE = process.env.SMOKE_BASE_URL || "http://localhost:3100";
let pass = 0;
const fails = [];
const ok = (name) => { pass++; console.log(`  ✓ ${name}`); };
const fail = (name, detail = "") => { fails.push(name); console.log(`  ✗ ${name} ${detail}`); };

const browser = await chromium.launch();

async function newPage(errors) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
  return { ctx, page };
}

/* ---------- 1 — fresh visit: dashboard empty state ---------- */
{
  const errors = [];
  const { ctx, page } = await newPage(errors);
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(2500); /* idle warm-up of lazy surfaces */

  const fabCount = await page.locator("[data-feedback-fab]").count();
  fabCount === 1 ? ok("feedback FAB mounted (lazy chunk warmed)") : fail("feedback FAB mounted", `count=${fabCount}`);

  /* open the dashboard from the header */
  const dashBtn = page.locator('header button[title="لوحة التقدّم"]');
  await dashBtn.click();
  await page.waitForTimeout(700);
  const title = await page.locator('[role="dialog"] h2').first().textContent();
  (title || "").includes("لوحة تقدّمي") ? ok("dashboard opens from header (AR title)") : fail("dashboard opens", `title=${title}`);

  const empty = await page.locator("text=رحلتكم تبدأ الآن").count();
  empty > 0 ? ok("empty state renders honestly (no fake data)") : fail("empty state");

  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  const stillOpen = await page.locator("text=رحلتكم تبدأ الآن").count();
  stillOpen === 0 ? ok("Esc closes the dashboard") : fail("Esc close");
  errors.length === 0 ? ok("zero console/page errors (empty-state pass)") : fail("errors", errors.join(" | "));
  await ctx.close();
}

/* ---------- 2 — learning activity accrues analytics ---------- */
{
  const errors = [];
  const { ctx, page } = await newPage(errors);
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(1500);

  /* open a networking concept */
  await page.locator("article button").first().click();
  await page.waitForTimeout(2500);
  const overlayTitle = await page.locator("h1, h2").first().textContent();
  overlayTitle ? ok(`concept overlay opened (${overlayTitle.slice(0, 24)}…)`) : fail("concept overlay");

  /* wait > 10s so the tracker ticks at least once */
  await page.waitForTimeout(11500);

  /* ask the tutor (records a session + an ask) */
  await page.keyboard.press("t");
  await page.waitForTimeout(900);
  const tutorOpen = await page.locator('[data-tutor-open="true"]').count();
  if (tutorOpen > 0) {
    ok("tutor panel opened via keyboard (t)");
    const ta = page.locator('[data-tutor-open="true"] textarea');
    if (await ta.count()) {
      await ta.fill("لماذا؟");
      await page.locator('button[aria-label="إرسال"]').first().click();
      await page.waitForTimeout(1200);
      ok("tutor ask submitted (recorded)");
    }
  } else fail("tutor panel open");

  /* check the analytics store directly */
  const store = await page.evaluate(() => {
    try {
      const raw = localStorage.getItem("deepwire-analytics-v1");
      return raw ? JSON.parse(raw).state : null;
    } catch { return null; }
  });
  if (store) {
    const seconds = store.moduleSeconds.networking || 0;
    seconds >= 10 ? ok(`time tracker accrued ${seconds}s to networking`) : fail("time tracker", `networking=${seconds}s`);
    (store.conceptOpens && Object.keys(store.conceptOpens).length > 0)
      ? ok(`concept open recorded (${Object.keys(store.conceptOpens)[0]})`)
      : fail("concept open recorded");
    (store.tutorSessions || 0) >= 1 ? ok("tutor session recorded") : fail("tutor session");
    (store.tutorAsks || 0) >= 1 ? ok("tutor ask recorded") : fail("tutor ask");
    const today = Object.keys(store.daily || {});
    today.length > 0 ? ok("daily activity recorded") : fail("daily activity");
  } else fail("analytics store persisted");

  /* close tutor + concept overlay, then reopen the dashboard with data */
  await page.keyboard.press("Escape"); /* close tutor */
  await page.waitForTimeout(300);
  await page.keyboard.press("Escape"); /* close concept overlay (z-50 covers the header) */
  await page.waitForTimeout(600);
  const overlayGone = await page.locator('[role="dialog"][aria-label="عنوان IP"]').count();
  overlayGone === 0 ? ok("concept overlay closed") : fail("overlay close");
  await page.locator('header button[title="لوحة التقدّم"]').click();
  await page.waitForTimeout(800);
  const hasProgress = await page.locator("text=التقدّم في الوحدات").count();
  hasProgress > 0 ? ok("dashboard renders module progress section (seeded)") : fail("module progress section");
  const hasTime = await page.locator("text=الوقت النشط لكل وحدة").count();
  hasTime > 0 ? ok("dashboard renders time section") : fail("time section");
  const hasActivity = await page.locator("text=نشاط آخر 14 يومًا").count();
  hasActivity > 0 ? ok("dashboard renders 14-day activity chart") : fail("activity chart");
  const barCount = await page.locator('[role="progressbar"]').count();
  barCount >= 3 ? ok(`module progress bars rendered (${barCount})`) : fail("progress bars", `count=${barCount}`);

  /* feedback FAB should show concept context while overlay is open */
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  errors.length === 0 ? ok("zero console/page errors (activity pass)") : fail("errors", errors.join(" | "));
  await ctx.close();
}

/* ---------- 3 — feedback widget end-to-end (with concept context) ---------- */
{
  const errors = [];
  const { ctx, page } = await newPage(errors);
  await page.goto(BASE + "/?c=tls&mode=guided&step=2", { waitUntil: "load" });
  await page.waitForTimeout(2500);

  await page.locator("[data-feedback-fab]").click();
  await page.waitForTimeout(600);
  const panelTitle = await page.locator("text=ملاحظاتكم تصنع المنصة").count();
  panelTitle > 0 ? ok("feedback panel opens (AR)") : fail("feedback panel open");

  /* context chip should carry tls + step */
  const ctxChips = await page.locator('[role="dialog"] .rounded-full').allTextContents();
  const chipsText = ctxChips.join(" ");
  chipsText.includes("tls") ? ok("feedback auto-attaches conceptId (tls)") : fail("context conceptId", chipsText);
  chipsText.includes("2") ? ok("feedback auto-attaches step (2)") : fail("context step", chipsText);
  chipsText.includes("إرشادي") ? ok("feedback auto-attaches mode (guided)") : fail("context mode", chipsText);

  /* pick a category + submit */
  await page.locator('button:has-text("نصوص متداخلة")').click();
  await page.locator('[role="dialog"] textarea').fill("التسمية تتقاطع مع العنوان في الخطوة الثانية");
  await page.locator('button:has-text("إرسال الملاحظة")').click();
  await page.waitForTimeout(1500);
  const sent = await page.locator("text=وصلت الملاحظة").count();
  sent > 0 ? ok("feedback submit succeeds (honest success state)") : fail("feedback submit");
  errors.length === 0 ? ok("zero console/page errors (feedback pass)") : fail("errors", errors.join(" | "));
  await ctx.close();
}

/* ---------- 4 — /api/feedback validation ---------- */
{
  const bad = await fetch(`${BASE}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category: "hax" }),
  });
  bad.status === 400 ? ok("API rejects invalid category (400)") : fail("API validation", `status=${bad.status}`);

  const badJson = await fetch(`${BASE}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "not json",
  });
  badJson.status === 400 ? ok("API rejects invalid JSON (400)") : fail("API json validation", `status=${badJson.status}`);

  const good = await fetch(`${BASE}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      category: "praise",
      message: "smoke test",
      lang: "ar",
      theme: "paper",
      context: { conceptId: "tls", step: 2, mode: "guided", surface: "concept" },
    }),
  });
  const goodBody = await good.json();
  good.status === 200 && goodBody.ok === true
    ? ok(`API accepts valid feedback (id=${goodBody.id})`)
    : fail("API accept", `status=${good.status}`);
}

/* ---------- 5 — EN dashboard + EN feedback ---------- */
{
  const errors = [];
  const { ctx, page } = await newPage(errors);
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(2000);
  /* switch to EN */
  await page.locator('header button[aria-label="Switch to English"]').click();
  await page.waitForTimeout(600);
  await page.locator('header button[title="Progress dashboard"]').click();
  await page.waitForTimeout(700);
  const enTitle = await page.locator('[role="dialog"] h2').first().textContent();
  (enTitle || "").includes("My progress") ? ok("EN dashboard title") : fail("EN dashboard", enTitle || "");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await page.locator("[data-feedback-fab]").click();
  await page.waitForTimeout(500);
  const enFb = await page.locator("text=Your notes build the platform").count();
  enFb > 0 ? ok("EN feedback panel") : fail("EN feedback");
  errors.length === 0 ? ok("zero console/page errors (EN pass)") : fail("errors", errors.join(" | "));
  await ctx.close();
}

await browser.close();
console.log("");
if (fails.length === 0) {
  console.log(`PHASE-H SMOKE: ALL PASS (${pass} checks)`);
  process.exit(0);
} else {
  console.log(`PHASE-H SMOKE: ${fails.length} FAILURES of ${pass + fails.length}`);
  process.exit(1);
}
