/* Q5.4 (ADR-0015 D4): extracted from ip-address-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  network: string;
  host: string;
}

export const IP_ADDRESS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "مسح بتات عنوان 192.168.1.10", network: "جزء الشبكة", host: "جزء المضيف" },
  en: { title: "Sweeping the bits of 192.168.1.10", network: "Network", host: "Host" },
};

