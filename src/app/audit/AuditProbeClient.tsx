"use client";

/* ============================================================
   M15 / Phase F — Deterministic audit probe (TEST-ONLY ROUTE)

   Scene mode (M15):
     ?scene=<conceptId> &lang= &mode=guided|loop &step= &stepT=

   Lab mode (Phase F — playground workbenches):
     ?lab=network|python|robotics &state=<index> &phase=<0..1>
     &lang= &theme=
     Mounts the FULL lab workbench frozen at the declared state
     inside [data-audit-html-root]. The python lab signals
     readiness via data-lab-ready (Pyodide must REALLY boot —
     honest trace or no audit).

   Exposed:
     window.__AUDIT_MOUNTED = true   after the state is rendered
     window.__AUDIT_META = { lab?, state, phase, lang }
     State changes re-arm __AUDIT_MOUNTED (client-side URL updates
     via popstate let the runner audit many states per page).
   ============================================================ */

import React, { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { MotionGlobalConfig } from "framer-motion";
import { getGuidedScene, getAmbientScene, getContent } from "@/components/animations/registry";
import { LabComponent } from "@/components/playground/registry";
import { TutorPanel } from "@/components/concept/tutor-panel";
import { isLabId } from "@/lib/playground/types";
import { useLangStore, useThemeStore } from "@/stores/platform";

/* S163 triage (CI run-3) — capture-only determinism:
   framer-motion drives delayed entrance tweens on its rAF clock —
   invisible to document.getAnimations() (verified: zero animations on a
   drifting frame) and to the settle poll, which exits after 3 stable
   snapshots DURING the delay window (a not-yet-started element is stable
   at its initial pose). The screenshot then catches the transition
   mid-flight at machine-timing-dependent poses: 17 frames drifted on the
   runner with identical pixel counts across runs, and 3 sandbox captures
   of dhcp guided-4 produced 3 distinct hashes. The audit route is
   capture-only, so framer animations SKIP to their end state here —
   every guided frame shows the scene's true rest pose (the one-shot
   pulse → hold law's end state), deterministically on any machine. No
   scene uses onAnimationComplete/onComplete (audited), so skipping
   cannot orphan state-gated reveals. */

/* S302 (Gate E) — the LIVE escape hatch: the motion-quality sampler
   measures the transition itself, so it loads this route with &live=1
   and framer animations RUN. Module-scope read of the URL (client-only
   module, evaluated before any animation is created) keeps the capture
   legs byte-identical in behavior: they never pass live=1, so goldens
   and audit states stay frozen at the true rest pose. */
MotionGlobalConfig.skipAnimations = !/\blive=1\b/.test(
  typeof window !== "undefined" ? window.location.search : ""
);

function clampInt(v: string | null, min: number, max: number, dflt: number): number {
  const n = parseInt(v ?? "", 10);
  if (Number.isNaN(n)) return dflt;
  return Math.max(min, Math.min(max, n));
}
function clampFloat(v: string | null, min: number, max: number, dflt: number): number {
  const n = parseFloat(v ?? "");
  if (Number.isNaN(n)) return dflt;
  return Math.max(min, Math.min(max, n));
}

function AuditProbe() {
  const sp = useSearchParams();

  const conceptId = sp.get("scene") ?? "ip-address";
  const labId = sp.get("lab");
  const lang = sp.get("lang") === "en" ? "en" : "ar";
  const mode = sp.get("mode") === "loop" ? "loop" : "guided";
  const theme = sp.get("theme") === "terminal" ? "terminal" : "paper";

  const guided = useMemo(() => getGuidedScene(conceptId), [conceptId]);
  const ambient = useMemo(() => getAmbientScene(conceptId), [conceptId]);
  const content = useMemo(() => getContent(conceptId), [conceptId]);

  const stepCount = content?.steps.ar.length ?? 0;
  const step = clampInt(sp.get("step"), 0, Math.max(0, stepCount - 1), 0);
  const stepT = clampFloat(sp.get("stepT"), 0, 1, 0);

  const labState = clampInt(sp.get("state"), 0, 40, 0);
  const labPhase = clampFloat(sp.get("phase"), 0, 1, 0);

  const setLang = useLangStore((s) => s.setLang);
  const setTheme = useThemeStore((s) => s.setTheme);

  /* mirror the app shell's lang/theme onto <html> (font + dir parity) */
  useEffect(() => {
    setLang(lang as "ar" | "en");
    setTheme(theme as "paper" | "terminal");
  }, [lang, theme, setLang, setTheme]);

  /* announce mount to the audit runner after a committed paint;
     re-arms on every state change (popstate navigation) */
  const armKey = `${labId ?? "scene"}:${conceptId}:${mode}:${step}:${stepT}:${labState}:${labPhase}:${lang}`;
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__AUDIT_MOUNTED = false;
    const raf = requestAnimationFrame(() => {
      w.__AUDIT_MOUNTED = true;
      w.__AUDIT_META = labId
        ? { lab: labId, state: labState, phase: labPhase, lang }
        : { conceptId, lang, mode, step, stepT, steps: stepCount };
    });
    return () => cancelAnimationFrame(raf);
  }, [armKey, conceptId, lang, mode, step, stepT, stepCount, labId, labState, labPhase]);

  const sceneLabels = useMemo(
    () => (guided ? (guided.labels[lang as "ar" | "en"] as Record<string, string>) : {}),
    [guided, lang]
  );

  const stepRec = content ? content.steps[lang as "ar" | "en"][step] : undefined;

  /* ---------- lab mode ---------- */
  if (isLabId(labId)) {
    return (
      <main
        data-audit-html-root
        style={{ width: 1120, margin: "0 auto", padding: 16, background: "var(--bg)", minHeight: "100vh" }}
      >
        <LabComponent labId={labId} lang={lang as "ar" | "en"} audit={{ stateIndex: labState, phase: labPhase }} />
      </main>
    );
  }

  /* ---------- tutor panel mode (M76): state 0 = quick prompts,
     state 1 = full exchange with a long grounded answer ---------- */
  if (labId === "tutor") {
    const canned =
      labState === 0
        ? []
        : [
            {
              role: "user" as const,
              content:
                lang === "ar"
                  ? "لماذا تنقص قيمة TTL واحدة عند عبور كل موجّه؟"
                  : "Why does TTL drop by one at every router?",
            },
            {
              role: "assistant" as const,
              content:
                lang === "ar"
                  ? "ما ترونه في هذه الخطوة هو عمر الحزمة (TTL) وهو يبدأ من 64. كل موجّه يعبرته الحزمة ينقص العمر واحدًا قبل أن يمرّرها، والسبب منع الحزم من الدوران إلى الأبد لو وجود جدول توجيه به حلقة. لاحظوا الرقم الصغير فوق الحزمة أثناء حركتها: 64 عند المضيف A، ثم 63 بعد الموجّه R1، ثم 62 بعد الموجّه R2 — وعندما يصل العمر إلى صفر يسقط الموجّه الحزمة ويرسل رسالة ICMP من النوع Time Exceeded. هذه الآلية هي نفسها التي يستخدمها أمر traceroute لرسم مسار الرحلة."
                  : "What you see in this step is the packet's TTL starting at 64. Every router that forwards the packet decrements it by one first — this stops packets from circling forever if routing tables ever form a loop. Watch the small number riding above the packet as it moves: 64 at Host A, 63 after Router R1, then 62 after Router R2 — and when TTL reaches zero the router drops the packet and sends an ICMP Time Exceeded message. traceroute uses exactly this mechanism to draw the journey's path.",
            },
          ];
    return (
      <main
        data-audit-html-root
        style={{ width: "100vw", height: "100vh", padding: 0, background: "var(--bg)", position: "relative" }}
      >
        <TutorPanel
          open
          onOpenChange={() => undefined}
          lang={lang as "ar" | "en"}
          conceptId="packets"
          conceptTitle={lang === "ar" ? "الحزم (Packets)" : "Packets"}
          stepIndex={2}
          totalSteps={5}
          mode="guided"
          stepTitle={lang === "ar" ? "العمر والفقدان" : "TTL and loss"}
          initialMessages={canned}
        />
      </main>
    );
  }

  /* ---------- scene mode (M15, unchanged) ---------- */
  return (
    <main
      data-audit-root
      style={{
        width: mode === "loop" ? 480 : 960,
        margin: "0 auto",
        padding: 0,
        background: "var(--bg)",
        minHeight: "100vh",
      }}
    >
      {mode === "guided" && guided ? (
        <guided.Scene
          step={step}
          stepT={stepT}
          labels={sceneLabels}
          stepTitle={stepRec?.title}
          narration={stepRec?.narration}
        />
      ) : null}
      {mode === "loop" && ambient ? <ambient.Loop lang={lang} /> : null}
      {(!guided && mode === "guided") || (!ambient && mode === "loop") ? (
        <p style={{ color: "var(--danger)", padding: 24 }}>AUDIT PROBE: registry miss for {conceptId}</p>
      ) : null}
    </main>
  );
}

export default function AuditPage() {
  return (
    <React.Suspense fallback={<div style={{ padding: 24 }}>loading…</div>}>
      <AuditProbe />
    </React.Suspense>
  );
}
