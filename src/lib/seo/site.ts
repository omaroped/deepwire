/* ============================================================
   SEO — one home for the site origin, absolute URLs, hreflang
   alternates and the search-snippet trimmer. Every metadata
   surface (layout, course hubs, concept pages, sitemap, robots)
   reads these so the canonical origin can never drift between
   them. Pure module: no React, no Next imports.
   ============================================================ */
import { LOCALES, type Locale } from "@/lib/i18n/locale-path";

const FALLBACK = "https://deepwire.vercel.app";

/** The canonical origin, no trailing slash. NEXT_PUBLIC_SITE_URL is
 *  inlined at build time (next.config.ts guards it on Vercel). */
export function siteOrigin(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : FALLBACK);
  const withScheme = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return FALLBACK;
  }
}

export function absoluteUrl(path: string): string {
  return siteOrigin() + (path.startsWith("/") ? path : `/${path}`);
}

/** hreflang map for one page: every locale plus x-default. Arabic is
 *  the default edition (the bare root redirects first visits to /ar),
 *  so x-default points at the Arabic page. */
export function hreflangMap(pathOf: (l: Locale) => string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of LOCALES) map[l] = pathOf(l);
  map["x-default"] = pathOf("ar");
  return map;
}

/** Trim to a search snippet (~155 chars) at a word boundary — never
 *  mid-word, never a dangling separator. */
export function snippet(text: string, max = 155): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const at = cut.lastIndexOf(" ");
  return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,،.؛:—-]+$/u, "")}…`;
}

/** Serialize JSON-LD for a <script type="application/ld+json">.
 *  `<` is escaped so no string can close the script element. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
