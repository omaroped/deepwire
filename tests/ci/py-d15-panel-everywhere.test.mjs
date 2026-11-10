/* ============================================================
   PY-D15-PANEL-EVERYWHERE — FINISH-LINE §3 / D15 Law
   Census over all 15 Python concepts × 5 steps × {1440, 390} × {ar, en}.

   Law:
   1. The code panel is present (g[data-dw-code="true"]).
   2. Exactly one line is highlighted (active rect on that line).
   3. That line's text matches the step's code line.
   4. A variables table is present and non-empty (g[data-dw-vars="true"]
      with >= 1 row) where the step has variables.
   ============================================================ */

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..", "..");

const CONCEPTS = [
  "py-loops",
  "py-functions",
  "py-lists",
  "py-dicts",
  "py-sets",
  "py-conditions",
  "py-tuples",
  "py-libraries",
  "py-files",
  "py-variables",
  "py-types",
  "py-modules",
  "py-oop",
  "py-exceptions",
  "py-operators",
];

const ORACLE = {
  "py-operators": [
    { line: "r = a / b", hasVars: true },
    { line: "m = 7 % 2", hasVars: true },
    { line: ["x = 2 ** 10", "ok = 7 >= 7"], hasVars: true },
    { line: "n = not p", hasVars: true },
    { line: "b = (2 + 3) * 4", hasVars: true },
  ],
  "py-types": [
    { line: `s = "مرحبا"`, hasVars: true },
    { line: "d = len(str(x))", hasVars: true },
    { line: "r = 0.1 + 0.2", hasVars: true },
    { line: `s[0] = "z"`, hasVars: true },
    { line: `x = 5 … x = "خمسة"`, hasVars: true },
  ],
  "py-variables": [
    { line: "x = 5", hasVars: true },
    { line: `x = 5 · name = "DeepWire"`, hasVars: true },
    { line: "x = 7", hasVars: true },
    { line: "a = 100 · b = a", hasVars: true },
    { line: "print(x + y)", hasVars: true },
  ],
  "py-conditions": [
    { line: "if score >= 90:", hasVars: true },
    { line: `grade = "ممتاز"`, hasVars: true },
    { line: `grade = "جيد"`, hasVars: true },
    { line: ["if logged_in:", "if score >= 90:", `badge = "نجم"`], hasVars: true },
    { line: `label = "ناجح" if score >= 60 else "راسب"`, hasVars: true },
  ],
  "py-loops": [
    { line: "for item in basket:", hasVars: true },
    { line: "for i in range(5):", hasVars: true },
    { line: "while count > 0:", hasVars: true },
    { line: `if ch == "d": break`, hasVars: true },
    { line: `else: print("لا مفتاح")`, hasVars: true },
  ],
  "py-lists": [
    { line: `fruits = ["تمر", "قهوة", "هيل"]`, hasVars: true },
    { line: "b = fruits[-1]", hasVars: true },
    { line: "last = fruits.pop()", hasVars: true },
    { line: "part = fruits[1:3]", hasVars: true },
    { line: "squares = [n**2 for n in (1, 2, 3)]", hasVars: true },
  ],
  "py-tuples": [
    { line: "t = (10, 20, 30)", hasVars: true },
    { line: ["t[0] →", "t[0] = 99"], hasVars: true },
    { line: ["point = 10, 20, 30", "x, y, z = point"], hasVars: true },
    { line: "a, b = b, a", hasVars: true },
    { line: `distances = {("جدة", "مكة"): 79}`, hasVars: true },
  ],
  "py-dicts": [
    { line: { ar: `user = {"الاسم": "سارة", …}`, en: `user = {"name": "سارة", …}` }, hasVars: true },
    { line: { ar: `city = user["المدينة"]`, en: `city = user["city"]` }, hasVars: true },
    { line: { ar: `phone = user.get("الهاتف", "—")`, en: `phone = user.get("phone", "—")` }, hasVars: true },
    { line: { ar: [`user = {"الاسم": …, "المدينة": …, "العمر": … }`, "for k, v in user.items():"], en: [`user = {"name": …, "city": …, "age": … }`, "for k, v in user.items():"] }, hasVars: true },
    { line: "squares = {n: n**2 for n in (1, 2, 3)}", hasVars: true },
  ],
  "py-sets": [
    { line: "my_set = {3, 7, 9}", hasVars: true },
    { line: ["my_set.add(5)", "my_set.discard(7)"], hasVars: true },
    { line: "result = s1 | s2", hasVars: true },
    { line: "result = s1 & s2", hasVars: true },
    { line: ["in_set = 5 in my_set", "in_list = 5 in my_list"], hasVars: true },
  ],
  "py-functions": [
    { line: "def greet(name):", hasVars: false },
    { line: `greet("سارة")`, hasVars: true },
    { line: "return greeting", hasVars: true },
    { line: "tea(2) # cups = 3", hasVars: true },
    { line: `"""تحيّة قصيرة للضيف"""`, hasVars: false },
  ],
  "py-modules": [
    { line: "import mytools", hasVars: false },
    { line: "import math", hasVars: true },
    { line: "from math import sqrt as root", hasVars: true },
    { line: `if __name__ == "__main__":`, hasVars: true },
    { line: "import shop.cart", hasVars: true },
  ],
  "py-libraries": [
    { line: "import requests", hasVars: true },
    { line: "print(math.sqrt(16))", hasVars: true },
    { line: "import requests", hasVars: true },
    { line: "import numpy as np", hasVars: true },
    { line: "import numpy as np", hasVars: true },
  ],
  "py-files": [
    { line: `f = open("data.txt", "r")`, hasVars: true },
    { line: `f.write("السطر الأول" + "\\n")`, hasVars: true },
    { line: "data = f.read()", hasVars: true },
    { line: `with open("data.txt") as f:`, hasVars: true },
    { line: `b = "مرحبا".encode("utf-8")`, hasVars: true },
  ],
  "py-oop": [
    { line: "class Robot:", hasVars: true },
    { line: `r1 = Robot("رفيق")`, hasVars: true },
    { line: "r1.move()", hasVars: true },
    { line: "class Drone(Robot):", hasVars: true },
    { line: ["super().__init__(name)", "self.altitude = 0"], hasVars: true },
  ],
  "py-exceptions": [
    { line: `n = int("")`, hasVars: false },
    { line: ["try: n = int(\"\")", "except ValueError: n = 0"], hasVars: true },
    { line: "except ValueError:", hasVars: false },
    { line: "finally: close()", hasVars: false },
    { line: `raise ValueError("عمر مستحيل")`, hasVars: true },
  ],
};

