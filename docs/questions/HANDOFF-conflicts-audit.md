# Handoff: conflicts audit of the skills merge (updated 10 Dec 2026, third chat, 04:20 UTC; check git log on this branch before acting)

**To start the new chat, the owner types:** "Read docs/questions/HANDOFF-conflicts-audit.md on branch claude/handoff-conflicts-audit-mce4o7 and continue." (This branch holds everything from claude/upbeat-galileo-cxtw8n plus the second chat's answers.)

## Goal
The owner wants one best rule book and one best skill set, merged from their own method (CLAUDE.md, the 26 Nov answers, V3), Matt Pocock's 40 skills, the 42 pstack skills and Spec Kit. Inside a few hard walls Claude gets freedom to use its judgment, and Anthropic's guidance comes first. Everything is on branch `claude/upbeat-galileo-cxtw8n`, folder `docs/questions/conflicts-2026-12-09/`; its README is the decision sheet.

## How the owner wants to be asked (owner, 9 and 10 Dec)
- **One question at a time.** Explain it like to a first grader: a simple picture-story, what it is, what it stops, what is still allowed.
- Give **my recommendation, why, and the one worry** (the case against), then options A / B / C.
- **Plain everyday picture, then the recommendation (owner, 10 Dec):** short. The owner was sleepy at the end of the second chat; keep each message small.
- **Always add my recommendation (owner, 10 Dec):** put it first and mark the option itself "(my pick)". Use simple everyday examples; the owner found the earlier ones hard.
- **Fact-check before claiming.** The owner asked "can you fact check?" Quote Anthropic only when the quote was read on the page, and say what is a promise and what is a real gate.
- Start each message with Status, Time left, Needs you.

## Done (read only; no skill, rule or setting changed)
- 229 conflicts (33 high) in 7 detail files, grouped into R1 to R3 and D1 to D24 (README).
- Anthropic-guided research per decision: research-a-skills-agents.md, research-b-method.md.
- Merge check (merge-check.md): every V3 block, Matt file and pstack file is present word for word. What is "not merged" is decisions and side work on other branches.
- **R1 answered:** no book wins by default; merge the best of all into one book; skills point to it.
- 9 decisions were already answered by the owner's 15 clash answers of 9 Dec (branch `claude/pocock-handoff-questions-s578bn`, `docs/questions/clash-answers-2026-12-09.md`): D1, D2, D3, D4, D13, D14, D17, D22, and D24 in part. They are marked in the README's "After the research" table. Do not ask them again.
- R2 fact-checked (README, "Fact check of R2").

## Next: the question in progress
**R2, the seven "never ever" rules, asked one rule at a time** (the owner asked for this on 10 Dec). Answers are in the README "Owner's answers" section:
1. Never weaken or delete a test: **A** (keep; later close the hole: no Bash matcher points at guard-tests.mjs, so `rm` of a test file is not blocked).
2. Never take away a feature: **A** (keep; later one test per feature).
3. Never lose notes or data: **A** (keep; later widen the deny rules to other spellings and to the cloud connector names `mcp__Supabase__...`).
4. Never spend money or use passwords without asking: **A** (keep; later fix the Supabase ask rule for cloud names).
5. Never mess with main, never force-push: **A**, and the lock on a plain push to main: **A** (PR required, 0 approvals, no bypass; owner 10 Dec). The API write was refused (403); the owner made it by hand. **Done and checked 10 Dec 04:35 UTC:** Lock main now has deletion, non_fast_forward and pull_request (0 approvals, no bypass). GitHub also set `require_extra_approval_for_unattributed_changes: true` (not chosen by us; watch whether it blocks a self-merged PR). From now on, changes reach main by a PR opened with `gh api repos/.../pulls`.
6. Never change an approved picture without asking: **A** (keep; later one "approved" folder plus a guard, on the owner's yes).
7. Never sneak around a safety check: **A** (seventh rule; later a lock on the guard files). Anthropic line checked on the page: it is in a sample prompt. **R2 done; R3 is next.**

Facts corrected in the second chat (README, "Fact check of R2", corrections 1 to 3): the rule 1 shell-delete hole; the deny rules match exact spellings and the cloud connector names differ; .githooks/pre-push runs only on the owner's PC (Windows path) and does not block a push to main.

## Then, one at a time, in this order
1. R3: which skills may switch on by themselves: **C** (answered 10 Dec). D6: **C**; D5 follows (B, /speckit-tasks not used). D7: **C**, plus a rule-book item: the spec's Plan line becomes pstack architect (top) + Matt's implementation decisions (middle) + our checks (below). D8: **C**. D9: **C**. D10: **pstack version** (owner overrode pick A; loosens rule 1 for inside-wiring tests: removed-tests list + reason + retro). Next: D11 /implement-spec. (ask-matt lives on claude/handoff-split-s05-s12-fquvve; read it when the owner asks what Matt does.)
2. The rest of the README "Still open" table: D5 to D7 (Spec Kit), D8 reviewers, D9 seams, D10 old tests, D11 /implement-spec, D12 /prototype, D15 artifacts, D16 design system, D18 30K-token gate, D19 what needs the owner, D20 /to-spec and /triage, D21 /chief-of-staff, D23 thermo agents, Part 3 (name `verify`, add /explain).
3. Small yeses: the hook so builders can't edit Opus's tests (D4); the three extra push-guard blocks (D22).
4. Raise once, never re-argue (the owner's answer stands): D14, where research prefers one decision home but the owner chose a lessons wiki; D17, where CI could run the full set free on a public repo but the owner chose "once at the end".
5. Ask the owner to type `/model` and say whether Fable shows "Requires usage credits".
6. The merge gaps, each as its own yes/no: bring the clash answers and pstack onto the skills branch; apply step 2b (the 26 Nov rule changes on `docs/rules-2b`, never applied); create `test-writer.md` and `part-manager.md`; run Matt's setup (it creates GitHub labels); add a Spec Kit section; check the code branches fix/flaky-g1, slice/g1-c25 and g1-c25b against main.
7. When everything is answered, write the one rule book. That is a rule change: phase end, owner's OK. Then rewrite this handoff in place.

## Must not change without the owner's yes
CLAUDE.md, rules/, METHOD-v2, V3 and its frozen copy, `.claude/settings.json`, main. The research's settings ideas (skillOverrides, deny rules) are proposals only.
