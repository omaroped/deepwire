import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "../globals.css";
import { SwRegister } from "@/components/platform/sw-register";
import { DiagnosticsCapture } from "@/components/platform/diagnostics-capture";
import { TermsBanner } from "@/components/platform/terms-banner";
/* P0 (ORDERS 18:15): server-safe constants — importing them from the
 * "use client" banner poisoned the pre-paint script on every page. */
import { TERMS_VERSION, TERMS_HASH } from "@/lib/terms";
import { Analytics } from "@vercel/analytics/next"; /* P2 must-fix (ORDERS 14:51): App Router entry — route changes are tracked; `track` stays on /react */
import { PauseProvider } from "@/components/platform/pause-control";
import { getCatalog } from "@/lib/i18n/catalog/server";
import { CatalogProvider } from "@/components/platform/catalog-provider";
import { DEFAULT_LOCALE, dirOf, isLocale, localePath, OG_LOCALE, LOCALES, type Locale } from "@/lib/i18n/locale-path";
import { LocaleSync } from "./locale-sync";
import { PaletteHotkey } from "@/components/platform/palette-hotkey";

/* ============================================================
   The [locale] root layout (ADR-0015 D5).
   The URL is the source of truth for language: this layout
   server-renders <html lang dir> per [locale] and derives the
   localized metadata/OG from the i18n catalog. The lang store
   (client) becomes a mirror of the URL via <LocaleSync>.
   Exactly "ar" | "en" — anything else 404s.
   -----------------------------------------------------------
   The catalog comes from the SERVER entry (sync- correct for both locales) and the whole locale subtree is
   wrapped in <CatalogProvider locale>: render-path client
   components read strings via useCatalog() instead of the
   eager dict(lang)/getCatalog(lang) modules, so the /ar
   initial JS no longer ships the EN mirror (budget).
   ============================================================ */

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/* ============================================================
   Arabic Typography System (open-license stack, self-hosted)
   Decision of record: Mayson Arabic + Arsenica Arabic Antiqua are
   trial-licensed; per plan the proven open stack ships:
   Tajawal (headings) · IBM Plex Sans Arabic (body) · JetBrains Mono
   (Latin protocol tokens) · IBM Plex Sans (EN-mode Latin prose).

   D1d (Director order, ORDERS 2026-10-23): R10 — no Google products.
   The four families are VENDORED as OFL .woff2 files under
   src/app/fonts/<family>/ (regenerate with scripts/d1d-vendor-fonts.sh:
   google/fonts TTFs → varLib.instancer for the two variable fonts →
   fontTools.subset → woff2). Same CSS variable names as the previous
   google-hosted setup, so nothing else changes. Subsets: the two
   Arabic families keep the arabic+latin codepoints MERGED per weight
   (next/font/local cannot express per-file unicode-range; the merge
   serves exactly the codepoints the google arabic+latin subsets
   served), the two Latin families keep the latin subset. OFL.txt per
   family sits next to the files.
   Weight diet unchanged (weight census: bold×112, semibold×38,
   medium×28, SVG fontWeight 800×54): Tajawal 400/700, Plex Arabic
   400/500/600/700, Plex Sans 400/600/700 (500 dropped — EN-only
   prose), JetBrains Mono 400/700 (500 unused).
   PRELOAD: preloaded families = Tajawal + Plex Arabic → 6 woff2 files
   (one per weight; the google setup preloaded 12 subset files).
   Plex Sans + JetBrains Mono stay preload:false — EN prose and code
   islands never paint in AR first paint; files lazy-load on EN pages
   / .lat-token match. display: swap everywhere (unchanged).
   Families are NOT split into two next/font calls — a split would
   fork the @font-face family name and break the weight cascade.
   Build is offline-safe: no font fetch happens at build time.
   Census: node scripts/font-weight-census.mjs
   ============================================================ */
const tajawal = localFont({
  variable: "--font-arabic-serif",
  src: [
    { path: "../fonts/tajawal/Tajawal-ArabicLatin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal/Tajawal-ArabicLatin-700.woff2", weight: "700", style: "normal" },
  ],
  /* D19: block, not swap — measured on the devtools-throttled mobile run,
     swap painted AR text in a metric-different fallback and re-wrapped it
     when the real font landed: CLS 0.06–0.09 on every lesson (budget 0.05)
     and the lesson LCP pinned to the swap repaint. With the family
     preloaded, the block period ends at first paint on cache; cold visits
     hold text ≤ ~0.9 s and paint ONCE with the real font — no re-wrap. */
  display: "block",
});

const plexArabic = localFont({
  variable: "--font-arabic",
  /* D19: preload:false — the four ArabicLatin files were 253 KB of the 284 KB
     critical-path preload set (over the fontPreloadKb FAIL line on the
     served /ar HTML before any D19 code change). The body font now loads
     via its @font-face when matched (display: swap, cached on repeat
     visits); Tajawal — the serif headline family and the LCP text — stays
     preloaded. Weights 500/600 keep their render sites; only their preload
     priority is dropped. */
  preload: false,
  src: [
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-700.woff2", weight: "700", style: "normal" },
  ],
  /* D19: block — same measured reason as Tajawal above (swap re-wrap =
     CLS 0.06–0.09 on lessons). */
  display: "block",
});

