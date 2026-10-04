/*
 * Q8.5 (W7-P7.1-B) — locale routing primitives + the proxy redirect grammar.
 *  1. src/lib/i18n/locale-path.ts laws: exactly two locales, ar is the
 *     default (Arabic-first), one home for the [locale] segment grammar —
 *     localePath normalizes, localeConceptPath resolves the canonical
 *     /<locale>/<course>/<concept> URL from the catalog and falls back to
 *     the pre-Q5.6 /concept/<id> shape for unknown ids, and
 *     replaceLocaleSegment is a server-safe no-op without window.
 *  2. src/proxy.ts redirect grammar (the legacy-link contract):
 *     /?m=<module>&c=<id> and /concept/<id> → /<locale>/<course>/<id>;
 *     explicit URL locale → 308 (permanent), cookie/default locale → 307
 *     (temporary); ?mode=/?step= are carried onto the resolved canonical
 *     URL; unknown ids canonicalize once onto the legacy path (query form)
 *     or pass through to the 404 page (path form); bare root carries
 *     ?m=/?lab= and drops foreign keys; everything else gains a locale.
 * Deterministic, in-memory, no network/fs fixtures. bun handles the @/
 * tsconfig paths inside the imported .ts sources.
 * Run: bun tests/ci/locale-path.test.mjs
 */
import {
  DEFAULT_LOCALE,
  LANG_COOKIE,
  LOCALES,
  OG_LOCALE,
  dirOf,
  isLocale,
  localeConceptPath,
  localePath,
  replaceLocaleSegment,
} from "../../src/lib/i18n/locale-path";
import { proxy } from "../../src/proxy";
import { NextRequest } from "next/server";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

/* ---------- proxy harness: absolute location → path+search ---------- */
const ORIGIN = "https://deepwire.test";
const hit = (pathAndQuery, cookie) => {
  const req = new NextRequest(
    new Request(ORIGIN + pathAndQuery, cookie ? { headers: { cookie } } : {}),
  );
  const res = proxy(req);
  const loc = res.headers.get("location");
  const u = loc ? new URL(loc) : null;
  return { status: res.status, path: u ? u.pathname + u.search : null, next: res.headers.get("x-middleware-next") === "1" };
};

/* ---------- 1. locale primitives (ADR-0015 D5) ---------- */
expect("LOCALES is exactly ['ar','en'] — ar first (Arabic-first law)", JSON.stringify(LOCALES) === '["ar","en"]');
expect("DEFAULT_LOCALE is ar (first visits land in Arabic)", DEFAULT_LOCALE === "ar");
expect("LANG_COOKIE is 'lang' (the store↔proxy contract)", LANG_COOKIE === "lang");
expect("isLocale accepts both locales", isLocale("ar") && isLocale("en"));
expect("isLocale is case-sensitive and rejects everything else", !isLocale("fr") && !isLocale("AR") && !isLocale("Ar") && !isLocale(""));
expect("dirOf: ar → rtl, en → ltr", dirOf("ar") === "rtl" && dirOf("en") === "ltr");
expect("OG_LOCALE maps bare locales to language_TERRITORY tags", OG_LOCALE.ar === "ar_SA" && OG_LOCALE.en === "en_US");

/* ---------- 2. localePath ---------- */
expect("localePath prefixes the root: / → /ar", localePath("ar", "/") === "/ar");
expect("localePath prefixes deep paths untouched", localePath("en", "/concept/dns") === "/en/concept/dns");
expect("localePath normalizes a missing leading slash", localePath("ar", "concept/dns") === "/ar/concept/dns");

/* ---------- 3. localeConceptPath (Q5.6 canonical URL) ---------- */
expect(
  "canonical concept URL resolves the [course] segment for every course",
  localeConceptPath("ar", "dns") === "/ar/networking/dns" &&
    localeConceptPath("ar", "ip-address") === "/ar/networking/ip-address" &&
    localeConceptPath("ar", "py-sets") === "/ar/python/py-sets" &&
    localeConceptPath("ar", "dr-battery") === "/ar/drones/dr-battery" &&
    localeConceptPath("ar", "rb-origins") === "/ar/robotics/rb-origins",
);
expect("canonical concept URL honors the locale segment (EN mirror)", localeConceptPath("en", "dns") === "/en/networking/dns");
expect(
  "unknown concept falls back to the pre-Q5.6 /concept/<id> shape (404 territory)",
  localeConceptPath("ar", "no-such-thing") === "/ar/concept/no-such-thing" &&
    localeConceptPath("en", "no-such-thing") === "/en/concept/no-such-thing",
);

