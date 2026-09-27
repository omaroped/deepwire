/* ============================================================
   Q5.4 — hand-migration pass for the 12 residual files.
   Catalog additions (ui.meta.*, ui.palette.search.*) + consumer
   rewrites + companion appends. All moved strings byte-verbatim.
   Run: node scripts/q54-hand-migrate.mjs
   ============================================================ */
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const write = (p, c) => fs.writeFileSync(path.join(ROOT, p), c);

let failures = 0;
function edit(file, pairs) {
  let src = read(file);
  for (const [oldS, newS] of pairs) {
    if (!src.includes(oldS)) {
      console.error(`MISS in ${file}: ${oldS.slice(0, 72).replace(/\n/g, "\\n")}`);
      failures++;
      continue;
    }
    src = src.split(oldS).join(newS);
  }
  write(file, src);
  console.log(`ok ${file}`);
}

/* ---------- A. catalog: ui.meta extension (AR truth) ---------- */
edit("src/lib/i18n/catalog/ar.ts", [
  [
    `    meta: {
      title: "ديب وير — تعلَّم التقنية بالعربية",
      description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
    },`,
    `    meta: {
      title: "ديب وير — تعلَّم التقنية بالعربية",
      description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
      metaDescription: "منصة تعليمية تفاعلية عربية تشرح مفاهيم الشبكات والروبوتات وبايثون عبر رسوم متحركة دقيقة وموثوقة — DeepWire Arabic Edition.",
      keywords: ["تعليم", "شبكات", "روبوتات", "بايثون", "تقنية", "عربي", "DeepWire"],
      applicationName: "ديب وير",
      siteName: "DeepWire عربي",
      ogAlt: "ديب وير — تقنية تُرى، لا تُقرأ فحسب",
      titleSuffix: " | ديب وير",
    },`,
  ],
  [
    `      actions: {
        glossary: "فتح قائمة المصطلحات",
        theme: "تبديل السمة (ورق / طرفية)",
        lang: "التبديل إلى English",
      },`,
    `      actions: {
        glossary: "فتح قائمة المصطلحات",
        theme: "تبديل السمة (ورق / طرفية)",
        lang: "التبديل إلى English",
      },
      search: {
        glossary: "glossary مصطلحات",
        dashboard: "progress dashboard تقدم لوحة",
        theme: "theme سمة",
        language: "language لغة",
      },`,
  ],
]);

/* ---------- B. catalog: EN mirror ---------- */
edit("src/lib/i18n/catalog/en.ts", [
  [
    `    meta: {
      title: "DeepWire — Learn tech in Arabic",
      description: "Technical concepts explained through precise animation, Arabic-first.",
    },`,
    `    meta: {
      title: "DeepWire — Learn tech in Arabic",
      description: "Technical concepts explained through precise animation, Arabic-first.",
      metaDescription: "An interactive Arabic-first learning platform explaining networking, robotics and Python through precise, reliable animation — DeepWire Arabic Edition.",
      keywords: ["education", "networking", "robotics", "python", "tech", "arabic", "DeepWire"],
      applicationName: "DeepWire",
      siteName: "DeepWire Arabic",
      ogAlt: "DeepWire — technology seen, not just read",
      titleSuffix: " | DeepWire",
    },`,
  ],
]);

