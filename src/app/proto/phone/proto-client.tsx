"use client";

/* ============================================================
   Q4.1 — phone strategy review shell: Prototype A (portrait
   composition, Q4.2 primitives) beside Prototype B (active
   camera framing over the REAL py-lists scene), each with the
   step narration moved to HTML below the stage.

   Query params: ?proto=a|b|both&step=1..5&lang=ar|en
   Default: both, step 1, Arabic.
   ============================================================ */

import React, { useMemo, useState, useEffect } from "react";
import { PortraitListsScene } from "./portrait-lists";
import { FocusCamera } from "./focus-camera";
import { PyListsScene } from "@/components/animations/python/py-lists-scene";
import { PY_LISTS_SCENE_LABELS } from "@/components/animations/python/py-lists-labels";
import { pyLists } from "@/content/python/py-lists";
import { LayoutSpecimenScene } from "@/components/animations/layout/layout-specimen";
import type { Rect } from "@/components/animations/layout";

/* authored per-step active regions for py-lists (stage units) —
   the authoring cost Option B discloses in the ADR */
const FOCUS: Rect[] = [
  { x: 270, y: 130, w: 470, h: 320 },
  { x: 150, y: 180, w: 660, h: 320 },
  { x: 260, y: 120, w: 580, h: 310 },
  { x: 240, y: 140, w: 520, h: 320 },
  { x: 210, y: 120, w: 660, h: 340 },
];

type Lang = "ar" | "en";

export default function ProtoPhoneClient() {
  const [proto, setProto] = useState<"a" | "b" | "both" | "specimen">("both");
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState<Lang>("ar");

  /* ?lang / ?step / ?proto deep links (review-sheet drives these) */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("proto");
    if (p === "a" || p === "b" || p === "both" || p === "specimen") setProto(p);
    const s = q.get("step");
    if (s && s >= "1" && s <= "5") setStep(Number(s) - 1);
    const l = q.get("lang");
    if (l === "ar" || l === "en") setLang(l);
  }, []);

  const steps = pyLists.steps[lang];
  const stepData = steps[step];
  const labels = PY_LISTS_SCENE_LABELS[lang];
  /* NOTE: no `?.`/`??` in JSX props — the current Turbopack emits an
   * undeclared `_ref` temp for those chains (crash at runtime). */
  const stepTitle = stepData ? stepData.title : labels.title;
  const stepBody = stepData ? stepData.narration : "";
  const focusRect = FOCUS[step] ? FOCUS[step] : FOCUS[0];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const copy = useMemo(() => {
    return lang === "ar"
      ? {
          head: "Q4.1 — نموذجا استراتيجية الهاتف (390px)",
          protoA: "النموذج أ — تركيب عمودي (540→390 وحدة 1:1)",
          protoB: "النموذج ب — كاميرا تُؤطّر المنطقة النشطة (المشهد الأفقي الأصلي)",
          narration: "السرد أسفل المسرح (HTML)",
          needOmar: "بحاجة لقرار عمر — NEEDS-OMAR",
        }
      : {
          head: "Q4.1 — phone strategy prototypes (390px)",
          protoA: "Prototype A — portrait composition (stage units 1:1 with CSS px)",
          protoB: "Prototype B — active camera framing (real landscape scene)",
          narration: "narration below the stage (HTML)",
          needOmar: "needs Omar's pick — NEEDS-OMAR",
        };
  }, [lang]);

  return (
    <main className="mx-auto max-w-[430px] px-3 pb-16 pt-6" dir={dir} lang={lang}>
      <header className="mb-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-3)]" dir="ltr">
          deepwire · proto · NEEDS-OMAR
        </p>
        <h1 className="mt-1 text-lg font-bold text-[var(--ink)]">{copy.head}</h1>
      </header>

      {/* controls */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg border border-[var(--hairline)] bg-[var(--card)] p-0.5" role="tablist">
          {(["a", "b", "both", "specimen"] as const).map((p) => (
            <button
              key={p}
              role="tab"
              aria-selected={proto === p}
              onClick={() => setProto(p)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                proto === p ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]" : "text-[var(--ink-2)]"
              }`}
            >
              {p.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex rounded-lg border border-[var(--hairline)] bg-[var(--card)] p-0.5">
          {(["ar", "en"] as const).map((l) => (
            <button
              key={l}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                lang === l ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]" : "text-[var(--ink-2)]"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex flex-1 gap-1" role="group" aria-label="steps">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              aria-pressed={step === n - 1}
              onClick={() => setStep(n - 1)}
              className={`h-8 flex-1 rounded-md border text-xs font-bold transition-colors ${
                step === n - 1
                  ? "border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                  : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {proto === "specimen" && (
          <section>
            <h2 className="mb-2 text-sm font-bold text-[var(--ink)]">
              {lang === "ar" ? "عينة عائلة التخطيط (Q4.2)" : "Layout primitives specimen (Q4.2)"}
            </h2>
            <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
              <LayoutSpecimenScene step={step % 4} lang={lang} />
            </div>
          </section>
        )}

        {(proto === "a" || proto === "both") && (
          <section>
            <h2 className="mb-2 text-sm font-bold text-[var(--ink)]">{copy.protoA}</h2>
            <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
              <PortraitListsScene step={step} lang={lang} />
            </div>
            <Narration title={stepTitle} body={stepBody} label={copy.narration} step={step} total={5} />
          </section>
        )}

        {(proto === "b" || proto === "both") && (
          <section>
            <h2 className="mb-2 text-sm font-bold text-[var(--ink)]">{copy.protoB}</h2>
            <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)] p-2">
              <FocusCamera focus={focusRect}>
                <PyListsScene step={step} labels={labels as unknown as Record<string, string>} />
              </FocusCamera>
            </div>
            <Narration title={stepTitle} body={stepBody} label={copy.narration} step={step} total={5} />
          </section>
        )}
      </div>

      <p className="mt-8 rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-3 text-xs leading-relaxed text-[var(--ink-2)]">
        {lang === "ar"
          ? "النموذجان يعلّمان القوائم (py-lists) بخمس خطوات. القرار المطلوب: أي استراتيجية تعتمد لتطبيقها على المسرح المشترك في Q4.6؟"
          : "Both prototypes teach py-lists across 5 steps. The decision: which strategy ships in the shared stage (Q4.6)?"}
      </p>
    </main>
  );
}

function Narration({
  title,
  body,
  label,
  step,
  total,
}: {
  title: string;
  body: string;
  label: string;
  step: number;
  total: number;
}) {
  return (
    <div className="mt-2 rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-bold text-[var(--ink)]">{title}</h3>
        <span className="shrink-0 font-mono text-[10px] text-[var(--ink-3)]" dir="ltr">
          {step + 1}/{total}
        </span>
      </div>
      <p aria-live="polite" className="mt-1.5 text-[13px] leading-[1.9] text-[var(--ink-2)]">
        {body}
      </p>
      <p className="mt-1 text-[10px] text-[var(--ink-3)]">{label}</p>
    </div>
  );
}
