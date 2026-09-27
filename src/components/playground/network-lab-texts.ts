/* Q5.4 (ADR-0015 D4): extracted from network-lab.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
import type { SandboxSpec } from "@/lib/sandbox/types";

/* ============================================================
   HTML cards — controls, live header, R1 routing table, event log
   ============================================================ */

export const NETWORK_SPEC: SandboxSpec = {
  owner: "network-lab",
  params: [
    {
      id: "src",
      kind: "select",
      label: { ar: "المصدر", en: "Source" },
      default: "hostA",
      options: [
        { value: "hostA", label: { ar: "المضيف A", en: "Host A" } },
        { value: "hostB", label: { ar: "المضيف B", en: "Host B" } },
        { value: "hostC", label: { ar: "المضيف C", en: "Host C" } },
      ],
    },
    {
      id: "dst",
      kind: "text",
      label: { ar: "عنوان الوجهة", en: "Destination IP" },
      default: "10.0.0.5",
      maxLength: 15,
      hint: {
        ar: "أي عنوان IPv4 — صالح أو مكسور، القرار لكم",
        en: "Any IPv4 address — valid or broken, your call",
      },
    },
    {
      id: "proto",
      kind: "select",
      label: { ar: "البروتوكول", en: "Protocol" },
      default: "tcp",
      options: [
        { value: "tcp", label: { ar: "TCP", en: "TCP" } },
        { value: "udp", label: { ar: "UDP", en: "UDP" } },
        { value: "icmp", label: { ar: "ICMP", en: "ICMP" } },
      ],
    },
  ],
  actions: [{ id: "inject", label: { ar: "أطلقوا الحزمة", en: "Inject the packet" }, icon: "send", variant: "primary" }],
};

