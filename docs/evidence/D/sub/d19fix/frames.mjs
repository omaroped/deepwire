import { chromium } from "playwright";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const routes = ["python/py-lists", "networking/dhcp", "robotics/rb-ik"]; const out = process.argv[2]; 
for (const [tag, port] of [["before", 3122], ["after", 3121]]) for (const loc of ["ar", "en"]) for (const r of routes) for (const step of [1, 3]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:${port}/${loc}/${r}?step=${step}`, { waitUntil: "load" });
  await p.waitForTimeout(5000);
  await p.screenshot({ path: `${out}/${tag}/${loc}-${r.replace("/", "-")}-s${step}.png` });
  await ctx.close();
}
await b.close();
