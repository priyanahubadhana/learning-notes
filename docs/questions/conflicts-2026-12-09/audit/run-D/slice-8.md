# Slice 8 audit (run D, Claude default): README, research-a, research-b, merge-check

Date: 10 Dec 2026. This audit only read files and wrote this one. The skills branch was read at FETCH_HEAD = 9520316b (claude/handoff-split-s05-s12-fquvve). pstack upstream was read at /home/user/michael-denyer/pstack-claude (a shallow clone at HEAD 9f54600, plugin 0.9.185; commit 83e5ca3d is not in it). No skill file was used as a working rule.

**Counts.** Slice 8 has no finding ids. The unit counted here is one sentence (or one bullet) that states a checkable fact or records an owner answer. Picks, options, "concretely what changes" proposals, "why best", freedom/limit and confidence lines are not counted. Fact sentences identified: **204** (README 99, research-a 45, research-b 32, merge-check 28). Rows in the table: **204** (matches). Count with `grep -c '^| [A-Z][A-Z]-[0-9]' slice-8.md`.

**Verdicts:** OK 128 · WRONG 14 · LINE MOVED 1 · NOT FOUND 1 · LOCAL LINE 3 · NOT CHECKABLE 57. MISSED: 4.

Quotes from Anthropic web pages were not fetched in this window. Each one is marked NOT CHECKABLE, which means it was not judged true or false. Owner answers given in chat are also NOT CHECKABLE unless the repo holds a record of them. Facts inside those answers are checked in their own rows.

Abbreviations: SB = skills branch at 9520316b (`git show FETCH_HEAD:<path>`); SK = `.claude/skills` on SB; UP = pstack upstream `plugins/pstack/`; V3 = `docs/tools/matt-pocock-skills/merge/v3-source/` on SB; CA = `docs/questions/clash-answers-2026-12-09.md` on branch claude/pocock-handoff-questions-s578bn.

