/*
 * P1 phone-only hidden flag (Omar 2026-10-25 17:13, the 4439f549 order)
 * — the behaviour laws, wired into test:ci:
 *   1. the meta flag is phoneHidden (the retired `hidden` key fails the
 *      validator, the generated manifest carries phoneHidden, 27 concepts);
 *   2. NO viewport sniffing in JS for the lists — every listing surface
 *      server-renders all items and swaps with md-breakpoint CSS classes
 *      (source laws on journey / hero / header / concept-overlay);
 *   3. BOTH counts render (phone count below md, full count at md+);
 *   4. BOTH neighbour sets are correct (full module sequence vs the
 *      phone-visible sequence; a deep-linked phone-hidden concept gets a
 *      re-entry next onto the phone path — never a dead end);
 *   5. the phone note renders for a phone-hidden concept (catalog strings
 *      in AR + EN, note ≥ 14 px, link to the next phone-visible concept);
 *   6. the sitemap lists all 45 concepts again (deep links stay crawlable).
 * Run: bun tests/ci/hidden-concepts.test.mjs
 */
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dir, "..", "..");
const read = (p) => fs.readFileSync(path.join(repo, p), "utf8");

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

/* ---------- 1 — the phoneHidden flag end-to-end ---------- */

const { GENERATED_CONCEPTS } = await import("../../src/generated/manifest.ts");
const phoneHiddenIds = GENERATED_CONCEPTS.filter((c) => c.phoneHidden === true).map((c) => c.id);
/* count follows the P1 rows: py-variables, py-types, py-conditions, py-loops,
 * py-functions un-hidden 2026-10-25 (w1, D14-py phone scenes — rows pass
 * AR+EN at 390, ORDERS 17:13) 27 → 26 → 25 → 24 → 23 → 22; py-operators
 * (same lane, same bar) 22 → 21; py-lists (w1 sub-agent 16-a) + py-dicts
 * (its own lane) un-hidden 2026-10-26, same bar → 21 → 19; net osi un-hidden
 * 2026-10-30 (w2 takeover of g1's lane, ORDERS 00:30 — the un-hide audit bar:
 * 390+360 AR+EN, s5 containment law, evidence + VIEWED) → 10 → 9; ip-address
 * (w3, ORDERS 00:30 un-hide audit) 9 → 8; mac-address (w2 slice, w3
 * un-hide audit) 8 → 7; dns (w3, ORDERS 00:30 un-hide audit) 7 → 6; net
 * firewall un-hidden 2026-10-30 (w2, same lane, same bar — the s4 band +
 * s5 pill riders fixed) → 6 → 5; net subnetting un-hidden 2026-10-30 (w2,
 * same lane — the s1 chip rider retired by the 880 u containment card)
 * → 5 → 4; net router-switch un-hidden 2026-10-30 (w2, same lane — the
 * s2 header/row-0 overprint re-spaced, Law 8b born red) → 4 → 3; net
 * packets un-hidden 2026-10-31 (w2, same lane — the 380-line headroom law
 * born red + the 1440×900 caption-matched audit) → 3 → 2; net vpn
 * un-hidden 2026-10-31 (w2, same lane — the desktop reply chip's missing
 * calibrated w born red, Law 9) → 2 → 1; net nat un-hidden 2026-12-02
 * (the compact 390×230 phone redraw, nat-scene-phone.tsx) → 1 → 0
*/
expect(
  `the generated manifest carries phoneHidden with 0 flagged concepts (got ${phoneHiddenIds.length})`,
  phoneHiddenIds.length === 0
);
expect(
  "the retired `hidden` key is gone from the generated manifest",
  !GENERATED_CONCEPTS.some((c) => "hidden" in c)
);
const metaFiles = [];
const walkMeta = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMeta(p);
    else if (e.name === "meta.yaml") metaFiles.push(p);
  }
};
walkMeta(path.join(repo, "courses"));
const legacyMeta = metaFiles.filter((p) => /^hidden:\s*true$/m.test(fs.readFileSync(p, "utf8")));
expect("no meta.yaml still authors `hidden: true`", legacyMeta.length === 0);

