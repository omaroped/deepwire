/* Q5.3 — byte-parity proof: every string moved from a component into the
   catalog must equal the string that HEAD rendered. Compares the moved
   literals (from git HEAD) against the catalog values. */
import { execSync } from "node:child_process";
import { ar } from "../src/lib/i18n/catalog/ar.ts";

const head = (f) => execSync(`git show HEAD:${f}`, { encoding: "utf8", maxBuffer: 1024 * 1024 * 8 });

const checks = [];
function add(name, headStr, catalogStr) {
  headStr = headStr ?? "<regex-miss>";
  catalogStr = catalogStr ?? "<missing>";
  checks.push({ name, ok: headStr === catalogStr, headStr: headStr.slice(0, 60), catalogStr: catalogStr.slice(0, 60) });
}

/* header.tsx: brand, langToggleAria, langBadge, themeToggleAria, modulesTitle */
{
  const src = head("src/components/platform/header.tsx");
  const pick = (re) => src.match(re)?.[1];
  add("header.brand ar", pick(/lang === "ar" \? "([^"]*)" : "DeepWire"/), ar.ui.header.brand);
  add("header.langToggleAria ar", pick(/aria-label=\{lang === "ar" \? "([^"]*)" : "التبديل إلى العربية"\}/), ar.ui.header.langToggleAria);
  add("header.langBadge ar", pick(/\{lang === "ar" \? "EN" : "ع"\}/), ar.ui.header.langBadge);
  add("header.themeToggleAria ar", pick(/aria-label=\{lang === "ar" \? "([^"]*)" : "Toggle theme"\}/), ar.ui.header.themeToggleAria);
  add("header.modulesTitle ar", pick(/\{lang === "ar" \? "([^"]*)" : "Modules"\}/), ar.ui.header.modulesTitle);
}

/* terms-banner: aria */
{
  const src = head("src/components/platform/terms-banner.tsx");
  add("terms.aria ar", src.match(/aria-label=\{lang === "ar" \? "([^"]*)" : "terms notice"\}/)?.[1], ar.ui.common.termsNoticeAria);
}

/* journey: interactive chip */
{
  const src = head("src/components/platform/journey.tsx");
  add("journey.chip ar", src.match(/\{lang === "ar" \? "([^"]*)" : "interactive"\}/)?.[1], ar.ui.journey.interactiveChip);
}

/* concept-overlay: preparing + lastInModule */
{
  const src = head("src/components/concept/concept-overlay.tsx");
  add("concept.preparing ar", src.match(/\{lang === "ar" \? "([^"]*)" : "Preparing the lesson…"\}/)?.[1], ar.ui.concept.preparing);
  add("concept.lastInModule ar", src.match(/\{lang === "ar" \? "([^"]*)" : "Last concept in this module"\}/)?.[1], ar.ui.concept.lastInModule);
}

/* hero: verified clauses (interpolated) */
{
  const src = head("src/components/platform/hero.tsx");
  const arOld = src.match(/\? `\$\{counts\.contractClauses\} ([^`]*)`/)?.[1];
  add("hero.verifiedClauses ar", arOld, ar.ui.hero.verifiedClauses.replace("{count} ", ""));
}

/* tutor-panel: quick prompts */
{
  const src = head("src/components/concept/tutor-panel.tsx");
  const m = src.match(/lang === "ar"\s*\n\s*\? \[([^\]]+)\]/s)?.[1];
  const olds = [...m.matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  olds.forEach((s, i) => add(`tutor.quickPrompts[${i}] ar`, s, ar.ui.tutor.quickPrompts[i]));
}

/* page.tsx + stores: document.title */
{
  const src = head("src/app/page.tsx");
  add("meta.title ar", src.match(/lang === "ar" \? "([^"]*)" : "DeepWire/)?.[1], ar.ui.meta.title);
}

/* audit probe: canned user + assistant */
{
  const src = head("src/app/audit/AuditProbeClient.tsx");
  add("auditProbe.user ar", src.match(/content:\s*\n\s*lang === "ar"\s*\n\s*\? "([^"]*)"/)?.[1], ar.ui.auditProbe.cannedUser);
  const assistantOld = src.match(/\? "(ما ترونه[^"]*)"/s)?.[1];
  add("auditProbe.assistant ar", assistantOld, ar.ui.auditProbe.cannedAssistant);
}

/* proto-client: head/protoA/protoB/narration/foot */
{
  const src = head("src/app/proto/phone/proto-client.tsx");
  const block = src.match(/lang === "ar"\s*\n\s*\? \{([^}]*)\}/s)?.[1] ?? "";
  const pairs = [...block.matchAll(/(\w+): "([^"]*)"/g)];
  for (const [, k, v] of pairs) add(`proto.${k} ar`, v, ar.ui.proto[k]);
  add("proto.specimenTitle ar", src.match(/\{lang === "ar" \? "([^"]*)" : "Layout primitives specimen[^"]*"\}/)?.[1], ar.ui.proto.specimenTitle);
  add("proto.foot ar", src.match(/"النموذجان يعلّمان[^"]*"/)?.[0]?.slice(1, -1), ar.ui.proto.foot);
}

/* explain route: tone */
{
  const src = head("src/app/api/explain/route.ts");
  add("tutor.tone ar", src.match(/\? "([^"]*)" : "in English, warm and clear"/)?.[1], ar.ui.tutor.tone);
}

/* ambient loops: spot-check 4 moved labels against the deleted ambText literals */
{
  const spot = [
    ["src/components/animations/ambient/python/py-functions-loop.tsx", /ambText\(lang, "([^"]*)", "working"\)/, "working"],
    ["src/components/animations/ambient/robotics/rb-laws-loop.tsx", /ambText\(lang, "([^"]*)", "Law 2 · Law 3"\)/, "law2Law3"],
    ["src/components/animations/ambient/robotics/rb-scaling-loop.tsx", /ambText\(lang, "([^"]*)", "full mesh chokes"\)/, "meshChokes"],
    ["src/components/animations/ambient/robotics/rb-transparency-loop.tsx", /ambText\(lang, "([^"]*)", "fast"\)/, "fast"],
  ];
  for (const [f, re] of spot) {
    const src = head(f);
    const m = src.match(re)?.[1];
    if (!m) { checks.push({ name: `${f} literal`, ok: false, headStr: "NOT FOUND", catalogStr: "" }); continue; }
    // find the value in the new file's tree
    const now = execSync(`cat ${f}`, { encoding: "utf8" });
    const treeAr = now.match(/ar: \{([^}]*)\}/s)?.[1] ?? "";
    const found = treeAr.includes(`"${m}"`);
    checks.push({ name: `${f.split("/").pop()} ar-literal moved verbatim`, ok: found, headStr: m.slice(0, 50), catalogStr: found ? "present in tree" : "MISSING" });
  }
}

let bad = 0;
for (const c of checks) {
  if (!c.ok) bad++;
  console.log(`${c.ok ? "✓" : "✗"} ${c.name}${c.ok ? "" : ` — HEAD: "${c.headStr}" vs catalog: "${c.catalogStr}"`}`);
}
console.log(`\n${checks.length - bad}/${checks.length} byte-identical`);
process.exit(bad ? 1 : 0);