/* ---------- 4. replaceLocaleSegment SSR safety ---------- */
expect(
  "replaceLocaleSegment is a no-op without window (server/AST contexts never throw)",
  (() => {
    try {
      return replaceLocaleSegment("en") === undefined;
    } catch {
      return false;
    }
  })(),
);

/* ---------- 5. proxy redirect grammar — locale resolution ---------- */
expect("bare root gains the DEFAULT locale (first visit, 307)", hit("/").status === 307 && hit("/").path === "/ar");
expect(
  "cookie locale wins when the URL carries no segment (307 — it may differ next visit)",
  (() => { const r = hit("/?m=python&c=py-sets", "lang=en"); return r.status === 307 && r.path === "/en/python/py-sets"; })(),
);
expect("invalid cookie value falls back to the default locale", hit("/", "lang=fr").path === "/ar");

/* ---------- 6. legacy link contract — query form ?m=&c= ---------- */
expect(
  "legacy query ?m=&c= redirects to the canonical concept URL (default ar, 307 temporary)",
  (() => { const r = hit("/?m=python&c=py-sets"); return r.status === 307 && r.path === "/ar/python/py-sets"; })(),
);
expect(
  "explicit URL locale on the query form forces 308 (permanent, locale is in the URL)",
  (() => { const r = hit("/en/?m=python&c=py-sets"); return r.status === 308 && r.path === "/en/python/py-sets"; })(),
);
expect(
  "explicit bare /en?c=… keeps EN too (segment wins even without a trailing slash)",
  (() => { const r = hit("/en?c=py-sets"); return r.status === 308 && r.path === "/en/python/py-sets"; })(),
);
expect(
  "?mode= and ?step= are carried onto the resolved canonical URL (mode first, then step)",
  (() => { const r = hit("/?m=python&c=py-sets&step=3&mode=review"); return r.status === 307 && r.path === "/ar/python/py-sets?mode=review&step=3"; })(),
);

/* ---------- 7. legacy link contract — path form /concept/<id> ---------- */
expect(
  "path-form legacy /concept/<id> canonicalizes under the resolved locale",
  (() => { const r = hit("/concept/py-sets"); return r.status === 307 && r.path === "/ar/python/py-sets"; })(),
);
expect(
  "locale-prefixed path form canonicalizes in place with 308",
  (() => { const r = hit("/ar/concept/py-sets"); return r.status === 308 && r.path === "/ar/python/py-sets"; })(),
);

/* ---------- 8. unknown / missing course edges ---------- */
expect(
  "unknown concept in query form is canonicalized ONCE onto the legacy path — and ?step= is NOT carried there",
  (() => { const r = hit("/?c=ghost&step=2"); return r.status === 307 && r.path === "/ar/concept/ghost"; })(),
);
expect(
  "unknown concept in locale path form passes through untouched (the 404 page answers)",
  (() => { const r = hit("/ar/concept/ghost"); return !r.path && r.next && r.status === 200; })(),
);

/* ---------- 9. bare root + other legacy paths ---------- */
expect(
  "bare root carries ?m= and ?lab= onto the locale home",
  (() => { const r = hit("/?m=drones&lab=sim"); return r.status === 307 && r.path === "/ar?m=drones&lab=sim"; })(),
);
expect(
  "foreign query keys are dropped on the root hop (only m/lab survive)",
  (() => { const r = hit("/?foo=1&m=drones"); return r.status === 307 && r.path === "/ar?m=drones"; })(),
);
expect(
  "other legacy paths gain a locale and keep their query",
  (() => { const r = hit("/offline?x=1"); return r.status === 307 && r.path === "/ar/offline?x=1"; })(),
);
expect(
  "explicit-locale URLs pass through untouched (no redirect, middleware-next)",
  (() => { const r = hit("/ar/some/page"); return !r.path && r.next && r.status === 200; })(),
);

console.log(failures === 0 ? "locale-path: PASS" : `locale-path: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
