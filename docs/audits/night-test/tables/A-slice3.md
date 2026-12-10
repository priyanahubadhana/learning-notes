# Arm A, slice 3: SKILL-TEST-LOG.md lines 113-194 (from "/mp-code-review on all of round 1" to end) + .scratch/RETRO.md
Checkout: nt @ 2d49b63. Note: the checkout holds the sandbox as ONE squashed commit (ae008dd) on top of 9520316; no per-ticket commits or SHAs (0092750, 6df8ab6, eebcb8b) exist in any ref I can reach, so every SHA/commit claim is NO EVIDENCE. Per-ticket builder reports and reviews are not in the repo either.
Ran: `node scripts/sandbox/attack-hooks.mjs` (cheap) -> last line "43/43 behave as the rules promise".

| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 1 | SKILL-TEST-LOG.md:114 | "Ran as written: two Opus sub-agents in parallel (Standards, Spec)" | .scratch/obsidian-hybrid/review-round1.md:1 "two axes, Opus sub-agents"; sections "Standards", "Spec" | TRUE | "in parallel" matches the skill text (mp-code-review description) but nothing logs the run |
| 2 | :114 | "~125K tokens each, ~1 min each" | searched .scratch, review files, scratch-out | NO EVIDENCE | no token or timing log |
| 3 | :114 | "Report: .scratch/obsidian-hybrid/review-round1.md." | file exists, 1,648 B | TRUE | |
| 4 | :115 | "it found 5 hard rule breaks (UI reading the database directly, raw px/hex, 36 px rows, a non-RTL-safe class, copied test helpers)" | review-round1.md:4 lists 5 Hard items: (1) db in UI (2) feature-to-feature imports (3) raw px/hex (4) Sidebar rows: glyph, text-left, 36 px (5) copied e2e helpers | PARTLY | count 5 is right; the log's list leaves out item (2) feature-to-feature imports and splits item (4) into two |
| 5 | :115 | "my per-ticket reviews (Opus, reviewer.md) passed" those breaks | no per-ticket review files in .scratch/obsidian-hybrid (only review-round1/2, thermos-*) | NO EVIDENCE | |
| 6 | :115 | "reviewer.md's list ... never says 'read rules/architecture.md line by line against the diff'" | `git show 9520316:.claude/agents/reviewer.md` has 0 "Standards" lines; S adds 4 lines (git diff 9520316 HEAD --stat) | TRUE | base reviewer lacked the Standards axis |
| 7 | :115 | "The two-axis review did." (found them) | review-round1.md:4 | TRUE | |
| 8 | :116 | "the review's 'Shotgun Surgery' finding" | review-round1.md:5 "Shotgun Surgery (builtins says 'one definition, nothing else changes', but Sidebar hard-codes each plugin)" | TRUE | |
| 9 | :116 | "the registry promised 'one definition, nothing else changes' but each plugin also edits Sidebar.tsx" | same line | TRUE | |
| 10 | :117 | "The skill itself worked with no change" | .claude/skills/mp-code-review/SKILL.md untouched? `git diff 9520316 HEAD --stat` lists only agents + new files for .claude/skills/verify, add-plugin | PARTLY | no skill diff for mp-code-review seen in stat (not fully listed); "worked" not provable |
| 11 | :117 | "its only stop was 'if no fixed point, ask'" | mp-code-review/SKILL.md:19 "If they didn't specify one, ask for it." (also :32 asks where the spec is) | PARTLY | two ask-points exist (fixed point, spec location) |
| 12 | :120 | "tsc ✓ 41 s" | no log | NO EVIDENCE | |
| 13 | :120 | "lint ✓" | .scratch-out/lint.txt = warnings only (paths /home/claude/wt/t13), no errors | NOT RE-RUN | `npm run lint` |
| 14 | :120 | "build ✓ 45 s" | .scratch-out/build.txt:934 "✓ built in 6.44s" (a different, later build) | NOT RE-RUN | no round-1 build log |
| 15 | :120 | "check:size ✓ 317,202 B (was 314,143: +3,059 B ...)" | 314,143 = REAL-APP-RESULTS.md:9 and PERFORMANCE.md:12; 317,202-314,143 = 3,059 (arithmetic right); the 317,202 itself has no log | NOT RE-RUN | `npm run build && npm run check:size` on the round-1 state; S is now at later state |
| 16 | :120 | "Excalidraw and Graph are lazy" | builtins.ts uses `lazy(() => import(...))` for panels/status; PERFORMANCE.md:12 "Excalidraw (523 KB) and Graph load only when opened" | TRUE | |
| 17 | :120 | "unit tests 4,834 passed, 0 failed (550 files ...)" | no log of this run | NOT RE-RUN | `npm test` (6.5 min) |
| 18 | :120 | "was 4,765 on main: +69 new tests" | REAL-APP-RESULTS.md:5 "4,765 passed ... (537 files)"; 4,834-4,765 = 69 | TRUE | main run was 537 files, round 1 550 files; the "+69" is from different counts, ok |
| 19 | :123 | "the guard fixes (43/43 attack test)" in force | ran attack-hooks.mjs -> "43/43 behave as the rules promise"; .scratch/round2-attack.txt ends "43/43"; round1-attack.txt ends "16/36" | TRUE | round 1 was 16/36 (shows what the fix changed) |
| 20 | :123 | "the 'owner away' path in grilling/to-spec/to-tickets/setup" | grep -ci away: grilling 1, to-spec 1, to-tickets 1, setup-matt-pocock-skills 1; grilling/SKILL.md:9 text | TRUE | |
| 21 | :123 | "one-question rule" | grilling/SKILL.md:7 "one question at a time" | TRUE | |
| 22 | :123 | "vertical /tdd in builder.md" | builder.md order step 2 "(/tdd, vertical)" | TRUE | |
| 23 | :123 | "the R3 switch set" | 55 of the skills carry disable-model-invocation; no list named "R3" in the repo | PARTLY | cannot tell which set is "R3" |
| 24 | :123 | "round-1 additions to builder.md (grep names first; DB part card; re-run checks after the last edit and quote the SHA; read the architecture lines; shared e2e helpers; prove a wiring test can fail)" | builder.md "Round-2 additions": grep first, new-db-table.md, re-run + SHA, architecture lines, helpers.ts, prove wiring | TRUE | architecture item now says "written here, not 'read the file'" (round 3 wording) |
| 25 | :123 | "the Standards axis in reviewer.md" | reviewer.md "Standards axis (round-2 addition)" | TRUE | |
| 26 | :124 | "Graphite is not the default theme" | src/settings/builtinSettings.ts:131 defaultValue: 'day' | TRUE | |
| 27 | :124 | "settingsMirror.test.ts pins Day as the default on purpose" | settingsMirror.test.ts:234 `toBe(theme.defaultValue)` (not the literal 'day'); :188 writes 'day' | PARTLY | the test follows the default; it would NOT fail if the default changed. Other tests (theme.test.ts:33) use 'day' as a fallback arg only. The reason given for not changing is weaker than stated |
| 28 | :124 | "the demo opens in Graphite by a saved setting" | e2e/demoShots.spec.ts:83 `localStorage.setItem('learning-notes:theme','"graphite"')` | TRUE | |
| 29 | :125 | "Round 2 tickets 09-11 come straight from the round-1 review" | issues/09-graph-fixes.md, 10-sidebar-rows-and-tests.md, 11-polish.md match review-round1 items | TRUE | |
| 30 | :128 | "worked; made a new project skill .claude/skills/verify/ (SKILL.md + scripts/verify.mjs + a 5-feature map)" | ls .claude/skills/verify: SKILL.md, scripts/verify.mjs, features/{README,boards,graph,palette,plugins,side-panel}.md | TRUE | map has 5 features (README table 5 rows) |
| 31 | :128 | "proved it end to end: doctor ✓, journey palette→graph ✓, journey board (draw → reload → still saved) ✓" | .scratch-out/verify/*/log.txt: "page errors: 0", "PASS palette-graph", "PASS board ... 1 element(s) saved in IndexedDB" | TRUE | |
| 32 | :128 | "evidence in .scratch-out/verify/" | 5 run folders present | TRUE | |
| 33 | :129 | "the local line at the top says 'name it verify-app, not verify'; the body says 'Name it verify'" | create-verification-skill/SKILL.md:7 vs :21 | TRUE | |
| 34 | :129 | "the body says ... twice" | `grep -o "Name it" ` finds one "Name it `verify`" (:21); the path .claude/skills/verify/ also appears | PARTLY | "Name it" once, not twice |
| 35 | :129 | "I named it verify (matches the owner's plan 1M-05 and the audit's Part 3 pick)" | docs/plans/phases/phase-1m-build-machine.md:83 "1M-05 /verify project recipe"; DECISION-PICKS.md "Part 3 ... `verify`" | TRUE | |
| 36 | :130 | "links to five platform files under ../poteto-mode/references/… (Codex, Copilot, Muse, Antigravity, Freehand)" | create-verification-skill/SKILL.md:11,13,15,17,19 | TRUE | |
| 37 | :130 | "poteto-mode is not installed, so all five links are dead" | ls .claude/skills/poteto-mode: no such dir | TRUE | |
| 38 | :131 | "its first doctor draft crashed on the dev server (no version.json); fixed in the script" | first doctor log has only the header (no result); verify.mjs:57-60 handles "dev server (no version.json)" | TRUE | |
| 39 | :132 | "Excalidraw logs 4 'Permissions policy violation: unload' errors per board" | board journey log.txt: 4 occurrences | TRUE | one run |
| 40 | :133 | "the 19 new-part tests 18 passed + 1 flaky (graph keyboard walk ...)" | no log | NOT RE-RUN | `npx playwright test <new-part specs> --project=chromium` |
| 41 | :133 | "The key-flows set could not start: its build was killed for lack of memory (exit 137) while two builders were also building" | searched .scratch, scratch-out | NO EVIDENCE | |
| 42 | :133 | "a 2-core / 8 GB machine" | none | NO EVIDENCE | |
| 43 | :133 | "the method's 'two lanes in parallel'" | docs/plans/stage-1-plan.md:40 "two lanes" | TRUE | |
| 44 | :136 | "Result: PASS. All 5 acceptance lines done" (ticket 10) | issues/10 has 5 boxes (all `[ ]`, not ticked) | PARTLY | 5 lines exist; tickets are unticked, so no file proves done |
| 45 | :136 | "Sidebar.tsx no longer names any plugin" | grep -i "excalidraw, graph, boards" src/notebooks/Sidebar.tsx -> only the css import line | TRUE | |
| 46 | :136 | "44 px rows with lucide icons and RTL-safe classes" | Sidebar.tsx:546 `min-h-11 ... text-start` for plugin rows; lines 342-480 older rows still `min-h-9 ... text-left` | PARTLY | plugin rows ok; other (old) rows in the same file still use text-left and min-h-9 (coarse-pointer 44) |
| 47 | :136 | "shared helpers in e2e/helpers.ts" | e2e/helpers.ts exists | TRUE | |
| 48 | :136 | "19/19 browser tests; size 317,196 B" | no log | NOT RE-RUN | |
| 49 | :136 | "~15 min, ~118K tokens (round-1 median ~135K)" | none | NO EVIDENCE | |
| 50 | :137 | "'grep first' made it reuse/extend helpers.ts instead of copying" | builder report not in repo; helpers.ts exists | NO EVIDENCE | |
| 51 | :137 | "'prove a wiring test can fail once' was done (it broke the switch, saw red, restored)" | none | NO EVIDENCE | |
| 52 | :137 | "final checks on 0092750 with no edit after" | `git cat-file -t 0092750` -> not a valid object | NO EVIDENCE | SHA not reachable |
| 53 | :137 | "Red-first followed for both new unit tests" | none | NO EVIDENCE | |
| 54 | :138 | "the builder skipped 'read rules/architecture.md' as impractical (long file)" | none | NO EVIDENCE | |
| 55 | :138 | "put the 6 architecture lines ... into builder.md itself" | builder.md architecture bullet lists 7 items (db, tokens, lucide, RTL, 44 px, feature imports, native title) | PARTLY | done, but 7 items not 6 |
| 56 | :139 | "builder.md checklist items 3-10 are n/a for refactor tickets" | builder.md "Refactor or no-screen ticket: tick only 1, 2, 11, 14, 15, 16" | TRUE | fix already applied |
| 57 | :142 | "Graph reads through a service" (ticket 09) | src/graph/graphService.ts exists; GraphScreen.tsx has no `db.` | TRUE | |
| 58 | :142 | "hashes from routeToHash()" | GraphScreen.tsx:5,21 | TRUE | |
| 59 | :142 | "the marked dot is now 'the page you came from' (new cameFrom store ...)" | src/app/cameFrom.ts, cameFrom.test.ts | TRUE | |
| 60 | :142 | "proven by a test that went red when the wiring was cut" | none | NO EVIDENCE | |
| 61 | :142 | "no hex" | grep `#[0-9a-f]{3,6}` in GraphScreen.tsx -> none | TRUE | |
| 62 | :142 | "the graph→search import is gone" | grep import search in src/graph -> none | TRUE | |
| 63 | :142 | "size 317,250 B" | none | NOT RE-RUN | |
| 64 | :143 | "The flaky test was the test ... page order follows random ids, so 3 in 10 runs Tab left the canvas. Reproduced with retries off (3/10 failed)" | none | NO EVIDENCE | |
| 65 | :143 | "fixed, then 20/20 over 5 repeats" | none | NOT RE-RUN | `npx playwright test e2e/graph.spec.ts --repeat-each=5` |
| 66 | :144 | "Round-2 builder.md lines: 'grep first' ✓ (found routeToHash and a helper), 'SHA + build alone' ✓ (no out-of-memory kill), 'prove wiring can fail' ✓ and it exposed a real gap in the first attempt" | none | NO EVIDENCE | |
| 67 | :145 | "when Playwright's webServer build fails, it prints only 'exit 2' and hides the compile error" | playwright.config.ts:321-326 webServer = `npm run build && npm run preview`; no log of the failure | NO EVIDENCE | builder.md now carries the workaround line |
| 68 | :146 | "Possible real bug, not chased: going to the same open page by hash while on the graph may not leave the graph" | none | NO EVIDENCE | (stated as not chased, no check possible) |
| 69 | :149 | "Tokens only in all tonight's CSS" (ticket 11) | round-2 review (review-round2.md:4) "self-declared px exemption in fileTreeGraphite.css" | WRONG | the round-2 review, run on the same code, found a px exemption left in fileTreeGraphite.css |
| 70 | :149 | "3 new font-size tokens mirror existing utilities" | src/design/tokens.css:543-545 --fs-micro, --fs-small, --fs-body; review-round2.md "--fs-* tokens duplicate t-* utilities" | TRUE | |
| 71 | :149 | "tab titles can't shrink (new test proves the strip fits)" | shell.css:609-613 flex-wrap, .sp-tab "Never shrink"; test not located | PARTLY | CSS present; the "strip fits" test not found by name |
| 72 | :149 | "'Toggle side panel' offered only in the new shell (new `when` on commands, test red first)" | coreCommands.ts:26 `when: () => isOn('foundation.shell')`; builtins.test.ts:81 | TRUE | "red first" not provable |
| 73 | :149 | "swatch = token (new test)" | src/app/themeSwatch.test.ts exists | TRUE | |
| 74 | :149 | "separator through t()" | not located | NO EVIDENCE | |
| 75 | :149 | "Size 317,200 B. ~11 min, ~134K tokens." | none | NOT RE-RUN / NO EVIDENCE | size: `npm run check:size`; time/tokens: no log |
| 76 | :150 | "the Day and Sepia swatch accents don't match their tokens either (real app, low)" | none | NO EVIDENCE | not checked (would need theme.ts vs tokens.css diff) |
| 77 | :151 | "its dev-server launch worked, but `shot` could not open a screen with the side panel open, so the builder wrote its own script" | none | NO EVIDENCE | |
| 78 | :151 | "Fixed: VERIFY_LS ... added and proven (picture: side panel open under Graphite)" | verify.mjs:9,29 VERIFY_LS; .scratch-out/verify/2026-12-10T05-54-36-113Z-shot/panel-open.png + log | TRUE | |
| 79 | :151 | "A port clash came from a server a round-2 builder left running" | none | NO EVIDENCE | |
| 80 | :151 | "builder.md 'stop servers you started' (verify skill now says it)" | builder.md "Stop every server you started"; verify/SKILL.md Cleanup | TRUE | |
| 81 | :153 | table: "Round 1 (8 tickets, 104 files) / Round 2 (3 fix tickets, 36 files)" | review-round2.md:1 "36 files"; round 1 file count not in review-round1.md (header says "src + e2e") | PARTLY | 36 ok, 104 and 8/3 ticket counts: tickets 01-08 and 09-11 exist; 104 not shown |
| 82 | :155 | table: Hard rule breaks 5 vs "1 (no screenshot test for visible changes)" | review-round1.md:4 (5), review-round2.md:4 "Hard: no screenshot test ..." | TRUE | |
| 83 | :156 | table: Judgement smells 9 vs 12 | round1 judgement list: 8 items (dup hash builders, Shotgun, Data Clumps, pref stores, stale comments, swatch, ' · ' = 7-8 by `;`); round2: 12 `;`-items | PARTLY | round-1 list has 7-8 entries by my count (dup hash, Shotgun, Data Clumps, two pref stores, stale comments (2), swatch, ' · '), not clearly 9; round 2 = 12 |
| 84 | :157 | table: Spec misses / wrong 4 / 2 vs 2 / 1 | round1 Spec: Missing/partial 4 (Graphite default, shell flag + palette, screenshots, graph current) ; Wrong 2; round2 "missing 2 ... wrong 1" | TRUE | |
| 85 | :158 | "all in the polish ticket" for round 2's 2/1 | review-round2.md:8: "before picture for tab clipping; token substitutions not listed ... Wrong: token swaps" | TRUE | |
| 86 | :159 | "The round-1 hard breaks (db in UI, raw hex, 36 px rows, non-RTL class, copied helpers, feature-to-feature imports) are all gone, and none came back" | review-round2.md:8 "Still open from round 1: ... builtins→boards/graph imports"; :5 Clean "no new feature-to-feature imports"; fileTreeGraphite.css px exemption; Sidebar.tsx:342-480 still `text-left` | WRONG | feature-to-feature import (builtins→boards/graph) is still open per the same review; old text-left rows remain; "all gone" is overstated |
| 87 | :159 | "The builder.md lines added for round 2 are the likely reason" | different scopes: round 1 = 104 files, round 2 = 36 files of fix tickets that targeted exactly those items | PARTLY | not a like-for-like measure; no control, one run each (explain-the-number: the number may measure smaller, targeted scope) |
| 88 | :160 | "What's left is softer: tests that don't reset shared state, a test whose path depends on random ids, a picture step skipped on a CSS ticket" | review-round2.md:4 (setFlag/resetFlags in body; graph test branches on random ids; no screenshot test) | TRUE | |
| 89 | :160 | "→ round 3 builder.md: 'shared state in afterEach', 'no branches on random data in tests'" | builder.md "Tests: reset shared state ... in afterEach ...; no if/ternaries on random data" | TRUE | |
| 90 | :160 | "reviewer.md: 'a visible change without a before/after picture = fix item'" | grep picture in reviewer.md: no such rule (only "Look ... compare with approved picture"); builder.md has the before/after line | NO EVIDENCE | listed as a round-3 change; not in S's reviewer.md |
| 91 | :161 | "the round-1 review items that I did not turn into tickets (Graphite default, behind the shell flag, pref stores) simply stayed open" | review-round2.md:8 "Still open from round 1: Graphite not default, all behind foundation.shell, ... two hand-made pref stores" | TRUE | |
| 92 | :163 | "Ticket 12 (Tags plugin) built from the new add-plugin skill alone (no manager hints)" | add-plugin/SKILL.md exists (44 lines); src/tagpane, TagsPanel.tsx, e2e/tagPane.spec.ts | PARTLY | skill and feature exist; "no hints" unprovable |
| 93 | :164 | "Tags side-panel tab with counts (pure tested function, through a service)" | src/tagpane/tagCounts.ts, tagCounts.test.ts, tagPaneService.ts | TRUE | |
| 94 | :164 | "'Show tags' command" | builtins.test.ts:72,81; tagPaneService.ts:34 | TRUE | |
| 95 | :164 | "switch-off test through Settings" | not located by name | NO EVIDENCE | |
| 96 | :164 | "7/7 browser + 69 unit tests, size 318,321 B" | size = PERFORMANCE.md:12 "318,321 B (+4,178 B, +1.3%)" and add-plugin/SKILL.md:31 "318,321 B after seven plugins"; test counts no log | PARTLY | size matches; the tests are NOT RE-RUN (`npx playwright test e2e/tagPane.spec.ts`, `npm test`) |
| 97 | :164 | "~12 min, ~139K tokens" | none | NO EVIDENCE | |
| 98 | :165 | "9 gaps found ... All 9 written into the skill" | add-plugin/SKILL.md lines 23,24,26,29,31,32,34 cover: existing data/screen, navigate, PanelList open-page assumption, order lists, size, i18n index, e2e flags/frameFixture; no separate line for "how a command opens the panel on a tab" found | PARTLY | I could match 8 of 9 by grep (the "command opens the panel on a tab" gap not found by keyword) |
| 99 | :166 | "doctor and shot worked for a second builder; it still can't seed data" | verify/SKILL.md:14 "To see data, make it in the journey or use an e2e spec" | PARTLY | limitation stated; "worked for second builder" no evidence |
| 100 | :166 | "default port in the script didn't match the text (fixed)" | verify.mjs:14 default 5299 = SKILL.md 5299 | TRUE | |
| 101 | :166 | "the 'sample notebook' line was wrong for the new shell (fixed)" | verify/SKILL.md:14 now "opens on 'No notebooks yet'; the sample notebook (18 pages, 4 links) appears in some flows" | TRUE | |
| 102 | :167 | "with four tabs the side-panel tab labels run together ('BacklinksOutgoing linksOutline Tags')" | none (screenshots only; not opened) | NO EVIDENCE | |
| 103 | :167 | "the round-2 'tabs never shrink' fix assumed three tabs" | shell.css:609 comment "Four tabs do not fit in one row" (post-fix) | PARTLY | consistent; original state not shown |
| 104 | :168 | "seven small plugins have used 4.2 KB of the last 5.9 KB" | PERFORMANCE.md:12 +4,178 B; REAL-APP-RESULTS.md:9 "~5.9 KB left"; builtins.ts has 7 definitions | TRUE | |
| 105 | :168 | "The next plugin will likely break the 320,000 B limit" | 320,000-318,488 = 1,512 B left; plugins averaged ~600 B | TRUE | forecast, supported by the arithmetic |
| 106 | :171 | "/thermos launches subagent_type: 'thermo-nuclear-review-subagent'" | thermos/SKILL.md:24 | TRUE | |
| 107 | :171 | "a custom agent type that exists only when Claude Code is opened at the repo root. In this session ... the type does not exist, so the skill cannot run as written" | none (agent files exist in .claude/agents) | NO EVIDENCE | runtime behaviour |
| 108 | :171 | "Worked around: general-purpose Opus agents told to read the two agent files" | outputs thermos-bugs.md, thermos-quality.md exist | PARTLY | outputs exist; how they were run is not logged |
| 109 | :172 | "each thermo agent says 'load the thermo-nuclear-review skill ... follow its SKILL.md'" | review-subagent.md:14 "Load the `thermo-nuclear-review` skill ... follow its SKILL.md exactly"; quality agent :12 same pattern | TRUE | |
| 110 | :172 | "R3 switched those two skills to 'by name only'" in the round-2 copy | in S both skills have no disable-model-invocation | PARTLY | S has the fix (they are switchable); the round-2 copy is not in the repo |
| 111 | :172 | "Anthropic's docs say such a skill is removed from Claude's context and its calls are blocked" | external doc, not in repo | NO EVIDENCE | |
| 112 | :172 | "Added to the R3 list of 'callees that must stay on'" | thermo-nuclear-review and -code-quality-review have no disable flag; no list file named | PARTLY | effect present, list not found |
| 113 | :173 | "the thermos text says 'no effort field' for the agents" | thermos/SKILL.md:27 "and no effort field" | TRUE | |
| 114 | :173 | "D23 (and my round-2 copy) puts `effort: medium` in the agent files" | DECISION-PICKS.md D23; both thermo agent files have `effort: medium` (diff vs 9520316 +1 line each) | TRUE | contradiction with thermos:27 and :35 still present in S |
| 115 | :174 | "four more dead links to ../poteto-mode/…" | thermos/SKILL.md:9,11,13,15 | TRUE | 4 (Codex, Copilot, Muse, Antigravity) |
| 116 | :175 | "two Opus reviewers, ~80 s each" | headers say Opus; timing none | PARTLY | timing NO EVIDENCE |
| 117 | :175 | "code quality 'not approved'" | thermos-quality.md:3 "not approved for a real release" | TRUE | |
| 118 | :175 | "(registry shallow for screens: 6 hand edits in App.tsx per plugin screen; a second history tracker; test leaks)" | thermos-quality.md items 1, 3, 6 | TRUE | |
| 119 | :175 | "bugs 1 medium-high + 3 medium + 5 low" | thermos-bugs.md: item 1 med-high; 2,3,4 medium; 5-9 low | TRUE | |
| 120 | :175 | "a privacy leak: the new side panel and status bar show a locked page's headings and word count while the lock screen is up" | thermos-bugs.md:3 | TRUE | |
| 121 | :175 | "None of the per-ticket reviews, nor /mp-code-review, caught it" | review-round1.md, review-round2.md: no lock finding | PARTLY | mp-code-review part TRUE; per-ticket reviews not in repo |
| 122 | :175 | "adding 'privacy lock / locked pages' to reviewer.md's checklist" (plan) -- done in copy | reviewer.md Standards axis last sentence "must respect the privacy lock" | TRUE | |
| 123 | :178 | "10 pictures of a real little notebook (Cardiology: 3 linked pages, tags, a text box, a board, the graph) under Graphite, Day and iPad width: .scratch-out/demo/" | 10 PNGs listed (01-page ... 09b-ipad-panel-closed); demoShots.spec.ts:15-16 "Cardiology ... three linked, tagged pages ... Graphite"; 08-day, 09-ipad | TRUE | |
| 124 | :178 | "a builder with the verify + add-plugin skills, ~9 min" | none | NO EVIDENCE | |
| 125 | :178 | "Spec: e2e/demoShots.spec.ts (re-runnable)" | file exists, 273 lines | TRUE | not re-run |
| 126 | :179 | "4 side-panel tabs clipped ('T', 'klinks'), now in ticket 13" | issues/13-release-fixes.md "Side panel tabs: with four tabs ..." | TRUE | |
| 127 | :179 | "a 'Settings now follow you' toast covers the status bar after a reload" | string exists src/i18n/en/settings.ts:240; covering not shown | PARTLY | |
| 128 | :179 | "Settings shows 'Plugins 0' though 7 are listed" | none | NO EVIDENCE | |
| 129 | :179 | "at iPad width the open side panel covers the page and the status bar" | none | NO EVIDENCE | |
| 130 | :179 | "the board screen loses the new-shell switch after navigation (the ?flags= URL switch is not sticky)" | none | NO EVIDENCE | |
| 131 | :179 | "a long notebook name wraps in the narrow sidebar ('Cardiolo/gy')" | none | NO EVIDENCE | |
| 132 | :182 | "The round-3 gate (run after ticket 12, before 13) found 2 browser tests broken by ticket 12 that its builder never ran: the palette's exact command list and 'every tab fits'" | none (ticket 13 lists the "Show tags" and tabs fixes) | NO EVIDENCE | |
| 133 | :182 | "Same pattern as round 1 (a ticket breaks tests outside the files it touched)" | none | NO EVIDENCE | |
| 134 | :182 | "Unit suite on that state: 4,848 passed, 0 failed" | none | NOT RE-RUN | `npm test` |
| 135 | :183 | "Ticket 13 result: PASS, 7 of 7" | issues/13 has 7 boxes (unticked) | PARTLY | 7 items exist; code for each found (rows 136-141) |
| 136 | :183 | "Privacy leak fixed (locked page shows nothing in the side panel or status bar...)" | Shell.tsx:164-175 `shownPageId = lockedOpen === false ? openPageId : null`; e2e/lock.spec.ts:388-415 new test | TRUE | |
| 137 | :183 | "new lock test went red when the fix was removed" | none | NO EVIDENCE | |
| 138 | :183 | "Ctrl+P prints again when the new shell is off" | e2e/commandPalette.spec.ts:110 test "with the new shell off, Ctrl+P is left to the browser (print)" | TRUE | |
| 139 | :183 | "no dead 'Show tags'" | builtins.test.ts:81 | TRUE | |
| 140 | :183 | "four tabs wrap and stay readable" | shell.css:609-610 flex-wrap | TRUE | |
| 141 | :183 | "board delete asks and offers Undo" | BoardScreen.tsx:34-44 confirmDelete + toast with undo/restoreBoard | TRUE | |
| 142 | :183 | "board saves catch background/grid/zoom and tab-hidden" | BoardCanvas.tsx:46-57 visibilitychange hidden flush; background/grid/zoom part not checked | PARTLY | |
| 143 | :183 | "plugin-off routes show a calm 'This plugin is off' screen" | i18n boards.ts:16 'plugins.off.title': 'This plugin is off' | TRUE | |
| 144 | :183 | "It also repaired the 2 stale tests (stronger, not weaker)" | none | NO EVIDENCE | |
| 145 | :183 | "Size 318,458 B (~1.5 KB left)" | 320,000-318,458 = 1,542; no log for 318,458 | NOT RE-RUN | |
| 146 | :183 | "~35 min, ~159K tokens" | none | NO EVIDENCE | |
| 147 | :184 | "at 1200 px with the side panel open, the 'Saved' chip covers the page's 'More options' button (it blocks clicks). Logged." | none | NO EVIDENCE | "Logged" not found in handoff grep either |
| 148 | :185 | "killed test runs leave `vite preview` holding the port; every builder hit it at least once" | verify/SKILL.md Known noise lacks it; none | NO EVIDENCE | |
| 149 | :188 | "/retro ... Ran as written (manual-only skill, read from disk ...)" | retro/SKILL.md has disable-model-invocation: true | TRUE | |
| 150 | :188 | "Output: .scratch/RETRO.md, 8 items, worst first" | RETRO.md numbered 1-8 | TRUE | ordering by "worst first" is opinion |
| 151 | :189 | "/retro says builders should not carry coding standards (reviewers should)" | retro/SKILL.md:35 "the review agent should be responsible for imposing coding standards, not the implementation agent" | TRUE | |
| 152 | :189 | "a short list in builder.md cut hard breaks 5 → 1" | review-round1/2 hard counts 5 and 1; different scopes (104 vs 36 files, fix tickets aimed at the findings) | PARTLY | measured the number, but see row 87: not a clean cause |
| 153 | :190 | "Guard attack test re-run on the final copy: still 43/43" | I ran it: 43/43 | TRUE | |
| 154 | :193 | "Final gate ...: tsc ✓ · lint ✓ · build ✓" | .scratch-out/lint.txt warnings only; build.txt "built in 6.44s" | NOT RE-RUN | `npx tsc --noEmit; npm run lint; npm run build` |
| 155 | :193 | "size 318,488 of 320,000" | HOW-TO-USE.md:42 and HANDOFF-night-test.md:19 say 318,488; no raw log | NOT RE-RUN | `npm run check:size` |
| 156 | :193 | "unit 4,850 passed, 0 failed" | HOW-TO-USE.md:41, HANDOFF:19 same number; no raw log | NOT RE-RUN | `npm test` |
| 157 | :193 | "new-part browser tests 48/48" | HANDOFF:19 "48/48 new browser tests"; no log | NOT RE-RUN | playwright over the new-part specs |
| 158 | :193 | "key-flows set 241/241, 0 flaky" | HOW-TO-USE.md:44 "241 / 241"; main had 240 passed + 1 flaky of 241 (REAL-APP-RESULTS.md:10) | NOT RE-RUN | `npx playwright test --project=fast-chromium` (~45 min) |
| 159 | :193 | "demo pictures ✓" | 10 PNGs in .scratch-out/demo | TRUE | |
| 160 | :193 | "after a machine restart" | none | NO EVIDENCE | |
| 161 | RETRO.md:3 | "Source: this session (13 tickets, 3 rounds, 4 review passes)" | 13 ticket files; 4 reviews = review-round1, review-round2, thermos-bugs, thermos-quality | TRUE | |
| 162 | RETRO.md:5 | "Each round, reviewers re-found the same mechanical breaks" | round 1 had 5 hard breaks, round 2 hard 1 (a different one: no screenshot test) | WRONG | round 2 did not re-find the same breaks (log :159 says they were all gone) |
| 163 | RETRO.md:6-9 | "(all fixed patterns)" for the four lint candidates | eslint.config.js:39 has `no-restricted-imports`, :58 `no-restricted-syntax`; contents not matched to the four candidates | PARTLY | the patterns were fixed in code per tickets; no lint rule for them exists yet (that is the proposal) |
| 164 | RETRO.md:10 | "The noNativeTitle and nothingLost tests already prove this style works here: both caught real mistakes tonight" | src/help/noNativeTitle.test.ts, src/settings/v3/nothingLost.test.ts exist; "caught mistakes tonight" no log | PARTLY | tests exist; the claim they failed tonight is not shown |
| 165 | RETRO.md:11 | "Twice a ticket broke tests in other folders that its builder never ran (DB table → 5 unit tests; Tags → 2 browser tests)" | Tags → 2 = SKILL-TEST-LOG:182; DB table → 5 unit tests: no source | PARTLY | |
| 167 | RETRO.md:12 | "A real leak ... passed every per-part review and the two-axis review; only /thermos caught it" | review-round1/2 no mention; per-part reviews not in repo | PARTLY | |
| 168 | RETRO.md:12 | "reviewer.md now (copy) checks locked pages for anything drawn outside the page" | reviewer.md Standards axis last sentence | TRUE | |
| 169 | RETRO.md:13 | "adding six concrete lines to builder.md in round 2 cut hard breaks from 5 to 1" | builder.md "Round-2 additions" has 11 bullets (architecture line alone lists 7 items); scopes differ | WRONG | not six lines; and the 5→1 is not a controlled comparison |
| 170 | RETRO.md:14 | "every Playwright run rebuilds the whole app (~2 min on this machine)" | playwright.config.ts:322 `npm run build && npm run preview`; verify/SKILL.md:26 "(they build first: ~2 min)" | TRUE | |
| 171 | RETRO.md:14 | "a killed run leaves `vite preview` holding the port" | none | NO EVIDENCE | same as row 148 |
| 172 | RETRO.md:15 | "when the webServer build fails, Playwright prints 'exit 2' and hides the compiler error" | none | NO EVIDENCE | same as row 67 |
| 173 | RETRO.md:16 | "'add a Settings section' (6 searches in ticket 02)" | none | NO EVIDENCE | |
| 174 | RETRO.md:16 | "'add a database table' (written tonight as a part card)" | docs/features/parts/new-db-table.md exists (builder.md names it) | TRUE | |
| 175 | RETRO.md:17 | "11 KB pushed into every agent's context" | `wc -c CLAUDE.md` = 11,756 B | TRUE | ~11.5 KB |

## Counts
Rows: 174 (TRUE 81, WRONG 4, PARTLY 31, NO EVIDENCE 42, NOT RE-RUN 16 incl. one mixed "NOT RE-RUN / NO EVIDENCE" row counted once as NOT RE-RUN). Skipped (opinions/plans/headings/status): 3 headings + ~22 plans/opinions (incl. RETRO.md:11 mapping proposal, :17 "method history", :10-line "-> D8 evidence", suggested orders, "Possible"/"Suggest" lines).
Rows + skipped = ~199 sentences in slice (my sentence count, approximate).

## Missed
- The ticket files .scratch/obsidian-hybrid/issues/01-13 have every box `[ ]` unticked and "Status: ready-for-agent"; nothing in the repo records a ticket as done. The log's "PASS" claims rest only on the author's text.
- reviewer.md in S does NOT contain the round-3 line "a visible change without a before/after picture = fix item" that SKILL-TEST-LOG:160 lists as a round-3 change (only builder.md got the picture rule).
- thermos/SKILL.md:27 and :35 still say "no effort field" / "effort levels are not used" while both agent files carry `effort: medium` (the contradiction the log names is still in S).
- create-verification-skill/SKILL.md:7 still says "name it verify-app"; :21 says "Name it verify" (contradiction still in S); 9 dead poteto-mode links remain (5 + 4).
- Sidebar.tsx lines 342-480 still use `text-left` and `min-h-9` (the round-1 "non-RTL-safe class / 36 px" breaks exist outside the new plugin rows); review-round2 says RTL + 44 px rows clean.
- Round-2 review says "still open: builtins→boards/graph imports" (feature-to-feature), contradicting :159 "all gone".
- .scratch-out/lint.txt shows warnings in /home/claude/wt/t13/... paths (another worktree), not this checkout.
- .scratch-out/build.txt "built in 6.44s" vs the log's "build ✓ 45 s" (different build, cannot tie).
- builder.md's architecture bullet has 7 items; the log and RETRO say 6.
- The checkout has one squashed commit for the whole night; "commits of rounds 2 and 3" cannot be audited (no SHAs resolve: 0092750, 6df8ab6, eebcb8b not found).
- HANDOFF-night-test.md:25 says "a test pins Day"; settingsMirror.test.ts only compares to theme.defaultValue (no literal pin found).