const { validatePackage } = await import("../../src/lib/course-package/validators.ts");
/* the validator retires the old key: a fixture with meta.hidden must fail */
const retiredErrors = validatePackage({
  course: {
    id: "demo",
    title: { ar: "د", en: "d" },
    tagline: { ar: "د", en: "d" },
    accent: { light: "#000000", dark: "#000000" },
    icon: "network",
    order: 9,
    status: "coming-soon",
    phases: [],
  },
  concepts: [
    {
      meta: {
        id: "demo-concept",
        course: "demo",
        minutes: 6,
        difficulty: 1,
        phase: "basics",
        order: 1,
        title: { ar: "د", en: "d" },
        tagline: { ar: "د", en: "d" },
        hidden: true,
      },
      scene: { concept: "demo-concept", storyboard: "networking" },
    },
  ],
});
expect(
  "the validator rejects the retired meta.hidden key (fails loudly, never silently drops)",
  retiredErrors.some((e) => e.includes("meta.hidden") && e.includes("phoneHidden"))
);

/* ---------- 2 + 3 — server-render everything, CSS swaps, both counts ---------- */

const journeySrc = read("src/components/platform/journey.tsx");
expect(
  "journey: every card is passed through the isPhoneHidden lookup (single source of truth)",
  journeySrc.includes("phoneHidden={isPhoneHidden(id)}")
);
expect(
  "journey: phone-hidden cards hide below the md breakpoint via max-md:hidden (no JS sniffing)",
  journeySrc.includes('className={`dw-rise ${phoneHidden ? "max-md:hidden" : ""}`}')
);
expect(
  "journey: a fully phone-hidden course leaves the PHONE view only (max-md:hidden section, never null)",
  journeySrc.includes('fullyPhoneHidden ? "max-md:hidden" : ""') && !/ids\.length === 0\) return null/.test(journeySrc)
);
expect(
  "journey: BOTH phase counts render — md:hidden phone count + max-md:hidden full count",
  /md:hidden">\s*\{phaseSeenPhone\}\/\{phoneListed\.length\}/.test(journeySrc) &&
    /max-md:hidden">\s*\{phaseSeenAll\}\/\{phase\.conceptIds\.length\}/.test(journeySrc)
);
expect(
  "journey: BOTH recap counts render (phone set below md, full set at md+)",
  (journeySrc.match(/RecapRing accent=\{mod\.accentVar\}/g) ?? []).length === 2 &&
    journeySrc.includes('{d.journey.conceptsDone(seenPhone)}') &&
    journeySrc.includes('{d.journey.conceptsDone(seenAll)}')
);

const heroSrc = read("src/components/platform/hero.tsx");
expect(
  "hero: the ticker renders BOTH title sequences with a CSS breakpoint swap",
  heroSrc.includes('phoneTitles.length === 0 ? "max-md:hidden" : "md:hidden"') &&
    heroSrc.includes('titles={phoneTitles as string[]}') &&
    heroSrc.includes('titles={allTitles as string[]}')
);

const headerSrc = read("src/components/platform/header.tsx");
expect(
  "header: EVERY module tab server-renders; a fully phone-hidden course leaves the phone tab via max-md:hidden",
  headerSrc.includes("MODULE_IDS.map((m) => {") && headerSrc.includes('phoneGone ? "max-md:hidden" : ""')
);
expect(
  /* 2026-12 header polish: the progress ring became a 2 px bar along the
     tab tile's foot; the law still pins BOTH sets (phone md:hidden, full
     max-md:hidden), now as the two bar wrappers. */
  "header: BOTH progress-bar sets render (phone bar md:hidden, full bar max-md:hidden) with both sr-only counts",
  (headerSrc.match(/className="(?:max-)?md:hidden">\{bar\(n(?:All|Phone), (?:allIds|phoneIds)\.length\)\}/g) ?? []).length === 2 &&
    headerSrc.includes("sr-only max-md:hidden") &&
    headerSrc.includes("sr-only md:hidden")
);

const overlaySrc = read("src/components/concept/concept-overlay.tsx");
expect(
  "overlay: BOTH prev/next nav sets server-render with breakpoint classes",
  overlaySrc.includes('<div className="max-md:hidden">') &&
    overlaySrc.includes('<div className="md:hidden">') &&
    (overlaySrc.match(/<ConceptNav/g) ?? []).length === 2
);

/* ---------- 4 + 5 — neighbour sets + the phone note (behavioral) ---------- */

