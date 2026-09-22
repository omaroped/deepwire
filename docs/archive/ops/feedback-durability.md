# Feedback durability — S275 (verify the drain before beta users)

The feedback sink is a log line (M95/S206). Logs are only durable when a
DRAIN exists. Verification drill (run at S284, repeat quarterly):

1. [ ] Vercel → Log Drains → add the storage endpoint (S206's options)
2. [ ] POST a test feedback from the WIDGET (not curl — test the real path)
3. [ ] Query the drain for the record (by id in the JSON line) within 5 min
4. [ ] Confirm retention: ≥90 days (matches the evidence-class retention)
5. [ ] Confirm the drill is recorded here (date + drain target):

   | date | drain | record found | retention |
   |---|---|---|---|
   | — | — | — | — |

The rule: **stage-1 beta learners (S279) wait for step 1-4 to be green.**
A feedback button that quietly logs into nothing is a lie with a UI.
