"use client";

/* ============================================================
   Glossary & Terminology System
   Every key term from every catalog concept, grouped by module,
   filterable by module + free-text search (AR + EN + Latin term). Arabic-first presentation:
   - AR mode: the Arabic definition leads; the Latin original
     sits in parentheses as an LTR island (.lat-token) so IP /
     TCP / MAC NEVER mirror inside RTL text (per-glyph chain).
   - EN mode: English definition with the Latin term leading.
   Selecting a source concept opens its overlay.
   ============================================================ */

import React, { useMemo, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Search, X, BookOpen, ChevronRight, Network, Bot, Code2, Plane } from "lucide-react";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { type ModuleId } from "@/stores/platform";
import { MODULES, MODULE_IDS } from "@/content/modules";
import { PALETTE_TERMS, type TermEntry } from "@/lib/search-index";
import { cn } from "@/lib/utils";

const MODULE_ICONS = { network: Network, bot: Bot, code: Code2, plane: Plane } as const;

export interface GlossaryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenConcept: (conceptId: string) => void;
}

export function GlossaryDialog({ open, onOpenChange, onOpenConcept }: GlossaryDialogProps) {
  /* D18 LOCALE LEAK: page locale + strings from the provider (URL-exact). */
  const lang = useCatalogLocale();
  const d = useCatalog().ui;
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<ModuleId | "all">("all");

  const filtered = useMemo(() => {
    const raw = q.trim();
    const needle = raw.toLowerCase();
    if (!needle && filter === "all") return PALETTE_TERMS;
    return PALETTE_TERMS.filter((e) => {
      if (filter !== "all" && e.moduleId !== filter) return false;
      if (!needle) return true;
      return (
        e.term.toLowerCase().includes(needle) ||
        e.gloss.ar.includes(raw) ||
        e.gloss.en.toLowerCase().includes(needle) ||
        e.definition.ar.includes(raw) ||
        e.definition.en.toLowerCase().includes(needle) ||
        e.conceptTitle.ar.includes(raw) ||
        e.conceptTitle.en.toLowerCase().includes(needle)
      );
    });
  }, [q, filter]);

  const groups = useMemo(
    () =>
      MODULE_IDS.map((m) => ({
        moduleId: m,
        title: MODULES[m][lang === "ar" ? "title" : "titleEn"],
        items: filtered.filter((e) => e.moduleId === m),
      })).filter((g) => g.items.length > 0),
    [filtered, lang]
  );

  const close = () => {
    setQ("");
    onOpenChange(false);
  };

  const openConcept = (conceptId: string) => {
    setQ("");
    onOpenChange(false);
    onOpenConcept(conceptId);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content
          className={cn(
            "fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-hidden rounded-2xl",
            "border border-[var(--hairline)] bg-[var(--bg)] shadow-2xl outline-none sm:max-w-2xl",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 duration-200"
          )}
          aria-describedby={undefined}
        >
          <DialogPrimitive.Title className="sr-only">{d.glossary.title}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">{d.glossary.subtitle}</DialogPrimitive.Description>

          {/* ---------- header ---------- */}
          <div className="relative border-b border-[var(--hairline)] px-5 pb-4 pt-5 sm:px-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="flex items-center gap-2.5 font-serif text-xl font-bold text-[var(--ink)]">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    aria-hidden="true"
                  >
                    <BookOpen className="h-[18px] w-[18px]" />
                  </span>
                  {d.glossary.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.8] text-[var(--ink-3)]">{d.glossary.subtitle}</p>
              </div>
              <DialogPrimitive.Close
                aria-label={d.glossary.close}
                className="absolute end-4 top-4 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </DialogPrimitive.Close>
            </div>

            {/* search */}
            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--card)] px-3.5 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={d.glossary.searchPlaceholder}
                aria-label={d.glossary.searchPlaceholder}
                className="h-7 w-full bg-transparent text-sm font-medium text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)]"
              />
              <span className="shrink-0 rounded-full bg-[var(--panel)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink-3)]">
                {d.glossary.countLabel(filtered.length)}
              </span>
            </div>

            {/* module filter pills */}
            <div
              className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto"
              role="tablist"
              aria-label={d.glossary.filterLabel}
            >
              <FilterPill active={filter === "all"} onClick={() => setFilter("all")}>
                {d.glossary.filterAll}
              </FilterPill>
              {MODULE_IDS.map((m) => {
                const Icon = MODULE_ICONS[MODULES[m].icon];
                const accent = `var(${MODULES[m].accentVar})`;
                return (
                  <FilterPill
                    key={m}
                    active={filter === m}
                    accent={accent}
                    onClick={() => setFilter(m)}
                    icon={<Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    {MODULES[m][lang === "ar" ? "title" : "titleEn"]}
                  </FilterPill>
                );
              })}
            </div>
          </div>

          {/* ---------- term list ---------- */}
          <div className="dw-scroll max-h-[62vh] min-h-0 overflow-y-auto px-5 pb-6 pt-4 sm:px-6">
            {groups.length === 0 ? (
              <p className="py-12 text-center text-sm text-[var(--ink-3)]">{d.glossary.empty}</p>
            ) : (
              groups.map((g) => {
                const Icon = MODULE_ICONS[MODULES[g.moduleId].icon];
                /* P10-B1: heading is TEXT — use the AA -text accent variant */
                const accent = `var(${MODULES[g.moduleId].accentVar}-text)`;
                return (
                  <section key={g.moduleId} className="mb-6 last:mb-0">
                    <h3
                      className="mb-3 flex items-center gap-2 text-[13px] font-bold text-[var(--ink-2)]"
                      style={{ color: accent }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {g.title}
                      <span className="font-mono text-[11px] font-normal text-[var(--ink-3)]" dir="ltr">
                        ({g.items.length})
                      </span>
                    </h3>
                    <ul className="space-y-2.5">
                      {g.items.map((e) => (
                        <TermCard key={e.id} entry={e} lang={lang} accent={accent} dict={d} onOpen={openConcept} />
                      ))}
                    </ul>
                  </section>
                );
              })
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/* ---------- term card ---------- */

function TermCard({
  entry,
  lang,
  accent,
  dict,
  onOpen,
}: {
  entry: TermEntry;
  lang: "ar" | "en";
  accent: string;
  dict: ReturnType<typeof useCatalog>["ui"];
  onOpen: (conceptId: string) => void;
}) {
  return (
    <li className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        {/* Arabic-first: gloss leads, Latin original in parentheses (LTR island) */}
        {lang === "ar" ? (
          <>
            <span className="text-[15px] font-bold text-[var(--ink)]">{entry.gloss.ar}</span>
            <span dir="ltr" className="lat-token text-[13px] font-semibold text-[var(--ink-2)]">
              ({entry.term})
            </span>
          </>
        ) : (
          <>
            <span dir="ltr" className="lat-token text-[15px] font-bold text-[var(--ink)]">
              {entry.term}
            </span>
            {entry.gloss.en ? (
              <span className="text-[13px] font-semibold text-[var(--ink-2)]">— {entry.gloss.en}</span>
            ) : null}
          </>
        )}
      </div>
      <p className="mt-2 text-sm leading-[1.9] text-[var(--ink-2)]">{entry.definition[lang]}</p>
      <button
        onClick={() => onOpen(entry.conceptId)}
        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--panel)] px-3 py-1.5 text-xs font-bold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
        style={{ borderColor: `color-mix(in srgb, ${accent} 35%, var(--hairline))` }}
        aria-label={`${dict.glossary.openConcept}: ${entry.conceptTitle[lang]}`}
      >
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="max-w-[220px] truncate">{entry.conceptTitle[lang]}</span>
        <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
      </button>
    </li>
  );
}

/* ---------- filter pill ---------- */

function FilterPill({
  active,
  onClick,
  children,
  accent,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  accent?: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
        active
          ? "border-transparent bg-[var(--ink)] text-[var(--bg)]"
          : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:text-[var(--ink)]"
      )}
      style={active && accent ? { background: accent, borderColor: accent } : undefined}
    >
      {icon}
      {children}
    </button>
  );
}
