/*
 * NAV-w8 (ORDERS 01:05 Oct 30) — FINISH-LINE §4 search + navigation laws, wired into test:ci:
 *   §4.1  Search finds EVERY concept by its Arabic name, its English name and common
 *         misspellings (Arabic typing normalization + bounded Damerau-Levenshtein
 *         fuzzy), and returns results WHILE the user types on a phone — the matcher
 *         is bound synchronously to the palette input (no debounce, no submit),
 *         the input carries phone input attrs, and search is reachable on the
 *         phone home (header row ≥ sm, mobile drawer below sm).
 *   §4.2  From the home page, ANY concept takes at most 2 taps:
 *         tap 1 = the course tab in the header (a tab exists for every course,
 *         and on the phone too — no fully phone-hidden course), tap 2 = the
 *         concept card in the journey (the card map walks EVERY concept of the
 *         course's phases and opens the canonical route).
 *   §4.3  Deep links /ar/<course>/<concept>?step=N open on the RIGHT step with
 *         NO flash of the wrong content: the deep-linked step is the player's
 *         INITIAL index (the first render that has steps is already on N) —
 *         never a post-paint useEffect seek.
 * Run: bun tests/ci/search-nav.test.mjs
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

/* ============================================================
   §4.1 — the pure matcher module (src/lib/search-match.ts)
   ============================================================ */

let SM = null;
try {
  SM = await import("../../src/lib/search-match.ts");
} catch {
  SM = null;
}
expect("search-match module exists (src/lib/search-match.ts)", !!SM);

