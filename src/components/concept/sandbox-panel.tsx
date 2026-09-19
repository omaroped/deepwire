"use client";

/* ============================================================
   M77 — Sandbox Panel: the live "what-if" control surface.
   Rendered as an overlay INSIDE the camera stage (above the
   pan/zoom/orbit transform layer, never transformed itself) so
   learners can experiment while the camera stays fully usable.
   Reads its SandboxSpec and writes values/triggers into the
   sandbox store. Collapsible, RTL-logical, house-token styled.
   ============================================================ */

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Beaker, ChevronDown, Play, RotateCcw, Send } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { SandboxSpec } from "@/lib/sandbox/types";
import { coerceParam } from "@/lib/sandbox/types";
import { useSandboxStore } from "@/stores/sandbox";

const ACTION_ICONS = { play: Play, send: Send, rotate: RotateCcw } as const;

function ValueChip({ children }: { children: React.ReactNode }) {
  return (
    <span
      dir="ltr"
      className="lat-token rounded-md bg-[var(--accent-tint)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-deep)]"
    >
      {children}
    </span>
  );
}

export function SandboxPanel({
  spec,
  lang,
  title,
  resetLabel,
  onAction,
}: {
  spec: SandboxSpec;
  lang: Lang;
  /** panel headline (already localized by the owner) */
  title: string;
  resetLabel: string;
  /** optional side-channel for immediate action handling */
  onAction?: (actionId: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const stored = useSandboxStore((s) => s.params[spec.owner]);
  const setValue = useSandboxStore((s) => s.setValue);
  const trigger = useSandboxStore((s) => s.trigger);
  const reset = useSandboxStore((s) => s.reset);

  const values = useMemo(() => {
    const out: Record<string, string | number | boolean> = {};
    for (const p of spec.params) {
      out[p.id] = p.id in (stored ?? {}) ? coerceParam(p, stored?.[p.id]) : p.default;
    }
    return out;
  }, [spec, stored]);

  return (
    <div className="pointer-events-none absolute bottom-0 start-0 z-10 flex max-h-full p-2">
      <motion.section
        layout
        className="pointer-events-auto flex max-h-full w-[248px] flex-col overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--card)]/95 shadow-lg backdrop-blur"
        aria-label={title}
      >
        <header className="flex items-center gap-2 px-3 py-2">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--accent-tint)] text-[var(--accent-deep)]">
            <Beaker className="h-3.5 w-3.5" />
          </span>
          <h3 className="min-w-0 flex-1 truncate text-xs font-bold text-[var(--ink)]">{title}</h3>
          <button
            onClick={() => reset(spec)}
            aria-label={resetLabel}
            title={resetLabel}
            className="grid h-6 w-6 place-items-center rounded-md text-[var(--ink-3)] transition-colors hover:bg-[var(--panel)] hover:text-[var(--ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={title}
            className="grid h-6 w-6 place-items-center rounded-md text-[var(--ink-3)] transition-colors hover:bg-[var(--panel)] hover:text-[var(--ink)]"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "" : "rotate-180 rtl:-scale-x-100"}`} />
          </button>
        </header>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="sandbox-scroll flex max-h-[46vh] flex-col gap-3 overflow-y-auto border-t border-[var(--hairline)] px-3 py-3">
                {spec.params.map((p) => {
                  if (p.kind === "range") {
                    const v = values[p.id] as number;
                    return (
                      <div key={p.id} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <label htmlFor={`sb-${spec.owner}-${p.id}`} className="text-[11px] font-semibold text-[var(--ink-2)]">
                            {p.label[lang]}
                          </label>
                          <ValueChip>
                            {v.toFixed(p.precision != null ? p.precision : 0)}
                            {p.unit ? ` ${p.unit}` : ""}
                          </ValueChip>
                        </div>
                        <input
                          id={`sb-${spec.owner}-${p.id}`}
                          type="range"
                          dir="ltr"
                          min={p.min}
                          max={p.max}
                          step={p.step}
                          value={v}
                          onChange={(e) => setValue(spec.owner, p.id, Number(e.target.value))}
                          className="dw-range h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--panel)] accent-[var(--accent)]"
                        />
                        {p.hint ? <p className="text-[10px] leading-relaxed text-[var(--ink-3)]">{p.hint[lang]}</p> : null}
                      </div>
                    );
                  }
                  if (p.kind === "toggle") {
                    const v = values[p.id] as boolean;
                    return (
                      <div key={p.id} className="flex items-center justify-between gap-2">
                        <label htmlFor={`sb-${spec.owner}-${p.id}`} className="text-[11px] font-semibold text-[var(--ink-2)]">
                          {p.label[lang]}
                        </label>
                        <Switch
                          id={`sb-${spec.owner}-${p.id}`}
                          checked={v}
                          onCheckedChange={(next) => setValue(spec.owner, p.id, next)}
                          className="scale-90"
                        />
                      </div>
                    );
                  }
                  if (p.kind === "text") {
                    const v = values[p.id] as string;
                    return (
                      <div key={p.id} className="flex flex-col gap-1.5">
                        <label htmlFor={`sb-${spec.owner}-${p.id}`} className="text-[11px] font-semibold text-[var(--ink-2)]">
                          {p.label[lang]}
                        </label>
                        <input
                          id={`sb-${spec.owner}-${p.id}`}
                          type="text"
                          dir="ltr"
                          inputMode="url"
                          spellCheck={false}
                          autoComplete="off"
                          maxLength={p.maxLength != null ? p.maxLength : 64}
                          value={v}
                          placeholder={p.placeholder?.[lang]}
                          onChange={(e) => setValue(spec.owner, p.id, e.target.value)}
                          className="lat-token w-full rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                        />
                        {p.hint ? <p className="text-[10px] leading-relaxed text-[var(--ink-3)]">{p.hint[lang]}</p> : null}
                      </div>
                    );
                  }
                  /* select — tactile pill grid (options are short by law) */
                  const v = values[p.id] as string;
                  return (
                    <div key={p.id} className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-semibold text-[var(--ink-2)]" id={`sb-${spec.owner}-${p.id}-lbl`}>
                        {p.label[lang]}
                      </span>
                      <div className="flex flex-wrap gap-1" role="radiogroup" aria-labelledby={`sb-${spec.owner}-${p.id}-lbl`}>
                        {p.options.map((o) => (
                          <button
                            key={o.value}
                            role="radio"
                            aria-checked={v === o.value}
                            onClick={() => setValue(spec.owner, p.id, o.value)}
                            className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${
                              v === o.value
                                ? "border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                                : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                            }`}
                          >
                            <span dir={/^[\x20-\x7E]+$/.test(o.label[lang]) ? "ltr" : undefined} className="lat-token">
                              {o.label[lang]}
                            </span>
                          </button>
                        ))}
                      </div>
                      {p.hint ? <p className="text-[10px] leading-relaxed text-[var(--ink-3)]">{p.hint[lang]}</p> : null}
                    </div>
                  );
                })}

                {spec.actions?.length ? (
                  <div className="flex flex-col gap-1.5 border-t border-[var(--hairline)] pt-2.5">
                    {spec.actions.map((a) => {
                      const Icon = a.icon ? ACTION_ICONS[a.icon] : Play;
                      const primary = a.variant !== "ghost";
                      return (
                        <button
                          key={a.id}
                          onClick={() => {
                            trigger(spec.owner, a.id);
                            onAction?.(a.id);
                          }}
                          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition-all active:scale-[0.98] ${
                            primary
                              ? "bg-[var(--accent)] text-[var(--accent-on)] shadow-sm hover:brightness-110"
                              : "border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:text-[var(--ink)]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {a.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}
