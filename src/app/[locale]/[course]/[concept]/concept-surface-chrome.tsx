"use client";

/* ============================================================
   Concept-route surface chrome (T6 companion — Director D1).

   The full module landing used to mount underneath the lesson
   overlay just to host the feedback FAB and the analytics
   tracker; that landing is exactly what painted as the
   deep-link ghost (a direct /{locale}/{course}/{concept} load
   showed home before the overlay chunk arrived).

   This island mounts the same two passive surfaces directly —
   same props the landing passed (concept context, settings
   default mode) — so the lesson keeps its feedback affordance
   and its time attribution with NO landing underneath. Both
   stay dynamic ssr:false (they were dynamic on the landing
   too), so the concept route's critical graph does not grow.
   ============================================================ */

import dynamic from "next/dynamic";
import { useSettingsStore } from "@/stores/platform";
import type { ModuleId } from "@/content/types";

const FeedbackWidget = dynamic(
  () => import("@/components/platform/feedback-widget").then((m) => m.FeedbackWidget),
  { ssr: false }
);
const AnalyticsTracker = dynamic(
  () => import("@/components/platform/analytics-tracker").then((m) => m.AnalyticsTracker),
  { ssr: false }
);

export function ConceptSurfaceChrome({
  conceptId,
  courseId,
}: {
  conceptId: string;
  courseId: ModuleId;
}) {
  const defaultMode = useSettingsStore((s) => s.defaultMode);
  return (
    <>
      <FeedbackWidget context={{ conceptId, mode: defaultMode, surface: "concept" }} />
      <AnalyticsTracker activeModule={courseId} conceptId={conceptId} />
    </>
  );
}
