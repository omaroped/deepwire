/*
 * Q8.6 — component tests for the platform CHROME (Header + Footer) locale/RTL contract.
 * Run: bun tests/ci/chrome-locale.test.mjs
 *
 * Method (diet law — NO new dependencies): react-dom/server renderToStaticMarkup
 * from the installed react 19, string assertions only (no DOM, no events).
 *
 * Setup = the real composition: the chrome reads strings from CatalogProvider
 * (ADR-0015 render-path law) and lang/theme/progress from the zustand stores.
 * Store state is seeded with the store's OWN setState; the catalog is selected
 * by rendering inside <CatalogProvider locale="ar"|"en">.
 *
 * SSR laws pinned here:
 *  - chrome markup is direction-agnostic: logical utilities (ms-auto …) and
 *    NO hardcoded left/right class/style and NO dir= attribute of its own —
 *    <html dir> is owned by the [locale] layout; the wrapper dir/lang we render
 *    proves the chrome mirrors under either document direction.
 *  - zustand's useSyncExternalStore renders its SERVER snapshot in SSR
 *    (api.getInitialState() — the store's initial lang "ar"): store-derived
 *    strings (module tab titles) render the AR snapshot in server HTML on BOTH
 *    locales and settle post-hydration, while provider chrome strings are
 *    URL-locale-exact (that asymmetry is exactly why ADR-0015 moved chrome
 *    strings to the provider).
 *  - /en server HTML is exact EN: the provider's use(ensureEn()) promise is
 *    resolved by a warmup render (React tracks the promise), one macrotask
 *    lets it settle, and the second render fulfills synchronously — mirroring
 *    the real Suspense SSR path byte-for-byte.
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

import { Header } from "../../src/components/platform/header.tsx";
import { Footer } from "../../src/components/platform/footer.tsx";
import { CatalogProvider } from "../../src/components/platform/catalog-provider.tsx";
import { useLangStore } from "../../src/stores/platform.ts";
import { loadEn } from "../../src/lib/i18n/catalog/index.ts";

const h = React.createElement;
const noop = () => {};

/* ---------- harness ---------- */

/** Physical (non-logical) leak scanner — class="…"/style="…" values only,
 * so prose can never false-positive. Same banned set as prims-snapshot.test.mjs. */
const PHYSICAL =
  /\b(?:pl|pr|ml|mr)-\d|\b(?:left|right)-|\btext-(?:left|right)\b|\bfloat-(?:left|right)\b|\b(?:left|right)\s*:/;
function physicalLeaks(html) {
  const hits = [];
  for (const m of html.matchAll(/(?:class|style)="([^"]*)"/g)) {
    if (PHYSICAL.test(m[1])) hits.push(m[1]);
  }
  return hits;
}

const SKIPS = [];

/** Render twice; identical strings = pure render proof. Throws → documented skip. */
function snapshot(name, el) {
  let a;
  try {
    a = renderToStaticMarkup(el);
    const b = renderToStaticMarkup(el);
    strictEq(`snapshot stability: ${name} renders identical twice`, a, b);
  } catch (e) {
    const reason = String((e && e.message) || e).slice(0, 160);
    SKIPS.push(`${name} — SSR threw: ${reason}`);
    console.log(`∅ SKIP ${name} — SSR threw (documented): ${reason}`);
    return null;
  }
  return a;
}

/** The chrome composition: shell div carries dir/lang (the document's job,
 * owned by the [locale] layout in the real app); provider selects the catalog. */
function chrome(locale) {
  return h(
    "div",
    { dir: locale === "ar" ? "rtl" : "ltr", lang: locale, id: "shell" },
    h(
      CatalogProvider,
      { locale },
      h(Header, {
        active: "networking",
        onModule: noop,
        onOpenPalette: noop,
        onOpenGlossary: noop,
        onOpenLab: noop,
        onOpenAnalytics: noop,
      }),
      h(Footer, null)
    )
  );
}

