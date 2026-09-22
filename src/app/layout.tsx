import type { Metadata, Viewport } from "next";
import { Tajawal, IBM_Plex_Sans_Arabic, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SwRegister } from "@/components/platform/sw-register";
import { DiagnosticsCapture } from "@/components/platform/diagnostics-capture";
import { TermsBanner } from "@/components/platform/terms-banner";
import { PauseProvider } from "@/components/platform/pause-control";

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
   ============================================================ */
const tajawal = Tajawal({
  variable: "--font-arabic-serif",
  weight: ["400", "500", "700", "800"],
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
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-latin",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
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

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "ديب وير — تعلَّم التقنية بالعربية",
  description:
    "منصة تعليمية تفاعلية عربية تشرح مفاهيم الشبكات والروبوتات وبايثون عبر رسوم متحركة دقيقة وموثوقة — DeepWire Arabic Edition.",
  keywords: ["تعليم", "شبكات", "روبوتات", "بايثون", "تقنية", "عربي", "DeepWire"],
  manifest: "/manifest.webmanifest",
  applicationName: "ديب وير",
  appleWebApp: {
    capable: true,
    title: "ديب وير",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "ديب وير — تعلَّم التقنية بالعربية",
    description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
    siteName: "DeepWire عربي",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "ديب وير — تقنية تُرى، لا تُقرأ فحسب",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ديب وير — تعلَّم التقنية بالعربية",
    description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
    images: ["/brand/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F3EC" },
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
};

/**
 * FOUC-free bootstrap (M02.5 + M18.2): a blocking inline script reads the
 * persisted theme + language keys from localStorage and sets the
 * `data-theme` / `lang` / `dir` attributes before first paint.
 * First-visit defaults: Paper theme, Arabic, RTL.
 */
const bootstrapScript = `
(function () {
  /* M84: mark JS as active before first paint — crawler briefs on
     /concept pages hide for real visitors (overlay opens instead) */
  document.documentElement.setAttribute("data-js", "1");
  try {
    var theme = null, lang = null;
    try { theme = JSON.parse(localStorage.getItem("deepwire-theme-v1") || "null"); } catch (e) {}
    try {
      var raw = JSON.parse(localStorage.getItem("deepwire-lang-v1") || "null");
      if (raw && raw.state && raw.state.lang) lang = raw.state.lang;
    } catch (e) {}
    var t = (theme && theme.state && theme.state.theme) || "paper";
    if (t !== "paper" && t !== "terminal") t = "paper";
    document.documentElement.dataset.theme = t;
    var l = lang === "en" ? "en" : "ar";
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" data-theme="paper" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
      </head>
      <body
        className={`${tajawal.variable} ${plexArabic.variable} ${plexSans.variable} ${jetbrainsMono.variable} antialiased bg-bg text-ink font-sans`}
      >
        <PauseProvider>
          {children}
          <SwRegister />
          <DiagnosticsCapture />
          <TermsBanner />
        </PauseProvider>
      </body>
    </html>
  );
}