/* D19 (w6): the FIRST-PAINT body weight, preloaded. The 4-weight call
   above must stay preload:false (253 KB of critical path — over the
   fontPreloadKb FAIL line). But its 400 face is what every first viewport
   sets (concept brief/overview prose, home cards): with the face NOT
   preloaded and display:block, all body text stays INVISIBLE until the
   CSS-triggered fetch lands (~2.9 s on slow-4G + 4× CPU) — the lesson
   LCP regression w6 measured (3.0–5.1 s, budget 2.5). A separate
   one-weight call keeps next/font's per-call preload: only the 400 file
   (~60 KB) rides the critical path; weights 500/600/700 keep loading on
   use from the 4-weight family. The 400 face must be FIRST in the
   --font-sans stack so body text matches it (font matching picks the
   first family with the requested weight). */
const plexArabicBody = localFont({
  variable: "--font-arabic-body",
  src: [
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2", weight: "400", style: "normal" },
  ],
  display: "block", /* same measured reason: paint ONCE, no re-wrap */
});

const plexSans = localFont({
  variable: "--font-latin",
  src: [
    { path: "../fonts/ibm-plex-sans/IBMPlexSans-Latin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans/IBMPlexSans-Latin-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ibm-plex-sans/IBMPlexSans-Latin-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false, /* EN-mode prose only — never AR first paint */
});

const jetbrainsMono = localFont({
  variable: "--font-mono-latin",
  src: [
    { path: "../fonts/jetbrains-mono/JetBrainsMono-Latin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrains-mono/JetBrainsMono-Latin-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false, /* code islands only — never first paint */
});

function getMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://deepwire.vercel.app");
  const normalized = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  try {
    return new URL(normalized);
  } catch {
    return new URL("https://deepwire.vercel.app");
  }
}

function resolveLocale(raw: string): Locale {
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

/* Localized static metadata from the catalog (ADR-0015 D1/D4),
   with hreflang alternates across the two locale homes. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const M = getCatalog(locale).ui.meta;
  return {
    metadataBase: getMetadataBase(),
    title: M.title,
    description: M.metaDescription,
    keywords: [...M.keywords],
    /* one manifest per locale: an installed English app is named and laid out in English */
    manifest: locale === "en" ? "/manifest-en.webmanifest" : "/manifest.webmanifest",
    applicationName: M.applicationName,
    appleWebApp: {
      capable: true,
      title: M.applicationName,
      statusBarStyle: "default",
    },
    icons: {
      icon: [
        { url: "/logo.svg", type: "image/svg+xml" },
        { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
    },
    alternates: {
      canonical: localePath(locale, "/"),
      languages: {
        ar: localePath("ar", "/"),
        en: localePath("en", "/"),
      },
    },
    openGraph: {
      title: M.title,
      description: M.description,
      siteName: M.siteName,
      locale: OG_LOCALE[locale],
      type: "website",
      images: [
        {
          url: `/brand/og-${locale}.png`,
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
      images: [`/brand/og-${locale}.png`],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F3EC" },
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
};

/**
 * FOUC-free bootstrap: a blocking inline script reads the
 * persisted theme key from localStorage and sets `data-theme` before
 * first paint.: language is NOT resolved here anymore — the URL
 * is the source of truth (ADR-0015 D5) and the server has already
 * rendered the correct lang/dir attributes for this [locale] segment.
 */
const bootstrapScript = `
(function () {
  /* mark JS as active before first paint — crawler briefs on
     /concept pages hide for real visitors (overlay opens instead) */
  document.documentElement.setAttribute("data-js", "1");
  try {
    var theme = null;
    try { theme = JSON.parse(localStorage.getItem("deepwire-theme-v1") || "null"); } catch (e) {}
    var t = (theme && theme.state && theme.state.theme) || "paper";
    if (t !== "paper" && t !== "terminal") t = "paper";
    document.documentElement.dataset.theme = t;
  } catch (e) {}
  try {
    /* D19 pre-paint terms check: the consent bar is SSR-visible now (its
       text was the LCP element on every route when it was client-only);
       users who already accepted get html[data-terms-accepted] BEFORE the
       first frame so globals.css hides the bar with no flash. Same local-
       first key the banner itself reads (deepwire-terms-v1). */
    var terms = JSON.parse(localStorage.getItem("deepwire-terms-v1") || "null");
    if (terms && terms.version === "${TERMS_VERSION}" && terms.hash === "${TERMS_HASH}") {
      document.documentElement.setAttribute("data-terms-accepted", "1");
    }
  } catch (e) {}
})();
`;

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;

  return (
    <html lang={locale} dir={dirOf(locale)} data-theme="paper" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
        {/* D19: next/font preloads per-CALL — all 4 Plex Arabic weights
            (253 KB, over the fontPreloadKb FAIL line) or none. The call is
            preload:false; the page components preload exactly the weights
            their first paint sets (home page: the hashed next/font files;
            concept pages: the stable /fonts/ file that concept-fonts
            references). 500/600 keep their render sites, load on use. */}
      </head>
      <body
        className={`${tajawal.variable} ${plexArabic.variable} ${plexArabicBody.variable} ${plexSans.variable} ${jetbrainsMono.variable} antialiased bg-bg text-ink font-sans`}
      >
        <PauseProvider>
          <CatalogProvider locale={locale}>
            {children}
            <LocaleSync locale={locale} />
            <PaletteHotkey />
            <SwRegister />
            <DiagnosticsCapture />
            <TermsBanner />
          </CatalogProvider>
        </PauseProvider>
      {/* P2 (PRODUCT.md §3 N1–N3): cookieless Vercel Web Analytics — Omar enables it in the dashboard; the component is a no-op until then */}
      {/* Only on Vercel (VERCEL=1): /_vercel/insights/script.js exists on Vercel
          hosting alone, so the self-hosted standalone server and Workers answer it
          with a 404 that every console-error gate (smoke, labs, Gate E) reports */}
      {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
