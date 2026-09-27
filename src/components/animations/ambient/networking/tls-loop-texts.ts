/* Q5.4 (ADR-0015 D4): extracted from tls-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const TLS_LOOP_LABELS = {
  ar: "مصافحة TLS 1.3: ClientHello ثم ServerHello والشهادة ثم Finished — وبعدها البيانات المشفرة تعبر في الاتجاهين",
  en: "The TLS 1.3 handshake: ClientHello, ServerHello with certificate, Finished — then encrypted data crosses both ways",
};

export const TLS_LOOP_T1 = "مصافحة TLS 1.3 بجولة واحدة ثم بيانات مشفرة تعبر الطريق";

