import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LANG_COOKIE,
  localeConceptPath,
  localePath,
  type Locale,
  isLocale,
} from "@/lib/i18n/locale-path";
import { courseOfConcept } from "@/content/modules";

/* ============================================================
   Q5.5 + Q5.6 — locale routing proxy (R8.4, ADR-0015 D5).

   W1-P1.1-C: migrated from the deprecated "middleware" file
   convention to the Next 16 "proxy" convention (src/middleware.ts
   + `export function middleware` → src/proxy.ts + `export
   function proxy`). Same named-export form the file already used
   (Next 16.1 accepts a named `proxy` export or a default export);
   the `config`/matcher export below is unchanged. Behavior is
   byte-identical — this is a rename, not a rewrite.

   Resolution order (explicit URL > lang cookie > default "ar"):
   1. Paths that already start with /ar or /en pass through
      (after legacy-concept canonicalization below).
   2. Everything else gains the cookie locale (or "ar" for first
      visits), keeping the path and query.

   Legacy link contract (Q5.6): the SPA's shareable URLs —
   ?m=<module>&c=<concept-id> (parseParams in the old page.tsx)
   and the /concept/<id> routes from M84/Q5.5 — redirect to the
   canonical real route /<locale>/<course>/<concept>:
     /?m=python&c=py-sets      → /ar/python/py-sets
     /en/?m=python&c=py-sets   → /en/python/py-sets
     /concept/py-sets          → /ar/python/py-sets
     /ar/concept/py-sets       → /ar/python/py-sets
   The course segment is resolved from the catalog (modules.ts —
   a small data module, no React); unknown ids fall through to
   /<locale>/concept/<id>, which 404s (the concept route is
   catalog-complete, so unknown ids are genuinely unknown).

   Status codes: 308 (permanent) when the redirect target is
   fully static — i.e. the locale came from the URL itself and
   the course resolved from the catalog; 307 (temporary) when
   the locale came from the cookie (it may differ next visit).
   ?step= and ?mode= are carried onto the canonical URL (the
   concept player island consumes them there).
   ============================================================ */

function pickLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(LANG_COOKIE)?.value;
  if (cookie && isLocale(cookie)) return cookie;
  return DEFAULT_LOCALE;
}

/** /concept/<id> and /<locale>/concept/<id> (pre-Q5.6 shapes) */
const LEGACY_CONCEPT_PATH = /^\/(?:ar|en)?\/?concept\/([^/]+)$/;

export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  /* resolution order: explicit URL locale > lang cookie > default "ar".
     The explicit segment wins everywhere, including the legacy-query
     canonicalization below (e.g. /en?c=x stays in EN). */
  const explicit = pathname.split("/")[1];
  const locale = isLocale(explicit) ? explicit : pickLocale(req);
  const explicitLocale = isLocale(explicit);

  /* 1. legacy concept deep-links:
        - path form:  /concept/<id>, /ar/concept/<id>, /en/concept/<id>
        - query form: ?c=<id> (with or without locale prefix; the SPA
          URLs looked like /?m=<module>&c=<id>)
     → canonical /<locale>/<course>/<id> (+ ?step= / ?mode= carried). */
  const legacyMatch = pathname.match(LEGACY_CONCEPT_PATH);
  const conceptId = legacyMatch?.[1] ?? searchParams.get("c");
  if (conceptId) {
    const course = courseOfConcept(conceptId);
    if (course) {
      const target = new URL(localeConceptPath(locale, conceptId), req.url);
      const mode = searchParams.get("mode");
      const step = searchParams.get("step");
      if (mode) target.searchParams.set("mode", mode);
      if (step) target.searchParams.set("step", step);
      return NextResponse.redirect(target, explicitLocale ? 308 : 307);
    }
    /* unknown id: canonicalize the query form onto the legacy path
       once; the path form falls through — no route exists (the
       catalog is complete), so Next answers with the 404 page. */
    if (!legacyMatch) {
      const target = new URL(localePath(locale, `/concept/${conceptId}`), req.url);
      return NextResponse.redirect(target, explicitLocale ? 308 : 307);
    }
  }

  /* 2. bare root → locale home (SPA query like ?m= / ?lab= survives) */
  if (pathname === "/") {
    const target = new URL(localePath(locale, "/"), req.url);
    for (const key of ["m", "lab"] as const) {
      const value = searchParams.get(key);
      if (value) target.searchParams.set(key, value);
    }
    return NextResponse.redirect(target, 307);
  }

  /* 3. explicit-locale URLs pass through untouched */
  if (explicitLocale) return NextResponse.next();

  /* 4. any other legacy path (/offline, …) gains a locale */
  const suffix = searchParams.toString();
  const target = new URL(localePath(locale, pathname) + (suffix ? `?${suffix}` : ""), req.url);
  return NextResponse.redirect(target, 307);
}

export const config = {
  /* everything except APIs, Next internals and real files
     (the .*\\..* guard keeps sw.js, sitemap.xml, brand/, … out) */
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