const modules = await import("../../src/content/modules.ts");
const { neighbors, phoneNeighbors, phoneVisibleSequence, isPhoneHidden, nextPhoneVisibleFrom } = modules;

const netSeq = modules.moduleSequence("networking");
const pySeq = modules.moduleSequence("python");
const rbSeq = modules.moduleSequence("robotics");
expect(
  "45 concepts across 3 modules (15/15/15)",
  netSeq.length === 15 && pySeq.length === 15 && rbSeq.length === 15
);

/* full-sequence neighbours (≥ md): EVERY concept is listed */
expect(
  "desktop neighbours walk the FULL sequence (ip-address → dns → ports…)",
  neighbors("networking", "ip-address").next === "dns" &&
    neighbors("networking", "dns").prev === "ip-address" &&
    neighbors("networking", "dns").next === "ports"
);

/* phone-visible sets: networking grows as the D14-net un-hide audits land
   (ip-address + mac-address + dns — 2026-10-30, w3 audits; osi + firewall +
   subnetting + router-switch — 2026-10-30, w2, ORDERS 00:30 lane; python un-hides
   concepts as their D14-py phone scenes land (py-variables, py-types,
   py-conditions, py-loops, py-functions — 2026-10-25; py-operators,
   py-lists, py-dicts, py-sets, py-tuples — 2026-10-26; py-oop — 2026-10-26,
   ORDERS 17:13), robotics keeps all 15 */
const netPhone = phoneVisibleSequence("networking");
const pyPhone = phoneVisibleSequence("python");
const rbPhone = phoneVisibleSequence("robotics");
expect(
  "phone-visible sets: networking 15 (ip-address/dns/ports/mac-address/packets/nat/dhcp/osi/subnetting/router-switch/tcp-udp/http-https/tls/firewall/vpn) · python 15 (variables, types, operators, conditions, loops, functions, lists, dicts, sets, tuples, oop, modules, files, exceptions, libraries) · robotics 15",
  netPhone.length === 15 && pyPhone.length === 15 && pyPhone[0] === "py-variables" && pyPhone[1] === "py-types" && pyPhone[2] === "py-operators" && pyPhone[3] === "py-conditions" && pyPhone[4] === "py-loops" && pyPhone[5] === "py-functions" && pyPhone[6] === "py-lists" && pyPhone[7] === "py-dicts" && pyPhone[8] === "py-sets" && pyPhone[9] === "py-tuples" && pyPhone[10] === "py-oop" && pyPhone[11] === "py-modules" && pyPhone[12] === "py-files" && pyPhone[13] === "py-exceptions" && pyPhone[14] === "py-libraries" && rbPhone.length === 15 &&
    netPhone[0] === "ip-address" && netPhone[1] === "dns" && netPhone[2] === "ports" && netPhone[3] === "mac-address" && netPhone[4] === "packets" && netPhone[5] === "nat" && netPhone[6] === "dhcp" && netPhone[7] === "osi" && netPhone[8] === "subnetting" && netPhone[9] === "router-switch" && netPhone[10] === "tcp-udp" && netPhone[11] === "http-https" && netPhone[12] === "tls" && netPhone[13] === "firewall" && netPhone[14] === "vpn"
);
expect(
  "the flag lookup agrees with the manifest (0 phone-hidden)",
  GENERATED_CONCEPTS.filter((c) => c.phoneHidden).every((c) => isPhoneHidden(c.id)) &&
    GENERATED_CONCEPTS.filter((c) => !c.phoneHidden).every((c) => !isPhoneHidden(c.id))
);

/* phone neighbours: inside the phone-visible sequence */
const pPorts = phoneNeighbors("networking", "ports");
expect(
  "phone neighbours inside the sequence: ip-address → dns → ports → mac-address → dhcp",
  pPorts.next === "mac-address" && pPorts.prev === "dns"
);
/* dns (w3, ORDERS 00:30) and packets (w2, 2026-10-31) ARE on the phone
   path now; their deep-link re-entry pins become in-sequence neighbours */
