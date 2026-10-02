import type { MetadataRoute } from "next";
import { CONTENT_CONCEPT_IDS } from "@/content";
import { LOCALES, localePath } from "@/lib/i18n/locale-path";

/* ============================================================
   M84 — sitemap: home + all statically-generated concept pages
   (manifest-driven; count lives in docs/STATUS.generated.md).
   Q5.5 — both locales are emitted with hreflang alternates so
   every concept carries its /ar/… and /en/… mirror.
   ============================================================ */

export default function sitemap(): MetadataRoute.Sitemap {
  const rawBase = process.env.NEXT_PUBLIC_SITE_URL || "https://deepwire.vercel.app";
  const base = (rawBase.startsWith("http://") || rawBase.startsWith("https://") ? rawBase : `https://${rawBase}`).replace(/\/$/, "");
  const now = new Date();
  const alternates = (path: string) => ({
    languages: Object.fromEntries(LOCALES.map((l) => [l, base + localePath(l, path)])),
  });
  return [
    ...LOCALES.map((locale) => ({
      url: base + localePath(locale, "/"),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: alternates("/"),
    })),
    ...CONTENT_CONCEPT_IDS.flatMap((id) =>
      LOCALES.map((locale) => ({
        url: base + localePath(locale, `/concept/${id}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: alternates(`/concept/${id}`),
      }))
    ),
  ];
}
