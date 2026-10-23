import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "../globals.css";
import { SwRegister } from "@/components/platform/sw-register";
import { DiagnosticsCapture } from "@/components/platform/diagnostics-capture";
import { TermsBanner } from "@/components/platform/terms-banner";
import { PauseProvider } from "@/components/platform/pause-control";
import { getCatalog } from "@/lib/i18n/catalog/server";
import { CatalogProvider } from "@/components/platform/catalog-provider";
import { DEFAULT_LOCALE, dirOf, isLocale, localePath, OG_LOCALE, LOCALES, type Locale } from "@/lib/i18n/locale-path";
import { LocaleSync } from "./locale-sync";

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
  display: "swap",
});

const plexArabic = localFont({
  variable: "--font-arabic",
  src: [
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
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
    manifest: "/manifest.webmanifest",
    applicationName: M.applicationName,
    appleWebApp: {
      capable: true,
      title: M.applicationName,
      statusBarStyle: "default",
    },
    icons: {
      icon: [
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
      </head>
      <body
        className={`${tajawal.variable} ${plexArabic.variable} ${plexSans.variable} ${jetbrainsMono.variable} antialiased bg-bg text-ink font-sans`}
      >
        <PauseProvider>
          <CatalogProvider locale={locale}>
            {children}
            <LocaleSync locale={locale} />
            <SwRegister />
            <DiagnosticsCapture />
            <TermsBanner />
          </CatalogProvider>
        </PauseProvider>
      </body>
    </html>
  );
}
