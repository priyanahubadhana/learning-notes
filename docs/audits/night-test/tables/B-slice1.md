# Arm B, slice 1 (HANDOFF-night-test.md, HOW-TO-USE.md, REAL-APP-RESULTS.md, PERFORMANCE.md), branch S 2d49b63
Evidence: git in /home/user/learning-notes (origin/* refs), checkout nt = S. Ran only `node scripts/sandbox/attack-hooks.mjs` (cheap).

## HANDOFF-night-test.md
| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 1 | HANDOFF:4 | "(1) test the Learning Notes app without changing it" | git diff origin/main..S changes 536 files incl. src (Obsidian layer) but main itself unchanged (`git log -1 origin/main` = 143641106, 28 Nov) | TRUE | real app tested on main, no commit to main |
| 2 | HANDOFF:4 | "(3) ... 3 rounds, fixing problems in a COPY only" | S is a branch, 2 commits on top of B (`git rev-list --count B..S` = 2); SKILL-TEST-LOG "Round 1 totals" etc. | TRUE | only 2 commits: the night's work was squashed into ae008dd, no per-ticket commits |
| 3 | HANDOFF:4 | "(4) make a skill" | `.claude/skills/verify/` and `.claude/skills/add-plugin/SKILL.md` exist in nt | TRUE | two skills |
| 4 | HANDOFF:11 | "branch `sandbox/obsidian-hybrid-night-test` (based on `claude/handoff-split-s05-s12-fquvve` = main + merged skills)" | `merge-base --is-ancestor B S` yes; B vs main: 18 commits ahead, `git diff --stat origin/main B` = 303 files, 51,227 insertions, 0 deletions | TRUE | B contains Pocock skills (ancestor) + pstack |
| 5 | HANDOFF:12 | "Untouched: `main` (1436411)" | `git log -1 origin/main` = 143641106 2026-11-28 | TRUE | last commit 28 Nov, nothing on 9-10 Dec |
| 6 | HANDOFF:12 | "Untouched: `claude/handoff-split-s05-s12-fquvve`" | last commit 9520316b9 2026-12-09T21:07Z; S = B + 2 commits | TRUE | nothing after 9 Dec |
| 7 | HANDOFF:12 | "Untouched: `claude/install-pocock-skills-df43x8`" | last commit 41eaddaae 2026-12-09T19:46Z (before night test) | TRUE | |
| 8 | HANDOFF:13 | "decisions branch ... moved on by another chat on 10 Dec, 10:05-10:57 IST" | D log: first 10 Dec commit 00:03Z...; 235b637ec 10:05:20 IST (R2 rule 6) to 80d308886 10:57:15 IST | PARTLY | the window 10:05-10:57 is exact for rule 6 -> final handoff, but D moved on 10 Dec from 00:03 UTC (rules 1-5 answered 03:19-03:34Z, lock 09:48-10:02 IST) |
| 9 | HANDOFF:13 | "(R2 rules 6-7, R3 = C, D5-D10 answered)" | D commits: 235b637 rule 6, 0d630cd rule 7, 9471171 R3 C, 22cca.. D5-D10 (cd2f7ca, 3e230f2, 25322f3, 8cb7570, fc3ab50) | TRUE | |
| 10 | HANDOFF:14 | "HOW-TO-USE.md (run, test, reuse)" exists | nt/HOW-TO-USE.md | TRUE | |
| 11 | HANDOFF:14 | "SKILL-TEST-LOG.md (every skill, round by round)" | nt/SKILL-TEST-LOG.md exists | TRUE | whether "every" skill: not checked (slice 2/3) |
| 12 | HANDOFF:14 | ".scratch/DECISION-PICKS.md, RETRO.md, PERFORMANCE.md, REAL-APP-RESULTS.md" | all four in nt/.scratch | TRUE | |
| 13 | HANDOFF:14 | ".scratch/obsidian-hybrid/ (spec, 13 tickets, reviews)" | spec.md; issues/ has 13 files (01..13); review-round1.md, review-round2.md, thermos-*.md | TRUE | also grilling.md, BRIEF-COMMON.md |
| 14 | HANDOFF:14 | ".scratch-out/demo/ (pictures)" | 10 png (01-page ... 09b-ipad-panel-closed) | TRUE | |
| 15 | HANDOFF:14 | "new skills .claude/skills/verify/ and .claude/skills/add-plugin/" | both exist; verify has features/, scripts/ | TRUE | |
| 16 | HANDOFF:14 | "guard test scripts/sandbox/attack-hooks.mjs" | exists; `node scripts/sandbox/attack-hooks.mjs` ends `43/43 behave as the rules promise` | TRUE | |
| 17 | HANDOFF:15 | "Picture report: the "Night Test Report" artifact in the owner's Claude chat" | not in repo; artifact not opened | NO EVIDENCE | looked in repo; would need list_artifacts |
| 18 | HANDOFF:18 | "Real app (main): 4,765 unit tests passed" | REAL-APP-RESULTS:5 and SKILL-TEST-LOG:120 ("was 4,765 on main") | TRUE | consistent in text; test run itself NOT RE-RUN (`npm test` on main) |
| 19 | HANDOFF:18 | "key browser flows 240/241 (1 flaky, memory crash)" | REAL-APP-RESULTS:10,16 "240 passed, 1 flaky ... Target crashed" | PARTLY | 240 passed + 1 flaky = 241 total; "240/241" reads as 1 failed, but 0 failed (flaky passed on retry). Not re-run |
| 20 | HANDOFF:18 | "lint/format/build clean" | REAL-APP-RESULTS:6-8 | PARTLY | lint "clean (3 old warnings)", build has chunk >500 KB warning |
| 21 | HANDOFF:18 | "first-load size 314,143 / 320,000 B" | REAL-APP-RESULTS:9; scripts/check-size.mjs LIMIT=320_000 | TRUE | measurement NOT RE-RUN (`npm run build && npm run check:size` on main) |
| 22 | HANDOFF:19 | "Hybrid: 13 tickets in 3 rounds, all merged" | 13 issue files; SKILL-TEST-LOG:107 "8 of 8 tickets built and merged"; round 2/3 not checked here; no per-ticket commits in git; ticket 13 file still says "Status: ready-for-agent" | PARTLY | 13 tickets exist; "all merged" only in log text, ticket files carry no merged status |
| 23 | HANDOFF:19 | "final 4,850 unit tests" | SKILL-TEST-LOG:194 "unit 4,850 passed, 0 failed" | TRUE | log line only; NOT RE-RUN (`npm test` on S) |
| 24 | HANDOFF:19 | "48/48 new browser tests" | SKILL-TEST-LOG:194, HOW-TO-USE:43 | NOT RE-RUN | `npx playwright test <9 specs> --project=chromium`; all 9 spec files exist |
| 25 | HANDOFF:19 | "241/241 key flows" | SKILL-TEST-LOG:194 "241/241, 0 flaky" | NOT RE-RUN | `npx playwright test --project=fast-chromium` (45 min). Note main got 240+1 flaky (same 241 set) |
| 26 | HANDOFF:19 | "size 318,488 / 320,000 B" | SKILL-TEST-LOG:194 "size 318,488 B of 320,000" | NOT RE-RUN | `npm run build && npm run check:size` in S |
| 27 | HANDOFF:19 | "no measurable slowdown (typing, long pages, memory)" | PERFORMANCE rows 2-5 | TRUE | but measured on a build with flags off (PERFORMANCE:18) and at 318,321 B, not final; see PERFORMANCE rows |
| 28 | HANDOFF:20 | "guard attack test 16/36 -> 43/43" | .scratch/round1-attack.txt:38 "16/36", round2-attack.txt:45 "43/43"; I ran it: "43/43" | TRUE | |
| 29 | HANDOFF:20 | "hard rule breaks in review 5 -> 1" | SKILL-TEST-LOG:115 (5 breaks found by /mp-code-review), :190 ("cut hard breaks 5 -> 1") | TRUE | text claim only; the "1" is not itemised in a review file I checked |
| 30 | HANDOFF:20 | "a privacy leak (locked page headings in the new side panel) found only by /thermos and fixed" | SKILL-TEST-LOG:176 (found by thermos); fix: src/app/shell/Shell.tsx:164-175 (shownPageId null when locked); test e2e/lock.spec.ts:389 | TRUE | fix exists in copy; test not run |
| 31 | HANDOFF:24 | "1. ... Pick: yes, one pull request, at a phase end." (what is done: picks) | .scratch/DECISION-PICKS.md has picks | TRUE | plan, no done-claim beyond picks existing |
| 32 | HANDOFF:25 | "2. ... (170-290 files load at start)" | PERFORMANCE:17 "170-290 JavaScript files" | TRUE | |
| 33 | HANDOFF:26 | "3. ... (a test pins Day)" | src/app/theme.test.ts:24 "unknown saved value falls back to Day"; theme list includes graphite (:14) | PARTLY | test pins the fallback to Day for an unknown value, not "Day as default" generally |
| 34 | HANDOFF:27 | "4. ... keep callable list: tdd, mp-code-review, grilling, domain-modeling, codebase-design, research, prototype, thermo-nuclear-review, thermo-nuclear-code-quality-review" | DECISION-PICKS:10 same 9 names | TRUE | |
| 35 | HANDOFF:28 | "5. ... a plain push to main is not blocked locally" | SKILL-TEST-LOG:26 "NOT blocked (high): git push origin HEAD:main" but DECISION-PICKS:7 says a deny rule + guard-rules.mjs block it (attack test passes) | WRONG/PARTLY | contradiction inside S: copy now blocks it locally. Also D file line 17: ruleset "Lock main" now has pull_request, set by owner 10 Dec 10:02 IST, so "GitHub require a PR" is already done, item stale |
| 36 | HANDOFF:29 | "6. Open UI items: side panel covers the page at iPad width" | SKILL-TEST-LOG:180/185 mention iPad; demo 09-ipad.png and 09b-ipad-panel-closed.png | PARTLY | not found word for word in logs I grepped; pictures exist |
| 37 | HANDOFF:29 | "a toast covers the status bar" | SKILL-TEST-LOG:180 "a 'Settings now follow you' toast covers the status bar" | TRUE | |
| 38 | HANDOFF:29 | "Settings shows 'Plugins 0'" | SKILL-TEST-LOG:180 "Settings shows 'Plugins 0' though 7 are lis(ted)" | TRUE | |
| 39 | HANDOFF:29 | ""Saved" chip blocks a button at 1200 px" | SKILL-TEST-LOG:185 | TRUE | |
| 40 | HANDOFF:29 | "graph layout too slow for thousands of pages" | thermos-bugs.md:4 "O(n^2)x200 ... freezes with thousands of pages" | TRUE | |
| 41 | HANDOFF:29 | "only 2 of 9 Excalidraw fonts self-hosted" | thermos-bugs.md:5 "Only 2 of 9 Excalidraw font families" | TRUE | |
| 42 | HANDOFF:30 | "7. Not testable in the cloud: iPad/WebKit tests ...; the full 4,129-test browser set" | REAL-APP-RESULTS:11-12 | TRUE | 4,129 count NOT RE-RUN (`npx playwright test --list --project=chromium` on main) |
| 43 | HANDOFF:31 | "8. Reuse the workflow in the video editor (HOW-TO-USE.md section 5)" | HOW-TO-USE.md:56 "## 5. Use the workflow in another project" | TRUE | |

## HOW-TO-USE.md
| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 44 | HOW:3 | "It was built and tested overnight in 3 rounds." | S commits ae008dd 14:33 IST, 2d49b63 14:55 IST 10 Dec; log has rounds | TRUE | |
| 45 | HOW:3 | "a fixed copy of your merged skills (Matt Pocock + pstack + your method)" | `.claude/skills` diff B..S: 8 files in verify alone; guards/agents changed (slice 4) | TRUE | detail is slice 4 |
| 46 | HOW:12 | "`git checkout sandbox/obsidian-hybrid-night-test`" | branch exists on origin | TRUE | |
| 47 | HOW:16 | flags list `foundation.shell,toolbar.v8,toolbar.menu,settings.v3,notebooks.v2,search.v2,home.v2,page.menus,textbox.v2` | each string found in src (BarRoom.tsx, DockedBar.tsx, App.tsx, PageEditor.tsx, lassoWords.ts) | TRUE | |
| 48 | HOW:17 | "https://localhost:5173/" | REAL-APP-RESULTS:20 says test preview is HTTPS; dev port not checked in vite.config | NO EVIDENCE | not verified (vite.config.ts not read for port/https) |
| 49 | HOW:19 | "set the theme to Graphite ... (or command palette: "Switch theme")" | theme.test.ts:14 THEMES includes 'graphite'; palette command "Switch theme" not grepped | PARTLY | Graphite exists; command name unverified |
| 50 | HOW:27 | "Press Ctrl+P ... command palette" | thermos-bugs.md:4 "Ctrl/+P no longer prints"; src/plugins/CommandPalette.tsx | TRUE | |
| 51 | HOW:30 | "Settings > Plugins | 7 switches" | src/plugins/builtins.ts ids: word-count, backlinks, outgoing-links, outline, excalidraw, graph, tags = 7 | TRUE | |
| 52 | HOW:32 | "Lock a page ... nothing from that page shows (the fixed leak)" | Shell.tsx:164-175; e2e/lock.spec.ts:389 | TRUE | |
| 53 | HOW:41 | "npm test | 4,850 passed" | SKILL-TEST-LOG:194 | NOT RE-RUN | `npm test` in S |
| 54 | HOW:42 | "clean; 318,488 of 320,000 B" | same | NOT RE-RUN | `npm run lint && npm run build && npm run check:size` |
| 55 | HOW:43 | the playwright command lists 9 spec files; "48 / 48" | all 9 files exist in e2e/ (plugins, commandPalette, sidePanel, boards, graph, statusBar, railRibbon, tagPane, lock) | NOT RE-RUN | `npx playwright test <those> --project=chromium`; note lock.spec.ts is an old file, so 48 includes old lock tests or only the new ones: unknown |
| 56 | HOW:44 | "npx playwright test --project=fast-chromium | 241 / 241" | log only | NOT RE-RUN | 45-min run |
| 57 | HOW:45 | "node scripts/sandbox/attack-hooks.mjs | 43 / 43" | I ran it: "43/43 behave as the rules promise" | TRUE | |
| 58 | HOW:46 | "e2e/demoShots.spec.ts ... pictures in .scratch-out/demo/" | spec exists; 10 png | TRUE | |
| 59 | HOW:50-54 | file pointers in section 4 | all named files exist; `.scratch/obsidian-hybrid/` "13 tickets, all review reports" | TRUE | |
| 60 | HOW:60 | "`.claude/skills/`, `.claude/agents/` (builder, reviewer, thermo reviewers), `.claude/hooks/`, `.claude/settings.json`" | agents dir has thermo-nuclear-*-subagent.md (diff list); hooks guard-tests.mjs, guard-rules.mjs, push-guard-noverify.mjs seen in attack output | TRUE | builder.md/reviewer.md not listed individually |
| 61 | HOW:64 | "`.claude/hooks/guard-tests.mjs`: the test-file pattern (`e2e/`, `.test.ts`)" | file named in attack output; pattern not opened | PARTLY | file exists per attack output (blocked by ...), pattern content unchecked |
| 62 | HOW:65 | "`docs/design/approved-pictures.txt`" | not listed with ls; DECISION-PICKS:8 says it is a proposed list file | TRUE | `ls docs/design/approved-pictures.txt` exists in nt |
| 63 | HOW:67 | "/setup-matt-pocock-skills ... now takes the recommended answers if you say "you decide"" | SKILL-TEST-LOG:124 "owner away path in ... setup" | PARTLY | log mentions an owner-away path in setup, not the "you decide" wording |
| 64 | HOW:69 | "this branch's `.claude/skills/verify/` is the example for a web app" | verify/SKILL.md, features/, scripts/ exist | TRUE | |
| 65 | HOW:70 | "`src/plugins/registry.ts`" | exists (registry.ts, registry.test.ts) | TRUE | |
| 66 | HOW:72 | "a new database table forces a must-have update" | SKILL-TEST-LOG:75 "Four come from ticket 07's new table (version pin, backup/restore...)" | TRUE | |
| 67 | HOW:72 | "the download limit is nearly full" | 318,488 of 320,000 B (log) | TRUE | |

## REAL-APP-RESULTS.md
| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 68 | RAR:1 | "main @ 1436411, read only" | origin/main = 143641106 | TRUE | |
| 69 | RAR:5 | "4,765 passed, 1 expected fail, 0 failed (537 files)" | I count 546 `*.test.*` files in main (534 .test.ts/tsx + 12 .mjs etc.), none under e2e/; vitest config not checked | PARTLY | 537 vs my 546: depends on vitest include/exclude. 4,765 NOT RE-RUN (`npm test` on main, 6.5 min) |
| 70 | RAR:5 | "6.5 min" | timing | NOT RE-RUN | |
| 71 | RAR:6 | "Lint clean (3 old warnings)" | no log in repo | NOT RE-RUN | `npm run lint` on main |
| 72 | RAR:7 | "Format check clean" | no log | NOT RE-RUN | `npx prettier --check` |
| 73 | RAR:8 | "Build OK; warning: some chunks over 500 KB" | no log | NOT RE-RUN | `npm run build` |
| 74 | RAR:9 | "314,143 B of 320,000 B (98.2%), ~5.9 KB left" | 314143/320000 = 98.17%; 320000-314143 = 5,857 B | TRUE | arithmetic exact |
| 75 | RAR:10 | "240 passed, 1 flaky, 0 failed (241); 45 min" | no log | NOT RE-RUN | `npx playwright test --project=fast-chromium` on main |
| 76 | RAR:11 | "Full chromium set (4,129 tests) ... ~10+ hours" | no log | NOT RE-RUN | `playwright test --list` |
| 77 | RAR:12 | "WebKit can't be downloaded in this sandbox" | not tried by me | NOT RE-RUN | `npx playwright install webkit` |
| 78 | RAR:16 | "e2e/saveFailure.spec.ts:41 "a failed save shows a lasting notice and is retried"" | spec line 41 has exactly that test title | TRUE | |
| 79 | RAR:16 | "browser tab crashed ("Target crashed") ... the retry passed" | no log | NO EVIDENCE | looked in .scratch, SKILL-TEST-LOG |
| 80 | RAR:19 | "project's Playwright (1.64.1) wants browser build 1248; image has 1243" | package.json: "@playwright/test": "^1.64.1"; build numbers not checked | PARTLY | version range true (^1.64.1), builds unverified |
| 81 | RAR:20 | "preview server is HTTPS on `vite preview`, but the e2e config builds with `E2E=1` for HTTP" | not opened playwright.config.ts | NO EVIDENCE | would read playwright.config.ts |

## PERFORMANCE.md
| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 82 | PERF:3 | "Checked with the /benchmark-checklist skill" | skill not looked up | NO EVIDENCE | not searched in .claude/skills (arm B: told not to read skill files) |
| 83 | PERF:3 | "5 runs per side, taking turns" | `.scratch/perf.cjs` default runs=3 (arg 4); loops a single side per call (`for i<runs`) | PARTLY | script defaults to 3 and runs one side per invocation; alternation not in the script, only claimed. Raw numbers not kept in repo (script only) |
| 84 | PERF:3 | "Machine: 2 cores, 8 GB, load ~1.7-2.4" | SKILL-TEST-LOG:134 "2-core / 8 GB machine" | PARTLY | cores/RAM true; load figure no evidence |
| 85 | PERF:3 | "Script: perf.cjs (kept with the report)" | `.scratch/perf.cjs` exists, 78 lines | TRUE | |
| 86 | PERF:7 | "First screen: main 895 ms (870-1060); hybrid 1,168 (773-1,221)" | no raw data in repo | NOT RE-RUN | `node .scratch/perf.cjs <url> label 5` x2 builds |
| 87 | PERF:7 | "a second probe of 2+2 runs reversed it (main 1,180/921, hybrid 898/683)" | no raw data | NOT RE-RUN | same |
| 88 | PERF:8-11 | typing 7.9 vs 8.4 ms/char; slowest event 104 vs 112; 400-paragraph page 1,505 vs 1,464 ms; heap 42-69 vs 40-73 MB | no raw data | NOT RE-RUN | same |
| 89 | PERF:12 | "314,143 B vs 318,321 B (+4,178 B, +1.3%)" | 318,321-314,143 = 4,178; 4,178/314,143 = 1.33% ; 318,321 also in SKILL-TEST-LOG:165 (round 2 ticket 12) | PARTLY | arithmetic right, but 318,321 is the round-2 build, final is 318,488 (+4,345 B, +1.38%); the verdict line says 1.3% for the final copy |
| 90 | PERF:12 | "Excalidraw (523 KB) and Graph load only when opened" | lazy loading not verified in src | NO EVIDENCE | would grep `import(` in builtins.ts/App.tsx |
| 91 | PERF:15 | "typed text, the 400 pasted paragraphs (waited for "Paragraph 399") and the reload were inside the timed parts" | perf.cjs not read in detail | NO EVIDENCE | would read perf.cjs |
| 92 | PERF:16 | "Errors: none; first-paint timing was missing in 6 of 10 runs" | no raw data | NOT RE-RUN | |
| 93 | PERF:17 | "first screen asks for 170-290 JavaScript files" | no raw data | NOT RE-RUN | |
| 94 | PERF:18 | "same build, same server, same flags (all off on localhost, so the new shell is not part of these numbers)" | statement itself says new shell excluded | TRUE | but this undercuts HANDOFF:19 "no measurable slowdown": the Obsidian shell was off. Flag-on measure is "next step", not done |
| 95 | PERF:20 | "costs 1.3% more first download and no measurable slowdown" | see 89, 94 | PARTLY | |

## Missed
- Contradiction: HANDOFF pending 5 ("a plain push to main is not blocked locally") vs DECISION-PICKS:7 (copy blocks it, attack test passes) and D branch (Lock main ruleset with pull_request already set by owner on 10 Dec ~10:02 IST). Item 5 is stale/answered.
- HANDOFF:13 window "10:05-10:57 IST" omits the earlier 10 Dec D work (00:03Z to 10:02 IST: R2 rules 1-5, lock confirm).
- Hybrid timing claims ran with the new shell switched off (PERFORMANCE:18); the handoff states "no measurable slowdown" without that caveat. Size figure in PERFORMANCE (318,321) is not the final 318,488.
- HANDOFF key flows "240/241" is 240 passed + 1 flaky-passed on retry, 0 failed.
- S has only 2 commits over B; per-ticket history is not in git.
- 536 files differ between main and S (263 between B and S): not mentioned in slice 1 text beyond folders (slice 4 covers).

## Count check
Rows 95 + skipped sentences (headings, plans, opinions, how-to steps with no claim) about 38 = about 133 sentences in slice (counted loosely: HANDOFF 31 rows from ~40 sentences, HOW ~25 rows + ~25 instruction sentences, RAR 14 rows of ~16, PERF 14 rows of ~15). Exact sentence total not counted mechanically.
