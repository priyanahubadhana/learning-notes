# Handoff: split S05 and S12 (written 9 Dec 2026; check the state before acting, it may have moved on)

**Where things stand:** the owner answered waiting question 1 (the 15 clashes, docs/questions/clash-answers-2026-12-09.md) and picked **B+C** for question 2. main is locked on GitHub (ruleset "Lock main"). Question 3 (does the combined workflow become the live method) is asked in the old chat; see docs/DECISIONS.md for the answer.

**The task (B+C):**
1. On branch `claude/install-pocock-skills-df43x8`, split `docs/combined-workflow/S05-prototype.md` (about 20,000 words) and `S12-mp-code-review.md` (about 16,000 words) into small files by topic (S05: look and frame, screen pictures, galaxy graph and illustrations, versions and how we work, diagrams; S12: by its own headings).
2. Each split section gets a short first page: a clickable table of contents and a one-line summary per part.
3. Update `docs/combined-workflow/README.md` and every link that points into S05 or S12 (the `#bNN-NNNN` anchors move with their blocks).
4. Update `docs/tools/matt-pocock-skills/merge/tools/check.py` for the new file names, then run `cd docs/tools/matt-pocock-skills/merge && python3 -I tools/check.py`. Done only on PASS: every V3 block in the output word for word, exactly once.

**Must not change:** the V3 text itself, the frozen V3 copy, the owner's V3 Doc (read only), CLAUDE.md, METHOD-v2. Do not redo the combined workflow.

**Watch for:** S05 has two parts called "Inspiration and references" and two called "Screen pictures"; give the files distinct names.

**Reply to the owner:** the Status line, plain words, the PASS output as proof.
