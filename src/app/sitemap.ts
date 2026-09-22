import type { MetadataRoute } from "next";
import { CONTENT_CONCEPT_IDS } from "@/content";

/* ============================================================
   M84 — sitemap: home + all statically-generated concept pages
   (manifest-driven; count lives in docs/STATUS.generated.md),
   Arabic-first canonical URLs.
   ============================================================ */

export default function sitemap(): MetadataRoute.Sitemap {
  const rawBase = process.env.NEXT_PUBLIC_SITE_URL || "https://deepwire.vercel.app";
  const base = (rawBase.startsWith("http://") || rawBase.startsWith("https://") ? rawBase : `https://${rawBase}`).replace(/\/$/, "");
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