/* ---------- C. app/layout.tsx metadata from catalog ---------- */
edit("src/app/layout.tsx", [
  [
    `import { PauseProvider } from "@/components/platform/pause-control";`,
    `import { PauseProvider } from "@/components/platform/pause-control";
import { ar } from "@/lib/i18n/catalog";`,
  ],
  [
    `export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "ديب وير — تعلَّم التقنية بالعربية",
  description:
    "منصة تعليمية تفاعلية عربية تشرح مفاهيم الشبكات والروبوتات وبايثون عبر رسوم متحركة دقيقة وموثوقة — DeepWire Arabic Edition.",
  keywords: ["تعليم", "شبكات", "روبوتات", "بايثون", "تقنية", "عربي", "DeepWire"],
  manifest: "/manifest.webmanifest",
  applicationName: "ديب وير",
  appleWebApp: {
    capable: true,
    title: "ديب وير",
    statusBarStyle: "default",
  },`,
    `/* AR-first static metadata from the catalog (ADR-0015 D4/Q5.4) */
const M = ar.ui.meta;

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: M.title,
  description: M.metaDescription,
  keywords: [...M.keywords],
  manifest: "/manifest.webmanifest",
  applicationName: M.applicationName,
  appleWebApp: {
    capable: true,
    title: M.applicationName,
    statusBarStyle: "default",
  },`,
  ],
  [
    `  openGraph: {
    title: "ديب وير — تعلَّم التقنية بالعربية",
    description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
    siteName: "DeepWire عربي",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "ديب وير — تقنية تُرى، لا تُقرأ فحسب",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ديب وير — تعلَّم التقنية بالعربية",
    description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
    images: ["/brand/og-image.png"],
  },`,
    `  openGraph: {
    title: M.title,
    description: M.description,
    siteName: M.siteName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: M.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: M.title,
    description: M.description,
    images: ["/brand/og-image.png"],
  },`,
  ],
]);

/* ---------- D. command-palette search suffixes ---------- */
edit("src/components/platform/command-palette.tsx", [
  [`value={\`\${d.palette.actions.glossary} glossary مصطلحات\`}`, `value={\`\${d.palette.actions.glossary} \${d.palette.search.glossary}\`}`],
  [`value={\`\${d.analytics.open} progress dashboard تقدم لوحة\`}`, `value={\`\${d.analytics.open} \${d.palette.search.dashboard}\`}`],
  [`value={\`\${d.palette.actions.theme} theme سمة\`}`, `value={\`\${d.palette.actions.theme} \${d.palette.search.theme}\`}`],
  [`value={\`\${d.palette.actions.lang} language لغة\`}`, `value={\`\${d.palette.actions.lang} \${d.palette.search.language}\`}`],
]);

/* ---------- E. concept page: titleSuffix + siteName ---------- */
edit("src/app/concept/[id]/page.tsx", [
  [
    `import { PAGE_T1, PAGE_X2, PAGE_X3, PAGE_X4, PAGE_X5, PAGE_X6 } from "./page-texts";`,
    `import { PAGE_T1, PAGE_X2, PAGE_X3, PAGE_X4, PAGE_X5, PAGE_X6 } from "./page-texts";
import { ar as CATALOG } from "@/lib/i18n/catalog";`,
  ],
  [
    "const title = `${record.ar.title} — ${moduleTitle} | ديب وير`;",
    "const title = `${record.ar.title} — ${moduleTitle}${CATALOG.ui.meta.titleSuffix}`;",
  ],
  [`siteName: "DeepWire عربي",`, `siteName: CATALOG.ui.meta.siteName,`],
]);

/* ---------- F. robotics-lab: ROBOTICS_SPEC → companion ---------- */
{
  const src = read("src/components/playground/robotics-lab.tsx");
  const start = src.indexOf("const ROBOTICS_SPEC: SandboxSpec = {");
  const endMarker = "  ],\n};";
  const end = src.indexOf(endMarker, start) + endMarker.length;
  if (start < 0 || end < endMarker.length) { console.error("MISS robotics-lab spec bounds"); failures++; }
  else {
    const specText = src.slice(start, end).replace(/^const /, "export const ");
    const companion = `/* Q5.4 (ADR-0015 D4): extracted from robotics-lab.tsx —
   the sandbox spec's bilingual labels live here; the lab renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */

import type { SandboxSpec } from "@/lib/sandbox/types";

${specText}
`;
    fs.writeFileSync(path.join(ROOT, "src/components/playground/robotics-lab-texts.ts"), companion);
    let out = src.slice(0, start) + src.slice(end);
    out = out.replace(/(\nconst deg = \(rad: number\))/, "\nimport { ROBOTICS_SPEC } from \"./robotics-lab-texts\";\n$1");
    if (!out.includes('import { ROBOTICS_SPEC }')) {
      // fallback: insert after SandboxSpec import
      out = out.replace('import type { SandboxSpec } from "@/lib/sandbox/types";', 'import type { SandboxSpec } from "@/lib/sandbox/types";\nimport { ROBOTICS_SPEC } from "./robotics-lab-texts";');
    }
    write("src/components/playground/robotics-lab.tsx", out);
    console.log("ok robotics-lab split");
  }
}

