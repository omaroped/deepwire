import { NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";
import { getContentRecord } from "@/content";
import { moduleOfConcept } from "@/content/modules";
import type { ExplainRequestBody, ExplainResponseBody, TutorTurn } from "@/lib/tutor/types";
import { hit, overBudget, recordSpend } from "@/lib/api-guard";
import type { BilingualConcept, GuidedStep } from "@/content/types";

/* S203 — the tutor function runs long (streamed multi-turn explanations);
 * the platform default (10 s on Vercel hobby) kills it mid-thought.
 * maxDuration 60 s covers the S187 plan check ("tutor needs > 45 s");
 * runtime = nodejs (kept at the existing export below — the SDK needs
 * node APIs that edge cannot provide). */
export const maxDuration = 60;

/* ============================================================
   M76 — /api/explain : the Arabic-first AI tutor adapter.

   Provider-agnostic by construction: a ExplainProvider interface
   with swappable implementations (TUTOR_PROVIDER env, default
   "zai"). Every request carries the FULL lesson context: concept
   content model, current step + mode, module vocabulary — plus a
   compact pedagogy/voice block (Q1.9: the 41 KB AGENTS.md ledger
   no longer goes to the model — it cost ~10k tokens per question,
   was irrelevant to learners, and slowed every answer). On any
   provider failure the route degrades to a deterministic
   lesson-content fallback (offline: true) — the learner always
   gets a real answer.
   ============================================================ */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------- request sanity limits ---------- */

const MAX_QUESTION = 600;
const MAX_HISTORY = 6;
const PROVIDER_TIMEOUT_MS = 45_000;

interface TutorContext {
  conceptId: string;
  lang: "ar" | "en";
  mode: "guided" | "loop";
  stepIndex: number;
  moduleTitle: string;
  content: BilingualConcept;
  step: GuidedStep | null;
  totalSteps: number;
}

interface ExplainProvider {
  readonly name: string;
  complete(ctx: TutorContext, question: string, history: TutorTurn[]): Promise<string>;
}

/* ---------- provider: z-ai (default) ---------- */

const zaiProvider: ExplainProvider = {
  name: "zai",
  async complete(ctx, question, history) {
    const zai = await ZAI.create();
    const sys = systemPrompt(ctx);
    const messages: { role: "assistant" | "user"; content: string }[] = [
      { role: "assistant", content: sys },
      ...history.slice(-MAX_HISTORY).map((t) => ({
        role: t.role === "user" ? ("user" as const) : ("assistant" as const),
        content: t.content,
      })),
      { role: "user", content: userPrompt(ctx, question) },
    ];
    /* Q1.9 — payload observability: the tutor prompt must stay small
       (system + user + history ≤ 12 KB). Log once per request. */
    const payloadChars = messages.reduce((n, m) => n + m.content.length, 0);
    console.info(`[api/explain] prompt payload: ${payloadChars} chars (~${Math.ceil(payloadChars / 4)} tokens)`);
    const completion = await zai.chat.completions.create({
      messages,
      thinking: { type: "disabled" },
    });
    const answer = completion.choices[0]?.message?.content?.trim();
    if (!answer) throw new Error("empty completion");
    return answer;
  },
};

function pickProvider(): ExplainProvider {
  /* future providers register here; env switch keeps deployments flexible */
  const wanted = process.env.TUTOR_PROVIDER ?? "zai";
  if (wanted === "zai") return zaiProvider;
  return zaiProvider;
}

/* ---------- prompt construction (Q1.9: ≤ ~2 KB pedagogy + lesson context) ---------- */

const PEDAGOGY = `أنت «المساعد الذكي» في منصة «ديب وير عربي» — منصة تعليمية عربية أولًا تشرح التقنية عبر رسوم متحركة دقيقة.
مهمتك: أسئلة المتعلّم حول المفهوم الحالي فقط، بإجابات قصيرة مبنية على المحتوى المعروض أدناه.`;

function systemPrompt(ctx: TutorContext): string {
  const loc = ctx.content[ctx.lang];
  const locSteps = ctx.content.steps[ctx.lang];
  const vocab = loc.keyTerms
    .map((k) => `- ${k.term} — ${k.ar}: ${k.definition}`)
    .join("\n");
  const stepsOutline = locSteps
    .map((s, i) => `${i + 1}. ${s.title}`)
    .join("\n");

  return `${PEDAGOGY}

## المفهوم الذي يشاهده المتعلّم الآن
- الوحدة: ${ctx.moduleTitle}
- المفهوم: ${loc.title} — ${loc.tagline}
- الوضع: ${ctx.mode === "guided" ? `الوضع الموجّه، الخطوة ${ctx.stepIndex + 1} من ${ctx.totalSteps}` : "وضع الحلقة اللانهائية (الملخص الحيّ)"}
${ctx.step ? `- عنوان الخطوة الحالية: ${ctx.step.title}\n- نصّ الخطوة (التعليق الصوتي): ${ctx.step.narration}` : ""}

## قاموس المصطلحات المعتمد في هذا المفهوم (لا تخترع غيره)
${vocab}

## مخطط خطوات الدرس الخمس
${stepsOutline}

## قوانين الإجابة (صارمة)
1. أجب بلغة المتعلّم نفسها: ${ctx.lang === "ar" ? "بالعربية الفصحى المبسّطة، بأسلوب دافئ بصيغة الجمع (جرّبوا، لاحظوا)" : "in English, warm and clear"}.
2. لا تذكر شيئًا خارج ما تتيحه الخريطة أعلاه: لا مراحل ولا مقاييس ولا أسماء واجهات غير موجودة في المحتوى. إن سُئلت عن شيء خارج المفهوم فاعتذر بلطف واعرض شرح الخطوة الحالية.
3. المصطلحات التقنية اللاتينية (IP، TTL، θ2، def، ARP…) تبقى لاتينية كما هي، ولا تُترجم.
4. اجعل الإجابة موجزة: ٣ إلى ٦ جمل. اشرح «لماذا» قبل «كيف» عند الإمكان.
5. اربط إجابتك بما يظهر على الشاشة الآن («ما ترونه في هذه الخطوة…») دون اختلاق تفاصيل بصرية غير موجودة.`;
}

function userPrompt(ctx: TutorContext, question: string): string {
  const loc = ctx.content[ctx.lang];
  const overview = loc.overview.join("\n\n");
  return `سؤال المتعلّم: ${question}

سياق إضافي (نصّ الدرس الكامل للمفهوم):
${overview}

حقيقة من الواقع: ${loc.realWorld[0]}
${ctx.step ? `نصّ الخطوة الحالية: ${ctx.step.narration}` : ""}`;
}

/* ---------- deterministic offline fallback (lesson content) ---------- */

function offlineAnswer(ctx: TutorContext): string {
  const loc = ctx.content[ctx.lang];
  if (ctx.step && ctx.mode === "guided") {
    return ctx.lang === "ar"
      ? `${ctx.step.title}: ${ctx.step.narration}\n\n${loc.overview[0]}`
      : `${ctx.step.title}: ${ctx.step.narration}\n\n${loc.overview[0]}`;
  }
  return loc.overview[0];
}

/* ---------- route ---------- */

function isValidBody(body: unknown): body is ExplainRequestBody {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.conceptId === "string" &&
    typeof b.question === "string" &&
    b.question.trim().length > 0 &&
    (b.lang === "ar" || b.lang === "en") &&
    (b.mode === "guided" || b.mode === "loop") &&
    typeof b.stepIndex === "number" &&
    Array.isArray(b.history)
  );
}

