import type { MetadataRoute } from "next";
import { GENERATED_CONCEPT_IDS } from "@/generated/manifest";
import { courseOfConcept, MODULE_IDS } from "@/content/modules";
import { LOCALES, localeConceptPath, localePath, type Locale } from "@/lib/i18n/locale-path";
import { hreflangMap, siteOrigin } from "@/lib/seo/site";

/* ============================================================
   Sitemap: home + all statically-generated concept pages.
   Concepts are emitted at their canonical real-route
   URLs /<locale>/<course>/<concept> with hreflang alternates
   (localeConceptPath resolves the course from the catalog), so
   every concept carries its /ar/… and /en/… mirror.
   Concept ids come from the GENERATED manifest
   (courses/**, ADR-0017 D4); parity with the content index is
   pinned by tests/ci/generated-registry.test.mjs until Q7.4.
   ============================================================ */

export default function sitemap(): MetadataRoute.Sitemap {
  /* SEO pass (2026-12): one origin helper (src/lib/seo/site.ts), x-default
     in every alternate set, and the three course hubs /<locale>/<course>. */
  const base = siteOrigin();
  const now = new Date();
  const alternates = (path: string) => ({
    languages: Object.fromEntries(
      Object.entries(hreflangMap((l: Locale) => localePath(l, path))).map(([k, v]) => [k, base + v])
    ),
  });
  return [
    ...LOCALES.map((locale) => ({
      url: base + localePath(locale, "/"),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: alternates("/"),
    })),
    ...MODULE_IDS.flatMap((course) =>
      LOCALES.map((locale) => ({
        url: base + localePath(locale, `/${course}`),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        alternates: alternates(`/${course}`),
      }))
    ),
    ...GENERATED_CONCEPT_IDS.flatMap((id) => {
      /* P1 phone-only (Omar 17:13) — the sitemap lists ALL 45 concepts
         again: a phone-hidden concept keeps its deep-linkable page. */
      const course = courseOfConcept(id);
      if (!course) return [];
      return LOCALES.map((locale) => ({
        url: base + localeConceptPath(locale, id),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: alternates(`/${course}/${id}`),
      }));
    }),
  ];
}
