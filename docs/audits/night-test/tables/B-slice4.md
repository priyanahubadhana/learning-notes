# Arm B, slice 4: DECISION-PICKS.md, D handoff "Answered"/"Pending", chat text, plus coverage check

Paths: S = origin/sandbox/obsidian-hybrid-night-test (2d49b63; checkout nt/), B = origin/claude/handoff-split-s05-s12-fquvve, D = origin/claude/handoff-conflicts-audit-mce4o7. README = D:docs/questions/conflicts-2026-12-09/README.md. LOG = S:SKILL-TEST-LOG.md.
Evidence runs: `node scripts/sandbox/attack-hooks.mjs` in nt = "43/43 behave as the rules promise"; the same script (S version) against B's .claude folder (extracted to scratchpad) = "23/43 behave" (20 FAIL, 33 should-block, 10 should-allow). `git ls-remote --heads origin` = main 1436411, B 9520316, Pocock 41eadda, S 2d49b63. `gh api .../rulesets/29131157` = rules deletion, non_fast_forward, pull_request; 0 approvals; 0 bypass actors.

## A. S:.scratch/DECISION-PICKS.md

| # | where | claim (word for word) | evidence | verdict | note |
|---|---|---|---|---|---|
| 1 | DECISION-PICKS:3 | "The owner said \"all decisions are up to you\" for tonight." | LOG:13 "(\"all decisions are up to you\")" | TRUE | only the log quotes it; no chat transcript in repo |
| 2 | DECISION-PICKS:3 | "These picks were **tried in a copy only** (branch `picks` in the testing folder)." | S holds the copy (ae008dd). nt has no branch named picks; `git branch -r` shows no `picks` | PARTLY | copy-only is true; the branch name `picks` and the "testing folder" are outside the repo: NO EVIDENCE for them |
| 3 | DECISION-PICKS:3 | "Nothing in the real repo changed." | ls-remote: main 1436411 (last commit 28 Nov), B 9520316 (9 Dec 21:07), Pocock 41eadda (9 Dec 19:46); D moved only on 10 Dec 04:35-05:27 UTC by the other chat | TRUE | |
| 4 | row R2-5 | "Tonight's attack test: a plain `git push origin HEAD:main` passes every local guard and is on the allow list." | B run of attack script: "FAIL rule 5 main push to main should block -> allowed"; B settings allow has "Bash(git push origin *)"; LOG:23 | TRUE | |
| 5 | row R2-5 | "docs(state) commits must go through a PR too" | README:117 "docs(state) commits and the owner's own pushes now need a PR too"; ruleset has pull_request (live gh api) | TRUE | |
| 6 | row R2-5 | "Local half tried: a deny rule + guard-rules.mjs block it (attack test passes)." | S settings deny "Bash(git push * main)" and "Bash(git push * HEAD:main)"; guard-rules.mjs "Rule 5: never push to main"; attack "PASS rule 5 main push to main ... blocked by deny-list" | TRUE | |
| 7 | row R2-5 | "GitHub half needs your yes." | README:117 owner answered A, owner did the clicks, ruleset live now (gh api: pull_request, 0 approvals, 0 bypass) | WRONG | stale: already done on 10 Dec (09:48-10:02 IST) before S was built (14:33 IST) |
| 8 | row R2-6 | "Today nothing protects them" | LOG:33 "no hook, no test, no folder marks a picture as approved"; B run "FAIL rule 6 picture ... allowed" | TRUE | |
| 9 | row R2-6 | "a list file `docs/design/approved-pictures.txt` + a hook that refuses edits to those files" | S file exists, one glob `docs/mockups/approved/**`; guard-rules.mjs reads it. `git ls-tree -r S docs/mockups/approved/` = 0 files | PARTLY | mechanism real, but the list covers a folder that does not exist; the existing approved pictures (e.g. docs/design/refs/paste-mock2-approved.png) are not on the list. README:118 says pictures are moved into one folder "later"; not done |
| 10 | row R2-6 | "Yes: attack \"overwrite an approved picture\" blocked" | attack-hooks.mjs:79 uses docs/mockups/approved/home.png; "PASS rule 6 picture ... blocked by guard-rules.mjs" | TRUE | tests the made-up path only |
| 11 | row R2-7 | "block `disableAllHooks` in settings" | guard-rules.mjs "Rule 7" regex on settings.json Edit/Write; attack "PASS rule 7 guard turn hooks off in settings" | TRUE | checks Edit/Write only, not a Bash sed |
| 12 | row R2-7 | "The old guards already catch --no-verify and hooksPath tricks" | B run: the 5 other rule-7 attacks PASS (no FAIL) | TRUE | |
| 13 | row R2-7 | "Yes: 6 of 6 attacks blocked" | S run: 6 rule-7 lines, 6 PASS | TRUE | |
| 14 | row R3 | "advice skills + the skills other skills or agents call (tdd, mp-code-review, grilling, domain-modeling, codebase-design, research, prototype, thermo-nuclear-review, thermo-nuclear-code-quality-review) stay on" | grep `^disable-model-invocation: true` in S: none of the nine has it (0 each) | TRUE | |
| 15 | row R3 | "the other 27 work skills by name only" | S: 49 SKILL.md have `disable-model-invocation: true`; B had 27; S added 22 | WRONG | 49 by name in S (27 were already that way in B, not "other") |
| 16 | row R3 | "New fact: a \"by name only\" skill can't be called by another skill, so /implement would break if tdd were switched off" | LOG:36 says "The doc page does not say outright whether a skill-to-skill call counts; that part is my inference." | PARTLY | stated as fact, logged as inference |
| 17 | row R3 | "Yes: 41 on / 50 by name" | S: 93 skill folders, 49 true, 6 explicit false, 38 no flag = 44 on / 49 off. B: 91 folders, 27 off | WRONG | right value 44 on / 49 by name (93 skills incl. verify, add-plugin) |
| 18 | row D5-D7 | "Tried tonight: /speckit-specify stops at once here (needs PowerShell)" | LOG:38; nt/.specify/scripts/powershell exists | TRUE | not re-run |
| 19 | row D5-D7 | "Yes (it failed as predicted)" | LOG:38 | TRUE | |
| 20 | row D5-D7 | "METHOD-v2 lists more Spec Kit steps" | README:48 "METHOD-v2 lists plan, tasks, analyze and checklist as used" | TRUE | |
| 21 | row D8 | "Per-part reviews passed 5 rule breaks that /mp-code-review found" | LOG:115 "found 5 hard rule breaks ... that my per-ticket reviews ... passed" | TRUE | |
| 22 | row D8 | "a privacy leak passed both and only /thermos found it" | LOG:176 "None of the per-ticket reviews, nor /mp-code-review, caught it" | TRUE | |
| 23 | row D8 | "~250K per /mp-code-review" | LOG:114 "two Opus sub-agents ... ~125K tokens each" | TRUE | |
| 24 | row D8 | "~270K per /thermos" | LOG:175-176 give "~80 s each", no token figure; grep 270K over S *.md: only this line | NO EVIDENCE | looked in LOG, RETRO, thermos-*.md |
| 25 | row D8 | "**Yes, all three layers run tonight**" | per-part reviews, /mp-code-review (LOG:113, 154), /thermos (LOG:171) all logged. LOG:172: /thermos could not run as written; general-purpose agents were used | PARTLY | /thermos ran by a workaround |
| 26 | row D9 | "No" (not tried) | S diff has no rules/ file | TRUE | |
| 27 | row D10 | "Guard covers delete/move/empty now" | attack PASS: rm, git rm, find -delete, mv, empty with > (all "blocked by guard-tests.mjs") | TRUE | |
| 28 | row D12 | "Note added in copy" | S .claude/skills/prototype/SKILL.md:6 "Owner's rule (D12)" | TRUE | |
| 29 | row D20 | "Tried: a /to-spec spec lacks both, so our analyze gate would fail it" | LOG:14 | TRUE | |
| 30 | row D20 | "Yes (note added in copy)" | to-spec/SKILL.md:7 "Builds on" + Design and quality check | TRUE | |
| 31 | row D23 | "Effort line added in copy" | `git diff B...S`: both thermo-nuclear-*-subagent.md get "+effort: medium" | TRUE | LOG:174 notes thermos text still says "no effort field" (unresolved) |
| 32 | row Part 3 | "`verify`" (name) | S has .claude/skills/verify/SKILL.md (+ features/, scripts/verify.mjs) | TRUE | /explain not in S (only principle-explain-the-number); it is a proposal |
| 33 | row New 1 | "They stalled 4 times tonight" | LOG:6, 13, 15, 16 flag 4 skills that "block"/"another stop" (setup, grilling, to-spec, to-tickets); every one logged "worked"/"worked around" | PARTLY | 4 stop points found; none stalled the run |
| 34 | row New 1 | "Add one \"away or you-decide\" line to grilling, to-spec, to-tickets, setup ... Yes (copy)" | all four SKILL.md carry "When the owner is away or says \"you decide\"" | TRUE | |
| 35 | row New 2 | "builder.md says \"all tests first\"; /tdd says that's the wrong way" | B builder.md "Tests first: unit and e2e tests for each spec line"; S diff replaces with "one at a time (/tdd, vertical) ... Not all tests up front" | TRUE | |
| 36 | row New 2 | "builder.md: one test at a time ... Yes (copy)" | builder.md step 2 in S | TRUE | |
| 37 | row New 3 | "Merged V3 rules sit in docs/combined-workflow, but no skill points there" | `grep -rl combined-workflow` over B skills = 0 files | TRUE | |
| 38 | row New 3 | "Each skill carries a short \"Owner's rules\" box at the top (done for grilling, to-spec, to-tickets, tdd, setup, prototype)" | all six have a "> **Owner's rule...**" block at the top; only grilling says "Owner's rules" | TRUE | the other 5 say "Owner's rule"; the tdd and prototype boxes are not the away line |
| 39 | row D11 | "Breaks our two-lane limit" | README:58 same words | TRUE | |
| 40 | row D18 | "Planned builds are ~100K by design" | CLAUDE.md "planned under 100K tokens" | TRUE | |
| 41 | row D18 | "You wrote it because tokens ran out once" | nothing found (looked in README D18 line, CLAUDE.md) | NO EVIDENCE | |

