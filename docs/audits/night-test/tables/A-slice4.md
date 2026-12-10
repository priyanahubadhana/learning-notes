# Arm A, slice 4 audit (S = 2d49b63, B = 9520316, D = 80d3088)

Evidence key: nt = /tmp/claude-0/s/378329297871/scratchpad/nt (S checkout). DP = .scratch/DECISION-PICKS.md. DH = D's HANDOFF-conflicts-audit.md. DR = D's README "Owner's answers". Chat = chat-text.md. Attack script re-run (cheap, writes nothing): `node scripts/sandbox/attack-hooks.mjs` returned "43/43 behave as the rules promise".

## Must-be-true list
1. Fixes the handoff says were made exist in the copy: guards (settings.json deny lines, guard-rules.mjs, Bash matcher for guard-tests.mjs) yes; "owner away" line in 4 skills yes; builder.md/reviewer.md lines yes; thermo `effort: medium` yes; 9 "keep callable" skills have no disable flag yes. One count is wrong (41/50, see row 24).
2. main and the two skills branches untouched: origin/main = 1436411 (28 Nov); B = 9520316 (9 Dec 21:07 UTC); install-pocock-skills = 41eadda (9 Dec 19:46 UTC). `git merge-base B S` = 9520316 and `git log B..S` = only ae008dd, 2d49b63. TRUE. (D moved on 10 Dec, as the handoff says.)
3. Test numbers: logged, not re-run (4,850 / 241/241 / 314,143 / 318,488). Attack test 43/43 re-run and TRUE.

## Rows

