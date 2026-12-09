# Progress (resume point)

Owner asleep from 9 Dec ~11:15 UTC; full permission, any token cost. V3 doc must stay at version `1796811781-3ae6` (check with get_artifact on 8622fb40-4424-4a68-afcf-4d20d68d7c2e).

1. [x] V3 exported exactly (16 tabs, byte counts verified), frozen in v3-source/ with SHA256SUMS.
2. [x] Split into 3,445 blocks (tools/blocks.py, self-checked). SPEC.md, TICKETS.md, tools/assemble.py, tools/check.py (red on empty input).
3. [x] T1–T8 placing (assign/T*.tsv, notes/T*.md), parallel helpers.
4. [x] T9: fit notes for sections still empty; assemble; check.py green.
5. [~] Review done (Standards + Spec); fixes: checker hardened, 24 moves (assign/zz-review-fixes.tsv), twin rule moved 499 record blocks; notes fix helper running.
   Review: two fresh reviewers (Standards, Spec); fix once.
6. [ ] Retro note, CHANGELOG, DECISIONS, handoff for the owner; push.

Resume: `cd docs/tools/matt-pocock-skills/merge && python3 -I tools/assemble.py && python3 -I tools/check.py` shows what is left.
