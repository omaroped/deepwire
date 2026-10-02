import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LANG_COOKIE,
  localePath,
  type Locale,
  isLocale,
} from "@/lib/i18n/locale-path";

/* ============================================================
   Q5.5 — locale routing middleware (R8.4, ADR-0015 D5).

   Resolution order (explicit URL > lang cookie > default "ar"):
   1. Paths that already start with /ar or /en pass through.
   2. Everything else is redirected (307) to the cookie locale
      (or "ar" for first visits), keeping the path and query.

   Legacy link contract: the SPA's shareable query URLs
   (?m=<module>&c=<concept-id> — parseParams in page.tsx, plus
   the pre-Q5.5 /concept/<id> landing routes) keep working via
   redirect to their locale-prefixed equivalents:
     /?m=python&c=py-sets      → /ar/concept/py-sets
     /en/?m=python&c=py-sets   → /en/concept/py-sets
     /concept/py-sets          → /ar/concept/py-sets
     /?lab=python&...          → /ar/?lab=python&...
   Concept ids are NOT validated here on purpose: importing the
   content graph into middleware would bloat the edge bundle;
   unknown ids land on the concept page's own missing-record
   fallback, exactly like a direct hit did before Q5.5.
   ============================================================ */

function pickLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(LANG_COOKIE)?.value;
  if (cookie && isLocale(cookie)) return cookie;
  return DEFAULT_LOCALE;
}

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  /* resolution order: explicit URL locale > lang cookie > default "ar".
     The explicit segment wins everywhere, including the legacy-query
     canonicalization below (e.g. /en?c=x stays in EN). */
  const explicit = pathname.split("/")[1];
  const locale = isLocale(explicit) ? explicit : pickLocale(req);

  /* 1. legacy concept deep-links (?c=<id> — with or without locale
        prefix; m=/mode=/step= are carried or dropped as appropriate) */
  const conceptId = searchParams.get("c");
  if (conceptId) {
    const target = new URL(localePath(locale, `/concept/${conceptId}`), req.url);
    const mode = searchParams.get("mode");
    const step = searchParams.get("step");
    if (mode) target.searchParams.set("mode", mode);
    if (step) target.searchParams.set("step", step);
    return NextResponse.redirect(target, 307);
  }

  /* 2. bare root → locale home (SPA query like ?m= / ?lab= survives) */
  if (pathname === "/") {
    const target = new URL(localePath(locale, "/"), req.url);
    for (const key of ["m", "lab", "mode", "step"] as const) {
      const value = searchParams.get(key);
      if (value) target.searchParams.set(key, value);
    }
    return NextResponse.redirect(target, 307);
  }

  /* 3. explicit-locale URLs pass through untouched */
  if (isLocale(explicit)) return NextResponse.next();

  /* 4. any other legacy path (/concept/<id>, /offline, …) gains a locale */
  const suffix = searchParams.toString();
  const target = new URL(localePath(locale, pathname) + (suffix ? `?${suffix}` : ""), req.url);
  return NextResponse.redirect(target, 307);
}

export const config = {
  /* everything except APIs, Next internals and real files
     (the .*\\..* guard keeps sw.js, sitemap.xml, brand/, … out) */
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