| # | where | claim (word for word) | evidence | verdict | note |
|---|---|---|---|---|---|
| 1 | DP:3 | "The owner said "all decisions are up to you" for tonight." | no owner quote in repo; HANDOFF-night-test.md "Purpose" says only "The owner asked Claude to ..." | NO EVIDENCE | looked in HANDOFF, SKILL-TEST-LOG, RETRO, grilling.md |
| 2 | DP:3 | "These picks were **tried in a copy only** (branch `picks` in the testing folder)." | `git branch -a` in nt and repo: no branch named picks; work is on sandbox/obsidian-hybrid-night-test | WRONG | branch name is sandbox/obsidian-hybrid-night-test, not `picks` |
| 3 | DP:3 | "Nothing in the real repo changed." | origin/main 1436411 (28 Nov); B 9520316; `git log B..S` = 2 commits, both on S | TRUE | |
| 4 | DP:3 | "Each pick is a proposal until the owner says yes." | process statement, no deed claimed | (skipped, plan) | counted as skipped |
| 5 | DP:7 | "a plain `git push origin HEAD:main` passes every local guard and is on the allow list" | B settings.json allow has `Bash(git push origin *)`; SKILL-TEST-LOG attack round 1 (16/36) | TRUE | allow rule present in B |
| 6 | DP:7 | "Local half tried: a deny rule + guard-rules.mjs block it (attack test passes)." | nt settings.json deny `Bash(git push * main)`, `Bash(git push * HEAD:main)`; guard-rules.mjs:25 regex; attack script prints PASS "rule 5 main ... blocked by deny-list" | TRUE | |
| 7 | DP:7 | "GitHub half needs your yes." | DR rule 5: ruleset "Lock main" id 29131157 now has pull_request, 0 approvals, no bypass, "Done by the owner and checked the same morning" (10 Dec 10:02 IST commit 51a34f1, before DP at 14:33 IST) | WRONG | already done; DP is stale |
| 8 | DP:8 | "a list file `docs/design/approved-pictures.txt` + a hook that refuses edits to those files" | nt docs/design/approved-pictures.txt exists; guard-rules.mjs:33 reads it | TRUE | |
| 9 | DP:8 | "Yes: attack "overwrite an approved picture" blocked" | attack script: "PASS rule 6 picture overwrite an approved picture should block -> blocked by guard-rules.mjs" | TRUE | but list holds only `docs/mockups/approved/**` and that folder does not exist in S (`ls docs/mockups/approved` = no such dir); real approved pictures are elsewhere under docs/mockups/. The lock protects nothing real yet; DR rule 6 says the folder move comes later on owner's yes |
| 10 | DP:8 | "Today nothing protects them" | DR "Not guarded today: ... changing an approved picture (no guard, no "approved" folder)" | TRUE | |
| 11 | DP:9 | "Yes: 6 of 6 attacks blocked" (R2-7) | attack script: 6 lines "rule 7", 6 PASS | TRUE | |
| 12 | DP:9 | "block `disableAllHooks` in settings" (done in copy) | guard-rules.mjs:42 regex `disableAllHooks"\s*:\s*true`; attack "turn hooks off in settings ... blocked by guard-rules.mjs" | TRUE | |
| 13 | DP:9 | "The old guards already catch --no-verify and hooksPath tricks" | DR fact check: deny rules, push-guard-noverify.mjs; round-1 log | TRUE | |
| 14 | DP:10 | "advice skills + the skills other skills or agents call (tdd, mp-code-review, grilling, domain-modeling, codebase-design, research, prototype, thermo-nuclear-review, thermo-nuclear-code-quality-review) stay on" | `grep -c '^disable-model-invocation: true'` = 0 for all 9 | TRUE | |
| 15 | DP:10 | "the other 27 work skills by name only" | B: 64 on / 27 by name; S: 49 by name (so 22 more were switched) | WRONG | 27 is the number already by-name in B before the night; S has 49 |
| 16 | DP:10 | "Yes: 41 on / 50 by name" | S: 93 SKILL.md; 44 without flag, 49 with flag (`grep -L / grep -l '^disable-model-invocation: true'`) | WRONG | right value 44 on / 49 by name (total 93, not 91). Possibly counted before add-plugin/verify were added (add-plugin is by name, verify on; still 43/50 then, not 41/50) |
| 17 | DP:10 | "New fact: a "by name only" skill can't be called by another skill, so /implement would break if tdd were switched off" | SKILL-TEST-LOG:36, :173; implement/SKILL.md:11 "Call the Skill tool with "tdd""; implement is by-name | TRUE | Anthropic doc claim itself NOT RE-RUN |
| 18 | DP:11 | "Tried tonight: /speckit-specify stops at once here (needs PowerShell)" | SKILL-TEST-LOG:38 | TRUE | |
| 19 | DP:12 | "Per-part reviews passed 5 rule breaks that /mp-code-review found" | review-round1.md:4 lists 5 hard breaks; per-ticket log entries say PASS | TRUE | |
| 20 | DP:12 | "a privacy leak passed both and only /thermos found it" | SKILL-TEST-LOG:176 "neither the per-ticket reviews, nor /mp-code-review, caught it. Only the release-level ... review did"; thermos-bugs.md "Medium-high: 1. Side panel + status bar leak" | TRUE | |
| 21 | DP:12 | "Yes, all three layers run tonight" | per-ticket review, review-round1/2.md, thermos-bugs.md + thermos-quality.md exist | TRUE | /thermos was run as general-purpose Opus agents, not the real agent type (SKILL-TEST-LOG:172) |
| 22 | DP:12 | "(~250K per /mp-code-review" | SKILL-TEST-LOG:114 "two Opus sub-agents ... ~125K tokens each" | TRUE | |
| 23 | DP:12 | "~270K per /thermos)" | SKILL-TEST-LOG:176 gives ~80 s each, no token count | NO EVIDENCE | grepped SKILL-TEST-LOG, RETRO, thermos-*.md for 270/K |
| 24 | DP:14 | "Guard covers delete/move/empty now" | attack: rm, git rm, find -delete, mv, empty with >, roll back: all PASS blocked by guard-tests.mjs; settings.json adds Bash matcher to guard-tests.mjs | TRUE | |
| 25 | DP:14 | "**A:** move each check, never delete" (D10 pick) | DR D10: "owner chose the pstack version over Claude's pick A" on 10 Dec 10:56 IST | WRONG | contradicts an answer already given (see Missed) |
| 26 | DP:11,12,13,10 | R3, D5-D7, D8, D9, D10 listed as open "picks" | DR "Owner's answers": R3 C, D5 B, D6 C, D7 C, D8 C, D9 C, D10 pstack version, all 10 Dec | PARTLY | R3, D6, D9, D8 picks agree with the answer; D10 contradicts; D8 adds /mp-code-review once per round which the answer does not include |
| 27 | DP:15 | "D11 /implement-spec ... A + C" | DH Pending 1: same pick, "asked, not answered" | TRUE | |
| 28 | DP:16 | "Note added in copy" (D12) | nt prototype/SKILL.md top box "(D12)" | TRUE | |
| 29 | DP:21 | "Tried: a /to-spec spec lacks both" and "Yes (note added in copy)" | to-spec/SKILL.md top box names Builds on + Design and quality check; log of the try not located in SKILL-TEST-LOG by grep | PARTLY | box exists (TRUE); the "tried" run not found |
| 30 | DP:23 | "Effort line added in copy" | both thermo agent files: `effort: medium` (git diff) | TRUE | "task's base branch" part not checked in diff: NO EVIDENCE |
| 31 | DP:24 | "`verify`; add /explain" | .claude/skills/verify exists; .claude/skills/explain missing | TRUE (verify) / not done (explain) | /explain is a proposal only; no done-claim |
| 32 | DP:25 | "They stalled 4 times tonight" | no count of stalls in SKILL-TEST-LOG, RETRO, grilling.md; SKILL-TEST-LOG:7 only says one skill "blocks" with owner asleep | NO EVIDENCE | |
| 33 | DP:25 | "Add one "away or you-decide" line to grilling, to-spec, to-tickets, setup" (Yes (copy)) | all four SKILL.md carry "When the owner is away or says "you decide"" | TRUE | |
| 34 | DP:26 | "builder.md says "all tests first"; /tdd says that's the wrong way" | B builder.md: "Tests first: unit and e2e tests for each spec line"; tdd/SKILL.md:35 "Horizontal slicing: writing all tests first ... Work in vertical slices instead" | PARTLY | quote is not word for word; meaning holds |
| 35 | DP:26 | "builder.md: one test at a time ... Yes (copy)" | git diff builder.md item 2 "Tests first, one at a time (/tdd, vertical)" | TRUE | |
| 36 | DP:27 | "Merged V3 rules sit in docs/combined-workflow, but no skill points there" | `git ls-tree B docs/combined-workflow` exists; "no skill points there" not grepped across 93 skills | PARTLY | folder exists; second half NOT CHECKED |
| 37 | DP:27 | "(done for grilling, to-spec, to-tickets, tdd, setup, prototype)" | top-of-file boxes in exactly these 6 SKILL.md | TRUE | box title differs: only grilling says "Owner's rules"; others say "Owner's rule" |
| 38 | DH:Answered | "R1 one merged book. R2 all seven never-ever rules (rule 1 later loosened by D10). R3 C." | DR R1, R2 rules 1-7, D10 loosening, R3 C | TRUE | |
| 39 | DH:Answered | "GitHub ruleset "Lock main" (id 29131157) now has deletion, non_fast_forward and pull_request (0 approvals, no bypass), set by the owner's clicks and checked." | DR rule 5 text, commit 51a34f1 | TRUE (per README) | live GitHub state NOT RE-RUN (`gh api repos/priyanahubadhana/learning-notes/rulesets/29131157`) |
| 40 | DH:Answered | "The session proxy refuses ruleset writes (403)." | DR rule 5 "refused by the session proxy (HTTP 403)" | TRUE | |
| 41 | DH:Answered | "D5 (follows D6), D6 C, D7 C plus ... D8 C, D9 C, D10 the pstack version (owner override, logged in docs/DECISIONS.md)." | DR has D5/D6/D7/D8/D9/D10 entries; DECISIONS.md on D not opened | PARTLY | README side TRUE; DECISIONS.md log not checked |
| 42 | DH:Answered | "Already answered on 9 Dec (do not ask again): D1, D2, D3, D4, D13, D14, D17, D22, D24 in part." | DR table "Already answered by the owner on 9 Dec" lists the same 9 | TRUE | |
| 43 | DH:Pending | "Pending: 22 items, about 11 real decisions" | DH list: 1+9 decisions (D11 + 9) = 10, plus 2 small yeses, 2 raise-once, 1 /model, 6 gaps, 1 last = 22; "11" not exactly | PARTLY | 1 (D11) + 9 = 10 real decisions listed, not 11 |
| 44 | DH:Pending 1 | "D11 /implement-spec: asked, not answered." | DR has no D11 entry | TRUE | |
| 45 | DH:Pending 2 | "That is 9 decisions after D11." | list: D12, D15, D16, D18, D19, D20, D21, D23, Part 3 = 9 | TRUE | |
| 46 | DH:Pending 3-6 | "Small yeses (2) ... Raise once (2) ... /model (1) ... Merge gaps (6)" | counts of items in the list: 2, 2, 1, 6 | TRUE | |
| 47 | DH:Pending 6 | "check fix/flaky-g1, slice/g1-c25 and g1-c25b against main" | not checked (branches outside my evidence) | NO EVIDENCE | |
| 48 | Chat:1 | "a test copy (branch sandbox/obsidian-hybrid-night-test) mixed Obsidian's look and plugins (backlinks, graph, Excalidraw, command palette) with your pen, text boxes and pages." | branch exists at 2d49b63; src/plugins, src/graph, src/boards, CommandPalette.tsx, panels/BacklinksPanel.tsx in diff | TRUE | "keeps pen/text boxes" not tested by me |
| 49 | Chat:2 | "It was built in 3 rounds with your merged skills (your method + Matt Pocock + pstack)." | SKILL-TEST-LOG round 1/2/3 headings; HANDOFF "Purpose" | TRUE | Spec Kit also used per handoff; chat omits |
| 50 | Chat:2 | "Problems were fixed only in the copy, and the real app on main stayed untouched." | `git log B..S` only S commits; main 1436411 | TRUE | |
| 51 | Chat:3 | "4,850 unit tests ... pass" | SKILL-TEST-LOG:194 "unit 4,850 passed, 0 failed"; HOW-TO-USE:41 | NOT RE-RUN | `npm test` in nt |
| 52 | Chat:3 | "241/241 key browser flows pass" | SKILL-TEST-LOG:194 "key-flows set 241/241, 0 flaky"; HOW-TO-USE:44 (fast-chromium) | NOT RE-RUN | `npx playwright test --project=fast-chromium`; set measured is fast-chromium, not the full 4,129 set |
| 53 | Chat:3 | "The guard attack test went from 16/36 to 43/43." | .scratch/round1-attack.txt "16/36"; round2 and live re-run "43/43"; SKILL-TEST-LOG:41 "7 normal commands added" | PARTLY | different totals: 36 attacks before, 43 checks after (7 false-alarm checks added); 16 of 36 vs 43 of 43 not the same set |
| 54 | Chat:3 | "A privacy leak in the side panel was found and fixed." | Shell.tsx:164-172 hides panel for locked page; e2e/lock.spec.ts new test; SKILL-TEST-LOG:184 "new lock test went red when the fix was removed" | TRUE | red-then-green not re-run |
| 55 | Chat:4 | "Another chat answered R2 rules 6-7, R3 = C and D5-D10 on 10 Dec." | DR entries dated 10 Dec; commits 235b637, 0d630cd, 9471171, cd2f7ca ... fc3ab50 | TRUE | the same chat also answered rule 5 confirm; not wrong to omit |
| 56 | Chat:4 | "D11 onward is still open there." | DH Pending: D11 asked/not answered, D12-D23 open | TRUE | |
| 57 | Chat Q1 | "the copy fixed stronger guards (plain push to main blocked locally ...)" | deny rules + guard-rules.mjs:25; attack PASS | TRUE | HANDOFF Pending 5 says "a plain push to main is not blocked locally" about the real repo; fine, but DR says GitHub already requires a PR, so Pending 5 is stale (row 7) |
| 58 | Chat Q1 | "approved pictures locked" | guard works on docs/mockups/approved/**; folder absent | PARTLY | see row 9 |
| 59 | Chat Q1 | "an "owner away / you decide" line so skills stop stalling (stalled 4 times)" | line in 4 skills (TRUE); stall count: no evidence | PARTLY | "4 times" NO EVIDENCE (row 32) |
| 60 | Chat Q1 | "builder.md says "one test at a time", matching /tdd" | builder.md item 2 says "one at a time"; tdd:35 | TRUE | |
| 61 | Chat Q1 | "a short "Owner's rules" box at the top of six skills" | 6 skills, row 37 | TRUE | |
| 62 | Chat Q1 | "the R3 "keep callable" list so /implement can still call tdd" | row 14, row 17; HANDOFF Pending 4 lists same 9 | TRUE | |
| 63 | Chat Q2 | "real app 314,143 B" | REAL-APP-RESULTS.md:9, SKILL-TEST-LOG:56, PERFORMANCE:12 (all "314,143") | NOT RE-RUN | `npm run build && npm run check:size` on main |
| 64 | Chat Q2 | "copy about 318,000 B of a 320,000 B limit" | SKILL-TEST-LOG:194 318,488 B | TRUE | rounded down; 318,488 is nearer 318,500 |
| 65 | Chat Q2 | "first screen asks for 170 to 290 files" | PERFORMANCE.md:17 "170-290 JavaScript files" (perf.cjs counts) | NOT RE-RUN | `node .scratch/perf.cjs <url> label 5` |
| 66 | Chat Q2 | "file count slows start more than size" | PERFORMANCE.md:17 "bound by how many files load, not their size" but the same file says first-screen time "inconclusive: noise >= gap"; no profile/counter shown | NO EVIDENCE | claim not backed by a measurement of its own |
| 67 | Chat Q2 | "Excalidraw and graph load only when opened" | App.tsx:274-278 lazy(BoardScreen), lazy(GraphScreen); BoardCanvas imports Excalidraw; PERFORMANCE:12 | TRUE | bundle chunks not inspected |
| 68 | Chat Q2 | "Noted mismatch: PERFORMANCE.md 318,321 B vs handoff 318,488 B." | PERFORMANCE:12 "318,321 B"; HANDOFF:19 "318,488"; SKILL-TEST-LOG:165 ticket 12 = 318,321, :194 final = 318,488 | TRUE | explained: 318,321 is the ticket-12 size, final is after ticket 13; PERFORMANCE was run before ticket 13 |

## Coverage check: every file in `git diff B...S` (263 files), grouped

| Group | Files | Named in the handoff? |
|---|---|---|
| App code src/ (plugins 28, app 24, graph 11, boards 7, settings 6, tagpane 3, core 3, others ~16) | ~104 | PARTLY: "Hybrid: 13 tickets" and RETRO/SKILL-TEST-LOG describe it; no file list. src/sync/tables.ts (boards set to 'local', log:68) and src/core/migration.test.ts / db.ts (new DB version) not named in handoff |
| i18n en/es/hi | 16 | MISSING (covered by "texts in every language" only in builder.md) |
| e2e specs + helpers | 11 | named only as "48/48 new browser tests" |
| public/excalidraw-assets fonts (11), public/theme-boot.js | 12 | handoff Pending 6 "only 2 of 9 Excalidraw fonts self-hosted"; files not named |
| package.json, package-lock.json (adds @excalidraw/excalidraw ^0.18.0; lockfile 6,136-line churn) | 2 | MISSING (new dependency never named) |
| .claude/skills modified (29 skills got disable-model-invocation or text) | 29 M | PARTLY: Pending 1 "R3 callable list", Pending 4; no list of which skills changed |
| .claude/skills new: verify (8 files), add-plugin | 9 | named |
| .claude/agents (builder, reviewer, 2 thermo) | 4 | PARTLY: Pending 1 "builder/reviewer lines"; thermo `effort: medium` MISSING |
| .claude/hooks (guard-rules.mjs new, guard-tests.mjs modified) | 2 | PARTLY: "guards" in Pending 1; guard-tests.mjs change not named |
| .claude/settings.json (deny rules rm -fr, push to main, 6 connector names, ask rules, 2 new hooks) | 1 | MISSING by file; "guards" in Pending 1 only |
| CLAUDE.md (+14 lines "Agent skills" section) | 1 | MISSING (CLAUDE.md is on D's "must not change without owner's yes" list; changed in copy only) |
| docs/agents/*, GLOSSARY.md, docs/LICENCES.md, docs/features/parts/new-db-table.md, docs/design/approved-pictures.txt, scripts/sandbox/attack-hooks.mjs | 8 | attack-hooks.mjs named; the other 7 MISSING |
| HANDOFF-night-test.md, HOW-TO-USE.md, SKILL-TEST-LOG.md | 3 | named |
| .scratch (DECISION-PICKS, PERFORMANCE, REAL-APP-RESULTS, RETRO, perf.cjs, round1/2-attack.txt) | 7 | first four named; perf.cjs and round attack txt MISSING |
| .scratch/obsidian-hybrid (spec, 13 tickets, reviews, thermos, BRIEF-COMMON, grilling) | 20 | named ("spec, 13 tickets, reviews"); BRIEF-COMMON.md, grilling.md, thermos-*.md not named |
| .scratch-out/demo (10 pictures) | 10 | named |
| .scratch-out other (shots 16, verify 11, build/lint/shots/sp txt, shots.cjs) | ~21 | MISSING (output logs) |
| rules/ | 0 | n/a: no rules/ file changed (consistent with "rule changes wait for owner") |
| deleted/renamed files | 0 | n/a |

## Pending list of the handoff against D
- Already answered in D but listed open in the night handoff: Pending 5 (GitHub "require a pull request"): DR rule 5 says done and checked 10 Dec. Pending 4 (R3 answer C needs the callable list): R3 itself is answered (C); only the mechanism is open in D ("small-yeses round"), so consistent.
- Answered in D, shown as open picks in DP: R3, D5-D7, D8, D9, D10 (row 26); D10 contradicts the answer.
- Open in D, absent from this handoff and DP: D4 hook (builders cannot edit Opus's tests), D22 three extra push-guard blocks, D14, D17, the `/model` Fable question, merge gaps (clash answers/pstack onto skills branch, step 2b, test-writer.md and part-manager.md, Matt's setup, Spec Kit section, branch checks), the one-rule-book write-up. DP lists D11-D23 but not D14, D17, D1-D4, D22.
- Open here, not in D: items 2, 3, 6, 7, 8 of the night handoff (start-up size, Graphite default, UI issues, iPad tests, video-editor reuse) are new, no conflict.

## Missed (evidence shows it, text omits it) and contradictions
- DP D10 "A: move each check, never delete" contradicts DR D10 (owner chose pstack version, tests pinned only to inside wiring may be removed, with a removed-tests list). DP D8 adds /mp-code-review once per round; DR D8 C gates per part by the reviewer agent only and /thermos at release. DP R2-5 "GitHub half needs your yes" is already done (row 7).
- The copy changed CLAUDE.md and .claude/settings.json although DH says both must not change without the owner's yes (copy only, so not a breach, but the handoff never names either file).
- Settings gained 6 connector deny names, 6 ask names and rm -fr variants: this is the "later, on the owner's yes" item of DR rules 3/4, done in the copy and not mentioned in the handoff.
- 29 skills were switched to by-name only (49 total) versus "the other 27" in DP; verify skill is on, add-plugin is by name.
- Only grilling's box is titled "Owner's rules"; the other five say "Owner's rule".
- /thermos ran as general-purpose agents (the custom agent type did not exist in that session) and "R3 would break /thermos" was found (SKILL-TEST-LOG:172-173); neither is in the chat text.
- Round 1: 5 failures found only by the full suite; every ticket exceeded the 100K-token window (median ~135K): not in the chat text.
- Spec Kit was not run end to end (needs PowerShell); chat says "your merged skills" without that limit.
- The approved-pictures list points at a folder that does not exist.

Count check: rows 68 (row 4 is a skipped plan sentence kept as a row for traceability, so 67 counted rows + 1 skipped). Sentences in slice: 68 rows + skipped 0 additional = 68 (DP:3 intro 4 sentences, DP table rows, DH Answered/Pending, Chat) ; table cells with worries/pros-cons (opinions) were not counted. Three numbers: rows 68 | skipped (opinions, headings, worry cells, plans) not counted individually, 1 listed (row 4) | sentences in slice = 68 + skipped opinions. The exact sentence total could not be matched because the table cells are fragments; this is a limit of the count check.
