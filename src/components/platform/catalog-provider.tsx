"use client";

/* ============================================================
   CatalogProvider (ADR-0015 render-path law)
   Render-path client components read strings from this context
   (useCatalog), never from getCatalog(): the [locale] layout
   server-selects the catalog for the URL segment, so /en HTML
   and the hydrated tree agree byte-for-byte, while /ar never
   downloads en.ts.

   WHY A `locale` PROP AND NOT A `catalog` PROP: the catalog
   carries function-valued entries (ui.player.stepOf, ui.journey.conceptsOf, … — plural/step interpolators, ADR-0015 D2). Functions cannot cross the RSC server→client prop
   boundary ("Functions cannot be passed directly to Client Components"), so the catalog object itself is NOT
   serializable into the flight payload. Instead the provider
   takes the URL locale and serves:
     · "ar" → the static AR source (zero EN bytes, zero fetch);
     · "en" → use(loadEn()) inside a Suspense boundary — SSR
       resolves the import server-side instantly (exact EN HTML), and client hydration of the subtree waits for the
       small async chunk (React retains the server HTML, the fallback never paints) — correct hydration, no mismatch.

   STORE-AWARENESS (behavior parity with the old dict(lang)):
   the lang store is a client MIRROR of the URL (locale-sync)
   but can also flip client-side (header/palette toggle: setLang + replaceState — no navigation). The provider therefore
   follows POST-HYDRATION store transitions only (the first observed value is LocaleSync's business, law: never override an un-read preference) and swaps the context value:
     · store "en" while serving AR → loadEn() then swap (the first EN toggle pays one small async chunk; strings settle a beat later than the pre-split synchronous swap);
     · store "ar" → back to the static AR source, no fetch.
   A transition whose target already equals the served locale
   (LocaleSync mirroring the URL on /en) is a no-op — the
   context already holds the right catalog.
   ============================================================ */

import React, {
  Suspense,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  use,
} from "react";
import { ar, loadEn, type Catalog, type Lang } from "@/lib/i18n/catalog";
import { useLangStore } from "@/stores/platform";

const CatalogContext = createContext<Catalog>(ar);

/* D18 LOCALE LEAK (ORDERS 11:58): chrome must read the PAGE locale —
   the URL-locale the provider serves — never the lang store mirror
   (the store can desync pre-hydration, which is exactly how the
   feedback FAB rendered بيتا on EN pages). The locale rides the same
   entry the catalog does, so toggles follow in lockstep. */
const CatalogLocaleContext = createContext<Lang>("ar");

/** Render-path string source. Identity is stable between swaps. */
export function useCatalog(): Catalog {
  return useContext(CatalogContext);
}

/** The page locale the served catalog answers to (URL-first, follows
 *  client toggles post-hydration). Chrome render-path reads use this. */
export function useCatalogLocale(): Lang {
  return useContext(CatalogLocaleContext);
}

/* one shared in-flight/resolved promise — loadEn() itself also
   memoizes the module, so the chunk is fetched exactly once */
let enPromise: Promise<Catalog> | null = null;
function ensureEn(): Promise<Catalog> {
  enPromise ??= loadEn();
  return enPromise;
}

interface CatalogEntry {
  catalog: Catalog;
  locale: Lang;
}

function CatalogInner({ locale, children }: { locale: Lang; children: React.ReactNode }) {
  /* /en: block first render until the mirror is here (server:
     instant; client: subtree hydration waits for the chunk) */
  const enBase = locale === "en" ? use(ensureEn()) : ar;

  const [entry, setEntry] = useState<CatalogEntry>(() => ({ catalog: enBase, locale }));

  /* server navigation → adopt the URL locale's catalog wholesale
     (the URL is the source of truth, ADR-0015 D5); also discards
     any stale toggle swap. No-op on mount (guard below). */
  const [adopted, setAdopted] = useState({ enBase, locale });
  if (adopted.enBase !== enBase || adopted.locale !== locale) {
    setAdopted({ enBase, locale });
    setEntry({ catalog: enBase, locale });
  }

  /* client-side toggle transitions (post-hydration store writes) */
  const lang = useLangStore((s) => s.lang);
  const hasHydrated = useLangStore((s) => s.hasHydrated);
  const prevLang = useRef<Lang | null>(null);
  useEffect(() => {
    if (!hasHydrated) return;
    const prev = prevLang.current;
    prevLang.current = lang;
    /* first observed value: LocaleSync reconciles the store to the
       URL — acting on it would fight the adoption above */
    if (prev === null || prev === lang) return;
    /* LocaleSync mirror on /en: the context already serves it */
    if (lang === entry.locale) return;
    let live = true;
    if (lang === "en") {
      void loadEn().then((c) => {
        if (live) setEntry({ catalog: c, locale: "en" });
      });
    } else {
      setEntry({ catalog: ar, locale: "ar" });
    }
    return () => {
      live = false;
    };
  }, [lang, hasHydrated, entry.locale]);

  return <CatalogContext.Provider value={entry.catalog}>
    <CatalogLocaleContext.Provider value={entry.locale}>{children}</CatalogLocaleContext.Provider>
  </CatalogContext.Provider>;
}

export function CatalogProvider({
  locale,
  children,
}: {
  locale: Lang;
  children: React.ReactNode;
}) {
  return (
    /* fallback={children}: if this boundary ever paints outside the
       SSR/hydration path, the subtree still renders (context falls
       back to the AR default) instead of blanking the app */
    <Suspense fallback={children}>
      <CatalogInner locale={locale}>{children}</CatalogInner>
    </Suspense>
  );
}
