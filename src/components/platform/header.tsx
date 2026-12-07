"use client";

/* ============================================================
   App shell header
   Logo · module tabs with live progress rings · coming-soon
   tabs (honestly locked) · ع/EN + Paper/Terminal toggles ·
   mobile drawer below lg.
   ============================================================ */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, Sun, Moon, Languages, Lock, Cpu, Bot, Network, Code2, Plane, X, Search, BookOpenText, FlaskConical, BarChart3 } from "lucide-react";
import { useCatalog } from "@/components/platform/catalog-provider";
import { PauseButton } from "@/components/platform/pause-control";
import { MODULES, MODULE_IDS, phoneVisibleSequence } from "@/content/modules";
import { GENERATED_COURSES } from "@/generated/manifest";
import { useCatalogLocale } from "@/components/platform/catalog-provider";
import { useLangStore, useThemeStore, useProgressStore, type ModuleId } from "@/stores/platform";
import type { LabId } from "@/lib/playground/types";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { DrawerConcepts } from "./drawer-concepts";
import { LabsMenu } from "./header-labs-menu";
import { DeepWireMark } from "./deepwire-mark";

const MODULE_ICONS = { network: Network, bot: Bot, code: Code2, plane: Plane } as const;

export function Header({
  active,
  onModule,
  onOpenPalette,
  onOpenGlossary,
  onOpenLab,
  onOpenAnalytics,
}: {
  active: ModuleId;
  onModule: (m: ModuleId) => void;
  onOpenPalette: () => void;
  onOpenGlossary: () => void;
  onOpenLab: (labId: LabId) => void;
  onOpenAnalytics: () => void;
}) {
  /* D18 LOCALE LEAK: content picks follow the PAGE locale (provider);
     the store stays the WRITE path for the language toggle only. */
  const lang = useCatalogLocale();
  const setLang = useLangStore((s) => s.setLang);
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const seen = useProgressStore((s) => s.seen);
  /* W3-P3.1-A — UI strings from the provider context instead of the
     eager dict(lang) shim (keeps en.ts off the /ar initial graph);
     `lang` remains the bilingual content-pick source (ADR-0015 D3). */
  const d = useCatalog().ui;
  const [drawer, setDrawer] = useState(false);
  const closeDrawer = useCallback(() => setDrawer(false), []);
  /* P04-B1 — the drawer declared aria-modal with no trap and no Esc
     (inventory #21): Tab/Shift+Tab now cycle in the sheet, Escape
     closes it, focus returns to the menu button on close. */
  const drawerTrapRef = useFocusTrap<HTMLDivElement>(drawer, closeDrawer);

  /* P1 phone-only (Omar 17:13) — the ring renders BOTH sets with a CSS
     breakpoint swap: the phone-visible set below md, the full set at md+.
     No JS viewport sniffing — both server-render. */
  const Ring = (m: ModuleId) => {
    const phoneIds = phoneVisibleSequence(m);
    const allIds = MODULES[m].phases.flatMap((p) => p.conceptIds);
    let nPhone = 0;
    for (const id of phoneIds) if (seen[id]) nPhone++;
    let nAll = 0;
    for (const id of allIds) if (seen[id]) nAll++;
    const Icon = MODULE_ICONS[MODULES[m].icon];
    /* 2026-12 header polish (Omar: the 12 px glyph inside a 24 px ring
       read as odd detail + an odder circle). Now: a soft rounded-square
       tile tinted with the module accent, a full-size 16 px line icon,
       and the same progress as a 2 px bar along the tile's foot. The bar
       is the progress the ring drew (phone set below md, full set at md+),
       so no information is lost. */
    const bar = (n: number, total: number) => {
      const pct = total > 0 ? Math.round((n / total) * 100) : 0;
      return (
        <span className="absolute inset-x-1 bottom-0.5 h-[2px] overflow-hidden rounded-full bg-[var(--hairline)]">
          <span
            className="block h-full rounded-full"
            style={{
              width: `${pct}%`,
              background: `var(${MODULES[m].accentVar})`,
              transition: "width 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </span>
      );
    };
    return (
      <span
        className="relative grid h-7 w-7 shrink-0 place-items-center rounded-lg"
        style={{ background: `color-mix(in oklab, var(${MODULES[m].accentVar}) 14%, transparent)` }}
        aria-hidden="true"
      >
        <span className="max-md:hidden">{bar(nAll, allIds.length)}</span>
        <span className="md:hidden">{bar(nPhone, phoneIds.length)}</span>
        <Icon className="relative -mt-0.5 h-4 w-4" strokeWidth={2} style={{ color: `var(${MODULES[m].accentVar})` }} />
        {/* BOTH counts in the accessible name, breakpoint-swapped */}
        <span className="sr-only max-md:hidden">{`${nAll} ${d.journey.conceptsSeen}`}</span>
        <span className="sr-only md:hidden">{`${nPhone} ${d.journey.conceptsSeen}`}</span>
      </span>
    );
  };

  const comingSoon = [
    { label: d.nav.security, icon: Lock },
    { label: d.nav.linux, icon: Cpu },
    { label: d.nav.cloud, icon: Network },
    { label: d.nav.databases, icon: Lock },
  ];
  /* four live tabs: keep ONE locked teaser on desktop so the row
     stays inside the 390px frame budget (mobile drawer keeps all) */
  const comingSoonDesktop = comingSoon.slice(0, 1);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--bg)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        {/* logo */}
        <button
          onClick={() => onModule(GENERATED_COURSES[0].id)}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={d.nav.home}
        >
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--ink)] text-[var(--bg)]">
            <DeepWireMark className="h-8 w-8" />
          </span>
          <span className="hidden font-serif text-xl font-bold text-[var(--ink)] sm:block">
            {d.header.brand}
          </span>
        </button>

        {/* desktop tabs — Q1.7: labels never wrap; the nav scrolls
            horizontally instead of wrapping when many courses are loaded.
            P1 phone-only (Omar 17:13): EVERY module stays listed at md+;
            a fully phone-hidden course (python) leaves the PHONE lists
            only via max-md:hidden. */}
        <nav className="no-scrollbar hidden flex-1 items-center gap-1 overflow-x-auto lg:flex" aria-label={d.nav.home}>
          {MODULE_IDS.map((m) => {
            const isActive = m === active;
            const phoneGone = phoneVisibleSequence(m).length === 0;
            return (
              <button
                key={m}
                onClick={() => onModule(m)}
                aria-current={isActive ? "page" : undefined}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full py-1.5 pe-3.5 ps-2 text-sm font-bold transition-colors ${
                  isActive ? "bg-[var(--panel)] text-[var(--ink)]" : "text-[var(--ink-2)] hover:bg-[var(--panel)]/60 hover:text-[var(--ink)]"
                } ${phoneGone ? "max-md:hidden" : ""}`}
              >
                {Ring(m)}
                {MODULES[m][lang === "ar" ? "title" : "titleEn"]}
              </button>
            );
          })}
          {/* 2026-12 polish: the locked teaser + its divider show only at
              2xl. At 1024-1440 the EN row measured 33-161 px wider than
              the nav, so the teaser painted as a clipped "Secu" label. */}
          <span className="mx-1 hidden h-5 w-px shrink-0 bg-[var(--hairline)] 2xl:block" />
          {comingSoonDesktop.map((t) => (
            <span
              key={t.label}
              className="hidden shrink-0 cursor-not-allowed 2xl:flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm text-[var(--ink-3)]"
              title={d.common.soon}
            >
              <Lock className="h-3 w-3" />
              {t.label}
            </span>
          ))}
        </nav>

        {/* toggles — the four surface triggers (labs/search/glossary/
            analytics) collapse below sm because the mobile drawer carries
            them all; the row stays 18px inside the 390px frame */}
        <div className="ms-auto flex items-center gap-1 sm:gap-1.5 lg:ms-0 lg:gap-1">
          {/* Q1.1: pause control lives in the header toggles row — never
              position:fixed, so it cannot cover the overlay close */}
          <PauseButton />
          {/* playgrounds trigger (hand-rolled menu) */}
          <LabsMenu lang={lang} menuTitle={d.labs.menuTitle} menuDesc={d.labs.menuDesc} onOpenLab={onOpenLab} />
          {/* search & command palette trigger (drawer carries it < sm).
              Q1.7: the placeholder text shows only at ≥xl (was lg; 2026-12 polish: at 1024 the tabs need the room) — below that the
              icon-only pill keeps the row single-line even with 6 courses. */}
          <button
            onClick={onOpenPalette}
            aria-label={d.palette.open}
            aria-keyshortcuts="Meta+K Control+K"
            className="group hidden h-10 shrink-0 items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-3 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)] sm:flex"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap text-[13px] font-semibold xl:block">{d.palette.searchPlaceholder}</span>
            <span className="dw-kbd hidden !h-6 !min-w-[2rem] xl:inline-flex" aria-hidden="true">
              ⌘K
            </span>
          </button>
          {/* glossary trigger — visible at every width. FL33 (w4): below
              sm the drawer carried it, so the ONLY glossary path on a
              phone was hamburger -> glossary row -> entry = 3 taps, which
              left nat (the one phoneHidden concept) with no <=2-tap path
              from home. The trigger rides the toggles row at 390
              (~228 px of the 358 px budget) -> glossary = tap 1, entry =
              tap 2. The drawer row stays as redundant access. */}
          <button
            onClick={onOpenGlossary}
            aria-label={d.glossary.open}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            <BookOpenText className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          {/* analytics dashboard trigger (drawer carries it < sm) */}
          <button
            onClick={onOpenAnalytics}
            aria-label={d.analytics.open}
            title={d.analytics.open}
            className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] sm:grid"
          >
            <BarChart3 className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            aria-label={d.header.langToggleAria}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-sm font-bold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            {d.header.langBadge}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={d.header.themeToggleAria}
            aria-pressed={theme === "terminal"}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            <span key={theme} className="dw-pop-in grid place-items-center">
              {theme === "paper" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </span>
          </button>
          <button
            onClick={() => setDrawer(true)}
            aria-label={d.nav.home}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* mobile drawer (CSS enter transition; portaled to body —
          the header's backdrop-blur is a containing block for fixed children,
          which anchored bottom-0 to the HEADER box and pushed the sheet
          off-screen on phones) */}
      {drawer && typeof document !== "undefined" ? (
        createPortal(
          <>
            <div
              className="dw-fade fixed inset-0 z-50 bg-black/40 lg:hidden"
              onClick={() => setDrawer(false)}
            />
            <div
              ref={drawerTrapRef}
              tabIndex={-1}
              className="dw-sheet-up fixed inset-x-0 bottom-0 z-50 max-h-[calc(100dvh_-_2.5rem)] overflow-y-auto rounded-t-3xl border-t border-[var(--hairline)] bg-[var(--card)] p-5 pb-8 outline-none lg:hidden"
              role="dialog"
              aria-modal="true"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--hairline)]" />
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold">{d.header.modulesTitle}</h2>
                <button onClick={() => setDrawer(false)} aria-label={d.common.close} className="grid h-9 w-9 place-items-center rounded-full border border-[var(--hairline)]">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {/* P1 phone-only: every module server-renders; a fully
                    phone-hidden course leaves the phone drawer only */}
                {MODULE_IDS.map((m) => {
                  const phoneGone = phoneVisibleSequence(m).length === 0;
                  return (
                    <div key={m}>
                    <button
                      onClick={() => {
                        onModule(m);
                        setDrawer(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-start text-[15px] font-bold transition-colors ${
                        m === active ? "bg-[var(--panel)] text-[var(--ink)]" : "text-[var(--ink-2)]"
                      } ${phoneGone ? "max-md:hidden" : ""}`}
                    >
                      {Ring(m)}
                      {MODULES[m][lang === "ar" ? "title" : "titleEn"]}
                    </button>
                    {/* NAV-w8 §4.2 — straight concept links: drawer (tap 1) → concept (tap 2), any concept */}
                    <DrawerConcepts moduleId={m} lang={lang} phoneGone={phoneGone} onNavigate={() => setDrawer(false)} />
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => {
                    onOpenLab("network");
                    setDrawer(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl bg-[var(--panel)] px-4 py-3 text-start text-[15px] font-bold text-[var(--ink)]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)]">
                    <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {d.labs.menuTitle}
                </button>
                <button
                  onClick={() => {
                    onOpenPalette();
                    setDrawer(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl bg-[var(--panel)] px-4 py-3 text-start text-[15px] font-bold text-[var(--ink)]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)]">
                    <Search className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {d.palette.open}
                </button>
                <button
                  onClick={() => {
                    onOpenGlossary();
                    setDrawer(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl bg-[var(--panel)] px-4 py-3 text-start text-[15px] font-bold text-[var(--ink)]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)]">
                    <BookOpenText className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {d.glossary.open}
                </button>
                <button
                  onClick={() => {
                    onOpenAnalytics();
                    setDrawer(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl bg-[var(--panel)] px-4 py-3 text-start text-[15px] font-bold text-[var(--ink)]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)]">
                    <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {d.analytics.open}
                </button>
              </div>
              <div className="mt-4 border-t border-[var(--hairline)] pt-4">
                <div className="grid grid-cols-2 gap-2">
                  {comingSoon.map((t) => (
                    <span key={t.label} className="flex items-center gap-2 rounded-xl bg-[var(--panel)] px-3 py-2.5 text-sm text-[var(--ink-3)]">
                      <Lock className="h-3 w-3" />
                      {t.label}
                      <span className="ms-auto text-[10px]">{d.common.soon}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>,
          document.body
        )
      ) : null}
    </header>
  );
}

export { Languages };
