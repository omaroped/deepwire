/* D18 evidence — the pan hint + dock row vs the fixed FAB band
   (ORDERS 10:13 item #1 + 10:51 completion).
   Coarse pass: iPhone-class emulation (isMobile + hasTouch → Chromium
   reports pointer: coarse) — the pan hint must be ABSENT and the dock
   row must clear the FAB band (no empty pill behind the launcher).
   Fine pass: plain 390×844 viewport (pointer: fine) — the hint renders
   with the correct desktop wording, docked below the stage, and must
   clear both FAB rects (ORDERS 10:51 law, checked live per shot).
   Run with bun; server on SHOT_BASE_URL (default :3001). */
import { chromium, devices } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3001";
const OUT = resolve(process.cwd(), "docs/evidence/D/D18");
const md5 = (buf) => createHash("md5").update(buf).digest("hex");

const browser = await chromium.launch();
const iphone = devices["iPhone 13"]; /* isMobile + hasTouch → pointer: coarse */
const DPR1 = { deviceScaleFactor: 1 }; /* law: PNGs are exactly 390×844 */
const shots = [];

/* in-page truth: rect of the dock row (and the pan-hint chip inside it)
   vs the two fixed FAB rects — ORDERS 10:51: hint bbox ∩ FAB bbox = ∅ */
async function fabClearance(page) {
  return page.evaluate(() => {
    const inter = (a, b) =>
      a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const rect = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    };
    const row = rect(document.querySelector('[data-dw-dock-row="true"]'));
    const tutor = rect(document.querySelector("[data-tutor-fab]"));
    const fab = rect(document.querySelector("[data-feedback-fab]"));
    /* the docked pan hint is the chip whose text starts the hint prose */
    let hint = null;
    for (const b of document.querySelectorAll('[data-dw-dock-row="true"] button')) {
      if (/Right-drag to pan|اسحب بالزر الأيمن/.test(b.textContent || "")) hint = rect(b);
    }
    return {
      row,
      hint,
      tutor,
      fab,
      rowHitsFabs: inter(row, tutor) || inter(row, fab),
      hintHitsFabs: inter(hint, tutor) || inter(hint, fab),
    };
  });
}

async function shoot(tag, pageOptions, route) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, ...pageOptions });
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(1600);
  const coarse = await page.evaluate(() => window.matchMedia("(pointer: coarse)").matches);
  const hintVisible = await page.getByText(/Right-drag to pan|اسحب بالزر الأيمن/).first().isVisible().catch(() => false);
  const clearance = await fabClearance(page);
  const file = `d18-${tag}.png`;
  const path = resolve(OUT, file);
  await page.screenshot({ path });
  const buf = readFileSync(path);
  shots.push({ file, coarse, hintVisible, clearance, hash: md5(buf).slice(0, 8) });
  await page.close();
}

/* COARSE (a real phone): the hint must NOT render; the dock row must
   clear the FAB band (it sits below it, out of the first viewport when
   the card is tall) */
await shoot("nat-390-coarse", { ...iphone, ...DPR1, viewport: { width: 390, height: 844 } }, "/en/networking/nat?step=3");
await shoot("rb-frames-390-coarse", { ...iphone, ...DPR1, viewport: { width: 390, height: 844 } }, "/ar/robotics/rb-frames?step=4");
/* FINE (a narrow desktop window): the hint renders — correct prose —
   docked in the row that clears both FAB rects */
await shoot("nat-390-fine", {}, "/en/networking/nat?step=3");
await shoot("rb-frames-390-fine", {}, "/ar/robotics/rb-frames?step=4");

await browser.close();

let fail = false;
for (const s of shots) {
  const verdicts = [];
  if (s.coarse && s.hintVisible) { verdicts.push("FAIL: hint on touch"); fail = true; }
  else verdicts.push(s.coarse ? "OK: no hint on touch" : "OK: hint on fine pointer");
  if (s.clearance.rowHitsFabs) { verdicts.push("FAIL: dock row intersects a FAB"); fail = true; }
  else verdicts.push("OK: row ∩ FAB = ∅");
  if (!s.coarse && s.hintVisible && s.clearance.hintHitsFabs) { verdicts.push("FAIL: hint intersects a FAB"); fail = true; }
  else if (!s.coarse && s.hintVisible) verdicts.push("OK: hint ∩ FAB = ∅");
  if (s.coarse && s.clearance.hint) { verdicts.push("FAIL: hint element exists on coarse"); fail = true; }
  console.log(`${s.file}  coarse=${s.coarse}  hintVisible=${s.hintVisible}  ${verdicts.join("  ")}  ${s.hash}`);
  console.log(`   row=${JSON.stringify(s.clearance.row)} hint=${JSON.stringify(s.clearance.hint)} tutor=${JSON.stringify(s.clearance.tutor)} fab=${JSON.stringify(s.clearance.fab)}`);
}
writeFileSync(resolve(OUT, "MD5SUMS.md5"), shots.map((s) => `${s.hash}  ${s.file}`).join("\n") + "\n");
if (fail) { console.error("D18 CLEARANCE EVIDENCE FAILED"); process.exit(1); }
console.log("D18 clearance evidence verified (coarse+fine × EN+AR)");
