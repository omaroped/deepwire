"use client";

/* ============================================================
   Search & Command Palette (cmdk + Radix Dialog)
   - Searches modules, every catalog concept (AR/EN + taglines),
     and every key term (Latin term + bilingual glosses).
   - RTL discipline: panel anchors to the inline-START edge —
     physically the RIGHT side in RTL — and slides in from
     that edge (CSS var driven, logical properties only).
     Directional icons mirror via rtl:-scale-x-100.
   - Keyboard: cmdk native arrows/Home/End + Enter; Esc and
     focus trap come from Radix Dialog.
   ============================================================ */

import React, { useMemo, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Command as CommandPrimitive } from "cmdk";
import {
  Search,
  ChevronRight,
  Network,
  Bot,
  Code2,
  Plane,
  BookOpenText,
  BarChart3,
  SunMoon,
  Languages,
  Keyboard,
  ArrowDownUp,
  CornerDownLeft,
} from "lucide-react";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { useLangStore, useThemeStore, useSettingsStore, type ModuleId } from "@/stores/platform";
import { MODULES } from "@/content/modules";
import { PALETTE_MODULES, PALETTE_CONCEPTS, PALETTE_TERMS } from "@/lib/search-index";
import { cn } from "@/lib/utils";
import { COMMAND_PALETTE_T1, COMMAND_PALETTE_T2 } from "./command-palette-texts";

const MODULE_ICONS = { network: Network, bot: Bot, code: Code2, plane: Plane } as const;

/* ---------- Search filter (Arabic-aware, precise ranking) ----------
   cmdk contract (verified in node_modules/cmdk/dist): the filter
   returns a score; items scoring > 0 render, sorted descending.
   We deliberately replace the default fuzzy matcher — it ranked
   unrelated concepts above exact term matches. Ranking:
     1000 exact · 900 prefix · 850/800 word(-start) · 700 substring
   Arabic normalization: diacritics + tatweel stripped, alef and
   ya variants unified — so typing «تعلم» finds «تعلُّم». */
function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[\u0623\u0625\u0622]/g, COMMAND_PALETTE_T1)
    .replace(/\u0649/g, COMMAND_PALETTE_T2)
    .trim();
}

