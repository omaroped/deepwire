# Teaching-Contract Verification Report

- generated: 2026-08-31T14:25:16.650Z
- concepts (manifest): 45
- contracts verified: 45
- missing contracts: none
- clauses run: 197 — passed 189, failed 8
- duration: 113.3s

## Failed clauses

- **subnetting / loop-full-before-split** (loopOrder) — causal order violated: a first at 0.04, b first at 0.00 (a must precede b)
- **subnetting / loop-64-late** (loopWindow) — visibility window [0.00, 1.00] escapes declared [0.6, 1] (fractions)
- **tcp-udp / handshake-causal-chain** (textOrder) — missing texts at ar:1:1: "SYN-ACK" | "ACK ack=2001"
  - evidence: ["DWG NET-11 · TCP/UDP","TCP مقابل UDP","العميل","الخادم","SYN seq=1000"]
- **tls / ecdhe-shared** (textPresent) — text "g^ab" not visible at ar:2:0.5
  - evidence: ["DWG NET-13 · TLS 1.3","أمان طبقة النقل TLS","التبادل الإيمائي — المفتاح المشترك يتكوّن عند الطرفين معًا","مفتاح خاص a","يُرسل: A = g^a","مفتاح خاص b","يُرسل: B = g^b","A = g^a","B = g^b","المفتاح لم يعبر الأسلاك قط"]
- **rb-origins / unimate-1961** (textPresent) — text "Unimate · 1961" not visible at ar:4:0.5
  - evidence: ["DWG RBT-01 · ROBOT ORIGINS","ما هو الروبوت؟","R.U.R.","1920","41 عامًا","من مسرحية براغ إلى خط إنتاج في نيوجيرسي — الفكرة انتظرت التقنية"]
- **py-variables / loop-y-label** (loopWindow) — visibility window [0.58, 0.96] escapes declared [0.4, 0.85] (fractions)
- **py-operators / loop-plus-before-floor** (loopOrder) — causal order violated: a first at 0.00, b first at 0.00 (a must precede b)
- **py-tuples / loop-pack-before-unpack** (loopOrder) — causal order violated: a first at 0.00, b first at 0.00 (a must precede b)