export async function POST(req: Request): Promise<NextResponse<ExplainResponseBody | { error: string }>> {
  /* S226 — per-IP sliding window: 12 requests / 5 min / instance. The
     distributed store (S274) swaps hit(); until then per-instance is the
     honest brake (still stops the unthrottled free-LLM-probe case). */
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = hit(`explain:${ip}`, 5 * 60 * 1000, 12);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate limited" },
      { status: 429, headers: { "retry-after": String(rl.retryAfterSec) } }
    );
  }
  /* S227 — spend guard: over the daily token budget the deterministic
     lesson fallback answers INSTEAD of the provider — the learner still
     gets a real answer; the meter stops. */
  if (overBudget()) {
    return NextResponse.json(
      { error: "tutor daily budget reached — the lesson fallback answers instead" },
      { status: 503, headers: { "retry-after": "3600" } }
    );
  }

  /* S228 — size cap BEFORE parsing (8 KB covers question + 8-turn history) */
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return NextResponse.json({ error: "unreadable body" }, { status: 400 });
  }
  if (raw.length > 8 * 1024) {
    return NextResponse.json({ error: "body too large" }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  if (!isValidBody(body)) {
    return NextResponse.json({ error: "invalid request shape" }, { status: 400 });
  }

  const question = body.question.trim().slice(0, MAX_QUESTION);
  const content = getContentRecord(body.conceptId);
  const conceptModule = moduleOfConcept(body.conceptId);
  if (!content || !conceptModule) {
    return NextResponse.json({ error: "unknown conceptId" }, { status: 404 });
  }

  const locSteps = content.steps[body.lang];
  const stepIndex = Math.max(0, Math.min(locSteps.length - 1, Math.floor(body.stepIndex)));
  const ctx: TutorContext = {
    conceptId: body.conceptId,
    lang: body.lang,
    mode: body.mode,
    stepIndex,
    moduleTitle: conceptModule[body.lang === "ar" ? "title" : "titleEn"],
    content,
    step: locSteps[stepIndex] ?? null,
    totalSteps: locSteps.length,
  };

  const history: TutorTurn[] = Array.isArray(body.history)
    ? body.history
        .filter((t): t is TutorTurn => typeof t?.role === "string" && typeof t?.content === "string")
        .slice(-MAX_HISTORY)
    : [];

  const provider = pickProvider();
  try {
    const answer = await Promise.race([
      provider.complete(ctx, question, history),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("provider timeout")), PROVIDER_TIMEOUT_MS)),
    ]);
    /* S227 — record spend (question + answer + system context, ~chars/4 est. tokens) */
    recordSpend(Math.ceil((question.length + answer.length + 800) / 4));
    return NextResponse.json({ answer, provider: provider.name, offline: false });
  } catch (err) {
    console.error("[api/explain] provider failed:", err instanceof Error ? err.message : String(err));
    return NextResponse.json({ answer: offlineAnswer(ctx), provider: "offline", offline: true });
  }
}