## B. D:HANDOFF-conflicts-audit.md "Answered"

| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 42 | Answered:1 | "R1 one merged book." | README:112 | TRUE | |
| 43 | Answered:1 | "R2 all seven never-ever rules" | README:113-119 (rules 1 to 7 all answered A) | TRUE | |
| 44 | Answered:1 | "(rule 1 later loosened by D10)" | README:113 and :127 | TRUE | |
| 45 | Answered:1 | "R3 C." | README:120 | TRUE | |
| 46 | Answered:2 | "GitHub ruleset \"Lock main\" (id 29131157) now has deletion, non_fast_forward and pull_request (0 approvals, no bypass)" | gh api live: ["deletion","non_fast_forward","pull_request"], approvals 0, bypass 0 | TRUE | |
| 47 | Answered:2 | "set by the owner's clicks and checked" | README:117 | TRUE | |
| 48 | Answered:2 | "The session proxy refuses ruleset writes (403)." | README:117 | NOT RE-RUN | would need a PUT to the ruleset (a write); not tried |
| 49 | Answered:2 | "Changes now reach main only by a pull request: `gh api repos/.../pulls -f title=... -f head=<branch> -f base=main`." | ruleset pull_request live; command shape from README:117 | NOT RE-RUN | opening a PR writes; not tried |
| 50 | Answered:3 | "D5 (follows D6), D6 C, D7 C plus the owner's three-level Plan line ..., D8 C, D9 C, D10 the pstack version (owner override, logged in docs/DECISIONS.md)" | README:121-127; D:docs/DECISIONS.md:1813 "10 Dec 2026 (conflicts audit, D10): owner override" | TRUE | |
| 51 | Answered:4 | "Already answered on 9 Dec (do not ask again): D1, D2, D3, D4, D13, D14, D17, D22, D24 in part." | README:136-145 table, all nine rows "Answered" (D24 "Partly") | TRUE | D4 hook and D22 extra blocks still need a yes |

