import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";

/* ============================================================
   robots.txt (SEO pass, 2026-12 — replaces public/robots.txt).
   The old static file said `Sitemap: /sitemap.xml`; the sitemap
   directive must be an ABSOLUTE URL, so crawlers ignored it.
   Generated here from the same origin helper as every canonical.
   Kept out: internal QA/specimen surfaces (also noindex in-page)
   and the API functions.
   ============================================================ */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/audit",
          "/ar/audit",
          "/en/audit",
          "/ar/proto/",
          "/en/proto/",
          "/ar/glyph-ruler",
          "/en/glyph-ruler",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
