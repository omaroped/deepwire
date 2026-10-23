import type { Metadata } from "next";
import { isLocale, DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locale-path";
import { RbKitSpecimen } from "./rb-kit-specimen";

/* ============================================================
   RB-KIT specimen (Director §4.5) — /{locale}/proto/rb-kit
   The review gate for the shared robotics visual kit: the
   Director reviews these PNGs before any scene migrates (D4+).
   ============================================================ */

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return { title: "rb-kit specimen", robots: { index: false } };
}

export default async function RbKitSpecimenPage({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return <RbKitSpecimen locale={locale} />;
}