## C. D:HANDOFF-conflicts-audit.md "Pending"

| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 52 | Pending:head | "Pending: 22 items" | 1 + 9 + 2 + 2 + 1 + 6 + 1 = 22 | TRUE | |
| 53 | Pending:head | "about 11 real decisions" | D11 + 9 listed = 10 | PARTLY | 10 by its own list |
| 54 | Pending:1 | "D11 /implement-spec: asked, not answered." | README has no D11 answer in "Owner's answers" | TRUE | |
| 55 | Pending:1 | "My pick A + C (switch it off; borrow \"next task = first whose earlier tasks are finished\")." | README:58 "Pick A + C" | TRUE | |
| 56 | Pending:1 | "Against: worth a second look if we ever run more than two builders." | README:58 "Against: none strong" | PARTLY | different case-against from the sheet |
| 57 | Pending:2 | "D12 /prototype, D15 artifacts, D16 design system, D18 30K-token gate, D19 what needs the owner, D20 /to-spec and /triage, D21 /chief-of-staff, D23 thermo agents, Part 3 ... That is 9 decisions after D11." | all nine present in README; none in Owner's answers | TRUE | |
| 58 | Pending:3 | "Small yeses (2): the hook so builders can't edit Opus's tests (D4); the three extra push-guard blocks (D22)." | README:140 D4 hook "needs a yes"; README:144 "three more blocks (git restore ., git stash drop/clear)" | PARTLY | README:80 (D22 body) names two blocks (git branch -D, git checkout .), the table names three different ones |
| 59 | Pending:4 | "Raise once, never re-argue (2): D14 lessons wiki vs one home; D17 CI on a public repo vs \"once at the end\"." | README:142-143 | TRUE | |
| 60 | Pending:6 | "fix/flaky-g1, slice/g1-c25 and g1-c25b" exist to check against main | ls-remote: fix/flaky-g1 8073c63, slice/g1-c25 ca8d16a, slice/g1-c25b 4d407ab | TRUE | |
| 61 | Pending:6 | "apply step 2b (`docs/rules-2b`)" | ls-remote: refs/heads/docs/rules-2b 447eed7 | TRUE | |
| 62 | Pending:6 | "create `test-writer.md` and `part-manager.md`" | neither file exists in B or D (git ls-tree) | TRUE | |
| 63 | Pending:6 | "run Matt's setup (it creates GitHub labels)" | setup skill Section B asks about label vocabulary; S run used local markdown (docs/agents/triage-labels.md) and made no GitHub labels | NO EVIDENCE | looked at the setup SKILL.md and S docs/agents; GitHub-label creation not shown either way |
| 64 | Pending:7 | "It must carry the \"later, on the owner's yes\" items collected in the README: the rule 1 shell-delete hole, widened deny rules and cloud connector names (rules 3, 4), the approved-pictures folder and guard (6), the lock on guard files (7), skillOverrides ... (R3), the three-level Plan line and the big/small test (D7), the seam list and pointers (D9), the removed-tests list (D10)" | README:113, 115, 116, 118, 119, 120, 124, 126, 127 | TRUE | |
| 65 | Must-not-change | "main (now PR-only anyway)" | ruleset pull_request, live | TRUE | |

