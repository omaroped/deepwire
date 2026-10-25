/*
 * PY CODE-LTR RENDER — the RENDER truth for the Q3.5 data-dw-code
 * contract (Director ORDERS 18:04 #3: "the tests are fake green ...
 * Add a render check"). The source-level law (py-code-ltr.test.mjs)
 * pins that the attribute is WRITTEN; this test proves what the
 * attribute RENDERS as.
 *
 *   Run: bun tests/ci/py-code-ltr-render.test.mjs
 *
 * How: server-render ALL FIFTEEN py-*-loop components (the same
 * renderToStaticMarkup path the site's SSR uses) into one fixture
 * page, plus a MUST-FAIL CONTROL — the exact pre-fix rendering, a
 * code line painted with direction:rtl — and run the visual-truth
 * detector's codeorder probe over the fixture:
 *   - the control MUST be flagged (the detector is not vacuous; this
 *     is the "red on the old behaviour" proof, in-run);
 *   - every data-dw-code node of the 15 real loops must read LTR
 *     (its first character's on-screen x ≤ its last character's).
 * A loop whose isolate ever leaks rtl fails here — the learner sees
 * the same reversal the probe does.
 */
import { spawnSync } from "node:child_process";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");

/* the fifteen real loops, server-rendered exactly as the site does */
const LOOPS = [
  ["py-loops", "PyLoopsLoop"], ["py-functions", "PyFunctionsLoop"],
  ["py-tuples", "PyTuplesLoop"], ["py-dicts", "PyDictsLoop"],
  ["py-oop", "PyOopLoop"], ["py-conditions", "PyConditionsLoop"],
  ["py-exceptions", "PyExceptionsLoop"], ["py-files", "PyFilesLoop"],
  ["py-lists", "PyListsLoop"], ["py-modules", "PyModulesLoop"],
  ["py-sets", "PySetsLoop"], ["py-types", "PyTypesLoop"],
  ["py-operators", "PyOperatorsLoop"], ["py-libraries", "PyLibrariesLoop"],
  ["py-variables", "PyVariablesLoop"],
];

const sections = [];
let marked = 0;
for (const [slug, name] of LOOPS) {
  const mod = await import(`${root}/src/components/animations/ambient/python/${slug}-loop.tsx`);
  const Comp = mod[name];
  if (typeof Comp !== "function") throw new Error(`${slug}: export ${name} missing`);
  for (const lang of ["ar", "en"]) {
    const html = renderToStaticMarkup(React.createElement(Comp, { lang }));
    marked += (html.match(/data-dw-code="true"/g) || []).length;
    sections.push(`<div style="width:480px">${html}</div>`);
  }
}
if (marked < 40) throw new Error(`the SSR carried only ${marked} data-dw-code nodes — the sweep props are gone`);

/* the MUST-FAIL control: the exact pre-fix rendering — a code line
   whose node carries direction:rtl (what textDir did to Latin-led
   mixed strings before the code mode existed). The probe MUST flag
   it, proving the check sees the reversal a learner sees. */
const control = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 60" width="480" height="60" style="direction:ltr">
  <rect x="0" y="0" width="480" height="60" fill="#fff"/>
  <text x="240" y="30" font-size="16" text-anchor="middle" data-dw-code="true" style="direction:rtl;unicode-bidi:isolate;white-space:pre" fill="#111">f.write("السطر الأول")</text>
</svg>`;

const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;display:flex;flex-wrap:wrap}div{margin:2px}</style>${control}${sections.join("\n")}`;

const dir = mkdtempSync(join(tmpdir(), "dw-codeltr-"));
const file = join(dir, "fixture.html");
writeFileSync(file, html);

const proc = spawnSync(
  "bun",
  ["scripts/visual-truth.mjs", "--fixture", file, "--checks", "codeorder"],
  { cwd: root, encoding: "utf8", timeout: 120_000 }
);

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};
const out = proc.stdout ?? "";
/* the fixture mode reports findings as per-check log lines — count
   the codeorder lines: exactly ONE (the control), and it is the
   control's string */
const coLines = out.split("\n").filter((l) => /\[fixture\] codeorder:/.test(l));
expect("detector run completed", proc.status === 0 || proc.status === 2);
expect("the MUST-FAIL control (a rtl code line) is flagged", coLines.length >= 1 && coLines[0].includes("f.write"));
expect(
  "the ONLY codeorder finding is the control — all 15 loops × 2 langs render their code lines LTR",
  coLines.length === 1,
);

rmSync(dir, { recursive: true, force: true });

if (failures > 0) console.log("CODEORDER LINES:", coLines.slice(0, 6).join(" | ").slice(0, 800));
console.log(failures === 0 ? `py-code-ltr render: PASS (${marked} data-dw-code nodes over 30 renders)` : `py-code-ltr render: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
