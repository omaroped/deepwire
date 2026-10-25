#!/bin/bash
# P1 learner-path walk harness — walks every concept of one course in one language at 390.
# usage: p1-walk.sh <course> <lang> "id1 id2 ..."
# output: TSV per concept into /tmp/p1/<course>-<lang>.tsv ; AR s1 shots into /tmp/p1-shots/
# columns: c, s1, s5, loop, anim, loopAudit, quiz, qtext, next, errs
COURSE="$1"; LG="$2"; CONCEPTS="$3"
mkdir -p /tmp/p1 /tmp/p1-shots
AB="agent-browser"
AUDIT=$(cat /home/z/my-project/scripts/p1-audit.js)
OUT="/tmp/p1/$COURSE-$LG.tsv"
: > "$OUT"

jsev() { $AB eval "$1" 2>/dev/null | tr -d '\t\r\n' | head -c 900; }

if [ "$LG" = "ar" ]; then
  L_STEP_NEXT="الخطوة التالية"; L_LOOP="حلقة متحركة"; L_GUIDED="جولة مُوجَّهة"
  L_QUIZ_H="اختبر فهمك"; L_SUBMIT="اختر إجابة|تحقّق|Check answer"; L_NEXTC="^التالي:"
else
  L_STEP_NEXT="Next step"; L_LOOP="Loop"; L_GUIDED="Guided"
  L_QUIZ_H="Test your understanding"; L_SUBMIT="Pick an answer|Check answer|تحقّق"; L_NEXTC="^Next:"
fi

for C in $CONCEPTS; do
  $AB console --clear >/dev/null 2>&1
  $AB open "http://localhost:3000/$LG/$COURSE/$C" >/dev/null 2>&1
  $AB wait --load networkidle >/dev/null 2>&1
  $AB wait 1200 >/dev/null 2>&1
  ERRS=$($AB console 2>/dev/null | grep '\[error\]' | tr -d '\t\r\n"' | head -c 150)
  jsev "(()=>{const b=[...document.querySelectorAll('button')].find(x=>/موافق|^OK$|Accept/.test((x.textContent||'').trim())); if(b&&b.getBoundingClientRect().height){b.click();return 'd'}return 'n'})()" >/dev/null
  $AB wait 400 >/dev/null 2>&1
  S1=$(jsev "$AUDIT")
  [ "$LG" = "ar" ] && $AB screenshot "/tmp/p1-shots/$COURSE-$LG-$C-s1.png" >/dev/null 2>&1
  for i in 1 2 3 4; do
    jsev "(()=>{const b=[...document.querySelectorAll('button')].find(x=>{const a=x.getAttribute('aria-label')||x.textContent||'';return a.indexOf('$L_STEP_NEXT')>-1}); if(b){b.click();return 'ok'} return 'missing'})()" >/dev/null
    $AB wait 450 >/dev/null 2>&1
  done
  S5=$(jsev "$AUDIT")
  LOOP=$(jsev "(()=>{const t=[...document.querySelectorAll('[role=tab]')].find(x=>(x.textContent||'').indexOf('$L_LOOP')>-1); if(t){t.click();return 'clicked'} return 'no-tab'})()")
  $AB wait 900 >/dev/null 2>&1
  ANIM=$(jsev "document.querySelectorAll('svg animate, svg animateTransform, svg animateMotion').length + 'a/' + document.querySelectorAll('svg').length + 's'")
  SL=$(jsev "$AUDIT")
  jsev "(()=>{const t=[...document.querySelectorAll('[role=tab]')].find(x=>(x.textContent||'').indexOf('$L_GUIDED')>-1); if(t)t.click(); return 'ok'})()" >/dev/null
  $AB wait 450 >/dev/null 2>&1
  QUIZ=$(jsev "(()=>{const r=document.querySelector('[role=radio], input[type=radio]'); if(!r) return 'no-radio'; r.click(); const btn=[...document.querySelectorAll('button')].find(b=>{const t=b.textContent||''; return new RegExp('$L_SUBMIT').test(t)}); if(!btn) return 'no-submit'; const dis=btn.disabled; btn.click(); return dis?'submitted-was-disabled':'submitted' })()")
  $AB wait 900 >/dev/null 2>&1
  QTEXT=$(jsev "(()=>{const h=[...document.querySelectorAll('h2')].find(x=>(x.textContent||'').indexOf('$L_QUIZ_H')>-1); const sec=h?h.parentElement:document.body; return ((sec?sec.textContent:'')||'').replace(/\s+/g,' ').slice(0,100) })()")
  NEXT=$(jsev "(()=>{const b=[...document.querySelectorAll('button,a')].find(x=>new RegExp('$L_NEXTC').test(x.getAttribute('aria-label')||'')); return b?'present':'missing'})()")
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$C" "$S1" "$S5" "$LOOP" "$ANIM" "$SL" "$QUIZ" "$QTEXT" "$NEXT" "$ERRS" >> "$OUT"
  $AB console --clear >/dev/null 2>&1
  echo "walked: $COURSE/$LG/$C"
done
echo "DONE $COURSE $LG → $OUT"