const pDns = phoneNeighbors("networking", "dns");
expect(
  "dns walks the phone path (ip-address → dns → ports)",
  pDns.prev === "ip-address" && pDns.next === "ports"
);
const pPackets = phoneNeighbors("networking", "packets");
expect(
  "packets walks the phone path (mac-address → packets → nat)",
  pPackets.prev === "mac-address" && pPackets.next === "nat"
);
const pVpn = phoneNeighbors("networking", "vpn");
expect(
  "vpn ends the phone path (firewall → vpn, no next — the lane is complete)",
  pVpn.prev === "firewall" && pVpn.next === undefined
);
/* the python phone sequence grows as the D14-py phone scenes land —
   pinned per commit to the current truth */
const pyPhoneSeq = phoneVisibleSequence("python");
expect(
  "python's phone sequence: py-variables, py-types, py-operators, py-conditions, py-loops, py-functions, py-lists, py-dicts, py-sets, py-tuples, py-oop, py-modules, py-files, py-exceptions, py-libraries",
  pyPhoneSeq[0] === "py-variables" && pyPhoneSeq[1] === "py-types" && pyPhoneSeq[2] === "py-operators" && pyPhoneSeq[3] === "py-conditions" && pyPhoneSeq[4] === "py-loops" && pyPhoneSeq[5] === "py-functions" && pyPhoneSeq[6] === "py-lists" && pyPhoneSeq[7] === "py-dicts" && pyPhoneSeq[8] === "py-sets" && pyPhoneSeq[9] === "py-tuples" && pyPhoneSeq[10] === "py-oop" && pyPhoneSeq[11] === "py-modules" && pyPhoneSeq[12] === "py-files" && pyPhoneSeq[13] === "py-exceptions" && pyPhoneSeq[14] === "py-libraries" && pyPhoneSeq.length === 15
);
expect(
  "nextPhoneVisibleFrom matches phoneNeighbors' re-entry for every phone-hidden concept",
  phoneHiddenIds.every((id) => {
    const mod = modules.courseOfConcept(id);
    return phoneNeighbors(mod, id).next === nextPhoneVisibleFrom(mod, id);
  })
);

/* the phone note: catalog strings in BOTH languages, rendered ≥ 14 px */
const { ar } = await import("../../src/lib/i18n/catalog/ar.ts");
const { en } = await import("../../src/lib/i18n/catalog/en.ts");
expect(
  "phone note + next label exist in AR and EN catalogs, non-empty",
  typeof ar.ui.concept.phoneSceneNote === "string" && ar.ui.concept.phoneSceneNote.length > 20 &&
    typeof ar.ui.concept.phoneNextLabel === "string" && ar.ui.concept.phoneNextLabel.length > 3 &&
    typeof en.ui.concept.phoneSceneNote === "string" && en.ui.concept.phoneSceneNote.length > 20 &&
    typeof en.ui.concept.phoneNextLabel === "string" && en.ui.concept.phoneNextLabel.length > 3
);
expect(
  "overlay: the note renders for phone-hidden concepts only (guided scene swap), at ≥ 14 px, linking the next phone-visible concept",
  overlaySrc.includes("phoneHidden ? (") &&
    overlaySrc.includes('{d.concept.phoneSceneNote}') &&
    /text-\[1[4-9]px\]/.test(overlaySrc.split("phoneSceneNote")[1]?.split("phoneNextLabel")[0] ?? "") &&
    overlaySrc.includes("localeConceptPath(locale ?? lang, pNext)")
);

/* ---------- 6 — the sitemap lists all 45 again ---------- */

const sitemapMod = await import("../../src/app/sitemap.ts");
const entries = sitemapMod.default();
const urls = entries.map((e) => e.url);
const allConceptPaths = GENERATED_CONCEPTS.every((c) =>
  urls.includes(`https://deepwire.vercel.app/ar/${c.course}/${c.id}`) &&
  urls.includes(`https://deepwire.vercel.app/en/${c.course}/${c.id}`)
);
expect(
  `sitemap lists ALL concepts in both locales (${urls.length} entries = 2 home + 45×2 concept URLs)`,
  urls.length === 2 + GENERATED_CONCEPTS.length * 2 && allConceptPaths
);
expect(
  "every phone-hidden concept keeps its deep-linkable sitemap entry",
  phoneHiddenIds.every((id) => urls.some((u) => u.endsWith(`/${id}`)))
);

/* ---------- done ---------- */

if (failures > 0) {
  console.error(`\n${failures} hidden-concepts assertion(s) failed`);
  process.exit(1);
}
console.log("\nhidden-concepts: all assertions passed");
