/* ============================================================
   M78 — Network playground labels (bilingual; AR source of truth)
   Event templates use {param} interpolation — resolved by the
   log renderer. Latin technical tokens (IP, TTL, R1) stay LTR.
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";
import type { EventKey } from "@/lib/playground/network/net";

export interface NetLabLabels {
  stageTitle: string;
  devices: {
    hostA: string;
    hostB: string;
    hostC: string;
    sw1: string;
    r1: string;
    r2: string;
    cloud: string;
    server: string;
  };
  lan1: string;
  lan2: string;
  linkNet: string;
  routeTableTitle: string;
  routeColumns: { dest: string; via: string; iface: string; direct: string };
  headerCard: { title: string; src: string; dst: string; ttl: string; proto: string };
  netmaskHint: string;
  decisionLabels: {
    gateway: string;
    routeLookup: string;
    arp: string;
    reject: string;
    drop: string;
    deliver: string;
    loopback: string;
  };
  legend: { tcp: string; udp: string; icmp: string };
  events: Record<EventKey, string>;
  params: {
    src: string;
    dst: string;
    proto: string;
    hostA: string;
    hostB: string;
    hostC: string;
    dstSameSubnet: string;
    dstServer: string;
    dstInternet: string;
    dstPrivate: string;
    dstInvalid: string;
    dstLoopback: string;
    dstGhost: string;
    protoTcp: string;
    protoUdp: string;
    protoIcmp: string;
    inject: string;
    replay: string;
    dstPlaceholder: string;
    validIp: string;
    invalidFormatShort: string;
    invalidOctetShort: string;
  };
}

export const NET_LAB_LABELS: Record<Lang, NetLabLabels> = {
  ar: {
    stageTitle: "مختبر الشبكات — ابنوا الحزمة وتابعوا رحلتها",
    devices: {
      hostA: "المضيف A",
      hostB: "المضيف B",
      hostC: "المضيف C",
      sw1: "المبدّل SW1",
      r1: "الموجّه R1",
      r2: "الموجّه R2",
      cloud: "الإنترنت",
      server: "الخادم",
    },
    lan1: "الشبكة المحلية 1 — 192.168.1.0/24",
    lan2: "الشبكة 2 — 10.0.0.0/24",
    linkNet: "وصلة الموجّهين — 203.0.113.0/30",
    routeTableTitle: "جدول التوجيه في R1",
    routeColumns: { dest: "الشبكة الهدف", via: "عبر", iface: "المنفذ", direct: "مباشرة" },
    headerCard: { title: "ترويسة الحزمة الحية", src: "المصدر", dst: "الوجهة", ttl: "العمر TTL", proto: "البروتوكول" },
    netmaskHint: "قناع /24 — أول ثلاث خانات تحدد الشبكة",
    decisionLabels: {
      gateway: "إلى البوابة",
      routeLookup: "بحث في الجدول",
      arp: "استعلام ARP",
      reject: "رفض",
      drop: "إسقاط",
      deliver: "تسليم",
      loopback: "عودة محلية",
    },
    legend: { tcp: "TCP", udp: "UDP", icmp: "ICMP" },
    events: {
      invalidFormat: "رفض نظام المرسل: الصيغة غير صالحة — عنوان IPv4 هو أربع خانات عشرية بين 0 و255 تفصلها نقاط",
      invalidOctet: "رفض نظام المرسل: الخانة {octet} تساوي {got} والحد الأقصى 255",
      arpFail: "لا رد على استعلام ARP: لا جهاز على الشبكة يحمل {ip} — الحزمة لم تغادر أصلًا",
      loopback: "العنوان 127.0.0.1 هو loopback — الحزمة لا تغادر الجهاز أصلًا",
      selfDelivery: "الوجهة هي الجهاز المرسل نفسه — التسليم محلي فورًا",
      arpResolve: "استعلام ARP: ما هو عنوان MAC صاحب {ip}؟",
      switchDeliver: "المبدّل سلّم الإطار مباشرة عبر منفذ {ip} — دون أي موجّه",
      sameSubnetNoRouter: "الوجهة في الشبكة نفسها {net} — لا حاجة لموجّه",
      gatewayDecision: "الوجهة في شبكة أخرى → أرسلوا الحزمة إلى البوابة الافتراضية {gw}",
      routeMatch: "بحث {router}: أطول تطابق → المسار {route} عبر {via}",
      routeDefault: "بحث {router}: لا تطابق خاص → المسار الافتراضي (0.0.0.0/0) عبر {via}",
      ttlDecrement: "عبور موجّه: العمر ينقص واحدًا → TTL = {ttl}",
      noRoute: "إسقاط في {router}: لا مسار مطابق ولا مسار افتراضي — Destination Unreachable",
      privateDropped: "حافة الإنترنت أسقطت {ip}: عناوين RFC 1918 الخاصة لا تُوجَّه عبر الإنترنت (هذا سبب وجود NAT)",
      delivered: "تم التسليم إلى {ip} بنجاح",
      deliveredLocal: "سلِّمت الحزمة محليًا داخل الجهاز — رحلة كاملة دون سلك واحد",
    },
    params: {
      src: "المصدر",
      dst: "الوجهة",
      proto: "البروتوكول",
      hostA: "المضيف A",
      hostB: "المضيف B",
      hostC: "المضيف C",
      dstSameSubnet: "نفس الشبكة (B)",
      dstServer: "خادم بعيد",
      dstInternet: "إنترنت 8.8.8.8",
      dstPrivate: "خاص 172.16.5.9",
      dstInvalid: "غير صالح 999…",
      dstLoopback: "loopback",
      dstGhost: "شبح 192.168.1.99",
      protoTcp: "TCP",
      protoUdp: "UDP",
      protoIcmp: "ICMP",
      inject: "أطلقوا الحزمة",
      replay: "إعادة الإطلاق",
      dstPlaceholder: "مثال: 10.0.0.5",
      validIp: "عنوان IPv4 صالح",
      invalidFormatShort: "الصيغة غير مكتملة",
      invalidOctetShort: "الخانة {octet} خارج النطاق",
    },
  },
  en: {
    stageTitle: "Network playground — build a packet and trace its journey",
    devices: {
      hostA: "Host A",
      hostB: "Host B",
      hostC: "Host C",
      sw1: "Switch SW1",
      r1: "Router R1",
      r2: "Router R2",
      cloud: "Internet",
      server: "Server",
    },
    lan1: "LAN 1 — 192.168.1.0/24",
    lan2: "LAN 2 — 10.0.0.0/24",
    linkNet: "Router link — 203.0.113.0/30",
    routeTableTitle: "R1 routing table",
    routeColumns: { dest: "Destination", via: "Via", iface: "Iface", direct: "direct" },
    headerCard: { title: "Live packet header", src: "Source", dst: "Destination", ttl: "TTL", proto: "Protocol" },
    netmaskHint: "A /24 mask — the first three octets define the network",
    decisionLabels: {
      gateway: "to gateway",
      routeLookup: "table lookup",
      arp: "ARP query",
      reject: "rejected",
      drop: "dropped",
      deliver: "delivered",
      loopback: "local return",
    },
    legend: { tcp: "TCP", udp: "UDP", icmp: "ICMP" },
    events: {
      invalidFormat: "The sender's OS rejected it: malformed — an IPv4 address is four decimal numbers 0–255 separated by dots",
      invalidOctet: "The sender's OS rejected it: octet {octet} is {got}, max is 255",
      arpFail: "No ARP reply: no device on this network owns {ip} — the packet never left",
      loopback: "127.0.0.1 is loopback — the packet never leaves the machine",
      selfDelivery: "The destination is the sending machine itself — delivered locally",
      arpResolve: "ARP query: who owns {ip}? Give me your MAC",
      switchDeliver: "The switch delivered the frame straight to {ip} — no router involved",
      sameSubnetNoRouter: "Destination is on the same network {net} — no router needed",
      gatewayDecision: "Destination is on another network → send to the default gateway {gw}",
      routeMatch: "{router} lookup: longest match → route {route} via {via}",
      routeDefault: "{router} lookup: no specific match → default route (0.0.0.0/0) via {via}",
      ttlDecrement: "Router crossed: TTL drops by one → TTL = {ttl}",
      noRoute: "Dropped at {router}: no matching route and no default — Destination Unreachable",
      privateDropped: "The internet edge dropped {ip}: RFC 1918 private addresses don't route on the internet (that's why NAT exists)",
      delivered: "Delivered to {ip} successfully",
      deliveredLocal: "The packet was delivered locally inside the machine — a whole trip without a single wire",
    },
    params: {
      src: "Source",
      dst: "Destination",
      proto: "Protocol",
      hostA: "Host A",
      hostB: "Host B",
      hostC: "Host C",
      dstSameSubnet: "same subnet (B)",
      dstServer: "remote server",
      dstInternet: "internet 8.8.8.8",
      dstPrivate: "private 172.16.5.9",
      dstInvalid: "invalid 999…",
      dstLoopback: "loopback",
      dstGhost: "ghost 192.168.1.99",
      protoTcp: "TCP",
      protoUdp: "UDP",
      protoIcmp: "ICMP",
      inject: "Inject the packet",
      replay: "Inject again",
      dstPlaceholder: "e.g. 10.0.0.5",
      validIp: "valid IPv4 address",
      invalidFormatShort: "incomplete format",
      invalidOctetShort: "octet {octet} out of range",
    },
  },
};

/** Minimal {param} interpolation for event templates. */
export function interp(template: string, params: Record<string, string | number> | undefined): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`
  );
}
