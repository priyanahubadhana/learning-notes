# Handoff: conflicts audit of the skills merge (written 9 Dec 2026; the state may have moved on, so check before acting)

**Where things stand:** the owner wants one best rule book and one best skill set, merged from their own method (CLAUDE.md, the 26 Nov answers, V3), Matt Pocock's 40 skills, the 42 pstack skills and Spec Kit. They also want Claude to have freedom inside a few hard walls, and Anthropic's guidance preferred. Everything is on branch `claude/upbeat-galileo-cxtw8n`, folder `docs/questions/conflicts-2026-12-09/`. Read the README there first.

**Done (read only; no skill, rule or setting changed):**
- 229 conflicts found (33 high) in 7 detail files; grouped into R1 to R3 and D1 to D24.
- Research per decision with Anthropic quotes: research-a-skills-agents.md and research-b-method.md.
- Merge check (merge-check.md): every V3 block, Matt file and pstack file is present word for word. What is not merged is decisions and side work on other branches.
- The owner answered R1 (no book wins by default; merge the best of all into one book; skills point to it).
- The README's "After the research" section marks 9 decisions as already answered by the owner's 15 clash answers of 9 Dec (branch `claude/pocock-handoff-questions-s578bn`).

**Next, in this order:**
1. Ask the owner the open decisions **one at a time, in beginner words** (owner's request; clash answers 3 and 15). Start with R2 (hard walls), then R3, then the rest of the "Still open" table. For each: what it is, why it matters, the researched best answer, one line against, then the question. Record each answer in the README "Owner's answers" section and push.
2. Raise these points once, never re-argue them: (a) D14: research prefers one decision home, but the owner chose a lessons wiki; (b) D17: CI could run the full set for free on a public repo, but the owner chose "full suite once at the end"; (c) Fable may bill to usage credits (the owner checks in /model).
3. Then ask the owner about the gaps from the merge check, each as its own question: merge the clash-answers branch and pstack into the skills branch; apply step 2b (26 Nov rule changes on `docs/rules-2b`, never applied); create test-writer.md; run Matt's setup (it creates GitHub labels, so it needs the owner's OK); add a Spec Kit section; check the unmerged code branches (fix/flaky-g1, slice/g1-c25, g1-c25b) against main.
4. Only after all answers: write the one rule book. That is a rule change, so it happens at a phase end with the owner's OK.

**Must not change without the owner's yes:** CLAUDE.md, rules/, METHOD-v2, V3 and its frozen copy, `.claude/settings.json`, main. The subagent research suggested settings changes (skillOverrides, deny rules); these are proposals only.