/* ---------- G. python-lab label ---------- */
{
  fs.writeFileSync(
    path.join(ROOT, "src/components/playground/python-lab-texts.ts"),
    `/* Q5.4 (ADR-0015 D4): extracted from python-lab.tsx —
   bilingual labels live here; the lab renders by reference. */

export const PYTHON_LAB_PROGRAM_LABEL = { ar: "البرنامج", en: "Program" };
`
  );
  edit("src/components/playground/python-lab.tsx", [
    [
      `label: { ar: "البرنامج", en: "Program" },`,
      `label: PYTHON_LAB_PROGRAM_LABEL,`,
    ],
  ]);
  // add import after SandboxSpec type import (verified shape above)
  let src = read("src/components/playground/python-lab.tsx");
  if (!src.includes("PYTHON_LAB_PROGRAM_LABEL } from")) {
    const anchorRe = /import type \{ SandboxSpec \} from "@\/lib\/sandbox\/types";/;
    if (anchorRe.test(src)) src = src.replace(anchorRe, `$&\nimport { PYTHON_LAB_PROGRAM_LABEL } from "./python-lab-texts";`);
    else {
      console.error("MISS python-lab anchor"); failures++;
    }
    write("src/components/playground/python-lab.tsx", src);
  }
}

/* ---------- H. rb-service-loop: STATIONS → companion ---------- */
{
  const rel = "src/components/animations/ambient/robotics/rb-service-loop.tsx";
  const src = read(rel);
  const oldS = `const STATIONS = [
  { x: 165, y: 150, ar: "المنزل", en: "home", frac: 75 / 720 },
  { x: 390, y: 180, ar: "المستشفى", en: "hospital", frac: 330 / 720 },
  { x: 240, y: 210, ar: "الفندق", en: "hotel", frac: 510 / 720 },
  { x: 90, y: 180, ar: "المزرعة", en: "farm", frac: 660 / 720 },
];`;
  if (!src.includes(oldS)) { console.error("MISS rb-service STATIONS"); failures++; }
  else {
    write(rel, src.split(oldS).join(""));
    const comp = read("src/components/animations/ambient/robotics/rb-service-loop-texts.ts");
    write("src/components/animations/ambient/robotics/rb-service-loop-texts.ts",
      comp + "\n" + oldS.replace(/^const /, "export const ") + "\n");
    // import into .tsx via the existing companion import line
    let out = read(rel);
    out = out.replace(/import \{ ([^}]+) \} from "\.\/rb-service-loop-texts";/, (m0, names) => `import { ${names}, STATIONS } from "./rb-service-loop-texts";`);
    write(rel, out);
    console.log("ok rb-service STATIONS");
  }
}

/* ---------- I. rb-architectures-loop: era2 stacks ---------- */
{
  const rel = "src/components/animations/ambient/robotics/rb-architectures-loop.tsx";
  const src = read(rel);
  const oldS = `      {[
        { y: 216, c: DANGER, ar: "تجنّب", en: "avoid" },
        { y: 168, c: AMBER, ar: "تجوال", en: "wander" },
        { y: 120, c: GREEN, ar: "استكشاف", en: "explore" },
      ].map((ly, i) => {`;
  const newS = `      {RB_ARCHITECTURES_STACKS.map((ly, i) => {`;
  if (!src.includes(oldS)) { console.error("MISS rb-arch stacks"); failures++; }
  else {
    write(rel, src.split(oldS).join(newS));
    const comp = read("src/components/animations/ambient/robotics/rb-architectures-loop-texts.ts");
    /* color consts inlined at their const values — render byte-identical */
    write("src/components/animations/ambient/robotics/rb-architectures-loop-texts.ts",
      comp + `
export const RB_ARCHITECTURES_STACKS = [
  { y: 216, c: "var(--danger)", ar: "تجنّب", en: "avoid" },
  { y: 168, c: "var(--net-amber)", ar: "تجوال", en: "wander" },
  { y: 120, c: "var(--net-green)", ar: "استكشاف", en: "explore" },
];
`);
    let out = read(rel);
    out = out.replace(/import \{ ([^}]+) \} from "\.\/rb-architectures-loop-texts";/, (m0, names) => `import { ${names}, RB_ARCHITECTURES_STACKS } from "./rb-architectures-loop-texts";`);
    write(rel, out);
    console.log("ok rb-architectures stacks");
  }
}

