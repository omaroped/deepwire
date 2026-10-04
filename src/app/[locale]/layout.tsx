import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Tajawal, IBM_Plex_Sans_Arabic, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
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
   Q5.5 — the [locale] root layout (R8.4, ADR-0015 D5).
   The URL is the source of truth for language: this layout
   server-renders <html lang dir> per [locale] and derives the
   localized metadata/OG from the i18n catalog. The lang store
   (client) becomes a mirror of the URL via <LocaleSync>.
   Exactly "ar" | "en" — anything else 404s.
   -----------------------------------------------------------
   W3-P3.1-A — the catalog comes from the SERVER entry (sync-
   correct for both locales) and the whole locale subtree is
   wrapped in <CatalogProvider locale>: render-path client
   components read strings via useCatalog() instead of the
   eager dict(lang)/getCatalog(lang) modules, so the /ar
   initial JS no longer ships the EN mirror (S129 budget).
   ============================================================ */

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/* ============================================================
   M03 — Arabic Typography System (open-license stack)
   Decision of record: Mayson Arabic + Arsenica Arabic Antiqua are
   trial-licensed; per plan M03.2 the proven open stack ships:
   Tajawal (headings) · IBM Plex Sans Arabic (body) · JetBrains Mono
   (Latin protocol tokens) · IBM Plex Sans (EN-mode Latin prose).
   M85 weight diet: only weights the UI actually renders stay
   declared (weight census: bold×112, semibold×38, medium×28,
   SVG fontWeight 800×54). Plex Sans drops 500 (EN-only prose),
   JetBrains Mono drops 500 (unused).
   ------------------------------------------------------------
   W2-P2.1-A — PRELOAD DIET (evidence: scripts/font-weight-census.mjs)
   next/font preloads every declared weight×subset of every preloaded
   font. Baseline (previous prod build): 18 preloaded woff2 / 337.2 KB.
   Census verdicts (conservative — a weight is dropped only with ZERO
   render sites attributed to its family):
     · Tajawal 500, 800 → DROPPED (zero serif-stack sites; the 55 SVG
       fontWeight-800 sites are .svg-lbl → Plex Sans/Plex Arabic stacks,
       never Tajawal). Tajawal keeps 400 (glyph-ruler .gr-arh implicit
       400 ×4) + 700 (font-serif headings ×31).
     · IBM Plex Sans Arabic 400/500/600/700 → ALL KEPT (body 400,
       font-medium/Chip 500, semibold 600, bold 700 all render).
     · IBM Plex Sans + JetBrains Mono → preload:false. EN prose and
       code islands never paint in AR first paint; files lazy-load on
       EN pages / .lat-token match. Declared weights unchanged.
   Families are NOT split into two next/font calls — a split would
   fork the @font-face family name and break the weight cascade.
   Result: 18 → 12 preloaded files (Tajawal 2w×2subsets=4, Plex
   Arabic 4w×2subsets=8), ≈337 KB → ≈230 KB (-32%).
   adjustFontFallback: default (auto) left in effect — the "* Fallback"
   metric-override @font-faces are generated regardless of preload.
   Census: node scripts/font-weight-census.mjs
   ============================================================ */
const tajawal = Tajawal({
  variable: "--font-arabic-serif",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-latin",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false, /* EN-mode prose only — never AR first paint (W2-P2.1-A) */
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-latin",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false, /* code islands only — never first paint (W2-P2.1-A) */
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
 * FOUC-free bootstrap (M02.5): a blocking inline script reads the
 * persisted theme key from localStorage and sets `data-theme` before
 * first paint. Q5.5: language is NOT resolved here anymore — the URL
 * is the source of truth (ADR-0015 D5) and the server has already
 * rendered the correct lang/dir attributes for this [locale] segment.
 */
const bootstrapScript = `
(function () {
  /* M84: mark JS as active before first paint — crawler briefs on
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
