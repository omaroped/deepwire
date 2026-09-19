import type { MetadataRoute } from "next";
import { CONTENT_CONCEPT_IDS } from "@/content";

/* ============================================================
   M84 — sitemap: home + all 45 statically-generated concept
   pages, Arabic-first canonical URLs.
   ============================================================ */

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();
  return [
    {
      url: base + "/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...CONTENT_CONCEPT_IDS.map((id) => ({
      url: `${base}/concept/${id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