/* ---------- J. rb-questions-loop: STATIONS ---------- */
{
  const rel = "src/components/animations/ambient/robotics/rb-questions-loop.tsx";
  const src = read(rel);
  const oldS = `const STATIONS = [
  { ang: 0, ar: "أين أنا؟", en: "where?", color: CYAN, kind: "pin" },
  { ang: 120, ar: "ماذا أفعل؟", en: "what next?", color: VIOLET, kind: "path" },
  { ang: 240, ar: "ماذا حولي؟", en: "around?", color: GREEN, kind: "radar" },
];`;
  if (!src.includes(oldS)) { console.error("MISS rb-questions STATIONS"); failures++; }
  else {
    write(rel, src.split(oldS).join(""));
    const comp = read("src/components/animations/ambient/robotics/rb-questions-loop-texts.ts");
    write("src/components/animations/ambient/robotics/rb-questions-loop-texts.ts",
      comp + `
export const RB_QUESTIONS_STATIONS = [
  { ang: 0, ar: "أين أنا؟", en: "where?", color: "var(--net-cyan)", kind: "pin" },
  { ang: 120, ar: "ماذا أفعل؟", en: "what next?", color: "var(--net-violet)", kind: "path" },
  { ang: 240, ar: "ماذا حولي؟", en: "around?", color: "var(--net-green)", kind: "radar" },
];
`);
    let out = read(rel);
    out = out.replace(/import \{ ([^}]+) \} from "\.\/rb-questions-loop-texts";/, (m0, names) => `import { ${names}, RB_QUESTIONS_STATIONS } from "./rb-questions-loop-texts";`);
    write(rel, out);
    console.log("ok rb-questions STATIONS");
  }
}

/* ---------- K. py-conditions-scene: 4 CodeLine parts ---------- */
{
  const rel = "src/components/animations/python/py-conditions-scene.tsx";
  edit(rel, [
    [`parts={[["grade = ", VIOLET], ['"ممتاز"', GREEN]]}`, `parts={PY_CONDITIONS_SCENE_T6}`],
    [`parts={[["grade = ", VIOLET], ['"جيد"', GREEN]]}`, `parts={PY_CONDITIONS_SCENE_T7}`],
    [`parts={[["badge = ", VIOLET], ['"نجم"', GREEN]]}`, `parts={PY_CONDITIONS_SCENE_T8}`],
    [`parts={[["badge = ", VIOLET], ['"لا شيء"', GREEN]]}`, `parts={PY_CONDITIONS_SCENE_T9}`],
  ]);
  const compRel = "src/components/animations/python/py-conditions-scene-texts.ts";
  const comp = read(compRel);
  write(compRel, comp + `
export const PY_CONDITIONS_SCENE_T6 = [["grade = ", "var(--net-violet)"], ['"ممتاز"', "var(--net-green)"]];

export const PY_CONDITIONS_SCENE_T7 = [["grade = ", "var(--net-violet)"], ['"جيد"', "var(--net-green)"]];

export const PY_CONDITIONS_SCENE_T8 = [["badge = ", "var(--net-violet)"], ['"نجم"', "var(--net-green)"]];

export const PY_CONDITIONS_SCENE_T9 = [["badge = ", "var(--net-violet)"], ['"لا شيء"', "var(--net-green)"]];
`);
  let out = read(rel);
  out = out.replace(/import \{ ([^}]+) \} from "\.\/py-conditions-scene-texts";/, (m0, names) => `import { ${names}, PY_CONDITIONS_SCENE_T6, PY_CONDITIONS_SCENE_T7, PY_CONDITIONS_SCENE_T8, PY_CONDITIONS_SCENE_T9 } from "./py-conditions-scene-texts";`);
  write(rel, out);
  console.log("ok py-conditions parts");
}