function dwFilter(value: string, search: string): number {
  const q = norm(search);
  if (!q) return 1;
  const v = norm(value);
  if (!v) return 0;
  if (v === q) return 1000;
  if (v.startsWith(q)) return 900;
  let best = 0;
  for (const w of v.split(/[\s\u060C(),./·:\-]+/)) {
    if (w === q) best = Math.max(best, 850);
    else if (w.startsWith(q)) best = Math.max(best, 800);
  }
  if (best === 0) {
    const idx = v.indexOf(q);
    if (idx >= 0) best = 700 - Math.min(80, idx);
  }
  return best;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenConcept: (conceptId: string) => void;
  onSelectModule: (m: ModuleId) => void;
  onOpenGlossary: () => void;
  onOpenAnalytics: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onOpenConcept,
  onSelectModule,
  onOpenGlossary,
  onOpenAnalytics,
}: CommandPaletteProps) {
  /* D18 LOCALE LEAK: the palette renders the PAGE locale (provider);
     the store stays the WRITE path for the language toggle only. */
  const lang = useCatalogLocale();
  const setLang = useLangStore((s) => s.setLang);
  const toggleTheme = useThemeStore((s) => s.toggle);
  /* The WCAG 2.1.4 off-switch for single-key shortcuts lives
     here, in the palette's quick actions (the surface the product already brands as "search & shortcuts"). */
  const keyboardShortcuts = useSettingsStore((s) => s.keyboardShortcuts);
  const setKeyboardShortcuts = useSettingsStore((s) => s.setKeyboardShortcuts);
  const d = useCatalog().ui;
  const [search, setSearch] = useState("");

  const isMac = useMemo(
    () => typeof navigator !== "undefined" && /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent),
    []
  );

  const close = () => {
    setSearch("");
    onOpenChange(false);
  };

  const run = (fn: () => void) => {
    fn();
    close();
  };

  const rowBase =
    "group mx-2 flex cursor-default items-center gap-3 rounded-xl px-3 py-2.5 text-start outline-none select-none " +
    "data-[selected=true]:bg-[var(--panel)] data-[selected=true]:text-[var(--ink)] " +
    "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50";

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(o) => {
        if (!o) setSearch("");
        onOpenChange(o);
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        />
        <DialogPrimitive.Content
          className={cn(
            "palette-panel fixed inset-y-0 start-0 z-50 flex w-[min(480px,94vw)] flex-col overflow-hidden",
            "border-e border-[var(--hairline)] bg-[var(--bg)] shadow-2xl outline-none",
            "data-[state=open]:animate-[dw-panel-in_0.28s_cubic-bezier(0.16,1,0.3,1)]",
            "data-[state=closed]:animate-[dw-panel-out_0.2s_ease-in_forwards]"
          )}
          aria-describedby={undefined}
        >
          <DialogPrimitive.Title className="sr-only">{d.palette.dialogTitle}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">{d.palette.dialogDesc}</DialogPrimitive.Description>

          <CommandPrimitive
            className="flex min-h-0 flex-1 flex-col"
            label={d.palette.dialogTitle}
            filter={dwFilter}
          >

          {/* ---------- input row ---------- */}
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-[var(--hairline)] px-4">
            <Search className="h-[18px] w-[18px] shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
            <CommandPrimitive.Input
              value={search}
              onValueChange={setSearch}
              placeholder={d.palette.placeholder}
              aria-label={d.palette.searchLabel}
              className="h-10 w-full bg-transparent text-[15px] font-medium text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)]"
            />
            <span className="dw-kbd shrink-0" aria-hidden="true">
              {isMac ? "⌘K" : "Ctrl K"}
            </span>
          </div>

          {/* ---------- results ---------- */}
          <CommandPrimitive.List
            className="dw-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden py-2"
            aria-label={d.palette.dialogTitle}
          >
            <CommandPrimitive.Empty className="px-6 py-12 text-center text-sm text-[var(--ink-3)]">
              {d.palette.noResults}
            </CommandPrimitive.Empty>

            {/* modules */}
            <Group heading={d.palette.groups.modules}>
              {PALETTE_MODULES.map((e) => (
                <Row
                  key={`m-${e.id}`}
                  className={rowBase}
                  value={e.value}
                  icon={<ModuleIcon moduleId={e.id} className="h-4 w-4" />}
                  title={e.title[lang]}
                  sub={e.sub[lang]}
                  onSelect={() => run(() => onSelectModule(e.id))}
                />
              ))}
            </Group>

            {/* concepts */}
            <Group heading={d.palette.groups.concepts}>
              {PALETTE_CONCEPTS.map((e) => (
                <Row
                  key={`c-${e.id}`}
                  className={rowBase}
                  value={e.value}
                  icon={<ModuleIcon moduleId={e.moduleId} className="h-4 w-4" />}
                  title={e.title[lang]}
                  sub={e.sub[lang]}
                  onSelect={() => run(() => onOpenConcept(e.id))}
                />
              ))}
            </Group>

            {/* key terms — Latin term headline (LTR island), gloss + concept sub */}
            <Group heading={d.palette.groups.terms}>
              {PALETTE_TERMS.map((e) => (
                <Row
                  key={`t-${e.id}`}
                  className={rowBase}
                  value={e.value}
                  icon={<ModuleIcon moduleId={e.moduleId} className="h-4 w-4" />}
                  title={e.term}
                  titleLatin
                  sub={`${e.gloss[lang]} · ${d.palette.termIn} ${e.conceptTitle[lang]}`}
                  onSelect={() => run(() => onOpenConcept(e.conceptId))}
                />
              ))}
            </Group>

            {/* quick actions */}
            <Group heading={d.palette.groups.actions}>
              <Row
                className={rowBase}
                value={`${d.palette.actions.glossary} ${d.palette.search.glossary}`}
                icon={<BookOpenText className="h-4 w-4" />}
                title={d.palette.actions.glossary}
                onSelect={() => run(onOpenGlossary)}
              />
              <Row
                className={rowBase}
                value={`${d.analytics.open} ${d.palette.search.dashboard}`}
                icon={<BarChart3 className="h-4 w-4" />}
                title={d.analytics.open}
                onSelect={() => run(onOpenAnalytics)}
              />
              <Row
                className={rowBase}
                value={`${d.palette.actions.theme} ${d.palette.search.theme}`}
                icon={<SunMoon className="h-4 w-4" />}
                title={d.palette.actions.theme}
                onSelect={() => run(toggleTheme)}
              />
              <Row
                className={rowBase}
                value={`${d.palette.actions.lang} ${d.palette.search.language}`}
                icon={<Languages className="h-4 w-4" />}
                title={d.palette.actions.lang}
                onSelect={() => run(() => setLang(lang === "ar" ? "en" : "ar"))}
              />
              <Row
                className={rowBase}
                value={`${keyboardShortcuts ? d.palette.actions.shortcutsOff : d.palette.actions.shortcutsOn} ${d.palette.search.shortcuts}`}
                icon={<Keyboard className="h-4 w-4" />}
                title={keyboardShortcuts ? d.palette.actions.shortcutsOff : d.palette.actions.shortcutsOn}
                onSelect={() => run(() => setKeyboardShortcuts(!keyboardShortcuts))}
              />
            </Group>
          </CommandPrimitive.List>
          </CommandPrimitive>

          {/* ---------- footer hints ---------- */}
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--hairline)] px-4 py-2.5 text-[11px] text-[var(--ink-3)]">
            <span className="flex items-center gap-1.5">
              <ArrowDownUp className="h-3 w-3" aria-hidden="true" />
              {d.palette.hintNav}
            </span>
            <span className="flex items-center gap-1.5">
              <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
              {d.palette.hintSelect}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="dw-kbd !h-[1.15rem] !min-w-[1.3rem] !text-[0.6rem]">esc</span>
              {d.palette.hintEsc}
            </span>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/* ---------- pieces ---------- */

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <CommandPrimitive.Group
      heading={heading}
      className="overflow-hidden [&_[cmdk-group-heading]]:px-5 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--ink-3)]"
    >
      {children}
    </CommandPrimitive.Group>
  );
}

