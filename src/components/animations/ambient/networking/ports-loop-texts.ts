/* (ADR-0015 D4): extracted from ports-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): PORTS_LOOP_T1 was an Arabic-only constant rendered in
   BOTH languages — the loop now routes its strings through
   PORTS_LOOP_TEXTS[lang] (the ip-address law). The door tokens
   (443 · HTTPS, 53 · DNS…) stay Latin protocol tokens (R6).
   PORTS_LOOP_LABELS stays byte-identical for the eager registry. */
export const PORTS_LOOP_LABELS = {
  ar: "حزم تخرج من الشبكة وتصل إلى باب المنفذ المطابق فيضيء لحظة وصولها",
  en: "Packets leave the network and reach their matching port door, which flashes on arrival",
};

export interface PortsLoopTexts {
  t1: string;
  net: string;
  wall: string;
}

export const PORTS_LOOP_TEXTS: Record<"ar" | "en", PortsLoopTexts> = {
  ar: { t1: "حزم تصل إلى أبواب المنافذ فيضيء الباب المطابق", net: "الشبكة", wall: "المنافذ" },
  en: { t1: "Packets reach the port doors and the matching door lights up", net: "NET", wall: "PORTS" },
};