if (SM) {
  const { norm, matchScore, damerauLevenshtein } = SM;

  /* ---------- Arabic typing normalization laws ---------- */
  expect(
    "norm: ta-marbuta ↔ ha unify (التهيئة = التهيئه — the most common Arabic typo)",
    norm("التهيئة") === norm("التهيئه")
  );
  expect("norm: hamza carriers unify (الإحساس = الاحساس = الآنسة variants)", norm("الإحساس") === norm("الاحساس"));
  expect("norm: alef maqsura ↔ ya unify (عناوين = عناوین)", norm("عناوين") === norm("عناوین"));
  expect("norm: Persian yeh → Arabic yeh (المتغيرات = المتغیرات, keyboard fallback)", norm("المتغيرات") === norm("المتغیرات"));
  expect("norm: diacritics stripped (الموجِّه = الموجه)", norm("الموجِّه") === norm("الموجه"));
  expect("norm: tatweel stripped (شــبكات = شبكات)", norm("شــبكات") === norm("شبكات"));
  expect("norm: case-folded (DHCP = dhcp)", norm("DHCP") === norm("dhcp"));

  /* ---------- ranking ladder (existing contract, kept) ---------- */
  expect("matchScore: exact value = 1000", matchScore("المتغيرات Variables py-variables", "المتغيرات Variables py-variables") === 1000);
  expect("matchScore: value prefix = 900 (value starts with the AR title)", matchScore("المتغيرات Variables py-variables", "المتغيرات") === 900);
  expect("matchScore: word exact = 850", matchScore("الحلقات Loops py-loops", "loops") === 850);
  expect("matchScore: word prefix = 800", matchScore("الحلقات Loops py-loops", "loo") === 800);
  expect(
    "matchScore: substring ranks 620–700 (below word matches, above fuzzy)",
    (() => {
      const s = matchScore("حزمة الحساسات The Sensor Suite rb-sensors", "sors");
      return s >= 620 && s <= 700;
    })()
  );

  /* ---------- Damerau-Levenshtein unit laws ---------- */
  expect("damerauLevenshtein: insertion (address ← adress) = 1", damerauLevenshtein("address", "adress", 2) === 1);
  expect("damerauLevenshtein: deletion (localization ← localizaton) = 1", damerauLevenshtein("localization", "localizaton", 2) === 1);
  expect("damerauLevenshtein: adjacent transposition (dhcp ← dhpc) = 1", damerauLevenshtein("dhcp", "dhpc", 2) === 1);
  expect("damerauLevenshtein: transposition (dns ← nds) = 1", damerauLevenshtein("dns", "nds", 2) === 1);
  expect("damerauLevenshtein: beyond budget returns > budget (abc/xyz @2)", damerauLevenshtein("abc", "xyz", 2) > 2);
  expect("damerauLevenshtein: far words stay far (kitten/sitting = 3)", damerauLevenshtein("kitten", "sitting", 3) === 3);

  /* ---------- fuzzy tier of the matchScore ladder ---------- */
  expect(
    "matchScore: 1-edit misspelling lands in the fuzzy tier (localizaton → Localization)",
    (() => {
      const s = matchScore("تحديد الموقع Localization rb-localization", "localizaton");
      return s > 0 && s < 700;
    })()
  );
  expect(
    "matchScore: a 2-char query gets NO fuzzy slack (no noise on short keystrokes)",
    matchScore("الأنواع Types py-types", "Ty") === 800
  );
  expect("matchScore: unrelated query = 0", matchScore("الحزم Packets packets", "zzzqqq") === 0);

  /* ---------- the corpus: EVERY concept found by BOTH names ---------- */

  const { PALETTE_CONCEPTS, PALETTE_TERMS } = await import("../../src/lib/search-index.ts");
  const { CONCEPT_SEEDS } = await import("../../src/content/seeds.ts");

  expect("the palette corpus carries every content concept (45)", PALETTE_CONCEPTS.length === 45);

  const rankOf = (query, id) => {
    const scored = PALETTE_CONCEPTS.map((e) => ({ id: e.id, s: matchScore(e.value, query) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s);
    const i = scored.findIndex((r) => r.id === id);
    return i + 1; // 0 = not found
  };

  let arMiss = 0;
  let enMiss = 0;
  for (const [id, seed] of Object.entries(CONCEPT_SEEDS)) {
    const arRank = rankOf(seed.title, id);
    const enRank = rankOf(seed.titleEn, id);
    if (arRank >= 1 && arRank <= 3) arMiss++;
    else console.log(`   AR-name miss: ${id} "${seed.title}" → rank ${arRank}`);
    if (enRank >= 1 && enRank <= 3) enMiss++;
    else console.log(`   EN-name miss: ${id} "${seed.titleEn}" → rank ${enRank}`);
  }
  expect(`every concept is found by its Arabic name in the top 3 (45/45, got ${arMiss}/45)`, arMiss === 45);
  expect(`every concept is found by its English name in the top 3 (45/45, got ${enMiss}/45)`, enMiss === 45);

  /* ---------- curated common misspellings (real typing, AR + EN) ---------- */

  const MISSPELLINGS = [
    /* Arabic: ta-marbuta typed as ha */
    ["تقسيم الشبكه", "subnetting"],
    ["التهيئه الاليه", "dhcp"],
    ["جدار الحمايه", "firewall"],
    ["الشبكه الافتراضيه الخاصه", "vpn"],
    ["الحركه العكسيه", "rb-ik"],
    /* Arabic: hamza carriers dropped */
    ["الاحساس والتفكير والعمل", "rb-see-think-act"],
    /* Arabic: typed WITHOUT diacritics */
    ["الموجه مقابل المبدل", "router-switch"],
    /* Arabic: Persian keyboard yeh */
    ["المتغیرات", "py-variables"],
    /* Arabic: singular/morphological slip */
    ["القاموس", "py-dicts"],
    /* Latin: dropped letters */
    ["localizaton", "rb-localization"],
    ["subneting", "subnetting"],
    ["dictionaris", "py-dicts"],
    ["firewal", "firewall"],
    ["conditons", "py-conditions"],
    /* Latin: full-phrase with typo */
    ["ip adress", "ip-address"],
    ["forword kinematics", "rb-kinematics"],
    /* Latin: transposed letters */
    ["varibales", "py-variables"],
    ["dhpc", "dhcp"],
    ["nds", "dns"],
  ];
  let curMiss = 0;
  for (const [query, id] of MISSPELLINGS) {
    const r = rankOf(query, id);
    if (r >= 1 && r <= 5) curMiss++;
    else console.log(`   misspelling miss: "${query}" → ${id} at rank ${r}`);
  }
  expect(
    `every curated common misspelling finds its concept in the top 5 (${curMiss}/${MISSPELLINGS.length})`,
    curMiss === MISSPELLINGS.length
  );

  /* ---------- derived typo for EVERY concept (fat-finger model) ---------- */

  const enTypo = (title) => {
    /* letter-runs only: HTTP/HTTPS or Sense–Think–Act are several words,
       not one mistypeable word */
    const words = title
      .split(/[^A-Za-z]+/)
      .filter((w) => w.length >= 6)
      .sort((a, b) => b.length - a.length);
    if (!words.length) return null;
    const w = words[0];
    const i = Math.floor(w.length / 2);
    return w.slice(0, i) + w.slice(i + 1); // one dropped letter
  };
  const arTypo = (title) => {
    if (title.includes("ة")) return title.replace("ة", "ه"); // ta-marbuta slip
    const m = /[أإآ]/.exec(title);
    if (m) return title.replace(m[0], "ا"); // hamza slip
    for (const w of title.split(/\s+/)) if (w.length >= 5) return title.replace(w, w.slice(0, -1)); // dropped char
    return null;
  };
  let typoChecked = 0;
  let typoMiss = 0;
  for (const [id, seed] of Object.entries(CONCEPT_SEEDS)) {
    for (const [q, label] of [
      [enTypo(seed.titleEn), "EN"],
      [arTypo(seed.title), "AR"],
    ]) {
      if (!q) continue;
      typoChecked++;
      const r = rankOf(q, id);
      if (!(r >= 1 && r <= 5)) {
        typoMiss++;
        console.log(`   ${label} typo miss: ${id} "${q}" → rank ${r}`);
      }
    }
  }
  expect(
    `derived one-letter typos find EVERY typo-able concept in the top 5 (${typoChecked - typoMiss}/${typoChecked} checked)`,
    typoMiss === 0
  );

  /* ---------- keystroke-latency canary (the corpus must stay filter-cheap) ---------- */

  {
    const corpus = [...PALETTE_CONCEPTS.map((e) => e.value), ...PALETTE_TERMS.map((e) => e.value)];
    const queries = [
      "تحديد الموقع",
      "localization",
      "adress",
      "الشبكه",
      "dictionaris",
      "firewal",
      "varibales",
      "subneting",
      "dhpc",
      "عنوا",
    ];
    const t0 = Date.now();
    let hits = 0;
    for (let round = 0; round < 2; round++)
      for (const q of queries) for (const v of corpus) if (matchScore(v, q) > 0) hits++;
    const ms = Date.now() - t0;
    expect(
      `filter latency: ${queries.length * 2} full-corpus passes (${corpus.length} values, ${hits} hits) in ${ms}ms < 2000ms`,
      ms < 2000 && hits > 0
    );
  }
}

/* ============================================================
   §4.1 — results WHILE typing, on a phone (palette + header laws)
   ============================================================ */

const paletteSrc = read("src/components/platform/command-palette.tsx");
expect(
  "palette: the pure matcher is bound directly to cmdk's filter — results recompute on every keystroke",
  /filter=\{matchScore\}/.test(paletteSrc) && paletteSrc.includes('from "@/lib/search-match"')
);
expect(
  "palette: the input is a controlled value/onValueChange pair — no submit step",
  /onValueChange=\{setSearch\}/.test(paletteSrc)
);
expect(
  "palette: NO debounce anywhere in the typing path (code, comments stripped)",
  (() => {
    const code = paletteSrc.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    return !/debounce/i.test(code) && !/setTimeout[\s\S]{0,80}setSearch/.test(code);
  })()
);
expect(
  "palette: phone input attrs (inputMode=search keyboard, enterKeyHint, autocomplete/autocorrect/spellcheck off)",
  /inputMode="search"/.test(paletteSrc) &&
    /enterKeyHint="search"/.test(paletteSrc) &&
    /autoComplete="off"/.test(paletteSrc) &&
    /autoCorrect="off"/.test(paletteSrc) &&
    /spellCheck=\{false\}/.test(paletteSrc)
);
expect(
  "palette: retired local norm/dwFilter are gone (single matcher source)",
  !/function dwFilter/.test(paletteSrc) && !/function norm\(/.test(paletteSrc)
);

const headerSrc = read("src/components/platform/header.tsx");
expect(
  "header: the search trigger exists in the desktop row (≥ sm) AND in the mobile drawer (< sm) — search reachable from the phone home",
  (headerSrc.match(/onOpenPalette/g) ?? []).length >= 2 && /group hidden h-10 shrink-0 items-center gap-2 rounded-full[^"]*sm:flex/.test(headerSrc)
);

/* ============================================================
   §4.2 — any concept at most 2 taps from the home page
   ============================================================ */

/* tap 1: the header renders a tab per course … */
expect(
  "nav: the header maps EVERY module id to a tab (tap 1 exists for each course)",
  /MODULE_IDS\.map\(\(m\) => \{/.test(headerSrc)
);

/* … and on the phone no course tab is hidden: every course keeps ≥1 phone-visible concept */
const modules = await import("../../src/content/modules.ts");
const { GENERATED_CONCEPTS } = await import("../../src/generated/manifest.ts");
const { MODULE_IDS, moduleSequence, courseOfConcept, phoneVisibleSequence } = modules;

expect(
  "nav: every generated concept belongs to its course's module sequence (data law for the tap model)",
  MODULE_IDS.every((m) => {
    const seq = moduleSequence(m);
    return GENERATED_CONCEPTS.filter((c) => c.course === m).every((c) => seq.includes(c.id));
  })
);
expect(
  "nav: every course keeps ≥1 phone-visible concept — no phone user loses a tap-1 tab",
  MODULE_IDS.every((m) => phoneVisibleSequence(m).length >= 1)
);

/* tap 2: the journey card map walks EVERY concept of the course's phases … */
const journeySrc = read("src/components/platform/journey.tsx");
expect(
  "nav: journey maps the FULL phase.conceptIds list to cards (desktop completeness)",
  /phase\.conceptIds\.map\(\(id, i\) =>/.test(journeySrc) && /<ConceptCard key=\{id\}/.test(journeySrc)
);
expect(
  /* SEO pass (2026-12): the card is an <a> whose href is the lesson's
     canonical URL; a plain click is still intercepted into onOpen. */
  "nav: a journey card tap opens that concept (onOpen(conceptId)) and the card links to its canonical URL",
  /onClick=\{\(e\) => \{[\s\S]{0,300}?e\.preventDefault\(\);\s*onOpen\(conceptId\);/.test(journeySrc) &&
    journeySrc.includes("href={localeConceptPath(lang, conceptId)}")
);
expect(
  "nav: phone-hidden cards stay listed-but-CSS-hidden (max-md:hidden) — never unlisted",
  journeySrc.includes('phoneHidden={isPhoneHidden(id)}')
);

/* … and the landing's single navigate() sends concepts to the canonical route */
const pageSrc = read("src/app/[locale]/page.tsx");
expect(
  "nav: the landing navigate() pushes concepts to the canonical locale route",
  /case "concept":/.test(pageSrc) && pageSrc.includes("localeConceptPath(lang, target.id)")
);

/* the phone's tap-1 surface is the drawer — it must carry straight concept
   links, or switching courses costs 3 taps (drawer → module → card) */
const drawerSrc = read("src/components/platform/drawer-concepts.tsx");
expect(
  "nav: the drawer lists EVERY concept of the module as a real link to the canonical route (drawer tap 1 → concept tap 2)",
  /moduleSequence\(moduleId\)\.map\(\(id\)/.test(drawerSrc) && drawerSrc.includes("localeConceptPath(lang, id)")
);
expect(
  "nav: drawer concept rows are ≥ 44 px thumb targets",
  /min-h-\[44px\]/.test(drawerSrc)
);
expect(
  "nav: phone-hidden drawer rows leave the PHONE list via max-md:hidden (P1 server-render law, no JS sniffing)",
  drawerSrc.includes('hidden ? "max-md:hidden" : ""') && drawerSrc.includes("isPhoneHidden(id)")
);
expect(
  "nav: the header drawer renders the quick-list per module (phone tap-1 surface)",
  headerSrc.includes("<DrawerConcepts")
);

/* the behavioural chain, explicit:
   desktop: home → (tap 1) header course tab → (tap 2) journey concept card.
   phone:   home → (tap 1) drawer → (tap 2) concept quick-link (DrawerConcepts),
            or drawer → module tab → journey card for the tabbed path.
   every concept ∈ its course's moduleSequence (asserted above) ⇒ ≤ 2 taps (desktop);
   phone-visible concepts likewise on the phone (hidden ones stay hidden per
   PRODUCT.md and arrive via deep links / search, never as dead ends). */

/* ============================================================
   §4.3 — deep links /ar/<course>/<concept>?step=N: right step, no flash
   ============================================================ */

let DL = null;
try {
  DL = await import("../../src/lib/deep-link.ts");
} catch {
  DL = null;
}
expect("deep-link module exists (src/lib/deep-link.ts)", !!DL);

if (DL) {
  const { parseStepParam, clampStepIndex } = DL;
  expect("deep-link: absent ?step → undefined (clean URL state, player starts at 1)", parseStepParam(null) === undefined);
  expect("deep-link: empty ?step= → undefined", parseStepParam("") === undefined);
  expect("deep-link: ?step=3 → 3", parseStepParam("3") === 3);
  expect("deep-link: ?step=0 → 1 (no step zero)", parseStepParam("0") === 1);
  expect("deep-link: ?step=-4 → 1", parseStepParam("-4") === 1);
  expect("deep-link: ?step=abc → 1 (garbage never crashes)", parseStepParam("abc") === 1);
  expect("deep-link: ?step=12 → 12 (multi-digit)", parseStepParam("12") === 12);
  expect("clampStepIndex: 0..4 stay put in a 5-step lesson", clampStepIndex(0, 5) === 0 && clampStepIndex(4, 5) === 4);
  expect("clampStepIndex: ?step=999 clamps to the LAST step", clampStepIndex(9, 5) === 4);
  expect("clampStepIndex: negatives clamp to the FIRST step", clampStepIndex(-2, 5) === 0);
  expect("clampStepIndex: empty/invalid lesson is safe", clampStepIndex(3, 0) === 0);
}

/* the player island reads the deep link ONCE, client-side (SSG pages must not
   read searchParams server-side), through the shared parser */
const playerSrc = read("src/app/[locale]/[course]/[concept]/concept-player.tsx");
expect(
  "deep-link: the concept island parses ?step through parseStepParam (single source of truth)",
  playerSrc.includes('parseStepParam(p.get("step"))') && playerSrc.includes('from "@/lib/deep-link"')
);
expect(
  "deep-link: the island's ad-hoc Math.max clamp is retired",
  !/Math\.max\(1,\s*parseInt/.test(playerSrc)
);

/* the overlay starts the player AT the deep-linked index — the first render
   that has steps is already on step N. No post-paint seek, no flash of step 1. */
const overlaySrc = read("src/components/concept/concept-overlay.tsx");
expect(
  "deep-link: the overlay hands the deep-linked step to the player as its INITIAL index",
  /initialStepIndex:\s*initialStep/.test(overlaySrc)
);
expect(
  "deep-link: NO post-paint deep-link seek remains in the overlay (the flash of step 1 is structurally gone; Home/End shortcuts keep their seekStep)",
  !/seekStep\(initialStep/.test(overlaySrc) && !/useEffect\(\(\) => \{\s*if \(initialStep/.test(overlaySrc)
);

/* the hook honours initialStepIndex and still clamps when steps arrive */
const usePlayerSrc = read("src/hooks/usePlayer.ts");
expect(
  "deep-link: usePlayer accepts initialStepIndex (additive option) and seeds the index state",
  usePlayerSrc.includes("initialStepIndex") && /useState\(\(\) => \{[\s\S]{0,220}initialStepIndex/.test(usePlayerSrc)
);
expect(
  "deep-link: usePlayer keeps the render-time range clamp when steps arrive (deep link beyond the last step lands on it)",
  /Math\.min\(stepIndex,\s*memoSteps\.length - 1\)/.test(usePlayerSrc)
);
expect(
  "deep-link: usePlayer guards the empty-steps window against a deep-linked initial index (the P01 law — no memoSteps[i] beyond the real length)",
  /Math\.min\(safeIndex,\s*memoSteps\.length\)/.test(usePlayerSrc)
);

/* ---------- done ---------- */

if (failures > 0) {
  console.error(`\n${failures} search-nav assertion(s) failed`);
  process.exit(1);
}
console.log("\nsearch-nav: all assertions passed");
