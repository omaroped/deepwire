"use client";

/* ============================================================
   M77+/M85 — Lab surface (shell + lazy workbench)
   Extracted from page.tsx so the WHOLE lab surface (LabShell +
   framer + lab registry) lives behind one dynamic import — the
   initial route never touches the lab stack.
   ============================================================ */

import { moduleOfConcept } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { dict } from "@/lib/i18n/dictionaries";
import { labMeta } from "@/lib/playground/meta";
import type { LabId } from "@/lib/playground/types";
import { LabShell } from "@/components/playground/lab-shell";
import { LabComponent } from "@/components/playground/registry";

export interface LabSurfaceProps {
  labId: LabId;
  lang: "ar" | "en";
  onClose: () => void;
  onOpenConcept: (conceptId: string) => void;
}

export function LabSurface({ labId, lang, onClose, onOpenConcept }: LabSurfaceProps) {
  const meta = labMeta(labId);
  const related = meta.related
    .map((conceptId) => {
      const mod = moduleOfConcept(conceptId);
      const seed = CONCEPT_SEEDS[conceptId];
      if (!mod || !seed) return null;
      return { conceptId, title: lang === "ar" ? seed.title : seed.titleEn };
    })
    .filter((r): r is { conceptId: string; title: string } => r !== null);

  return (
    <LabShell
      labId={labId}
      lang={lang}
      moduleId={meta.moduleId}
      title={meta.title[lang]}
      tagline={meta.tagline[lang]}
      related={related}
      relatedLabel={dict(lang).labs.related}
      onClose={onClose}
      onOpenConcept={onOpenConcept}
    >
      <LabComponent labId={labId} lang={lang} />
    </LabShell>
  );
}
