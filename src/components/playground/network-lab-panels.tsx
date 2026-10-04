"use client";

/* ============================================================
   Network lab — PANELS (split from network-lab.tsx, Q8.2 P6.1)
   The HTML side panels around the SVG stage: parameter controls
   (ControlsCard), packet header (HeaderCard), R1 routing table
   (RouteTableCard), and the live event log (EventLogCard). All
   frozen-state safe: they render from (journey, phase) alone.
   ============================================================ */

import { useEffect, useRef } from "react";
import { RotateCcw, Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { dict } from "@/lib/i18n/dictionaries";
import type { Lang } from "@/lib/i18n/dictionaries";
import { parseIPv4, R1_ROUTES, type Journey, type JourneyEvent, type Proto } from "@/lib/playground/network/net";
import { NET_LAB_LABELS, interp } from "./network-labels";
import { eventsSoFar, r1MatchShown, ttlNow } from "./network-lab-engine";

export function ControlsCard({
  lang,
  values,
  onSetValue,
  onInject,
  onReplay,
  canReplay,
}: {
  lang: Lang;
  values: Record<string, string>;
  onSetValue: (id: string, v: string) => void;
  onInject: () => void;
  onReplay: () => void;
  canReplay: boolean;
}) {
  const L = NET_LAB_LABELS[lang];
  const p = L.params;
  const dstCheck = parseIPv4(values.dst);

  const srcOptions = [
    { value: "hostA", label: p.hostA },
    { value: "hostB", label: p.hostB },
    { value: "hostC", label: p.hostC },
  ];
  const presets: { v: string; label: string }[] = [
    { v: "192.168.1.20", label: p.dstSameSubnet },
    { v: "10.0.0.5", label: p.dstServer },
    { v: "8.8.8.8", label: p.dstInternet },
    { v: "172.16.5.9", label: p.dstPrivate },
    { v: "999.1.1.1", label: p.dstInvalid },
    { v: "127.0.0.1", label: p.dstLoopback },
    { v: "192.168.1.99", label: p.dstGhost },
  ];

  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm" aria-label={p.dst}>
      <div className="grid gap-4 lg:grid-cols-[auto_1fr_auto] lg:items-end">
        {/* source */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{p.src}</span>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={p.src}>
            {srcOptions.map((o) => (
              <button
                key={o.value}
                role="radio"
                aria-checked={values.src === o.value}
                onClick={() => onSetValue("src", o.value)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  values.src === o.value
                    ? "border-[var(--mod-networking)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--mod-networking)]"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* destination + presets */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{p.dst}</span>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              dir="ltr"
              inputMode="url"
              spellCheck={false}
              autoComplete="off"
              maxLength={15}
              value={values.dst}
              placeholder={p.dstPlaceholder}
              onChange={(e) => onSetValue("dst", e.target.value)}
              aria-label={p.dst}
              className="lat-token w-[168px] rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-2 font-mono text-sm font-bold text-[var(--ink)] outline-none transition-colors focus:border-[var(--mod-networking)]"
            />
            {dstCheck.ok ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--net-green)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {p.validIp}
              </span>
            ) : values.dst.length > 0 ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--danger)]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {/* SWC-safe: member+nullish in JSX ternaries drops the temp hoist */}
                {dstCheck.reason === "octet"
                  ? interp(p.invalidOctetShort, {
                      octet: dstCheck.octet != null ? dstCheck.octet : 0,
                    })
                  : p.invalidFormatShort}
              </span>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset) => (
              <button
                key={preset.v}
                onClick={() => onSetValue("dst", preset.v)}
                className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                  values.dst === preset.v
                    ? "border-[var(--mod-networking)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    : "border-[var(--hairline)] bg-[var(--panel)] text-[var(--ink-3)] hover:text-[var(--ink-2)]"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* protocol + inject */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{p.proto}</span>
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5" role="radiogroup" aria-label={p.proto}>
              {(["tcp", "udp", "icmp"] as Proto[]).map((proto) => (
                <button
                  key={proto}
                  role="radio"
                  aria-checked={values.proto === proto}
                  onClick={() => onSetValue("proto", proto)}
                  className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                    values.proto === proto
                      ? "border-[var(--mod-networking)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                      : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-3)] hover:text-[var(--ink-2)]"
                  }`}
                >
                  {proto.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onInject}
              className="flex items-center gap-1.5 rounded-lg bg-[var(--mod-networking)] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {p.inject}
            </button>
            {canReplay ? (
              <button
                onClick={onReplay}
                className="flex items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {p.replay}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeaderCard({ lang, journey, phase, src, dst, proto }: { lang: Lang; journey: Journey | null; phase: number; src: string; dst: string; proto: string }) {
  const L = NET_LAB_LABELS[lang];
  const h = L.headerCard;
  const ttl = journey ? ttlNow(journey, phase) : 64;
  const rows: { k: string; v: string }[] = [
    { k: h.src, v: src === "hostA" ? "192.168.1.10" : src === "hostB" ? "192.168.1.20" : "192.168.1.30" },
    { k: h.dst, v: dst },
    { k: h.ttl, v: String(ttl) },
    { k: h.proto, v: proto.toUpperCase() },
  ];
  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--mod-networking)]" aria-hidden="true" />
        {h.title}
      </h3>
      <dl className="grid gap-2">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between gap-3 rounded-lg bg-[var(--panel)] px-3 py-1.5">
            <dt className="text-[11px] font-semibold text-[var(--ink-3)]">{r.k}</dt>
            <dd dir="ltr" className="lat-token font-mono text-xs font-bold text-[var(--ink)]">
              {r.v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function RouteTableCard({ lang, journey, phase }: { lang: Lang; journey: Journey | null; phase: number }) {
  const L = NET_LAB_LABELS[lang];
  const matched = journey ? r1MatchShown(journey, phase) : undefined;
  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--net-cyan)]" aria-hidden="true" />
        {L.routeTableTitle}
      </h3>
      <table className="w-full border-collapse text-start">
        <thead>
          <tr className="text-[10.5px] font-bold text-[var(--ink-3)]">
            <th className="border-b border-[var(--hairline)] px-2 py-1.5 text-start">{L.routeColumns.dest}</th>
            <th className="border-b border-[var(--hairline)] px-2 py-1.5 text-start">{L.routeColumns.via}</th>
            <th className="border-b border-[var(--hairline)] px-2 py-1.5 text-start">{L.routeColumns.iface}</th>
          </tr>
        </thead>
        <tbody>
          {R1_ROUTES.map((r) => {
            const isMatch = matched === r.id;
            return (
              <tr
                key={r.id}
                className={`transition-colors ${isMatch ? "bg-[var(--accent-tint)]" : ""}`}
              >
                <td className="border-b border-[var(--hairline)] px-2 py-2">
                  <span dir="ltr" className={`lat-token font-mono text-[11.5px] font-bold ${isMatch ? "text-[var(--accent-deep)]" : "text-[var(--ink)]"}`}>
                    {r.network}/{r.prefix}
                  </span>
                </td>
                <td className="border-b border-[var(--hairline)] px-2 py-2 text-[11px] font-semibold text-[var(--ink-2)]">
                  {r.via ? (r.via === "r2" ? "R2" : "Internet") : L.routeColumns.direct}
                </td>
                <td className="border-b border-[var(--hairline)] px-2 py-2">
                  <span dir="ltr" className="lat-token font-mono text-[11px] font-semibold text-[var(--ink-3)]">
                    {r.iface}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

export function EventLogCard({ lang, journey, phase }: { lang: Lang; journey: Journey | null; phase: number }) {
  const L = NET_LAB_LABELS[lang];
  const d = dict(lang);
  const evs = journey ? eventsSoFar(journey, phase) : [];
  const toneColor: Record<JourneyEvent["tone"], string> = {
    info: "var(--net-cyan)",
    ok: "var(--net-green)",
    warn: "var(--net-amber)",
    error: "var(--danger)",
  };
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [evs.length]);

  return (
    <section className="flex min-h-[220px] flex-col rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--net-violet)]" aria-hidden="true" />
        {d.labs.network.logTitle}
      </h3>
      {evs.length === 0 ? (
        <p className="flex flex-1 items-center justify-center px-4 text-center text-xs leading-relaxed text-[var(--ink-3)]">{d.labs.network.logEmpty}</p>
      ) : (
        <div ref={logRef} className="sandbox-scroll flex max-h-[300px] flex-col gap-1.5 overflow-y-auto" role="log" aria-live="polite">
          {evs.map((e, i) => {
            const isLatest = i === evs.length - 1;
            return (
              <div
                key={`${e.key}-${i}`}
                className={`flex items-start gap-2 rounded-lg px-2.5 py-2 transition-colors ${isLatest ? "bg-[var(--accent-tint)]" : "bg-[var(--panel)]"}`}
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: toneColor[e.tone] }} aria-hidden="true" />
                <span dir="ltr" className="lat-token shrink-0 pt-0.5 font-mono text-[10px] font-semibold text-[var(--ink-3)]">
                  {e.at.toFixed(2)}
                </span>
                <span className={`text-[11.5px] leading-relaxed ${isLatest ? "font-bold text-[var(--ink)]" : "text-[var(--ink-2)]"}`}>
                  {interp(L.events[e.key], e.params)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
