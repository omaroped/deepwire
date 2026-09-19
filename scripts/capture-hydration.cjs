/* capture the full hydration pageerror for one drone audit state */
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errs.push("console.error: " + m.text());
  });
  await page.goto("http://localhost:3000/audit?scene=dr-four-forces&lang=ar&mode=guided&step=0&stepT=0", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  for (const e of errs) console.log("---- ERROR ----\n" + e.slice(0, 12000));
  if (!errs.length) console.log("no errors captured");
  await browser.close();
})();
