/* ============================================================
   P2 (PRODUCT.md §3 N3, §7): the ONE pluggable storage seam for
   /api/feedback. The route validates + shapes a record, then
   hands it to `storeFeedback`. The default sink is today's
   structured console line (the beta sink) — swap the sink (NOT
   the route) when Omar picks GitHub issues or KV (PRODUCT.md §7).
   No personal data beyond what the widget already sends.
   ============================================================ */

export interface FeedbackRecord {
  type: string;
  id: string;
  category: string;
  message: string;
  lang: string;
  theme: string;
  context: Record<string, unknown>;
  clientTs: string | null;
  serverTs: string;
}

export type FeedbackSink = (record: FeedbackRecord) => void | Promise<void>;

/** The beta default: one structured JSON line with the [api/feedback]
 *  prefix convention (log scrapers key on it). */
export const consoleSink: FeedbackSink = (record) => {
  console.info(`[api/feedback] ${JSON.stringify(record)}`);
};

let sink: FeedbackSink = consoleSink;

/** Swap the storage implementation (GitHub issues / KV) — route untouched. */
export function setFeedbackSink(next: FeedbackSink): void {
  sink = next;
}

export function getFeedbackSink(): FeedbackSink {
  return sink;
}

/** The single storage seam. Throws on sink failure so the route can
 *  fail closed (500) instead of silently dropping a learner message. */
export async function storeFeedback(record: FeedbackRecord): Promise<void> {
  await sink(record);
}