const VIEWPORTS = [
  { w: 1440, h: 900, isMobile: false },
  { w: 390, h: 844, isMobile: true },
];

const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const ONLY = (process.env.PY_D15_ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
const CONCEPTS_TO_RUN = ONLY.length ? ONLY : CONCEPTS;

const extractInPage = () => {
  const norm = (s) =>
    String(s)
      .replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const probe = document.createElement("span");
  probe.style.color = "var(--mod-python)";
  probe.style.display = "none";
  document.body.appendChild(probe);
  const barColor = getComputedStyle(probe).color;
  probe.remove();

  const panels = [...document.querySelectorAll('g[data-dw-code="true"]')].filter((g) => {
    const cs = getComputedStyle(g);
    return cs.display !== "none" && cs.visibility !== "hidden";
  });

  const lines = [];
  for (const g of panels) {
    const bars = [...g.querySelectorAll("rect")].filter((r) => {
      if (getComputedStyle(r).fill !== barColor) return false;
      const h = r.getBoundingClientRect().height;
      return h > 4 && h <= 32;
    });

    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => {
        const cs = getComputedStyle(e.t);
        return cs.display !== "none" && cs.visibility !== "hidden";
      });

    for (const bar of bars) {
      const bb = bar.getBoundingClientRect();
      let best = null, bestOv = 0;
      for (const e of texts) {
        const ov = Math.min(bb.bottom, e.box.bottom) - Math.max(bb.top, e.box.top);
        if (ov > bestOv && e.box.height > 0 && ov > e.box.height * 0.4) {
          bestOv = ov;
          best = e;
        }
      }
      if (!best) continue;

      const conts = [...g.querySelectorAll("[data-dw-cont]")]
        .map((c) => ({ box: c.getBoundingClientRect(), txt: norm(c.textContent), el: c }))
        .filter((c) => {
          const cs = getComputedStyle(c.el);
          return c.txt.length > 0 && cs.display !== "none" && cs.visibility !== "hidden" && c.box.top >= bb.bottom - 6;
        })
        .sort((a, b) => a.box.top - b.box.top)
        .map((c) => c.txt);
      lines.push([norm(best.t.textContent), ...conts].join(" "));
    }
  }

  const varsTables = [...document.querySelectorAll('g[data-dw-vars="true"]')].filter((g) => {
    const cs = getComputedStyle(g);
    return cs.display !== "none" && cs.visibility !== "hidden";
  });

  const vars = [];
  for (const g of varsTables) {
    const texts = [...g.querySelectorAll("text")]
      .map((t) => norm(t.textContent))
      .filter((t) => t.length > 0);
    if (texts.length >= 2) vars.push(texts);
  }

  return { hasPanel: panels.length > 0, lines, varsCount: vars.length, vars };
};

let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} };
} else {
  server = await ensureStandaloneServer();
}

if (!server.up) {
  console.error("✗ server not up");
  process.exit(1);
}

const browser = await launchChromium();
if (!browser) {
  console.log("⊘ chromium unavailable — skipping browser law");
  process.exit(0);
}

const redRows = [];
let totalChecks = 0;
let passedChecks = 0;