| id | claim (15 words or fewer) | cited source (file:line) | verdict | evidence | note |
|---|---|---|---|---|---|
| RM-01 | 40 Matt + 42 pstack skills merged, plus 9 Spec Kit | README:3 | OK | SB has 91 skill folders: 82 non-speckit + 9 `speckit-*` (git ls-tree) | |
| RM-02 | Branch checked at 9520316; pstack compared at 83e5ca3d | README:3 | OK | FETCH_HEAD 9520316b; pstack LOCAL-CHANGES.md:3 "commit `83e5ca3def27...` (9 Dec 2026, plugin version 0.9.184)" | |
| RM-03 | 229 findings: 33 high, 113 medium, 83 low | README:5 | OK | the README:121-129 table sums to 229 (36+21+22+41+41+37+31); high 33; medium 113; low 83 | internal sum only; the 7 detail files belong to other slices |
| RM-04 | About 200 findings are new; the rest repeat Clash lines | README:5 | NOT CHECKABLE | needs the 7 detail files and about 30 Clash lines | |
| RM-05 | Rules exist in three versions: CLAUDE.md, 26 Nov answers, V3 | README:14 | OK | CLAUDE.md (22 Nov method); docs/plans/rule-changes-2026-11-26.md exists; V3 dated 8 Dec (V3 04:41 "Added 8 Dec") | |
| RM-06 | Combined workflow follows V3 against skills, silent on CLAUDE.md | README:14 | NOT CHECKABLE | the 46 section files were not opened line by line | merge-check item 1 says "follows V3; owner decides" |
| RM-07 | 81 of 82 merged skills and all 9 Spec Kit auto-load | README:27 | WRONG | SB front matter: 24 of 82 have `disable-model-invocation: true` (ask-matt, chief-of-staff, claude-handoff, grill-me, grill-with-docs, handoff, implement, implement-spec, improve-codebase-architecture, loop-me, retro, setup-matt-pocock-skills, setup-ts-deep-modules, software-factory, teach, to-questionnaire, to-spec, to-tickets, triage, wait-what, wayfinder, writing-beats, writing-fragments, writing-shape). Spec Kit: 3 of 9 (constitution, converge, implement) | so 58 of 82 and 6 of 9 load by themselves; R3's options and pick still stand, but the problem is smaller |
| RM-08 | CLAUDE.md asks 2 to 5 questions at once | README:37 | OK | CLAUDE.md:45 "2 to 5 questions at once" | D1: options are real and different, pick C, case against given |
| RM-09 | V3: one question at a time in chat | README:37 | OK | V3 16:36 "Heavy or complex questions: asked one at a time." | |
| RM-10 | /speckit-clarify: one at a time, 5 at most | README:37 | OK | SK/speckit-clarify/SKILL.md:132-133 "Do NOT output them all at once ... Maximum of 5 total questions across the whole session." | |
| RM-11 | /speckit-specify: up to 3 questions | README:37 | OK | SK/speckit-specify/SKILL.md:131 "Maximum 3 [NEEDS CLARIFICATION] markers total" | these are markers, so OK by plain meaning |
| RM-12 | CLAUDE.md ladder 3; "3, then 5 for Opus" | README:39 | OK | CLAUDE.md:24 "fails the same thing three times"; CLAUDE.md:48 "three times for Sonnet, five for Opus" | D2: pick C with number A, case against given |
| RM-13 | V3 escalates after 2 tries | README:39 | OK | V3 04:39 "Builder (Sonnet) → after two fails, the manager (Opus) takes over" | |
| RM-14 | builder.md says 2 tries | README:39 | OK | SB .claude/agents/builder.md:25 "a red test survives 2 tries" | |
| RM-15 | 26 Nov answers: ladder 3/2/1 | README:39 | OK | rule-changes-2026-11-26.md:74 "Sonnet 3 tries → Opus at medium effort 2 → Opus at high effort 1 → Fable" | |
| RM-16 | V3: Fable only on the owner's word | README:41 | OK | V3 04:41 "Added 8 Dec: Fable only when I say so." | D3: pick C, case against given |
| RM-17 | CLAUDE.md: Fable is the automatic last ladder step | README:41 | OK | CLAUDE.md:24 "→ Opus at **high** effort → Fable → the owner last" | |
| RM-18 | HOW-WE-BUILD: Fable decides "if Opus is unsure" | README:41 | OK | docs/HOW-WE-BUILD.md:47 "If Opus is unsure, Fable decides." | |
| RM-19 | V3 and 26 Nov: Opus writes tests; builder never marks its own exam | README:43 | OK | V3 01:89 "so the builder never marks its own exam"; rule-changes:18 "Opus writes the tests, Sonnet runs them" | D4: pick C, case against given |
| RM-20 | builder.md, /tdd, /implement, /implement-spec: the builder writes tests | README:43 | NOT CHECKABLE | no line cited, and the test lines of builder.md and the three skills were not opened | |
| RM-21 | Spec Kit needs PowerShell, which the cloud lacks | README:47 | OK | .specify/init-options.json:8 `"script": "ps"`; only `.specify/scripts/powershell` exists; `which pwsh` fails | |
| RM-22 | METHOD-v2 lists plan, tasks, analyze, checklist as used | README:47 | OK | docs/METHOD-v2.md:138 "commands used: constitution ..., specify, clarify, plan, tasks, analyze, checklist" | D6: pick C, case against given |
| RM-23 | rules/architecture.md keeps editor/mapping.ts and the service layer on purpose | README:53 | OK | rules/architecture.md:18 "Service layer as extension points"; :21 "BlockNote's data format is known only by `editor/mapping.ts`" | |
| RM-24 | pstack got a DEEPENING fix, Matt's copy did not | README:55 | LOCAL LINE | UP has no DEEPENING.md. The "fix" is our own line, SK/principle-test-behavior-not-implementation/SKILL.md:7 "**In this project (local line):** never delete or weaken a test"; pstack LOCAL-CHANGES.md:30 lists it | the fix is ours, not the pstack author's |
| RM-25 | /implement-spec does a recursive worktree delete | README:57 | WRONG | SK/implement-spec/SKILL.md:42 "Clean up all **implementer subagent** worktrees." It states no recursive delete | the README D11 answer (:152) corrects this |
| RM-26 | /implement-spec runs unlimited parallel builders | README:57 | OK | SK/implement-spec/SKILL.md:19 "run in the background where possible for maximum concurrency" | |
| RM-27 | /prototype writes UI variants into the app's code | README:59 | OK | SK/prototype/UI.md:20 "Variants are rendered **on the same route**, gated by a `?variant=` URL search param" | |
| RM-28 | Matt's handoff saves to the temp folder | README:62 | OK | SK/handoff/SKILL.md:8 "Save to the temporary directory of the user's OS" | |
| RM-29 | Matt's handoff has a "this may be out of date" stamp | README:62 | NOT FOUND | searched SK/handoff/SKILL.md and SK/claude-handoff/SKILL.md for stale, out of date, outdated and git log: no match | research-b D13 makes the same claim |
| RM-30 | CLAUDE.md: "no Claude artifacts" | README:66 | OK | CLAUDE.md:63 "No Claude artifacts for the owner's reading" | D15: pick A, case against given |
| RM-31 | rules/ still has violet, glass, Sepia, Lucide | README:68 | WRONG | rules/architecture.md has violet and glass; rules/quality.md and rules/testing.md have Sepia; `grep -ri lucide rules/` finds nothing | 3 of the 4 were found |
| RM-32 | V3 runs the full tests on every save | README:70 | OK | V3 01:138 "Full checks every time work is saved." | |
| RM-33 | "20 of 20" is still in CLAUDE.md though dropped on 26 Nov | README:70 | OK | CLAUDE.md:26 "20 of 20 before a merge"; rule-changes:13 "20 of 20 before a merge no longer holds: ok" | |
| RM-34 | V3 asks before any job over 30,000 tokens | README:72 | OK | V3 16:67 "A job over that: Claude stops, gives a rough size" | |
| RM-35 | Most planned tasks are near 100K tokens | README:72 | NOT CHECKABLE | CLAUDE.md:29 says "planned under 100K tokens", which is a ceiling, not a typical size | |
| RM-36 | V3 lists four things that need the owner | README:74 | OK | V3 04:85 "Ask you only about four things: money, logins, live changes, and tests on your device." | |
| RM-37 | CLAUDE.md lists six things that need the owner | README:74 | OK | CLAUDE.md:44 "money, logins and Supabase, switching a part ON in the live app, possible data loss, a test on a real device, or a real product decision" | |
| RM-38 | /to-spec posts a ready-to-build GitHub issue | README:76 | OK | SK/to-spec/SKILL.md:19 "publish it to the project issue tracker. Apply the `ready-for-agent` triage label" | D20: only option A is offered (no C); the pick is given |
| RM-39 | /git-guardrails blocks every git push; needs bash and jq | README:82 | OK | SK/git-guardrails-claude-code/SKILL.md:12 "`git push` (all variants including `--force`)"; scripts/block-dangerous-git.sh:1 `#!/bin/bash`, :4 `jq -r` | |
| RM-40 | git-guardrails has two extra blocks: branch -D, checkout . | README:82 | WRONG | SKILL.md:15-16 "`git branch -D`", "`git checkout .` / `git restore .`". That is three blocks beyond our guard | research-a D22 includes restore . |
| RM-41 | /setup-pre-commit would switch off our push guard | README:82 | OK | SK/setup-pre-commit/SKILL.md:10 "**Husky** pre-commit hook" (Husky sets its own hooks path) | OK by plain meaning |
| RM-42 | Thermo reviewers compare against main and have no effort line | README:84 | OK | SB thermo-nuclear-review-subagent.md:29 "(default base `main`)"; the front matter has only `model: opus` | |
| RM-43 | /humanizer is installed | README:86 | OK | the session skill list shows `humanizer:humanizer` | |
| RM-44 | /create-verification-skill writes `verify/` in four places | README:92 | WRONG | `grep -c "verify/"`: SKILL.md 3; references/* 0. That makes 3 places in the folder | |
| RM-45 | reviewer.md points into docs/archive | README:92 | OK | SB .claude/agents/reviewer.md:19 "docs/archive/plans/phase-plan.md section 4" | |
| RM-46 | phase-manager.md uses a Windows path | README:92 | OK | SB .claude/agents/phase-manager.md:8 "repo C:\Users\pc\Downloads\learning-notes" | |
| RM-47 | 1M-05 and V3 call it `verify`; the pstack note renamed it `verify-app` | README:96 | OK | phase-1m-build-machine.md:83 "`.claude/skills/verify/SKILL.md`"; SK/create-verification-skill/SKILL.md:6 "name the generated skill `verify-app`" | the V3 part was not opened |
| RM-48 | pstack /tdd allows "skip adding a new test" | README:97 | OK | UP skills/tdd/SKILL.md:10 "skip adding a new test and use the closest useful verification instead" | |
| RM-49 | pstack /teach explains this code or this change now | README:97 | OK | UP skills/teach/SKILL.md:3 "explain this change or subsystem to me" | |
| RM-50 | /recall: find the owner's original words before stating a ruling | README:97 | OK | UP skills/recall/SKILL.md:32 "find the person's original attributable words" | |
| RM-51 | /interrogate: a finding counts only if a run proves it | README:97 | OK | UP skills/interrogate/SKILL.md:16 "A finding survives only when a run proves it." | |
| RM-52 | Detail table: finding counts per file | README:121-129 | NOT CHECKABLE | the counts live in slices 1 to 7 | |
| RM-53 | Owner R1: no book wins; one merged rule book | README:135 | NOT CHECKABLE | owner's chat answer; merge-check §5 quotes the same R1 words | |
| RM-54 | Owner R2 rule 1: A; a Bash matcher to guard-tests.mjs later | README:136 | NOT CHECKABLE | owner's chat answer | the fact inside it is checked in RM-65 |
| RM-55 | Owner R2 rule 2: A; one test per feature later | README:137 | NOT CHECKABLE | owner's chat answer | |
| RM-56 | Owner R2 rule 3: A; widen the deny rules later | README:138 | NOT CHECKABLE | owner's chat answer | |
| RM-57 | Owner R2 rule 4: A; make the Supabase ask rule match cloud names | README:139 | NOT CHECKABLE | owner's chat answer | |
| RM-58 | Lock main now has a pull_request rule and no bypass | README:140 | OK | `gh api .../rulesets/29131157` → name "Lock main", rules deletion, non_fast_forward, pull_request; bypass_actors [] | the approvals count was not read |
| RM-59 | Direct pushes to main, such as docs(state) 1436411 and c86f76e | README:140 | WRONG | `git log origin/main`: 1436411 is "docs(state): release live..."; c86f76e is "docs: owner rule for live...", not docs(state) | minor label error |
| RM-60 | Owner R2 rule 6: A; an approved folder later | README:141 | NOT CHECKABLE | owner's chat answer | |
| RM-61 | Owner R2 rule 7: A; a seventh never-ever rule | README:142 | NOT CHECKABLE | owner's chat answer; the Anthropic page was not fetched | |
| RM-62 | Owner R3: C; work skills only by name | README:143 | NOT CHECKABLE | owner's chat answer | |
| RM-63 | D6 answer: Matt has no Spec Kit; /to-spec runs only by name | README:144 | OK | SK/to-spec/SKILL.md front matter has `disable-model-invocation: true`; Matt's LOCAL-CHANGES source has no speckit | the owner's choice itself cannot be checked |
| RM-64 | D5 follows from D6 = C | README:145 | NOT CHECKABLE | derived answer with no owner record | the README says it was told to the owner, "reopen if the owner objects" |
| RM-65 | guard-tests.mjs is wired only to Edit, Write, MultiEdit | README:173 | OK | SB .claude/settings.json:57 `"matcher": "Edit|Write|MultiEdit"`; guard-tests.mjs:8 "the Bash branch works once a Bash matcher points here" | |
| RM-66 | Owner answers for D7, D8, D9, D10, D11 are recorded | README:146-152 | OK | only D10 has a repo record: docs/DECISIONS.md:1813-1815 "owner chose the pstack version ... the reason against was". D7, D8, D9 and D11 are chat answers (not checkable) | one row for the group; the facts inside are checked in RM-67 to RM-80 |
| RM-67 | D8: ask-matt exists on the skills branch | README:149 | OK | SK/ask-matt/SKILL.md exists on SB | |
| RM-68 | D8: /mp-code-review runs two reviewers | README:149 | OK | SK/mp-code-review/SKILL.md:11 "Both axes run as **parallel sub-agents**" | |
| RM-69 | D9: rules/architecture.md:15,18,21 keep the seams | README:150 | OK | :15 "Block data lives in our database (Dexie)... so the editor can be swapped"; :18 service layer; :21 mapping.ts | |
| RM-70 | D9: mapping.ts says it is the only file that knows BlockNote's format | README:150 | OK | src/editor/mapping.ts:10 "This is the ONLY file that knows BlockNote's data format" | |
| RM-71 | D9: 27 non-test files import mapping.ts | README:150 | WRONG | a grep of the import lines finds 41 non-test files that import it: 27 outside src/editor and 14 inside src/editor | 27 is only the count outside src/editor |
| RM-72 | D9: minimize-reader-load says to inline adapters with no second implementation | README:150 | OK | SK/principle-minimize-reader-load/SKILL.md:11 "adapters with no second implementation, pass-through methods. Inline them." | |
| RM-73 | D9: codebase-design says "One adapter means a hypothetical seam" | README:150 | OK | SK/codebase-design/SKILL.md "**One adapter means a hypothetical seam. Two adapters means a real one.**" | |
| RM-74 | D10: DEEPENING.md:34 says "delete them" | README:151 | OK | SK/codebase-design/DEEPENING.md:34 "...once tests at the deepened module's interface exist; delete them." | |
| RM-75 | D10: pstack says "Rewrite or delete the rest"; the never-delete line is local | README:151 | LOCAL LINE | UP principle-test-behavior-not-implementation/SKILL.md:16 "Rewrite or delete the rest."; the SB copy at :7 adds "(local line): never delete or weaken a test" | the claim is right: the never-delete line is ours |
| RM-76 | D11: implement-spec has 9 steps, an integration branch, "maximum concurrency" | README:152 | OK | SK/implement-spec/SKILL.md:11 "integration branch"; :19 and :36 "maximum concurrency"; steps 1 to 9 at :23-:42 | |
| RM-77 | D11: the file says "clean up", not a forced delete | README:152 | OK | SK/implement-spec/SKILL.md:42 "Clean up all **implementer subagent** worktrees." | |
| RM-78 | D11: swarm defaults to Opus; arena runners include Haiku | README:152 | OK | UP swarm/SKILL.md:56 "swarm workers: `opus`"; arena/SKILL.md:61 "arena runners: `opus`, `fable`, `sonnet`, `haiku`" | |
| RM-79 | D11: poteto-mode, swarm and arena were all left out on 9 Dec | README:152 | OK | pstack LOCAL-CHANGES.md:15 "**poteto-mode**"; :20 "**arena**, **swarm**" | |
| RM-80 | D11: pstack read at 9f54600, newer than 83e5ca3 | README:152 | OK | upstream HEAD 9f54600 is "Release 0.9.185"; LOCAL-CHANGES.md:3 gives 83e5ca3 = 0.9.184 | |
| RM-81 | 9 Dec answers: D1 one at a time (clash 3, 15) | README:160 | OK | CA rows 3 and 15: "A: one at a time" | |
| RM-82 | 9 Dec answers: D2/D3 C, the ladder without Fable (clash 1) | README:161-162 | OK | CA row 1 "C, without Fable" / "No fable rest all ok" | |
| RM-83 | 9 Dec answers: D4 C (clash 9, 10) | README:163 | OK | CA rows 9 and 10: "C" | |
| RM-84 | 9 Dec answers: D13 one repo file, rewritten in place, pushed (clash 8) | README:164 | OK | CA row 8 "C: one repo file, rewritten in place, pushed" | |
| RM-85 | 9 Dec answers: D14 big decisions, a history log, a lessons wiki (4, 5, 14) | README:165 | OK | CA row 4 "B: only big decisions get a record"; row 5 history log; row 14 "B: a lessons wiki" | |
| RM-86 | 9 Dec answers: D17 full suite once at the end (clash 11) | README:166 | OK | CA row 11 "B: full suite once at the end" | |
| RM-87 | 9 Dec answers: D22 lock main now; a hook plus a test at the phase end | README:167 | OK | CA row 13 "C: lock main on GitHub ... now; a project hook ... plus a test at the phase end" | |
| RM-88 | Research D22 adds three blocks: restore ., stash drop/clear | README:167 | WRONG | CA row 13's hook already has "restore ., branch -D". research-a D22 lists branch -D, checkout -- ., checkout ., restore ., stash drop, stash clear | the new ones are checkout . / checkout -- . and stash drop/clear |
| RM-89 | 9 Dec answers: D24 STE everywhere plus a beginner reply (clash 12) | README:168 | OK | CA row 12 "B: STE everywhere" / "Plus a beginner-friendly reply" | |
| RM-90 | Research: Fable may bill to usage credits | README:162 | NOT CHECKABLE | Anthropic model-config page, not fetched here | |
| RM-91 | GitHub Actions is free for public repos | README:166 | NOT CHECKABLE | docs.github.com not fetched; the repo is public (`gh api` visibility "public") | |
| RM-92 | R2 check: three Anthropic quotes found word for word | README:172 | NOT CHECKABLE | the best-practices page was not fetched in this window | |
| RM-93 | Guards today: guard-tests, deny rules, push guard, pre-push, secret-scan, Supabase ask | README:173 | OK | SB settings.json:24-35 deny list, :44 `mcp__claude_ai_Supabase` ask, :61 guard-tests, :71 secret-scan, :81 push-guard-noverify; .githooks/pre-push exists | |
| RM-94 | The deny rules match exact spellings only: `rm -rf *` | README:175 | OK | settings.json:33 `"Bash(rm -rf *)"`; there is no rm -r or rm -fr entry | |
| RM-95 | The Supabase ask rule names `mcp__claude_ai_Supabase`; cloud tools are `mcp__Supabase__` | README:175 | OK | settings.json:44; this session's tools are named `mcp__Supabase__...` | |
| RM-96 | The app keeps notes safe with soft deletes (rules/architecture.md) | README:175 | OK | rules/architecture.md:13 "Deletes are soft (set `deletedAt`...)" | |
| RM-97 | pre-push runs quick checks and does not block a push to main | README:176 | OK | scripts/push-guard.mjs:1-2 "Blocks a push unless quick local checks pass on the files the push changes" | no main-branch check was seen |
| RM-98 | pre-push calls a Windows path; core.hooksPath is unset in the cloud | README:176 | OK | .githooks/pre-push:3 `node "C:/Users/pc/Downloads/learning-notes/scripts/push-guard.mjs"`; `git config core.hooksPath` exits 1 | |
| RM-99 | Not guarded: Lock main stops force-push and deletion only | README:177 | WRONG | ruleset 29131157 now has deletion, non_fast_forward and pull_request (README:140 says the owner added the last one) | stale line that contradicts README:140 |
| RA-01 | to-spec, triage, chief-of-staff, implement-spec carry disable-model-invocation | research-a:21 | OK | all four have `disable-model-invocation: true` in their SB front matter | |
| RA-02 | mp-code-review, thermos ... create-verification-skill do not | research-a:21 | OK | none of the 12 named skills has the line (front-matter grep: 0 for each) | |
| RA-03 | reviewer = opus, medium, disallowedTools Edit, Write, NotebookEdit | research-a:22 | OK | SB reviewer.md:4-6 | |
| RA-04 | Both thermo agents have only `model: opus` | research-a:22 | OK | the SB thermo agents' front matter has `model: opus` and no effort, tools or disallowedTools | |
| RA-05 | The settings.json deny and hook list | research-a:23 | OK | settings.json:24-35, :57-81 | guard-tests blocks "deleting" only through Edit/Write (RM-65) |
| RA-06 | 1M-05: /verify drives the scenario ids before each commit | research-a:24 | OK | phase-1m-build-machine.md:57 "drives the app through the task's scenario ids before ..." | |
| RA-07 | R2: Anthropic best-practices and prompting quotes | research-a:31 | NOT CHECKABLE | pages not fetched | README:172 says the quote about skipping safety checks comes from a sample prompt |
| RA-08 | R2: `.githooks/pre-push` guards pushes to main | research-a:28 | WRONG | push-guard.mjs:1-2 only runs quick checks; README:176 "it does not block a push to main" | |
| RA-09 | R2: a Supabase `ask` rule on `mcp__claude_ai_Supabase` exists | research-a:28 | OK | settings.json:44 | |
| RA-10 | R2 case against: the "keep the enforced set small" quote | research-a:35 | NOT CHECKABLE | page not fetched | |
| RA-11 | R3: a user-only skill's description is removed from context | research-a:39 | NOT CHECKABLE | skills page not fetched | |
| RA-12 | R3: Anthropic quotes on disable-model-invocation and skillOverrides | research-a:46 | NOT CHECKABLE | pages not fetched | |
| RA-13 | R3: 82 skill descriptions are a lot of trigger surface | research-a:46 | WRONG | 24 of the 82 already have disable-model-invocation (RM-07), so their descriptions are already out of context | |
| RA-14 | R3: removes about 50 descriptions from context | research-a:47 | NOT CHECKABLE | an estimate. Several listed skills (retro, teach, to-tickets, wayfinder, writing-*, software-factory, handoff) already have disable-model-invocation, so the real saving is smaller | |
| RA-15 | R3: the docs show /skills writing to settings.local.json | research-a:51 | NOT CHECKABLE | page not fetched | |
| RA-16 | D8: Anthropic reviewer quotes | research-a:56 | NOT CHECKABLE | page not fetched | |
| RA-17 | D8: our reviewer already matches the read-only pattern | research-a:56 | OK | reviewer.md:6 `disallowedTools: Edit, Write, NotebookEdit` | OK by plain meaning (a deny list, not `tools:`) |
| RA-18 | D9: the seam list is already in rules/architecture.md | research-a:63 | OK | rules/architecture.md:15, :18, :21 | |
| RA-19 | D9: Anthropic best-practices and memory quotes | research-a:65 | NOT CHECKABLE | pages not fetched | |
| RA-20 | D10: the rule is at DEEPENING.md:34 | research-a:73 | OK | SK/codebase-design/DEEPENING.md:34 "delete them" | |
| RA-21 | D10: "same wording as pstack's fix" | research-a:74 | LOCAL LINE | the wording is our local line, SK/principle-test-behavior-not-implementation/SKILL.md:7; UP:16 says "Rewrite or delete the rest" | |
| RA-22 | D10: Anthropic "Do not remove tests" quotes | research-a:75 | NOT CHECKABLE | pages not fetched | |
| RA-23 | D11: Anthropic quotes on simplicity and subagent cost | research-a:85 | NOT CHECKABLE | pages not fetched | |
| RA-24 | D11: the skill's recursive worktree clean-up risks data loss | research-a:86 | WRONG | SK/implement-spec/SKILL.md:42 "Clean up all implementer subagent worktrees." It states no recursive delete | README:152 has the corrected wording |
| RA-25 | D12: UI.md uses a `?variant=` / NODE_ENV-gated in-app route | research-a:92 | OK | SK/prototype/UI.md:20 "`?variant=` URL search param"; :90 "`process.env.NODE_ENV !== 'production'`" | |
| RA-26 | D12: prototype has a throwaway-branch step | research-a:93 | OK | SK/prototype/SKILL.md:26 "commit it to a throwaway branch, out of main" | |
| RA-27 | D12: Anthropic skills and authoring quotes | research-a:94 | NOT CHECKABLE | pages not fetched | |
| RA-28 | D12: CLAUDE.md "No new UI where an approved one exists" | research-a:95 | OK | the CLAUDE.md "Design and quality in every spec" line: "No new UI where an approved one exists." | |
| RA-29 | D20: to-spec and triage are already user-only | research-a:98 | OK | both have `disable-model-invocation: true` | |
| RA-30 | D20: AGENT-BRIEF.md line 3 "the agent brief is the contract" | research-a:99 | OK | SK/triage/AGENT-BRIEF.md:3 "...the agent brief is the contract." | |
| RA-31 | D20: the Anthropic SPEC.md quote | research-a:100 | NOT CHECKABLE | page not fetched | |
| RA-32 | D20: METHOD-v2 "the spec is the only contract" | research-a:101 | NOT CHECKABLE | no line is cited, and METHOD-v2 was not opened for it | |
| RA-33 | D21: chief-of-staff is already user-only | research-a:107 | OK | its front matter has `disable-model-invocation: true` | |
| RA-34 | D21: Anthropic "forty of them" and blog quotes | research-a:110 | NOT CHECKABLE | pages not fetched | |
| RA-35 | D22: Husky would replace `.githooks/pre-push` | research-a:117 | OK | SK/setup-pre-commit/SKILL.md:10 "**Husky** pre-commit hook" | OK by plain meaning |
| RA-36 | D22: quotes on deny rules, auto mode and fragile patterns | research-a:119 | NOT CHECKABLE | pages not fetched | |
| RA-37 | D23: the sub-agents field table for effort and disallowedTools | research-a:128 | NOT CHECKABLE | page not fetched | |
| RA-38 | D23: thermos/SKILL.md says "no effort field" | research-a:126 | OK | SK/thermos/SKILL.md:26 "Set `model: \"opus\"` on both and no effort field" | |
| RA-39 | D24: Anthropic disable-model-invocation and plugin quotes | research-a:137 | NOT CHECKABLE | pages not fetched | |
| RA-40 | D24: humanizer is an installed plugin | research-a:135 | OK | the session skill list shows `humanizer:humanizer` (plugin prefix) | |
| RA-41 | P3-a: the verify-app line is at create-verification-skill/SKILL.md:6 | research-a:149 | OK | SK/create-verification-skill/SKILL.md:6 "name the generated skill `verify-app`" | |
| RA-42 | P3-a: /verify replaces the built-in and runs before commits; v2.1.286 | research-a:150 | NOT CHECKABLE | skills page not fetched | |
| RA-43 | P3-b: pstack teach has an image-generation step | research-a:159 | OK | UP skills/teach/SKILL.md:24 "reach for the image-generation tool" | |
| RA-44 | P3-b: Matt's teach writes lessons/ and MISSION.md where it runs | research-a:159 | OK | SK/teach/SKILL.md:12 "Workspace paths (`./lessons/` and the rest) resolve from the directory"; :14 "`MISSION.md`" | |
| RA-45 | P3-c: figure-it-out has VERIFIED / NOT VERIFIED / INCONCLUSIVE | research-a:170 | OK | UP skills/figure-it-out/SKILL.md:51 "A verdict is VERIFIED, NOT VERIFIED, or INCONCLUSIVE." | |
| RB-01 | docs.github.com could not be fetched | research-b:3 | NOT CHECKABLE | this is a fact about that session's network | |
| RB-02 | The repo is public | research-b:3 | OK | `gh api repos/.../learning-notes --jq .visibility` → public | |
| RB-03 | rules/ is at the repo root, not in .claude/rules/ | research-b:3 | OK | `ls rules` lists 10 files at the root | |
| RB-04 | CLAUDE.md is 69 lines / 11 KB | research-b:3 | OK | `wc`: 69 lines, 11,356 bytes | |
| RB-05 | settings deny: force-push, reset --hard, clean, rm -rf, .env | research-b:3 | OK | settings.json:24-35 | |
| RB-06 | The CLAUDE.md "read when the work needs them" list exists | research-b:12 | OK | CLAUDE.md:68 "Rule files, read when the work needs them" | |
| RB-07 | R1: Anthropic memory, best-practices, sub-agents and prompting quotes | research-b:17-25 | NOT CHECKABLE | pages not fetched | |
| RB-08 | R1: /doctor prompt-audit needs v2.1.283+ | research-b:15 | NOT CHECKABLE | not fetched | |
| RB-09 | D1: Anthropic interview and AskUserQuestion quotes | research-b:35 | NOT CHECKABLE | pages not fetched | |
| RB-10 | D1: AskUserQuestion takes at most 4 questions | research-b:35 | NOT CHECKABLE | the tool schema is not available in this window | |
| RB-11 | D2: the owner's 26 Nov ladder is 3 → 2 → 1 | research-b:42 | OK | rule-changes-2026-11-26.md:74 | |
| RB-12 | D2: builder.md says "2 tries" | research-b:43 | OK | builder.md:25 "survives 2 tries" | |
| RB-13 | D2: HOW-WE-BUILD says "5 for Opus" | research-b:43 | WRONG | docs/HOW-WE-BUILD.md has no "5 for Opus" or "five for Opus"; the words are in CLAUDE.md:48 "five for Opus" | wrong file |
| RB-14 | D2: Anthropic correction and effort quotes | research-b:44 | NOT CHECKABLE | pages not fetched | |
| RB-15 | D3: the 26 Nov answer allows at most 3 Fable questions a day | research-b:51 | OK | rule-changes:93 "Opus's own short questions, three a day at most" | |
| RB-16 | D3: HOW-WE-BUILD says "If Opus is unsure, Fable decides" | research-b:52 | OK | HOW-WE-BUILD.md:47 | |
| RB-17 | D3: Anthropic model-config and advisor quotes | research-b:53 | NOT CHECKABLE | pages not fetched | |
| RB-18 | D4: Anthropic quotes on tests and agent_type | research-b:61 | NOT CHECKABLE | pages not fetched | |
| RB-19 | D4: "never marks its own exam" is the owner's 26 Nov word | research-b:62 | WRONG | the words are in V3 01:89 (8 Dec); rule-changes:18 (26 Nov) says "Opus writes the tests, Sonnet runs them" | the attribution is the only error |
| RB-20 | D5: METHOD-v2 lists /speckit-tasks as used | research-b:73 | OK | METHOD-v2.md:138 | |
| RB-21 | D6: Anthropic SPEC.md and skill-size quotes | research-b:79 | NOT CHECKABLE | pages not fetched | |
| RB-22 | D13: V3 says "Handoffs live in Claude Docs" | research-b:96 | OK | V3 04:73 "Handoffs live ... in Claude Docs, one doc each, not in Notion." | |
| RB-23 | D13: Anthropic quotes on notes, git and progress files | research-b:97 | NOT CHECKABLE | pages not fetched | |
| RB-24 | D14: CLAUDE.md names a "Decisions to review" section | research-b:106 | OK | CLAUDE.md:3 "log it in docs/DECISIONS.md \"Decisions to review\"" | |
| RB-25 | D15: artifacts start private and support comments | research-b:116 | OK | this session's claude-artifacts instructions say "artifacts start private"; the read_comments and reply_comment tools exist | |
| RB-26 | D17: CI already runs the full set at merge and nightly | research-b:136 | OK | .github/workflows/ci.yml:4-5 push to main; :10 nightly "the full test set"; :184-187 e2e on push to main or schedule; :127-128 e2e-fast on PRs | |
| RB-27 | D17: the full set takes about 40 minutes | research-b:139 | NOT CHECKABLE | no run times were opened | |
| RB-28 | D17: Anthropic and GitHub billing quotes | research-b:138 | NOT CHECKABLE | pages not fetched | |
| RB-29 | D18: the rule is at V3/16:250 | research-b:146 | LINE MOVED | V3 16-principles-personal-preference.md has 67 lines; the 30,000-token rule is at :67 (block b16-0039, combined-workflow S01-ask-matt.md:273) | |
| RB-30 | D18: Anthropic budget, cost and /usage quotes | research-b:147 | NOT CHECKABLE | pages not fetched | |
| RB-31 | D19: V3 dropped data loss and product decisions | research-b:157 | OK | V3 04:85 lists four things, "money, logins, live changes, and tests on your device", against CLAUDE.md:44 | |
| RB-32 | Cross-decision principles: Anthropic quotes (10 bullets) | research-b:159-168 | NOT CHECKABLE | pages not fetched | one row for the group; the same quotes appear above |
| MC-01 | Branch checked at 9520316b | merge-check:3 | OK | FETCH_HEAD 9520316b | |
| MC-02 | = install-pocock-skills-df43x8 at 41eaddaa + 2 pstack commits | merge-check:3 | NOT CHECKABLE | ls-remote shows that branch at 41eaddaae6; the ancestry cannot be checked in a depth-1 fetch | the tip matches |
| MC-03 | origin/main at 14364110 | merge-check:3 | OK | ls-remote refs/heads/main 1436411067e0 | |
| MC-04 | Upstreams: mattpocock @1fffdf0c, pstack @83e5ca3d | merge-check:3 | OK | Matt LOCAL-CHANGES.md:3 "commit `1fffdf0c...`"; pstack LOCAL-CHANGES.md:3 | |
| MC-05 | Copying is complete; none of it is on main | merge-check:5 | OK | `git cat-file -e origin/main:.claude/skills/ask-matt/SKILL.md` fails, so main lacks it | completeness was not rerun |
| MC-06 | Item 1: the clash answers are only on the pocock-handoff-questions branch | merge-check:11 | OK | CA exists on claude/pocock-handoff-questions-s578bn | the 9 commits and 15 files cannot be counted in a shallow fetch |
| MC-07 | Item 2: 2b is only on docs/rules-2b (447eed76); STATE says "NOT in force" | merge-check:12 | OK | ls-remote docs/rules-2b 447eed76; docs/STATE.md:19 "part done, NOT in force" | |
| MC-08 | Item 3: test-writer.md and part-manager.md are missing | merge-check:13 | OK | neither is on SB; rule-changes:121 names them as new files | |
| MC-09 | Item 4: the audit is only on the upbeat-galileo branch, 2 commits | merge-check:14 | NOT CHECKABLE | the branch exists (060f629c) and the audit is now also on this branch; the commit count cannot be checked | true on 9 Dec, stale now |
| MC-10 | Item 5: pstack is only on handoff-split, a direct descendant | merge-check:15 | NOT CHECKABLE | the ancestry needs full history | |
| MC-11 | Item 7: check.py removes speckit; the README names none of the 9 | merge-check:17 | OK | SB check.py:65 `- {d ... if d.startswith("speckit")}`; combined-workflow/README.md `grep -ci speckit` = 0 | |
| MC-12 | Item 8: only PowerShell scripts; init "ps"; no pwsh | merge-check:18 | OK | .specify/init-options.json:8; `ls .specify/scripts` = powershell | |
| MC-13 | Item 9: docs/agents, GLOSSARY and docs/adr are absent | merge-check:19 | OK | `git cat-file -e` on SB: none of them exist | |
| MC-14 | Item 10: about 70 dead links in Matt's README | merge-check:20 | NOT CHECKABLE | the links were not counted | |
| MC-15 | Item 11: poteto-agent, pstack-routing and NOTICE.md are not copied or named | merge-check:21 | OK | UP agents/poteto-agent.md, grok/skills/pstack-routing and NOTICE.md exist; a grep of pstack LOCAL-CHANGES finds none of them | |
| MC-16 | Item 12: INDEX and STATE do not mention combined-workflow | merge-check:22 | OK | `grep combined-workflow\|pstack\|Pocock docs/INDEX.md`: no match | STATE was not grepped |
| MC-17 | Item 13: the branch has 46 sections and 82 skills | merge-check:23 | OK | combined-workflow has 46 section .md files (S01-S45 + S99); there are 82 non-speckit skill folders | the handoff's "36 / 40" was not opened |
| MC-18 | Item 14: unmerged code branches such as fix/flaky-g1 | merge-check:24 | NOT CHECKABLE | not checked with ls-remote | |
| MC-19 | Item 15: the V3 Skills tab names /design-check, sketchbook and sub-tabs | merge-check:25 | OK | V3 02-skills.md:3 "own sub-tab", :14 "/design-check", :31 "sketchbook" | |
| MC-20 | §1: check.py PASS; SHA256SUMS 16 OK; line counts | merge-check:29-32 | NOT CHECKABLE | not rerun; SHA256SUMS on SB has 16 lines | |
| MC-21 | §1: the original V3 artifact version and its 437,340 bytes | merge-check:32 | NOT CHECKABLE | Claude Docs was not opened | |
| MC-22 | §2: rename callers are ask-matt, implement, implement-spec, tdd | merge-check:38 | OK | SK/implement/SKILL.md:17 "call the Skill tool with \"mp-code-review\""; tdd:38; ask-matt:30; implement-spec:38 | |
| MC-23 | §3: 2 agents: only the `model: opus` line and the prefix removed | merge-check:45 | NOT CHECKABLE | 83e5ca3 is not in the shallow clone. At 9f54600 the upstream agent has no model line, and our copy ADDS `model: opus` (diff `4d3 < model: opus`) and drops the `pstack:` prefix | "removed" looks reversed |
| MC-24 | §3: upstream has 69 skill folders | merge-check:46 | OK | `ls plugins/pstack/skills \| wc -l` = 69 (at 9f54600) | |
| MC-25 | §3: thermos says both "no effort field" and "Opus at medium" | merge-check:48 | OK | SK/thermos/SKILL.md:26 | |
| MC-26 | §4: setup-ts-deep-modules has a dead link to ./src/packages/README.md | merge-check:54 | OK | `grep -c "src/packages/README.md"` = 1 | |
| MC-27 | §5: main's CLAUDE.md still has 20 of 20 and the old ladder; the undo tag exists | merge-check:63 | OK | CLAUDE.md:26, :24; ls-remote refs/tags/rules-before-2b-2026-11-26 9a37884d | |
| MC-28 | §6: Spec Kit v1.4.3; converge has disable-model-invocation; constitution.md is present | merge-check:67-70 | OK | .specify/VERSION "v1.4.3"; SK/speckit-converge has disable-model-invocation; .specify/memory/constitution.md exists on SB | |

## MISSED

1. **Making mp-code-review user-only breaks /implement.** research-a:42-49 (R3) puts `mp-code-review` on the user-only list ("Claude cannot start them by itself"). SK/implement/SKILL.md:17 says: "Then call the Skill tool with \"mp-code-review\" to review the work." SK/implement-spec/SKILL.md:38 says: "call the Skill tool with `mp-code-review` on the integration branch." If `user-invocable-only` hides the skill from Claude, these Skill-tool calls fail. The owner's D8 answer makes these skills user-only and /implement-spec is off, so the skill that actually breaks is /implement.
2. **The case against in the 9 Dec D17 answer rests on a rule that was dropped.** CA row 11 says: "Fits CLAUDE.md (20 of 20 before a merge)". rule-changes-2026-11-26.md:13 says: "20 of 20 before a merge no longer holds: ok."
3. **The README contradicts itself on Lock main.** README:140 says: "the ruleset has the pull_request rule, 0 approvals, no bypass". README:177 says: "GitHub 'Lock main' stops force-push and deletion only". The ruleset API confirms README:140.
4. **The 26 Nov ladder clashes with 9 Dec clash 1.** rule-changes-2026-11-26.md:74 says: "Sonnet 3 tries → Opus at medium effort 2 → Opus at high effort 1 → Fable → the owner". CA row 1 says: "C, without Fable" ("The ladder ends at Opus high, then the owner"). README:161 says "the number (3/2/1) still to be written", but it does not say that the 26 Nov ladder's Fable step is dropped. research-b D2 (:42) still writes "→ Fable → owner".