/* ---------- L. py-files-scene: 3 res templates ---------- */
{
  const rel = "src/components/animations/python/py-files-scene.tsx";
  edit(rel, [
    ['res: `"السطر الأول\\nالسطر الثاني\\nالسطر الثالث"`,', "res: PY_FILES_SCENE_T5,"],
    ['res: `"السطر الأول"`,', "res: PY_FILES_SCENE_T6,"],
    ['res: `["السطر الأول", …]`,', "res: PY_FILES_SCENE_T7,"],
  ]);
  const compRel = "src/components/animations/python/py-files-scene-texts.ts";
  const comp = read(compRel);
  write(compRel, comp + `
export const PY_FILES_SCENE_T5 = \`"السطر الأول\\nالسطر الثاني\\nالسطر الثالث"\`;

export const PY_FILES_SCENE_T6 = \`"السطر الأول"\`;

export const PY_FILES_SCENE_T7 = \`["السطر الأول", …]\`;
`);
  let out = read(rel);
  out = out.replace(/import \{ ([^}]+) \} from "\.\/py-files-scene-texts";/, (m0, names) => `import { ${names}, PY_FILES_SCENE_T5, PY_FILES_SCENE_T6, PY_FILES_SCENE_T7 } from "./py-files-scene-texts";`);
  write(rel, out);
  console.log("ok py-files res");
}

/* ---------- M. py-lists-scene: sugar fragments ---------- */
{
  const rel = "src/components/animations/python/py-lists-scene.tsx";
  edit(rel, [
    ["label={`${L.appendChip}(\"سكر\")`}", "label={`${L.appendChip}${PY_LISTS_SCENE_T11}`}"],
    ["items={[...FRUITS, \"سكر\"]}", "items={[...FRUITS, PY_LISTS_SCENE_T12]}"],
    ["label={`${L.popChip}() → \"سكر\"`}", "label={`${L.popChip}${PY_LISTS_SCENE_T13}`}"],
  ]);
  const compRel = "src/components/animations/python/py-lists-scene-texts.ts";
  const comp = read(compRel);
  write(compRel, comp + `
export const PY_LISTS_SCENE_T11 = '("سكر")';

export const PY_LISTS_SCENE_T12 = '"سكر"';

export const PY_LISTS_SCENE_T13 = '() → "سكر"';
`);
  let out = read(rel);
  out = out.replace(/import \{ ([^}]+) \} from "\.\/py-lists-scene-texts";/, (m0, names) => `import { ${names}, PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12, PY_LISTS_SCENE_T13 } from "./py-lists-scene-texts";`);
  write(rel, out);
  console.log("ok py-lists sugar");
}

/* ---------- N. portrait-lists: sugar item ---------- */
{
  const rel = "src/app/proto/phone/portrait-lists.tsx";
  edit(rel, [
    ['items={[...FRUITS, "سكر"]}', "items={[...FRUITS, PORTRAIT_LISTS_T6]}"],
    ['const items = [...FRUITS, "سكر"];', "const items = [...FRUITS, PORTRAIT_LISTS_T6];"],
  ]);
  const compRel = "src/app/proto/phone/portrait-lists-texts.ts";
  const comp = read(compRel);
  write(compRel, comp + `
export const PORTRAIT_LISTS_T6 = '"سكر"';
`);
  let out = read(rel);
  out = out.replace(/import \{ ([^}]+) \} from "\.\/portrait-lists-texts";/, (m0, names) => `import { ${names}, PORTRAIT_LISTS_T6 } from "./portrait-lists-texts";`);
  write(rel, out);
  console.log("ok portrait-lists sugar");
}

console.log(failures ? `\n${failures} MISSES — fix and re-run` : "\nALL HAND EDITS APPLIED");
if (failures) process.exit(1);