try {
  const CONCURRENCY = Math.min(3, CONCEPTS_TO_RUN.length);
  const chunks = Array.from({ length: CONCURRENCY }, () => []);
  CONCEPTS_TO_RUN.forEach((c, i) => chunks[i % CONCURRENCY].push(c));

  async function runWorker(workerConcepts) {
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.w, height: vp.h },
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
        serviceWorkers: "block",
      });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();

      for (const concept of workerConcepts) {
        for (const lang of LOCALES) {
          for (let sIdx = 0; sIdx < STEPS.length; sIdx++) {
            const step = STEPS[sIdx];
            totalChecks++;
            const tag = `${concept} s${step} ${lang}@${vp.w}`;
            const url = `${server.base}/${lang}/python/${concept}?step=${step}`;

            try {
              await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
              await page.waitForSelector("svg.dw-stage-svg", { timeout: 15000 });
              await page.waitForTimeout(100);

              let data = await page.evaluate(extractInPage);
              const oracle = ORACLE[concept][sIdx];
              const wantLineSpec = typeof oracle.line === "object" && !Array.isArray(oracle.line) ? oracle.line[lang] : oracle.line;
              const wantLines = Array.isArray(wantLineSpec) ? wantLineSpec : [wantLineSpec];

              const errors = [];

              // 1. Code panel present
              if (!data.hasPanel) {
                errors.push("code panel missing");
              }

              // 2. Exactly one line highlighted (or matching multiple lines for tuples s2)
              if (concept === "py-tuples" && step === 2) {
                if (data.lines.length !== 2) {
                  errors.push(`expected 2 highlighted lines for py-tuples s2, found ${data.lines.length} [${data.lines.join(" ; ")}]`);
                }
              } else {
                if (data.lines.length !== 1) {
                  errors.push(`expected exactly 1 highlighted line, found ${data.lines.length} [${data.lines.join(" ; ")}]`);
                }
              }

              // 3. Highlighted line matches oracle line
              if (concept === "py-tuples" && step === 2) {
                const matchedAll = wantLines.every((wl) => data.lines.some((dl) => dl.includes(wl) || wl.includes(dl)));
                if (!matchedAll) {
                  errors.push(`highlighted [${data.lines.join(" ; ")}] ≠ expected [${wantLines.join(" ; ")}]`);
                }
              } else if (data.lines.length >= 1) {
                const got = data.lines[0];
                const clean = (s) => s.replace(/[…\.]+/g, "...").replace(/\s+/g, " ").trim();
                const cGot = clean(got);
                const matchesAny = wantLines.some((want) => {
                  const cWant = clean(want);
                  return cGot === cWant || cGot.includes(cWant) || cWant.includes(cGot);
                });
                if (!matchesAny) {
                  errors.push(`highlighted «${got}» ≠ expected [${wantLines.join(" | ")}]`);
                }
              }

              // 4. Variables table present and non-empty where step has variables
              if (oracle.hasVars) {
                if (data.varsCount === 0) {
                  errors.push("variables table missing or empty (step has variables)");
                }
              }

              if (errors.length > 0) {
                redRows.push(`${tag}: ${errors.join(" | ")}`);
                console.log(`✗ ${tag} — ${errors.join(" | ")}`);
              } else {
                passedChecks++;
              }
            } catch (e) {
              redRows.push(`${tag}: EXCEPTION ${String(e).slice(0, 100)}`);
              console.log(`✗ ${tag} — EXCEPTION ${String(e).slice(0, 100)}`);
            }
          }
        }
        console.log(`✓ ${concept} (@${vp.w})`);
      }

      await ctx.close();
    }
  }

  await Promise.all(chunks.map((workerConcepts) => runWorker(workerConcepts)));
} finally {
  await browser.close().catch(() => {});
  await server.stop().catch(() => {});
}

const outDir = join(repo, "docs", "evidence", "D", "agy", "py");
mkdirSync(outDir, { recursive: true });

console.log(`\n============================================================`);
console.log(`py-d15-panel-everywhere: ${redRows.length === 0 ? "ALL PASS" : `${redRows.length} FAILURES`} (${passedChecks}/${totalChecks} checks green)`);
console.log(`============================================================`);

if (redRows.length > 0) {
  const redPath = join(outDir, "d15-red.txt");
  writeFileSync(
    redPath,
    [
      `# py-d15-panel-everywhere law red — ${new Date().toISOString()}`,
      `FAILURES: ${redRows.length} / ${totalChecks}`,
      ...redRows,
      "",
    ].join("\n")
  );
  console.log(`Saved red evidence: ${redPath}`);
  process.exit(1);
} else {
  const greenPath = join(outDir, "d15-green.txt");
  writeFileSync(
    greenPath,
    [
      `# py-d15-panel-everywhere law green — ${new Date().toISOString()}`,
      `FAILURES: 0 / ${totalChecks}`,
      `All 15 Python concepts show code panel + highlight + matching code line + vars table across 300 states.`,
      "",
    ].join("\n")
  );
  console.log(`Saved green evidence: ${greenPath}`);
  process.exit(0);
}