function ModuleIcon({ moduleId, className }: { moduleId: ModuleId; className?: string }) {
  const Icon = MODULE_ICONS[MODULES[moduleId].icon];
  return (
    <span
      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)]"
      style={{ color: `var(${MODULES[moduleId].accentVar})` }}
    >
      <Icon className={className} aria-hidden="true" />
    </span>
  );
}

function Row({
  className,
  value,
  icon,
  title,
  sub,
  onSelect,
  titleLatin,
}: {
  className?: string;
  value: string;
  icon: React.ReactNode;
  title: string;
  sub?: string;
  onSelect: () => void;
  titleLatin?: boolean;
}) {
  return (
    <CommandPrimitive.Item value={value} onSelect={onSelect} className={className}>
      {icon}
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block truncate text-[14px] font-semibold text-[var(--ink)]",
            titleLatin && "lat-token text-start"
          )}
          dir={titleLatin ? "ltr" : undefined}
        >
          {title}
        </span>
        {sub ? <span className="block truncate text-xs text-[var(--ink-3)]">{sub}</span> : null}
      </span>
      {/* mirrored chevron: points forward in the reading direction */}
      <ChevronRight
        className="h-4 w-4 shrink-0 text-[var(--ink-3)] opacity-0 transition-opacity group-data-[selected=true]:opacity-100 rtl:-scale-x-100"
        aria-hidden="true"
      />
    </CommandPrimitive.Item>
  );
}