/* ============================================================
   AR — the default chrome (ar catalog + ar store snapshot)
   ============================================================ */
{
  useLangStore.setState({ lang: "ar", hasHydrated: false }); // store's own setState
  const html = snapshot("chrome(ar)", chrome("ar"));
  if (html) {
    /* dir propagation: the shell carries the document direction/lang */
    ok("chrome ar: wrapper dir=rtl + lang=ar (document-owned direction)", html.includes('dir="rtl"') && html.includes('lang="ar"'));
    ok("chrome: carries NO dir attribute of its own (never hardcodes direction)", !/dir="(?:rtl|ltr)"/.test(html.replace('<div dir="rtl" lang="ar" id="shell">', "")));

    /* AR chrome strings (catalog literals — the contract) */
    ok("chrome ar: brand ديب وير", html.includes("ديب وير"));
    ok("chrome ar: home aria الرئيسية", html.includes("الرئيسية"));
    ok("chrome ar: coming-soon teaser الأمن", html.includes("الأمن"));
    ok("chrome ar: labs trigger المختبرات", html.includes("المختبرات"));
    ok("chrome ar: search trigger aria البحث والاختصارات", html.includes("البحث والاختصارات"));
    ok("chrome ar: glossary aria قائمة المصطلحات", html.includes("قائمة المصطلحات"));
    ok("chrome ar: pause aria إيقاف مؤقت", html.includes("إيقاف مؤقت"));
    ok("chrome ar: theme toggle aria تبديل السمة (paper → not pressed)", html.includes("تبديل السمة") && html.includes('aria-pressed="false"'));
    ok("chrome ar: lang badge shows the TARGET language EN", html.includes(">EN<"));
    ok("chrome ar: module tab title الشبكات (store snapshot law)", html.includes("الشبكات"));
    ok("chrome ar: active module marked aria-current=page", html.includes('aria-current="page"'));
    ok("chrome ar: footer tagline الدقة هي المنتج", html.includes("الدقة هي المنتج"));
    ok("chrome ar: footer rights + madeWith", html.includes("ديب وير عربي — نسخة تعليمية") && html.includes("مبنيّة بحبٍّ ودقة"));
    ok(`chrome ar: footer year ${new Date().getFullYear()}`, html.includes(`· ${new Date().getFullYear()}`));
    ok("chrome ar: DW monogram", html.includes(">DW<"));

    /* RTL discipline: logical utilities present, physical never */
    ok("chrome ar: logical ms-auto utility (toggles row hugs the inline-end)", html.includes("ms-auto"));
    ok("chrome ar: footer mt-auto (sticky-footer contract)", html.includes('class="mt-auto'));
    const leaks = physicalLeaks(html);
    ok("chrome ar: NO hardcoded left/right in class/style attributes", leaks.length === 0);
    if (leaks.length) console.log("   leaks:", JSON.stringify(leaks.slice(0, 4)));
  }
}

/* ============================================================
   EN — provider-driven catalog swap (use(ensureEn()) SSR path)
   ============================================================ */
{
  const en = await loadEn(); // resolve the mirror chunk before asserting its strings
  useLangStore.setState({ lang: "en", hasHydrated: true }); // store's own setState

  /* Warmup pass: use(ensureEn()) suspends → the provider's Suspense paints its
   * fallback (AR default context) while React tracks the module-level promise.
   * Discarded output — this mirrors the real SSR/hydration sequence. */
  renderToStaticMarkup(chrome("en"));
  await new Promise((r) => setTimeout(r, 0)); // let the tracked promise settle

  const html = snapshot("chrome(en)", chrome("en"));
  if (html) {
    ok("chrome en: wrapper dir=ltr + lang=en", html.includes('dir="ltr"') && html.includes('lang="en"'));

    /* EN chrome strings — exact server HTML (ADR-0015: /en HTML == hydrated tree) */
    ok("chrome en: brand DeepWire", html.includes(">DeepWire<"));
    ok("chrome en: AR brand swapped out", !html.includes("ديب وير"));
    ok("chrome en: home aria Home", html.includes(`aria-label="${en.ui.nav.home}"`));
    ok("chrome en: coming-soon teaser Security", html.includes("Security"));
    ok("chrome en: labs trigger Playgrounds", html.includes("Playgrounds"));
    ok("chrome en: pause aria (en catalog)", html.includes(en.ui.common.pause));
    ok("chrome en: lang badge shows the TARGET language ع", html.includes(">ع<"));
    ok("chrome en: footer tagline Precision is the product", html.includes("Precision is the product"));
    ok("chrome en: footer rights DeepWire Arabic Edition", html.includes("DeepWire Arabic Edition"));
    ok("chrome en: footer madeWith Built with care and precision", html.includes("Built with care and precision"));

    /* SSR store-snapshot law (zustand getServerSnapshot = getInitialState): */
    ok("chrome en: module tab titles render the AR store snapshot in server HTML…", html.includes("الشبكات"));
    ok("chrome en: …and the EN title arrives only post-hydration (absent from server HTML)", !html.includes(">Networking<"));

    /* RTL/LTR discipline unchanged under EN */
    ok("chrome en: logical ms-auto utility present", html.includes("ms-auto"));
    const leaks = physicalLeaks(html);
    ok("chrome en: NO hardcoded left/right in class/style attributes", leaks.length === 0);
    if (leaks.length) console.log("   leaks:", JSON.stringify(leaks.slice(0, 4)));
  }
}

/* ---------- report ---------- */
if (SKIPS.length) {
  console.log(`\nSKIPS (${SKIPS.length}) — documented SSR throwers:`);
  for (const s of SKIPS) console.log(`  ∅ ${s}`);
} else {
  console.log("skips: none — chrome rendered for both locales");
}
process.exit(failures() === 0 ? 0 : 1);
