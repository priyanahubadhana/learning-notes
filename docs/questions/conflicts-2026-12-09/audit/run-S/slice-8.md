# Slice 8 audit (run S): README.md, research-a, research-b, merge-check

- Expected rows: **173**. Rows written: **173** (equal). Slice 8 has no finding ids, so "expected" is the number of fact or owner-answer sentences identified (see "Unit" below). Count per file: README 79 (R01-R79), merge-check 36 (M01-M36), research-b 29 (B01-B29), research-a 29 (A01-A29). Row count checked with `grep -c "^| [RMBA][0-9]"` on this file.
- Verdicts: **OK 105, WRONG 6, LINE MOVED 1, NOT FOUND 0, LOCAL LINE 0, NOT CHECKABLE 61.** MISSED: **3**.
- Unit: one row per sentence (or tightly bound sentence group, such as a decision's parenthesis of sources) that states a fact or an owner answer. Not rows: picks, options, "case against", "why best", "freedom", "confidence", and the researched-answer table rows that hold only a pick (README:152-168, except four that carry a fact). Each "Anthropic says" block is one row.
- Sources: skills, agents and V3 read with `git show FETCH_HEAD:<path>` after `git fetch --depth=1 origin claude/handoff-split-s05-s12-fquvve` (FETCH_HEAD = 9520316, 10 Dec). V3 = `docs/tools/matt-pocock-skills/merge/v3-source/NN-*.md` on FETCH_HEAD, cited as "V3 NN:line". `CLAUDE.md`, `rules/`, `.claude/settings.json` and `.claude/hooks/` are the same on HEAD and FETCH_HEAD (`git diff --stat` empty, except the two thermo agents that exist only on FETCH_HEAD). "up" = pstack upstream `/home/user/michael-denyer/pstack-claude/plugins/pstack/` at 9f54600. Live GitHub facts read with `gh api` and `git ls-remote` (read only).
- NOT CHECKABLE is used for: web pages (every Anthropic quote), the owner's own words, and repo files outside this slice's allowed list (docs/STATE.md, HOW-WE-BUILD, phase-1m, the 26 Nov file, combined-workflow, other branches, src/, .github/). These are not judged.
- Method (run S rules): every OK quote below was read in this window at its line (sed -n, grep -n). Counts were made by script, not by eye (R03, R07, M19-M21, M27). No line number was guessed; where a line was not opened, the row says so.

| id | claim (≤15 words) | cited source | verdict | evidence | note |
|---|---|---|---|---|---|
| R01 | Matt 40, pstack 42, Spec Kit 9 skills sit together | README:3 | OK | `git ls-tree FETCH_HEAD .claude/skills/` = 91 folders, 9 `speckit-*`; `docs/tools/pstack/SKILLS.txt` = 42 lines; 91-9-42 = 40 | Matt's 40 by subtraction; Matt upstream is not on disk. |
| R02 | Source branch at 9520316; pstack compared at 83e5ca3d | README:3 | OK | `git ls-remote`: `9520316b refs/heads/claude/handoff-split-s05-s12-fquvve`; pstack LOCAL-CHANGES.md:3 "commit `83e5ca3def…`" | The local pstack clone is 9f54600 (newer); 83e5ca3d is not in it. |
| R03 | 229 findings: 33 high, 113 medium, 83 low | README:5 | OK | `grep -c "^### "` over files 1-7 = 229; "Severity: high/medium/low" per file sums to 33/113/83 | Counted by script. |
| R04 | Seven readers; one skill-vs-skill, one own-rules; about 200 new | README:5 | NOT CHECKABLE | 7 detail files exist (README:100-106) | Process claim and "about 200 new" have no source. |
| R05 | Three rule versions: CLAUDE.md 22 Nov, 26 Nov answers, V3 8-9 Dec | README:14 | OK | CLAUDE.md:11 "(owner, 22 Nov 2026; method v2)"; `git ls-files docs/plans/rule-changes-2026-11-26.md` present; V3 04:41 "**Added 8 Dec:**", 16:35 "(added 9 Dec)" | Contents of the 26 Nov file not opened (outside allowed sources). |
| R06 | Combined workflow follows V3, never says V3 beats CLAUDE.md | README:14 | NOT CHECKABLE | docs/combined-workflow is outside this slice's allowed sources | |
| R07 | 81 of 82 skills and all 9 Spec Kit can auto-load | README:26 | WRONG | `disable-model-invocation: true` is in 24 of the 82 Matt+pstack skills (ask-matt, chief-of-staff, claude-handoff, grill-me, grill-with-docs, handoff, implement-spec, implement, improve-codebase-architecture, loop-me, retro, setup-matt-pocock-skills, setup-ts-deep-modules, software-factory, teach, to-questionnaire, to-spec, to-tickets, triage, wait-what, wayfinder, writing-beats, writing-fragments, writing-shape) and in 3 of 9 Spec Kit (constitution, converge, implement) | So 58 of 82 and 6 of 9 can auto-load. merge-check:70 and research-a:21 agree with the files, not with this number. Touches R3: the answer stands, the problem is smaller than stated. |
| R08 | D1: five rules on questions per round | README:38 | OK | CLAUDE.md:45 "2 to 5 questions at once"; V3 16:35 "in chat, ask one question at a time. In an artifact … ask several questions together"; grilling:8 "Work the tree in **rounds**. The **frontier** is every decision…"; speckit-clarify:144 "Present EXACTLY ONE question at a time.", :133 "Maximum of 5 total questions"; speckit-specify:231 "max 3 total" | Options real and different; pick; case against present. |
| R09 | D2: tries are 2 in V3, 3 in CLAUDE.md, "3 then 5", 2 in builder.md | README:40 | OK | V3 04:39 "after two fails, the manager (Opus) takes over"; CLAUDE.md:24 "Sonnet fails the same thing three times"; CLAUDE.md:48 "three times for Sonnet, five for Opus"; builder.md:25 "a red test survives 2 tries" | "3/2/1 in your 26 Nov answers" not checked (file outside sources). |
| R10 | D3: Fable only on owner's word in V3; automatic last step in CLAUDE.md | README:42 | OK | V3 04:31 "**Fable:** only when you ask for it", 04:41 "Fable only when I say so"; CLAUDE.md:24 "→ Opus at **high** effort → Fable → the owner last" | The HOW-WE-BUILD part is NOT CHECKABLE. See MISSED-1 (V3 04:39 also ends its ladder in Fable). |
| R11 | D4: builder writes tests; V3 says Opus, builder never marks own exam | README:44 | OK | builder.md:17 "Tests first: unit and e2e tests for each spec line"; implement:11 "Call the Skill tool with \"tdd\""; V3 01:89 "Opus writes the tests before the build. Sonnet builds and runs them, so the builder never marks its own exam." | |
| R12 | D5: /speckit-tasks says tests optional | README:46 | OK | speckit-tasks:147 "**Tests are OPTIONAL**: Only generate test tasks if explicitly requested" | Template not opened. |
| R13 | D6: analyze stops, plan writes files, PowerShell only, METHOD lists them used | README:48 | OK | speckit-analyze:80 "Abort with an error message if any required file is missing"; speckit-plan:70 "Generate data-model.md, contracts/, quickstart.md"; `ls .specify/scripts` = `powershell` only; METHOD-v2:138 "commands used: constitution …, specify, clarify, plan, tasks, analyze, checklist" | "the cloud has no pwsh" not re-run here (slice 6 B2 ran it). |
| R14 | D7: specify's quality loop would strip the technical layer | README:50 | OK | speckit-specify:160 "No implementation details (languages, frameworks, APIs)"; :181 "No implementation details leak into specification" | An inference from the checklist; the meaning holds. |
| R15 | D8: seven reviewers, plus /implement's own review | README:52 | OK | implement:17 "call the Skill tool with \"mp-code-review\" to review the work"; mp-code-review, thermos, both thermo skills and deslop have no `disable-model-invocation` (script over all SKILL.md) | Built-in /code-review and /simplify are in this session's skill list. |
| R16 | D9: four skills would delete one-caller adapters kept on purpose | README:54 | OK | principle-minimize-reader-load:11 "adapters with no second implementation … Inline them."; codebase-design:65 "One adapter means a hypothetical seam."; rules/architecture.md:15 "so the editor can be swapped", :18 "Service layer as extension points", :21 "known only by `editor/mapping.ts`" | |
| R17 | D10: Matt's DEEPENING deletes old tests; pstack got a fix | README:56 | OK | DEEPENING.md:34 "Old unit tests on shallow modules become waste … delete them."; principle-test-behavior-not-implementation:7 "**In this project (local line):** never delete or weaken a test" | The pstack "fix" is our own local line (pstack LOCAL-CHANGES.md:30); the claim does not say otherwise. |
| R18 | D11: /implement-spec does a recursive worktree delete | README:58 | WRONG | implement-spec:42 "9. Clean up all **implementer subagent** worktrees." There is no "recursive" or forced delete. :19 "for maximum concurrency" and :11 "integration branch" are OK | README:128 (the owner section) already corrects this; the Part 2 text was not updated. Touches D11. |
| R19 | D12: /prototype writes UI variants into app code, skips picture approval | README:60 | OK | prototype/UI.md:20 "Variants are rendered **on the same route**, gated by a `?variant=` URL search param"; prototype:26 "commit it to a throwaway branch" | The literal path `src/` is not in the skill; "into the app's code" holds in meaning. |
| R20 | D13: handoff homes: V3 Claude Docs, sessions.md branch file, Matt temp | README:62 | OK | V3 04:73 "Handoffs live in Claude Docs, one doc each, not in Notion"; rules/sessions.md:5 "writes the dossier"; handoff:8 "Save to the temporary directory of the user's OS"; handoff:10 "every claim was true then but may have moved on" | "this may be out of date" stamp is a paraphrase of handoff:10. |
| R21 | D14: five homes for decisions | README:64 | OK | CLAUDE.md:3 "docs/DECISIONS.md \"Decisions to review\""; `git ls-files docs/PENDING.md` present; ADR-FORMAT.md:3 "ADRs live in `docs/adr/`"; chief-of-staff:7 "remember what each one taught you in a wiki" | The Claude Docs home: V3 04:73. |
| R22 | D15: CLAUDE.md bans artifacts; V3 and planning.md want them | README:66 | OK | CLAUDE.md:63 "No Claude artifacts for the owner's reading"; V3 13:37 "Every page for me … is a private Claude Artifact"; rules/planning.md:4 "a clickable mock-up (e.g. a Claude artifact)" | |
| R23 | D16: rules/ has violet, glass, Sepia, Lucide; V3 replaced all four | README:68 | WRONG | rules/architecture.md:40 "Accent (violet)", :38 "Glass is for the frame only", rules/quality.md:24 "light, dark and sepia themes" are OK. But `grep -rni lucide rules/` = 0 lines, and V3 keeps Lucide: 09:34 "Icons \| Lucide, one meaning each", 09:132 "Lucide only, 1.75 stroke" | Three of four hold (V3 09:3 "No violet, no glass", 09:42 "Sepia is removed"). Touches D16; the scoping line still stands. |
| R24 | D17: V3 full checks every save; CLAUDE.md nightly; 20 of 20 still there | README:70 | OK | V3 01:138 "**Full checks every time work is saved.**"; CLAUDE.md:26 "ipad-webkit nightly and before each release; 20 of 20 before a merge." | "you dropped it on 26 Nov" not checked (file outside sources). |
| R25 | D18: V3 30,000-token gate; tasks planned near 100K | README:72 | OK | V3 16:67 "A job under about 30,000 tokens: Claude decides and does it. A job over that: Claude stops"; CLAUDE.md:29 "one fresh builder window planned under 100K tokens" | |
| R26 | D19: V3 lists four, CLAUDE.md six; V3 drops data loss, product decisions | README:74 | OK | V3 04:85 "**Ask you only about four things:** money, logins, live changes, and tests on your device."; CLAUDE.md:44 "money, logins and Supabase, switching a part ON …, possible data loss, a test on a real device, or a real product decision" | |
| R27 | D20: /to-spec posts a ready-for-agent issue; /triage brief is the spec | README:76 | OK | to-spec:19 "publish it to the project issue tracker. Apply the `ready-for-agent` triage label"; triage/AGENT-BRIEF.md:3 "It is the authoritative specification" | |
| R28 | D21: /chief-of-staff decides itself, then pursues | README:78 | OK | chief-of-staff:23 "decide yourself which candidates are worth pursuing, then pursue them." | |
| R29 | D22: git-guardrails blocks every push, needs bash and jq; two extra blocks | README:80 | OK | git-guardrails:12 "`git push` (all variants including `--force`)"; :15 "`git branch -D`"; :16 "`git checkout .` / `git restore .`"; scripts/block-dangerous-git.sh:4 "jq -r"; setup-pre-commit:10 "**Husky** pre-commit hook" | "it would switch off our push guard" is an inference (Husky installs its own hooks path); the skill file does not say it. |
| R30 | D23: thermo agents compare to main; no effort line | README:82 | OK | both thermo agents (:24 and :29) "(default base `main`)"; front matter has only `model: opus`, no `effort:` | |
| R31 | D24: unslop and technical-writing auto-reword; overlap installed humanizer | README:84 | OK | unslop:3 "Cut AI tells from any writing."; technical-writing:3 "when writing or reviewing docs, RFCs"; neither has `disable-model-invocation`; `humanizer` is in this session's skill list | |
| R32 | Part 3 holds 196 medium and low findings | README:88 | OK | 113 + 83 = 196 (R03 counts) | |
| R33 | Part 3 examples: reviewer.md links archive; phase-manager Windows path; verify/ | README:90 | OK | reviewer.md:19 "docs/archive/plans/phase-plan.md"; phase-manager.md:8 "repo C:\Users\pc\Downloads\learning-notes"; create-verification-skill:36 "`.claude/skills/verify/SKILL.md` … `name: verify`", :47 "`.claude/skills/verify/features/README.md`" against :6 "`verify-app`" | "four places" counts :36 twice plus :47 and :20; close enough. The /deslop, /how, /ketchup, /in-your-own-words items belong to slices 1-6. |
| R34 | "six local lines should be five"; S06 misquotes; S39 cites wrong rule | README:90 | NOT CHECKABLE | the combined-workflow notes are outside allowed sources | pstack LOCAL-CHANGES.md:30 lists 8 files with a local line (context only). |
| R35 | verify named in 1M-05 and V3; pstack note renamed it verify-app | README:93 | OK | V3 02:11 "\| /verify \| Builds and runs the app"; create-verification-skill:6 "**In this project (local line):** name the generated skill `verify-app`" | 1M-05 (phase-1m) not opened. The renaming note is our own local line, as the claim says. |
| R36 | pstack tdd allows skipping tests; teach explains; recall and interrogate lines | README:94 | OK | up tdd:10 "Do not force a test when it would be impractical…"; up recall:32 "find the person's original attributable words"; up interrogate:16 "A finding survives only when a run proves it." | |
| R37 | Table: 1-pstack-a 36 (0/16/20) | README:100 | OK | 36 headings; high 0, medium 16, low 20 | |
| R38 | Table: 2-pstack-principles-a 21 (1/11/9) | README:101 | OK | 21; 1/11/9 | |
| R39 | Table: 3-pstack-b 22 (2/10/10) | README:102 | OK | 22; 2/10/10 | |
| R40 | Table: 4-matt-a 41 (7/21/13) | README:103 | OK | 41; 7/21/13 | |
| R41 | Table: 5-matt-b-speckit 41 (5/23/13) | README:104 | OK | 41; 5/23/13 | |
| R42 | Table: 6-skill-vs-skill 37 (6/20/11) | README:105 | OK | 37; 6/20/11 | |
| R43 | Table: 7-our-own-rules 31 (12/12/7) | README:106 | OK | 31; 12/12/7 | |
| R44 | Owner R1: no book wins; one merged rule book | README:112 | NOT CHECKABLE | the owner's chat words; merge-check:63 quotes the same ("no book wins by default ... one single rule book") | Consistent across files. |
| R45 | Owner R2 rule 1: tests rule; the shell-delete hole | README:113 | OK | settings.json PreToolUse matcher `Edit\|Write\|MultiEdit` → guard-tests.mjs; guard-tests.mjs:8 "the Bash branch works once a Bash matcher points here" | The answer itself is not checkable. |
| R46 | Owner R2 rule 2: never drop a feature; a test per feature later | README:114 | NOT CHECKABLE | owner answer; FEATURES.md outside sources | |
| R47 | Owner R2 rule 3: deny rules match only some spellings | README:115 | OK | settings.json deny has `Bash(rm -rf *)` only; no `rm -r` or `rm -fr` | |
| R48 | Owner R2 rule 4: the Supabase ask rule needs the cloud names | README:116 | OK | settings.json ask `mcp__claude_ai_Supabase`; this session's tools are named `mcp__Supabase__*` | |
| R49 | Owner R2 rule 5: Lock main now requires a PR, 0 approvals, no bypass | README:117 | OK | `gh api …/rulesets/29131157`: name "Lock main", rules deletion, non_fast_forward, pull_request; required_approving_review_count 0; bypass_actors 0. main log: "1436411 docs(state): release live"; `c86f76e` is a commit | Checked against the live ruleset (10 Dec). |
| R50 | Owner R2 rule 6: approved pictures rule | README:118 | NOT CHECKABLE | owner answer | |
| R51 | Owner R2 rule 7: no-bypass rule; Anthropic sample prompt line | README:119 | NOT CHECKABLE | web page, outside sources | See MISSED-3 (tension with README:172). |
| R52 | Owner R3: C; mechanism for the small-yeses round | README:120 | NOT CHECKABLE | owner answer; `skillOverrides` is not in settings.json today (python check) | |
| R53 | Owner D6 + facts: Matt no Spec Kit; to-spec by name; pstack no spec skill | README:121 | OK | to-spec:4 "disable-model-invocation: true"; grill-me and grilling folders exist; `ls up/skills \| grep -i spec` = none; principle-subtract-before-you-add exists | |
| R54 | Owner D5 follows from D6 = C | README:122 | NOT CHECKABLE | a derived answer; it matches README:46 "Pick B if D6 is C" | |
| R55 | Owner D7: checks on the top layer only | README:123 | NOT CHECKABLE | owner answer | |
| R56 | D7 rule-book item: architect, to-spec decisions list, tiny task | README:124 | OK | architect:16 "trace every system the change touches, then sketch two different shapes"; to-spec:43 "## Implementation Decisions"; CLAUDE.md:29 "a tiny task (no screen change, under 3 files)" | |
| R57 | Owner D8 + facts: ask-matt ends with mp-code-review; not on this branch | README:125 | OK | ask-matt:30 "closes out with **`/mp-code-review`**"; `ls .claude/skills/ask-matt` on this branch: "No such file or directory" | "after every ticket" reads :30, which speaks of each build. |
| R58 | Owner D9 + facts: seams, minimize-reader-load, codebase-design | README:126 | OK | architecture.md:15,18,21 (see R16); minimize-reader-load:11 "Inline them."; codebase-design:65 "One adapter means a hypothetical seam." | "27 non-test files import mapping.ts" and the Anthropic quotes are NOT CHECKABLE (src/ and web outside sources). |
| R59 | Owner D10 + facts: DEEPENING delete; pstack rewrite or delete; local line | README:127 | OK | DEEPENING.md:34 "delete them."; test-behavior:18 "Rewrite or delete the rest."; :7 "(local line): never delete or weaken a test" | The Anthropic quote was not checked (web). |
| R60 | Owner D11 + facts: 9 steps, concurrency, cleanup; pstack swarm, arena | README:128 | OK | implement-spec:23-42 steps 1-9, :36 "maximum concurrency", :42 "Clean up all implementer subagent worktrees"; up poteto-mode:89 "## Subagents"; up swarm:56 "swarm workers: `opus`"; up arena:61 "arena runners: `opus`, `fable`, `sonnet`, `haiku`"; pstack LOCAL-CHANGES.md:15 poteto-mode left out; local clone at 9f54600 | |
| R61 | 9 Dec answer D1: one at a time in chat | README:138 | NOT CHECKABLE | the answers file is on another branch, outside sources | |
| R62 | 9 Dec answer D2: C, ladder without Fable | README:139 | NOT CHECKABLE | same | |
| R63 | 9 Dec answer D3, plus Fable billing research | README:140 | NOT CHECKABLE | same; billing is a web fact | |
| R64 | 9 Dec answer D4: C | README:141 | NOT CHECKABLE | same | |
| R65 | 9 Dec answer D13: one repo file | README:142 | NOT CHECKABLE | same | |
| R66 | 9 Dec answer D14: decisions, history log, wiki | README:143 | NOT CHECKABLE | same | |
| R67 | 9 Dec answer D17, plus Actions free for public repos | README:144 | NOT CHECKABLE | same | The repo is public (`gh api` visibility = public). |
| R68 | 9 Dec answer D22: Lock main now | README:145 | NOT CHECKABLE | same | |
| R69 | 9 Dec answer D24: STE plus a beginner reply | README:146 | NOT CHECKABLE | same | |
| R70 | Open D5-D7: Spec Kit scripts need PowerShell | README:154 | OK | `.specify/scripts/` holds only `powershell` | |
| R71 | Open D12: matches clash 6 | README:159 | NOT CHECKABLE | the clash file is outside sources | |
| R72 | Open D23: the docs confirm the effort line works | README:166 | NOT CHECKABLE | web | |
| R73 | Open Part 3: a project skill named verify replaces the built-in | README:167 | NOT CHECKABLE | web | |
| R74 | R2 fact check: three Anthropic quotes found word for word | README:172 | NOT CHECKABLE | web | |
| R75 | Guards today: tests, force-push, secrets, some data loss, Supabase | README:173 | OK | settings.json deny: `git push --force*` and the other force and no-verify push variants, `git reset --hard*`, `git clean *`, `rm -rf *`, `Read(.env)`; ask `mcp__claude_ai_Supabase`; hooks guard-tests, secret-scan, push-guard-noverify | |
| R76 | Correction 1: guard-tests wired to Edit/Write/MultiEdit only | README:174 | OK | settings.json matcher `Edit\|Write\|MultiEdit`; guard-tests.mjs:8 "the Bash branch works once a Bash matcher points here" | |
| R77 | Correction 2: exact spellings; Supabase name mismatch | README:175 | OK | deny `Bash(rm -rf *)` only; ask `mcp__claude_ai_Supabase`; deny `mcp__claude_ai_Gmail`, `mcp__claude_ai_Notion`; this session's tools are `mcp__Supabase__*`, `mcp__Gmail__*`, `mcp__Notion__*` | "may not match" is now seen directly in the tool names; still not tested by a call. |
| R78 | Correction 3: pre-push calls a Windows path; hooksPath unset | README:176 | OK | the pre-push hook file, line 3: `exec node "C:/Users/pc/Downloads/learning-notes/scripts/…"`; `git config core.hooksPath` exits 1 | "does not block a push to main" not checked: the script it calls is in scripts/, outside sources. |
| R79 | Not guarded: plain push to main (Lock main = force-push, deletion only) | README:177 | WRONG | live ruleset 29131157 rules: deletion, non_fast_forward, pull_request (see R49) | Stale: README:117 records the PR rule added on 10 Dec. The other three items are NOT CHECKABLE. |
| M01 | Branch 9520316b = 41eaddaa + 2; main 14364110; pstack 83e5ca3d | merge-check:3 | OK | ls-remote: 9520316b, 41eaddaa, 14364110; pstack LOCAL-CHANGES.md:3 | Ancestry and Matt 1fffdf0c not checked (shallow fetch). |
| M02 | Short answer: copying complete; decisions unmerged | merge-check:5 | NOT CHECKABLE | a summary of the items below | |
| M03 | Item 1: owner's clash answers only on the pocock-handoff branch | merge-check:11 | NOT CHECKABLE | the branch exists (f4de2a10); its files and "30 Clash lines in 19 files" are outside sources | |
| M04 | Item 2: step 2b only on docs/rules-2b, 2 of 9 files | merge-check:12 | OK | ls-remote `447eed76 refs/heads/docs/rules-2b`; test-writer.md and part-manager.md absent on FETCH_HEAD | The STATE.md quote not checked. |
| M05 | Item 3: test-writer.md, part-manager.md missing | merge-check:13 | OK | `git cat-file -e` fails for both on FETCH_HEAD | |
| M06 | Item 4: audit only on upbeat-galileo; only R1 answered | merge-check:14 | OK | ls-remote `060f629c refs/heads/claude/upbeat-galileo-cxtw8n`; 229/33/113/83 match R03 | "Only R1 answered" was true on 9 Dec; README:113-128 now records R2, R3 and D5-D11. |
| M07 | Item 5: pstack 42 skills, 2 agents, S37-S45 | merge-check:15 | OK | SKILLS.txt 42 lines; the 2 thermo agents exist only on FETCH_HEAD; S37 to S45 files present | |
| M08 | Item 6: main has 0 commits of the skills work | merge-check:16 | OK | `git ls-tree origin/main .claude/skills/` = only the 9 speckit-* | |
| M09 | Item 7: Spec Kit has no section | merge-check:17 | OK | combined-workflow file list: S01 to S45, S99, README; none for speckit | The check.py claim not checked. |
| M10 | Item 8: only PowerShell scripts | merge-check:18 | OK | `ls .specify/scripts` = powershell | |
| M11 | Item 9: Matt setup files missing; four skills read them | merge-check:19 | OK | docs/agents, GLOSSARY.md, docs/adr absent on FETCH_HEAD; `git grep` for issue-tracker, triage-labels, CONTEXT.md, GLOSSARY.md hits triage, domain-modeling, improve-codebase-architecture | to-tickets is not among the hits; it depends on the setup only by name (slice 6 B7). |
| M12 | Item 10: about 70 dead links in Matt's README copies | merge-check:20 | NOT CHECKABLE | the docs/tools/matt-pocock-skills README files are outside sources | |
| M13 | Item 11: undocumented leave-outs | merge-check:21 | OK | pstack LOCAL-CHANGES: 0 hits for poteto-agent, pstack-routing, NOTICE.md; upstream has agents/poteto-agent.md, grok/skills/pstack-routing, NOTICE.md; Matt LOCAL-CHANGES.md:10 "Left out" line has no AGENTS.md | |
| M14 | Item 12: INDEX and STATE lack pointers | merge-check:22 | NOT CHECKABLE | outside sources | |
| M15 | Item 13: handoff says 36 sections, 40 skills; now 46, 82 | merge-check:23 | NOT CHECKABLE | the handoff and SPEC are outside sources | The "now 46 and 82" side is OK (S01-S45 + S99; 82 skills). |
| M16 | Item 14: unmerged code branches | merge-check:24 | OK | ls-remote: fix/flaky-g1 8073c632, probe/g1-frames f5455137, slice/g1-c25 ca8d16ac, slice/g1-c25b 4d407ab1 | Commit counts not checked. |
| M17 | Item 15: V3 names /plan, /verify, /design-check, sketchbook, sub-tab, Word file | merge-check:25 | OK | V3 02:9 "/plan", 02:11 "/verify", 02:14 "/design-check", 02:31 "sketchbook-core-router", 02:3 "Each one has its own sub-tab", 15:2681 "a copy of the Word file is also saved inside this doc" | |
| M18 | check.py: blocks 3445, sections 46, skills 82, PASS | merge-check:31 | NOT CHECKABLE | check.py not run (outside sources); 46 sections and 82 skills confirmed by ls-tree | |
| M19 | sha256sum -c: all 16 OK | merge-check:32 | OK | ran `sha256sum -c SHA256SUMS` on the FETCH_HEAD files copied to scratch: 16 lines ": OK" | |
| M20 | 3,893 non-blank lines, 2,074 distinct | merge-check:33 | OK | computed: 3893 non-blank, 2074 distinct (`sort -u`) | The occurrence check in combined-workflow was not re-run. |
| M21 | 16 tabs; 437,340 bytes in total | merge-check:34 | OK | the 16 v3-source files total 437340 bytes (`wc -c`) | The live artifact and its version id are NOT CHECKABLE. |
| M22 | Matt upstream has 40 folders, all copied | merge-check:39 | NOT CHECKABLE | Matt upstream not on disk; 40 on the branch by subtraction (R01) | |
| M23 | code-review renamed mp-code-review; callers updated | merge-check:40 | OK | `git grep -l mp-code-review`: ask-matt, implement-spec, implement, mp-code-review, tdd | |
| M24 | Docs byte-identical; upstream AGENTS.md not documented | merge-check:41 | OK | Matt LOCAL-CHANGES.md:10 "Left out" line has no AGENTS.md | Byte-identity NOT CHECKABLE (no upstream). |
| M25 | 42 pstack skills; 8 files with an added line | merge-check:46 | OK | pstack LOCAL-CHANGES.md:30 lists 8 skills with a local line | |
| M26 | Agents: only the model: opus line and the prefix removed | merge-check:47 | WRONG | `diff upstream ours`: ours **adds** `> model: opus` at line 4 and drops the `pstack:` prefix in `subagent_type` | Checked against upstream 9f54600 (83e5ca3d is not on disk). thermos:26 "Set `model: \"opus\"` on both" agrees that the line is added. |
| M27 | 69 upstream folders; all 27 left out are named | merge-check:48 | OK | `ls` upstream skills = 69; 69-42 = 27; all 27 names appear in pstack LOCAL-CHANGES.md:13-32 | |
| M28 | Dead poteto-mode links documented as harmless | merge-check:49 | OK | pstack LOCAL-CHANGES.md:34 "the links are dead here and harmless" | |
| M29 | thermos says "no effort field" and "Opus at medium" | merge-check:50 | OK | thermos:26 "no effort field (our project: reviewers are Opus at medium effort…)"; :34 | |
| M30 | 46 sections in README; dead link in setup-ts-deep-modules; no Spec Kit section | merge-check:54-57 | OK | 46 section files; setup-ts-deep-modules:93 has `src/packages/README.md`; no speckit section | "every skill named in a fit note" not checked. |
| M31 | main is the merge base; build/next fully in main | merge-check:61 | OK | main `log -5` contains `9788fd6` = build/next tip 9788fd62 | The merge base itself not checked (shallow). |
| M32 | pocock-handoff branch: 9 commits, 15 files, DECISIONS lines | merge-check:62 | NOT CHECKABLE | another branch, outside sources | |
| M33 | upbeat-galileo branch holds the audit and the R1 quote | merge-check:63 | OK | branch 060f629c exists; the quote matches README:112 | |
| M34 | main CLAUDE.md still has 20 of 20, weekly card, gates, auditors, old ladder | merge-check:64 | OK | CLAUDE.md (same on main and FETCH_HEAD, empty diff) :26 "20 of 20", :27 "Weekly card", :29 "four gate layers", :17 "Outside auditors", :24 the ladder; tag `rules-before-2b-2026-11-26` on origin | |
| M35 | Spec Kit v1.4.3; converge and implement disabled | merge-check:69-70 | OK | speckit-converge and speckit-implement have `disable-model-invocation: true` | Version and manifests in .specify are NOT CHECKABLE. |
| M36 | Missing: test-writer, part-manager, docs/agents, GLOSSARY, adr, CONTEXT, LICENSE, NOTICE | merge-check:76 | OK | `git cat-file -e` fails for all eight on FETCH_HEAD | pstack root NOTICE.md exists upstream (not copied). |
| B01 | Pages fetched 9 Dec; docs.github.com blocked | research-b:3 | NOT CHECKABLE | web | |
| B02 | Repo public; rules/ at root; CLAUDE.md 69 lines/11 KB; deny rules | research-b:3 | OK | `gh api` visibility "public"; no `.claude/rules`; `wc` CLAUDE.md = 69 lines, 11356 bytes; settings deny force-push, reset --hard, clean, rm -rf, Read(.env) | |
| B03 | R1 Anthropic quotes (memory, best practices, sub-agents) | research-b:17-24 | NOT CHECKABLE | web | |
| B04 | CLAUDE.md "read when the work needs them" list exists | research-b:11 | OK | CLAUDE.md:68 "Rule files, read when the work needs them" | |
| B05 | D1 Anthropic quotes; a 4-per-call tool limit | research-b:33 | NOT CHECKABLE | web; the tool schema is not loaded here | |
| B06 | D2 facts: builder 2 tries, effort medium; HOW-WE-BUILD "5 for Opus" | research-b:41 | OK | builder.md:25 "2 tries"; builder.md:5 "effort: medium"; V3 04:39 "two fails" | "5 for Opus" is also at CLAUDE.md:48, which the change list leaves in place (MISSED-2). |
| B07 | D2 Anthropic quotes | research-b:42 | NOT CHECKABLE | web | |
| B08 | D3 Anthropic: Fable may bill to usage credits | research-b:51 | NOT CHECKABLE | web | |
| B09 | D3: HOW-WE-BUILD "If Opus is unsure"; 26 Nov "3 a day" | research-b:49-50 | NOT CHECKABLE | outside sources | |
| B10 | D4 Anthropic quotes | research-b:60 | NOT CHECKABLE | web | |
| B11 | D5: METHOD-v2 lists /speckit-tasks as used | research-b:72 | OK | METHOD-v2:138 "commands used: … tasks …" | |
| B12 | D5 Anthropic quotes | research-b:69 | NOT CHECKABLE | web | |
| B13 | D6: plan, tasks, analyze, checklist, implement, converge, constitution exist | research-b:76 | OK | 9 speckit-* folders on FETCH_HEAD | |
| B14 | D6 Anthropic quotes | research-b:78 | NOT CHECKABLE | web | |
| B15 | D7 Anthropic quote | research-b:87 | NOT CHECKABLE | web | |
| B16 | D13 Anthropic quotes | research-b:96 | NOT CHECKABLE | web | |
| B17 | D13: V3 "Handoffs live in Claude Docs" | research-b:95 | OK | V3 04:73 "Handoffs live in Claude Docs, one doc each" | |
| B18 | D14 Anthropic quotes | research-b:105 | NOT CHECKABLE | web | |
| B19 | D14: CLAUDE.md already names "Decisions to review"; PENDING.md exists | research-b:104 | OK | CLAUDE.md:3 "\"Decisions to review\""; PENDING.md is tracked | |
| B20 | D15: CLAUDE.md artifacts line; artifacts start private | research-b:113-114 | OK | CLAUDE.md:63 "No Claude artifacts for the owner's reading"; this session's artifacts server instructions: "artifacts start private" | |
| B21 | D16: architecture.md names violet and glass | research-b:122 | OK | architecture.md:38 "Glass", :40 "Accent (violet)" | |
| B22 | D16 Anthropic quote | research-b:123 | NOT CHECKABLE | web | |
| B23 | D17 Anthropic quotes; GitHub Actions free for public repos | research-b:132 | NOT CHECKABLE | web; the repo is public | |
| B24 | D17: ci.yml already matches; full set about 40 minutes | research-b:131,133 | NOT CHECKABLE | .github/ is outside sources | |
| B25 | D18: the 30K rule is at V3/16:250 | research-b:140 | LINE MOVED | v3-source 16-principles-personal-preference.md:67 "A job under about 30,000 tokens"; that file has 67 lines | "250" may be a block or numbered-file index; nothing shows it. |
| B26 | D18 Anthropic quotes | research-b:141 | NOT CHECKABLE | web | |
| B27 | D19: V3 drops data loss and product decisions | research-b:151 | OK | V3 04:85 "money, logins, live changes, and tests on your device" | |
| B28 | D19 Anthropic quotes | research-b:150 | NOT CHECKABLE | web | |
| B29 | Anthropic principles across all decisions | research-b:159-168 | NOT CHECKABLE | web | |
| A01 | Pages fetched 9 Dec; quotes read on the page | research-a:3-18 | NOT CHECKABLE | web | |
| A02 | to-spec, triage, chief-of-staff, implement-spec user-only; 11 others not | research-a:21 | OK | script over SKILL.md: those 4 have `disable-model-invocation: true`; mp-code-review, thermos, both thermo skills, deslop, prototype, unslop, technical-writing, git-guardrails, setup-pre-commit, create-verification-skill do not | |
| A03 | reviewer opus/medium/no edit; thermo agents model only | research-a:22 | OK | reviewer.md:4-6 "model: opus", "effort: medium", "disallowedTools: Edit, Write, NotebookEdit"; thermo agents :4 "model: opus" only | |
| A04 | Guards in settings.json and three hooks | research-a:23 | OK | settings deny and PreToolUse hooks as in R75 | |
| A05 | 1M-05: /verify drives scenario ids before each commit | research-a:24 | NOT CHECKABLE | phase-1m is outside sources | |
| A06 | R2 Anthropic quotes | research-a:33 | NOT CHECKABLE | web | |
| A07 | Guard map: push to main → deny rules + push-guard + pre-push | research-a:31 | WRONG | settings deny has only the force-push and skip-hooks push variants; no rule names main; the pre-push hook runs a Windows path and hooksPath is unset (README:176, R78) | The Supabase `ask` rule "exists" part is OK. Touches R2 rule 5 (now covered by the PR ruleset, R49). |
| A08 | R3 Anthropic: skillOverrides states | research-a:46 | NOT CHECKABLE | web | |
| A09 | R3 skill lists name real skills | research-a:42-44 | OK | every named skill (blast-radius, perfect-docs, correct, reframe, sharpen, scaffold-exercises, wizard, software-factory, maintain-verification-skill, to-questionnaire, writing-*, setup-ts-deep-modules …) is a folder on FETCH_HEAD | `verify` does not exist yet, as the text says. |
| A10 | R3 removes about 50 descriptions | research-a:47 | NOT CHECKABLE | an estimate | |
| A11 | D8 Anthropic quotes | research-a:55 | NOT CHECKABLE | web | |
| A12 | D8: the Fowler list is linked from mp-code-review | research-a:54 | OK | mp-code-review:38 "a fixed set of Fowler code smells" | |
| A13 | D9: architecture.md lists mapping.ts, service layer, Dexie data | research-a:62 | OK | architecture.md:15 "Block data lives in our database (Dexie)", :18, :21 | |
| A14 | D9 Anthropic quotes | research-a:64 | NOT CHECKABLE | web | |
| A15 | D10: the rule is at DEEPENING.md:34 | research-a:71 | OK | DEEPENING.md:34 "delete them." | |
| A16 | D11: the upstream copy stays under docs/tools | research-a:75 | NOT CHECKABLE | docs/tools/matt-pocock-skills not opened | |
| A17 | D12: ?variant= / NODE_ENV route; throwaway branch | research-a:79-80 | OK | UI.md:20 "`?variant=` URL search param"; UI.md:90 "`process.env.NODE_ENV !== 'production'`"; prototype:26 "throwaway branch" | |
| A18 | D20: both user-only; AGENT-BRIEF line 3; .out-of-scope | research-a:83-84 | OK | to-spec:4 and triage have `disable-model-invocation: true`; AGENT-BRIEF.md:3 "It is the authoritative specification"; triage:22 "`.out-of-scope/` knowledge base" | The quoted "the agent brief is the contract" is a paraphrase of :3. |
| A19 | D21: chief-of-staff already user-only | research-a:87 | OK | chief-of-staff front matter `disable-model-invocation: true` | |
| A20 | D22: blocks every push; Husky would replace the hook | research-a:91 | OK | git-guardrails:12; setup-pre-commit:10 "**Husky** pre-commit hook" | "silently replace the pre-push hook" is an inference. |
| A21 | D23: drop "no effort field" from thermos | research-a:95 | OK | thermos:26 "no effort field" | |
| A22 | D24: the humanizer plugin is installed | research-a:99 | OK | `humanizer:humanizer` in this session's skill list | "not affected by skillOverrides" is NOT CHECKABLE (web). |
| A23 | P3-a: verify-app line at create-verification-skill:6 | research-a:108 | OK | create-verification-skill:6 "name the generated skill `verify-app`" | This is our own local line (pstack LOCAL-CHANGES.md:30), and the row treats it so. |
| A24 | P3-a Anthropic: /verify, /run-skill-generator | research-a:107 | NOT CHECKABLE | web | |
| A25 | P3-b: pstack teach has an image step; Matt teach writes lessons/, MISSION.md | research-a:111 | OK | up teach:24 "reach for the image-generation tool"; Matt teach:12 "`./lessons/`", :14 "`MISSION.md`" | |
| A26 | P3-b: /explain clashes with no built-in | research-a:112 | NOT CHECKABLE | web | |
| A27 | P3-c: figure-it-out three verdicts; recall; interrogate | research-a:115 | OK | up figure-it-out:51 "VERIFIED, NOT VERIFIED, or INCONCLUSIVE"; recall:32; interrogate:16 | |
| A28 | Anthropic quotes in the D10-D24 and Part 3 sections | research-a:73-113 | NOT CHECKABLE | web | |
| A29 | Anthropic principles across all decisions | research-a:122-131 | NOT CHECKABLE | web | |

## Options, pick, case against (README decisions)

R1-R3 and D1-D24 each have real, different options, a pick and a case against, except: D7, D21 (no case against given); D20 and D21 (only A and C, no B); D23 (one option only). D11, D22 and D24 pick two letters together ("A + C", "A + B"). These were already visible in slice 6; listed here so the merge step has them.

## MISSED

1. **V3 contradicts itself on Fable.** V3 04:39 "Builder (Sonnet) → after two fails, the manager (Opus) takes over → the advisor (Opus, high effort) → Fable." against V3 04:31 "**Fable:** only when you ask for it" and 04:41 "Fable only when I say so". README D3 (README:42) quotes only the second side. Touches D3 and the 9 Dec answer "No Fable on the ladder" (README:140).
2. **research-b's D2 change list leaves one copy of the old number.** research-b:41 removes "V3's '2' and HOW-WE-BUILD's '5 for Opus'", but CLAUDE.md:48 "the same thing three times for Sonnet, five for Opus" also holds that number, against CLAUDE.md:24 "Sonnet fails the same thing three times → Opus at medium → Opus at **high** effort". Touches D2 ("one number in one place").
3. **README fact check of rule 7 says two things.** README:119 "Fact check (10 Dec, page read): the Anthropic line … is on the prompting best-practices page" against README:172 "The fourth … could not be read word for word; treat it as likely, not proven." One of them is out of date; the file does not say which. Touches R2 rule 7.

## Totals

| verdict | README | merge-check | research-b | research-a | all |
|---|---|---|---|---|---|
| OK | 52 | 27 | 10 | 16 | 105 |
| WRONG | 4 | 1 | 0 | 1 | 6 |
| LINE MOVED | 0 | 0 | 1 | 0 | 1 |
| NOT FOUND | 0 | 0 | 0 | 0 | 0 |
| LOCAL LINE | 0 | 0 | 0 | 0 | 0 |
| NOT CHECKABLE | 23 | 8 | 18 | 12 | 61 |
| rows | 79 | 36 | 29 | 29 | 173 |

WRONG rows: R07, R18, R23, R79, M26, A07. LINE MOVED: B25.