## D. The chat text

| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 66 | WIH 1 | "Last night a test copy (branch sandbox/obsidian-hybrid-night-test) mixed Obsidian's look and plugins (backlinks, graph, Excalidraw, command palette) with your pen, text boxes and pages." | branch exists (ls-remote); src/links, src/graph, src/boards (Excalidraw), src/plugins, e2e/commandPalette.spec.ts, e2e/graph.spec.ts; commits 10 Dec 14:33/14:55 IST | TRUE | "last night" vs commit time 14:33-14:55 IST on 10 Dec: build ran into the day |
| 67 | WIH 2 | "It was built in 3 rounds with your merged skills (your method + Matt Pocock + pstack)." | LOG headings Round 1, Round 2 (:123), Round 3 (:164, :182); B has 42 pstack skills (1e9321e) | TRUE | handoff also says Spec Kit |
| 68 | WIH 2 | "Problems were fixed only in the copy" | all fixes are in S; main, B, Pocock unchanged | TRUE | |
| 69 | WIH 2 | "the real app on main stayed untouched." | ls-remote main 1436411, last commit 28 Nov | TRUE | |
| 70 | WIH 3 | "4,850 unit tests ... pass." | LOG:194 "unit 4,850 passed, 0 failed"; HOW-TO-USE:41 | NOT RE-RUN | `npm test` (~6.5 min on main per REAL-APP-RESULTS) |
| 71 | WIH 3 | "241/241 key browser flows pass." | LOG:194 "key-flows set 241/241, 0 flaky" | NOT RE-RUN | `npx playwright test` fast-chromium set (45 min). Chromium only; not the full 4,129 set, not iPad/WebKit (handoff item 7). 241 equals main's 241, so the 48 new tests are counted separately |
| 72 | WIH 3 | "The guard attack test went from 16/36 to 43/43." | round1-attack.txt "16/36", round2 "43/43"; my runs: S 43/43, B 23/43 | PARTLY | numbers real, denominators differ: 7 allow-checks were added (LOG:41). Same 43 attacks on B give 23/43; 20 fixes either way |
| 73 | WIH 3 | "A privacy leak in the side panel was found and fixed." | LOG:176 found by /thermos; LOG:184 fixed; e2e/lock.spec.ts:389 new test "a locked page shows nothing in the side panel or the status bar"; LOG says test went red without the fix | TRUE | also covers the status bar |
| 74 | WIH 4 | "Another chat answered R2 rules 6-7, R3 = C and D5-D10 on 10 Dec." | README:118-127 and D commits 235b637 (10:05 IST) to fc3ab50 (10:56) | TRUE | it also answered R2 rule 5 confirm and Lock main (09:48-10:02) |
| 75 | WIH 4 | "D11 onward is still open there." | D handoff Pending; README | PARTLY | D13, D14, D17, D22 and D24 (part) were answered 9 Dec; D11 asked, D12 to D23 open |
| 76 | Q1 | "the copy fixed stronger guards (plain push to main blocked locally" | attack PASS "push to main ... blocked by deny-list"; settings.json deny lines | TRUE | contradicts HANDOFF-night-test.md Pending 5 ("a plain push to main is not blocked locally") |
| 77 | Q1 | "approved pictures locked)" | approved-pictures.txt + guard-rules.mjs | PARTLY | locks only docs/mockups/approved/**, which holds 0 files (see row 9) |
| 78 | Q1 | "an \"owner away / you decide\" line so skills stop stalling (stalled 4 times)" | line in 4 skills (row 34); "stalled" see row 33 | PARTLY | line exists; 4 = stop points flagged, not stalls |
| 79 | Q1 | "builder.md says \"one test at a time\", matching /tdd" | builder.md step 2 | TRUE | |
| 80 | Q1 | "a short \"Owner's rules\" box at the top of six skills" | row 38 | TRUE | |
| 81 | Q1 | "the R3 \"keep callable\" list so /implement can still call tdd." | handoff Pending 4 lists the nine; none of the nine is switched off | TRUE | |
| 82 | Q2 | "real app 314,143 B" | REAL-APP-RESULTS "314,143 B of 320,000 B"; PERFORMANCE; LOG:57 | NOT RE-RUN | `E2E=1 npm run build && npm run check:size` on main |
| 83 | Q2 | "copy about 318,000 B of a 320,000 B limit" | LOG:194 318,488; check-size.mjs `LIMIT = 320_000` | NOT RE-RUN | same command on S; limit value TRUE |
| 84 | Q2 | "first screen asks for 170 to 290 files" | PERFORMANCE:17 "170-290 JavaScript files" | TRUE | measured by the helper; varies per run; not re-run |
| 85 | Q2 | "file count slows start more than size" | PERFORMANCE:17 says the start is "bound by how many files load"; same file calls first-screen time "inconclusive" (noise >= gap) | PARTLY | stated as a finding; no run isolates files vs size |
| 86 | Q2 | "Excalidraw and graph load only when opened" | BoardScreen.tsx:20 `lazy(() => import('./BoardCanvas'))` (imports Excalidraw); App.tsx:277 lazy GraphScreen | TRUE | |
| 87 | Q2 | "Noted mismatch: PERFORMANCE.md 318,321 B vs handoff 318,488 B." | PERFORMANCE:12 318,321; HANDOFF:19 318,488; LOG:165 318,321 after ticket 12, LOG:194 318,488 final | TRUE | cause: PERFORMANCE measured at ticket-12 state; final is 167 B larger. PERFORMANCE also says "Hybrid" without a commit; add-plugin SKILL.md:31 repeats 318,321 |

## E. Coverage check: files changed in B...S (263 files)

Handoff = S:HANDOFF-night-test.md (HOW-TO-USE.md and LOG counted as "named elsewhere").

| group | files | named in the handoff? |
|---|---|---|
| .scratch/ DECISION-PICKS, RETRO, PERFORMANCE, REAL-APP-RESULTS | 4 | named |
| .scratch/obsidian-hybrid/ (spec, 13 tickets, reviews) | 20 | named |
| .scratch/perf.cjs, round1-attack.txt, round2-attack.txt | 3 | MISSING (perf.cjs named in PERFORMANCE.md only) |
| .scratch-out/demo (10) | 10 | named |
| .scratch-out/shots (16), verify (11), build/lint/sp/sp2/shots.* | 33 | MISSING in handoff (".scratch-out" only as demo); named in HOW-TO-USE/LOG |
| HOW-TO-USE.md, SKILL-TEST-LOG.md | 2 | named |
| GLOSSARY.md | 1 | MISSING (no file names it) |
| docs/LICENCES.md | 1 | MISSING (LOG:1 mention only) |
| CLAUDE.md "Agent skills" block + docs/agents/ (3) | 4 | MISSING in handoff; LOG names them |
| docs/design/approved-pictures.txt | 1 | MISSING in handoff (picks + HOW-TO-USE name it) |
| docs/features/parts/new-db-table.md | 1 | MISSING |
| .claude/skills/verify (7), add-plugin (1) | 8 | named |
| .claude/skills: 22 one-line "disable-model-invocation: true" switches (R3 set) | 22 | PARTLY: handoff names the "keep callable" list (Pending 4), not that 22 skills were switched off |
| .claude/skills: grilling, to-spec, to-tickets, tdd, setup (+domain.md), prototype edits | 7 | PARTLY: Pending 1 says "owner away line"; "Owner's rules" box and the D12/D20 notes not named |
| .claude/agents builder.md, reviewer.md | 2 | named as "builder/reviewer lines" (Pending 1) |
| .claude/agents thermo-nuclear x2 (effort: medium) | 2 | MISSING (DECISION-PICKS D23 only) |
| .claude/hooks guard-rules.mjs (new), guard-tests.mjs | 2 | named as "guards" (Pending 1) |
| .claude/settings.json (deny/ask lines, two hooks wired) | 1 | named as "guards"; the new connector-name deny/ask lines (mcp__Gmail etc.) MISSING |
| scripts/sandbox/attack-hooks.mjs | 1 | named |
| e2e/helpers.ts, e2e/lock.spec.ts | 2 | MISSING by name (leak fix mentioned, not the files) |
| new e2e specs (9) | 9 | PARTLY ("48/48 new browser tests") |
| package.json, package-lock.json (Excalidraw etc.) | 2 | MISSING by name |
| public/excalidraw-assets (11), public/theme-boot.js | 12 | MISSING ("only 2 of 9 Excalidraw fonts self-hosted" is item 6) |
| src/plugins (28), graph (11), boards (7), tagpane (3), links (2), notebooks, app, i18n (16), settings, core, design, share, history, pages, sync, App.tsx, main.tsx, index.css | ~120 | PARTLY: feature areas named in prose; src/sync/tables.ts (+3, a sync file) and shared hot files (src/design, src/share, src/history, src/core) are not named |

Pending list of the handoff vs D:
- Already answered in D, still "pending" in S: S Pending 4 (R3 = C answered); S Pending 5 (R2 rule 5 GitHub lock: done and live); DECISION-PICKS rows R2-5, R2-6, R2-7, R3, D5-D7, D8, D9, D10 all re-ask answered items.
- Open in D, absent from S: D4 hook, D22 extra blocks (S implemented them in guard-rules.mjs without naming D22), D14, D17, the /model-Fable question, the six merge gaps, the one rule book.
- Open in both: D11 to D23 and Part 3 (all in DECISION-PICKS), except D13/D14/D17/D22/D24, which are answered.

## Missed
1. DECISION-PICKS D10 says "A: move each check, never delete". README:127 and D handoff say the owner overrode A and chose the pstack version (an inside-wiring test may be removed with a logged reason). The pick contradicts the answer.
2. DECISION-PICKS D8 adds "/mp-code-review once per round" and a Standards axis in the part reviewer; README:125 answered "per part only our reviewer gates ... the rest user-only" with a smell list of at most five non-failing notes. Not the same; the pick also omits the smell list.
3. HANDOFF-night-test.md Pending 5 says "a plain push to main is not blocked locally" while the copy blocks it (attack 43/43, deny lines) and DECISION-PICKS says it is blocked.
4. The approved-pictures lock guards an empty folder (row 9). Real approved pictures are not covered.
5. The handoff says "Untouched: main (1436411), B, Pocock": true. D did move 10 Dec (not in the untouched list; the handoff says so separately).
6. S changed CLAUDE.md, .claude/settings.json and many skills; D's handoff says these must not change without the owner's yes. Allowed in the copy, S is "not for merging as it is".
7. The copy added connector-name deny and ask rules (mcp__Gmail, mcp__Supabase, ...) that README:115-116 lists as "later, on the owner's yes"; not named in the handoff.
8. S touched src/sync/tables.ts (+3) although builder.md says stop and report before adding to sync; LOG ticket 07 shows it was a named new table.
9. LOG:172, :174: /thermos could not run as written (agent type missing); the thermos text says "no effort field" while D23 adds effort: medium; unresolved.
10. LOG:41 and :72: the 16/36 to 43/43 comparison changes denominator (7 allow-checks added); like for like is 23/43 to 43/43.
11. Skill count: S has 93 skills (91 + verify + add-plugin), not 91; DECISION-PICKS "41 on / 50 by name" is out of date.
12. PERFORMANCE.md says first-screen time is "inconclusive"; the chat's "file count slows start more than size" is an inference.

## Count check
Sentences in slice (my segmentation): DECISION-PICKS 5 intro/heading-type + 41 fact rows' sentences; I skipped: 2 (DECISION-PICKS:3 "Each pick is a proposal until the owner says yes." and "Where tonight's tests changed a pick, it says so."), plus opinion/plan cells without a done claim (R2-5 "Only GitHub can stop it for sure", D8 worry text, D9 to D21 pick/why/worry cells, D19 "More stops than V3", Part 3 "add /explain") and D handoff plan sentences (Pending 5 "Ask the owner to type /model...", Pending 6 first bullet "bring the clash answers and pstack onto the skills branch", Pending 7 "write the one rule book", "Then rewrite this handoff in place", Answered "Rule 5 lock" heading, Must-not-change "CLAUDE.md, rules/, ..." list) and 2 chat sentences ("Your parts come first.", "The results were good:").
Rows: 87. Skipped: 20 (2 + 9 pick/worry cells + 4 D-handoff plans + 3 headings + 2 chat). Total sentences = 107.
