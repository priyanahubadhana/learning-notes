# Slice 3, arm B: SKILL-TEST-LOG.md line 113 to end (194), and .scratch/RETRO.md (branch S 2d49b63)

Evidence base: nt checkout of S; git show of B (9520316). Key general finding: S holds ONE squashed commit (ae008dd) on top of B, so per-ticket commits, the SHA "0092750" and the ranges "6df8ab6..HEAD" / "eebcb8b..HEAD" (git cat-file: "Not a valid object name") do not exist in the repo. Anything that depends on them is NO EVIDENCE or NOT RE-RUN. Review files in .scratch/obsidian-hybrid/ are short summaries (1,648 B and 1,269 B), not the sub-agents' full reports.

| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 1 | log:114 | "Ran as written: two Opus sub-agents in parallel (Standards, Spec)" | review-round1.md has "## Standards" and "## Spec" headed "two axes, Opus sub-agents" | TRUE | parallel not provable from repo |
| 2 | log:114 | "~125K tokens each, ~1 min each" | no token log in repo (grep .scratch, .scratch-out) | NO EVIDENCE | |
| 3 | log:114 | "Report: .scratch/obsidian-hybrid/review-round1.md" | file exists, 1,648 B | TRUE | it is a summary ("summary of the sub-agent's report"), not the full report |
| 4 | log:115 | "it found 5 hard rule breaks (UI reading the database directly, raw px/hex, 36 px rows, a non-RTL-safe class, copied test helpers)" | review-round1.md Standards "Hard: (1)..(5)": db in UI, feature imports, raw px/hex, new Sidebar rows (glyph, text-left, 36 px), copied e2e helpers | PARTLY | count 5 is right, but item (2) is feature-to-feature imports, which the log omits; "36 px rows" and "non-RTL class" are both inside item (4), so the log's list of 5 is not the file's list of 5 |
| 5 | log:115 | "that my per-ticket reviews (Opus, reviewer.md) passed" | no per-ticket review records in repo; single commit | NO EVIDENCE | looked in .scratch/obsidian-hybrid/issues, git log |
| 6 | log:115 | "reviewer.md's list is about the spec, the picture and the checklist; it never says 'read rules/architecture.md line by line against the diff'" | B:.claude/agents/reviewer.md (git diff B..S shows the Standards axis as a +4 line addition; sections are Code/Look/Release bar) | TRUE | |
| 7 | log:115 | "The two-axis review did." | review-round1.md Standards axis lists the 5 breaks | TRUE | |
| 8 | log:116 | "the review's 'Shotgun Surgery' finding is exactly the hot-file problem from merges" | review-round1.md: "Shotgun Surgery (builtins says 'one definition, nothing else changes', but Sidebar hard-codes each plugin)"; "hot-file problem from merges" not in repo | PARTLY | finding exists; the link to merge hot-file problems is unprovable |
| 9 | log:116 | "the registry promised 'one definition, nothing else changes' but each plugin also edits Sidebar.tsx" | same line of review-round1.md | TRUE | |
| 10 | log:117 | "The skill itself worked with no change" | git diff B..S --stat: no change to .claude/skills/mp-code-review | TRUE | |
| 11 | log:117 | "its only stop was 'if no fixed point, ask', which I supplied" | text of skill not re-read for that phrase; no record of the answer | NO EVIDENCE | |
| 12 | log:120 | "tsc ✓ 41 s · lint ✓ · build ✓ 45 s" | .scratch-out/build.txt tail: "built in 6.44s" (a later run); lint.txt: 0 errors, 3 warnings; no tsc/45 s log | NO EVIDENCE | timings not in repo; NOT RE-RUN (npx tsc --noEmit, npm run build) |
| 13 | log:120 | "check:size ✓ 317,202 B (was 314,143: +3,059 B ...)" | 314,143 = main in PERFORMANCE.md and REAL-APP-RESULTS.md; 317,202-314,143 = 3,059 | PARTLY | arithmetic and base figure right; 317,202 is a mid-night size, not reproducible from S (final is 318,488). NOT RE-RUN: npm run build && npm run check:size |
| 14 | log:120 | "unit tests 4,834 passed, 0 failed (550 files; was 4,765 on main: +69 new tests)" | REAL-APP-RESULTS.md:5 "4,765 passed ... (537 files)"; 4,834-4,765 = 69 | PARTLY | 4,765 and +69 right; 4,834 and "550 files" not in any log (NOT RE-RUN: npm test, 6.5 min) |
| 15 | log:121 | "Browser tests for the new parts and the key-flows set: running." | superseded by lines 134 and 194 | TRUE | stale status line, resolved later |
| 16 | log:124 | "the guard fixes (43/43 attack test)" | ran `node scripts/sandbox/attack-hooks.mjs` in nt: "43/43 behave as the rules promise" | TRUE | |
| 17 | log:124 | "the 'owner away' path in grilling/to-spec/to-tickets/setup" | git diff B..S: grilling +6, to-spec +6, to-tickets +3, setup-matt-pocock-skills +3 | TRUE | spot-check by diffstat only |
| 18 | log:124 | "one-question rule, ... the R3 switch set" | disable-model-invocation present in 35 skills on B, 56 on S (+21) | PARTLY | R3 switch exists; "one-question rule" not separately checked |
| 19 | log:124 | "vertical /tdd in builder.md" | git diff B..S builder.md: "Tests first, one at a time (/tdd, vertical)" | TRUE | |
| 20 | log:124 | "round-1 additions to builder.md (grep names first; DB part card; re-run checks after the last edit and quote the SHA; read the architecture lines; shared e2e helpers; prove a wiring test can fail)" | builder.md "Round-2 additions" has all six bullets | TRUE | architecture bullet is now the 7-item list (round 3), not "read the lines" |
| 21 | log:124 | "the Standards axis in reviewer.md" | reviewer.md "**Standards axis (round-2 addition).**" | TRUE | |
| 22 | log:125 | "Graphite is not the default theme" | src/settings/builtinSettings.ts:131 defaultValue: 'day' | TRUE | |
| 23 | log:125 | "settingsMirror.test.ts pins Day as the default on purpose" | settingsMirror.test.ts:188,197 only write/read 'day' as a value in a sync test; the default is pinned by theme.test.ts:36 (readPref default 'day') | WRONG | file named is wrong; settingsMirror.test.ts does not test the default |
| 24 | log:125 | "so it stays Day and the demo opens in Graphite by a saved setting" | VERIFY_THEME default graphite in verify.mjs; demoShots.spec.ts exists | PARTLY | demo mechanism not read line by line |
| 25 | log:125 | "(Decisions to review.)" i.e. logged there | git grep graphite in docs/DECISIONS.md: no match; only HANDOFF-night-test.md:25 lists it as pending | NO EVIDENCE | not in "Decisions to review" in this copy |
| 26 | log:126 | "Round 2 tickets 09–11 come straight from the round-1 review" | issues/09 cites graph rules; 10 sidebar rows+helpers; 11 polish; review-round1.md items match | TRUE | |
| 27 | log:129 | "worked; made a new project skill .claude/skills/verify/ (SKILL.md + scripts/verify.mjs + a 5-feature map)" | files present; features/ has boards, graph, palette, plugins, side-panel (+README) | TRUE | |
| 28 | log:129 | "proved it end to end: doctor ✓, journey palette→graph ✓, journey board (draw → reload → still saved) ✓; evidence in .scratch-out/verify/" | verify/*doctor/log.txt, *journey/log.txt: "PASS palette-graph", "PASS board ... 1 element(s) saved in IndexedDB" | TRUE | |
| 29 | log:130 | "the local line at the top says 'name it verify-app, not verify'" | create-verification-skill/SKILL.md:7 | TRUE | |
| 30 | log:130 | "the body says 'Name it verify' twice" | SKILL.md:21 contains "Name it `verify`" once (grep -n "Name it") | WRONG | once, not twice (a second mention "replaces ... bundled /verify" is not "Name it") |
| 31 | log:130 | "I named it verify (matches the owner's plan 1M-05 and the audit's Part 3 pick)" | skill dir is .claude/skills/verify; docs/plans/fable-review-2026-11-25.md names "verify step (1M-05)"; "audit's Part 3 pick" not checked | PARTLY | |
| 32 | log:131 | "the first lines link to five platform files under ../poteto-mode/references/… (Codex, Copilot, Muse, Antigravity, Freehand)" | SKILL.md lines 11,13,15,17,19: codex, copilot, muse, agy, freehand | TRUE | |
| 33 | log:131 | "poteto-mode is not installed, so all five links are dead" | ls .claude/skills: no poteto-mode | TRUE | |
| 34 | log:132 | "its first doctor draft crashed on the dev server (no version.json); fixed in the script" | verify.mjs:57-60 handles missing version.json ("dev server (no version.json)"); doctor log 1 is empty, log 2 passes | TRUE | the crash itself is only implied by the empty first log |
| 35 | log:133 | "Excalidraw logs 4 'Permissions policy violation: unload' errors per board" | board journey log.txt: that message 4 times | TRUE | |
| 36 | log:134 | "the 19 new-part tests 18 passed + 1 flaky (graph keyboard walk; sent to the round-2 graph builder with 'prove it with 5 repeats')" | no run log in repo; issues/09 exists; line 144 matches | NO EVIDENCE | NOT RE-RUN: playwright on the 19 tests |
| 37 | log:134 | "The key-flows set could not start: its build was killed for lack of memory (exit 137) while two builders were also building" | no log with 137 in repo | NO EVIDENCE | |
| 38 | log:134 | "On a 2-core / 8 GB machine, at most one build may run at a time" | PERFORMANCE.md: "Machine: 2 cores, 8 GB" | PARTLY | machine spec true; the rule is a conclusion |
| 39 | log:137 | "Result: PASS. All 5 acceptance lines done" | issues/10-sidebar-rows-and-tests.md present; acceptance count not checked | NO EVIDENCE | |
| 40 | log:137 | "Sidebar.tsx no longer names any plugin" | grep graph/board/excalidraw src/notebooks/Sidebar.tsx: only one 'clipboard' icon hit; rows come from usePlugins().sidebarItems() | TRUE | |
| 41 | log:137 | "44 px rows with lucide icons and RTL-safe classes" | Sidebar.tsx diff: `min-h-11 ... text-start`, `<Icon size={16}>` | TRUE | min-h-11 = 44 px |
| 42 | log:137 | "shared helpers in e2e/helpers.ts; 19/19 browser tests; size 317,196 B" | e2e/helpers.ts exports row/openPage/etc; test count and size not logged | PARTLY | helpers true; 19/19 and 317,196 NOT RE-RUN |
| 43 | log:137 | "~15 min, ~118K tokens (round-1 median ~135K)" | no timing/token record in repo | NO EVIDENCE | |
| 44 | log:138 | "'grep first' made it reuse/extend helpers.ts instead of copying" | builder.md has "grep for it first"; no builder report in repo | NO EVIDENCE | rule exists, effect unproven |
| 45 | log:138 | "'prove a wiring test can fail once' was done (it broke the switch, saw red, restored) (✓ first time in the night)" | rule in builder.md; no report; cameFrom.test.ts exists | NO EVIDENCE | |
| 46 | log:138 | "final checks on 0092750 with no edit after" | git cat-file -t 0092750: not a valid object | NO EVIDENCE | SHA not in this repo (squashed) |
| 47 | log:138 | "Red-first followed for both new unit tests" | cannot show test order | NO EVIDENCE | |
| 48 | log:139 | "the builder skipped 'read rules/architecture.md' as impractical (long file) and relied on the ticket naming the rules" | no builder report in repo | NO EVIDENCE | |
| 49 | log:140 | "builder.md checklist items 3–10 are n/a for refactor tickets" | builder.md: "tick only checklist items 1, 2, 11, 14, 15, 16" (so 3-10 and 12, 13 are n/a) | PARTLY | rule written differently (12 and 13 also n/a) |
| 50 | log:143 | "Result: PASS." (ticket 09) | issues/09-graph-fixes.md exists | NO EVIDENCE | |
| 51 | log:143 | "Graph reads through a service; hashes from routeToHash(); ... new cameFrom store ... no hex; the graph→search import is gone; size 317,250 B" | GraphScreen.tsx:5 imports routeToHash; src/app/cameFrom.ts + cameFrom.test.ts exist; size not logged | PARTLY | size NOT RE-RUN; other items spot-checked only for routeToHash and cameFrom |
| 52 | log:144 | "page order follows random ids, so 3 in 10 runs Tab left the canvas" | no run log | NO EVIDENCE | |
| 53 | log:144 | "Reproduced with retries off (3/10 failed), fixed, then 20/20 over 5 repeats" | no run log | NOT RE-RUN | would need: playwright test e2e/graph.spec.ts --repeat-each=5 |
| 54 | log:145 | "'grep first' ✓ (found routeToHash and a helper), 'SHA + build alone' ✓ (no out-of-memory kill), 'prove wiring can fail' ✓ and it exposed a real gap in the first attempt" | routeToHash used in GraphScreen; rest has no record | PARTLY | |
| 55 | log:146 | "when Playwright's webServer build fails, it prints only 'exit 2' and hides the compile error; the builder had to run the build by hand" | playwright.config.ts:322 webServer = `npm run build && npm run preview`; builder.md bullet about "exit 2" | PARTLY | config consistent; the specific output not shown |
| 56 | log:150 | "Result: PASS." (ticket 11) | issues/11-polish.md exists | NO EVIDENCE | |
| 57 | log:150 | "Tokens only in all tonight's CSS (3 new font-size tokens mirror existing utilities)" | src/design/tokens.css:543-545 --fs-micro/small/body (3 tokens) | TRUE | round-2 review notes "--fs-* tokens duplicate t-* utilities" |
| 58 | log:150 | "tab titles can't shrink (new test proves the strip fits)" | e2e/sidePanel.spec.ts:119 "every tab title fits the panel ... none clipped" | TRUE | |
| 59 | log:150 | "'Toggle side panel' offered only in the new shell (new `when` on commands, test red first)" | coreCommands.ts:26 `when: () => isOn('foundation.shell')`; paletteCommands.ts:7 filters by `c.when` | TRUE | red-first unprovable |
| 60 | log:150 | "swatch = token (new test); separator through t(). Size 317,200 B. ~11 min, ~134K tokens." | swatch test not located; size/time/tokens not logged | NO EVIDENCE | size NOT RE-RUN |
| 61 | log:151 | "the Day and Sepia swatch accents don't match their tokens either (real app, low)" | not checked | NO EVIDENCE | |
| 62 | log:152 | "the new verify skill was used by a second agent: its dev-server launch worked, but `shot` could not open a screen with the side panel open, so the builder wrote its own script" | .scratch-out/shots.cjs (builder's own script) exists | PARTLY | |
| 63 | log:152 | "Fixed: VERIFY_LS (extra saved settings before load) added and proven (picture: side panel open under Graphite)" | verify.mjs:9,29 VERIFY_LS; .scratch-out/verify/2026-12-10T05-54-36-113Z-shot/panel-open.png + log.txt | TRUE | |
| 64 | log:152 | "A port clash came from a server a round-2 builder left running" | no record | NO EVIDENCE | |
| 65 | log:152 | "builder.md 'stop servers you started' (verify skill now says it)" | builder.md "Stop every server you started"; verify/SKILL.md "Stop servers you started when done" and Cleanup | TRUE | |
| 66 | log:155 | Table: "Round 1 (8 tickets, 104 files)" | issues/01-08 = 8 tickets; `git diff --name-only B ae008dd -- src e2e` = 123 files for all three rounds; ranges not in repo | PARTLY | 8 true; 104 / 36 files unprovable (104+36 = 140 > 123 overlaps) |
| 67 | log:155 | Table: "Round 2 (3 fix tickets, 36 files)" | issues/09,10,11 = 3 | PARTLY | 36 unprovable |
| 68 | log:157 | Table: hard rule breaks "5" and "**1** (no screenshot test for visible changes)" | review-round1.md: Hard (1)-(5); review-round2.md "Standards: hard 1 ... no screenshot test" | TRUE | |
| 69 | log:158 | Table: judgement smells "9" and "12" | review-round2.md Judgement lists 12 items (counted); review-round1.md lists 7 judgement items (8 if the two stale comments count separately) | PARTLY | round 2 = 12 TRUE; round 1 = 9 not reproducible from the summary file |
| 70 | log:159 | Table: spec "4 / 2" and "2 / 1" | review-round1.md Spec: 4 missing/partial, 2 wrong; review-round2.md: missing 2, wrong 1 | TRUE | |
| 71 | log:160 | "The round-1 hard breaks (db in UI, raw hex, 36 px rows, non-RTL class, copied helpers, feature-to-feature imports) are all gone, and none came back" | review-round2.md "Clean: no UI db reads; no new feature-to-feature imports; RTL + 44 px rows"; but round 2 spec "still open: builtins→boards/graph imports" | PARTLY | a feature-to-feature import (builtins→boards/graph) is listed as still open in the round-2 review |
| 72 | log:160 | "The builder.md lines added for round 2 are the likely reason: each one maps to a round-1 finding and the builders reported using them" | builder.md lines map to findings; no builder reports in repo | PARTLY | |
| 73 | log:161 | "What's left is softer: tests that don't reset shared state, a test whose path depends on random ids, a picture step skipped on a CSS ticket" | review-round2.md judgement list: setFlag in bodies, graph test branches on random ids, no before picture | TRUE | |
| 74 | log:162 | "the round-1 review items that I did not turn into tickets (Graphite default, behind the shell flag, pref stores) simply stayed open" | review-round2.md "Still open from round 1: Graphite not default, all behind foundation.shell, ... two hand-made pref stores" | TRUE | |
| 75 | log:162 | "Matt's flow has no 'review finding → ticket or written decision' step, so findings can fall through" | to-tickets/SKILL.md has no such step (grep finding: 0 hits); not read end to end | PARTLY | reviewer.md now has "Every finding ends somewhere (round-3 addition)", consistent |
| 76 | log:165 | "Result: PASS. Tags side-panel tab with counts (pure tested function, through a service), 'Show tags' command, switch-off test through Settings, 7/7 browser + 69 unit tests" | src/tagpane/tagCounts.ts+.test.ts, tagPaneService.ts; builtins.ts:121,127; e2e/tags.spec.ts; counts not logged | PARTLY | 7/7 and 69 NOT RE-RUN. "69 unit tests" equals the round-1 "+69" figure: possible copy slip |
| 77 | log:165 | "size 318,321 B" | PERFORMANCE.md "318,321 B (+4,178 B, +1.3%)" and add-plugin SKILL.md:31 | TRUE | measured on this ticket's state per PERFORMANCE.md; NOT RE-RUN on S |
| 78 | log:165 | "~12 min, ~139K tokens" | no record | NO EVIDENCE | |
| 79 | log:166 | "The registry table and model plugins were enough for the definition and its test" | no builder report | NO EVIDENCE | |
| 80 | log:166 | "9 gaps found, worst first: [8 items listed]" | the sentence lists: data/screen location, navigation, command opens panel on tab, PanelList open-a-page, i18n index files, order-sensitive test lists, e2e gotchas, size budget = 8 | WRONG | 8 gaps listed, not 9 |
| 81 | log:166 | "All 9 written into the skill (round-3 fix)" | add-plugin/SKILL.md (44 lines) covers frame fixture, i18n index, order lists, size budget, ?flags, readStores, reload; data-location and PanelList not individually confirmed | PARTLY | |
| 82 | log:167 | "doctor and shot worked for a second builder; it still can't seed data" | verify/SKILL.md "To see data, make it in the journey or use an e2e spec" | TRUE | |
| 83 | log:167 | "default port in the script didn't match the text (fixed)" | verify.mjs:8,14 and SKILL.md both 5299 | TRUE | |
| 84 | log:167 | "the 'sample notebook' line was wrong for the new shell (fixed)" | SKILL.md Launch: "opens on 'No notebooks yet'; the sample notebook ... appears in some flows" | TRUE | |
| 85 | log:168 | "with four tabs, the side-panel tab labels run together ('BacklinksOutgoing linksOutline Tags'): the round-2 'tabs never shrink' fix assumed three tabs" | ticket 13 item "four tabs ... no run-together text"; sidePanel.spec.ts:119 | TRUE | observation itself not re-run |
| 86 | log:169 | "seven small plugins have used 4.2 KB of the last 5.9 KB" | 314,143 -> 318,321 = 4,178 B; 320,000-314,143 = 5,857 B | TRUE | |
| 87 | log:169 | "seven small plugins" (count) | builtins.ts ids: word-count, backlinks, outgoing-links, outline, excalidraw, graph?, tags, ... (not fully listed; see Missed) | PARTLY | count of plugins not confirmed to be 7 |
| 88 | log:172 | "/thermos launches subagent_type: 'thermo-nuclear-review-subagent', a custom agent type" | thermos/SKILL.md:24-25 | TRUE | |
| 89 | log:172 | "[that type] exists only when Claude Code is opened at the repo root" | .claude/agents/ is project-level; claim about session roots not provable | NO EVIDENCE | |
| 90 | log:172 | "In this session (opened one folder up...) the type does not exist, so the skill cannot run as written" | none | NO EVIDENCE | |
| 91 | log:172 | "Worked around: general-purpose Opus agents told to read the two agent files" | thermos-bugs.md header "(Opus)"; thermos-quality.md exists | PARTLY | |
| 92 | log:173 | "each thermo agent says 'load the thermo-nuclear-review skill … follow its SKILL.md'" | thermo-nuclear-review-subagent.md has no phrase "load the" (grep returned only name and subagent_type lines) | NO EVIDENCE | looked in both agent files with grep -n "load the" |
| 93 | log:173 | "In the round-2 copy, R3 switched those two skills to 'by name only'" | in S, thermo-nuclear-review and thermo-nuclear-code-quality-review have NO disable-model-invocation; only thermos has it | PARTLY | round-2 copy not in repo; final copy shows the two callee skills left on |
| 94 | log:173 | "Anthropic's docs say such a skill is removed from Claude's context and its calls are blocked" | not in repo | NO EVIDENCE | external doc |
| 95 | log:173 | "Added to the R3 list of 'callees that must stay on'" | S: those two skills carry no disable flag; tdd also none | TRUE | |
| 96 | log:174 | "the thermos text says 'no effort field' for the agents" | thermos/SKILL.md:27 "and no effort field" | TRUE | |
| 97 | log:174 | "D23 (and my round-2 copy) puts `effort: medium` in the agent files" | git diff B..S: both thermo-nuclear agent files +`effort: medium` | TRUE | |
| 98 | log:174 | "The two lines contradict each other now" | SKILL.md:27 vs agent frontmatter | TRUE | |
| 99 | log:175 | "four more dead links to ../poteto-mode/…" | grep poteto-mode thermos/SKILL.md = 4 | TRUE | |
| 100 | log:176 | "two Opus reviewers, ~80 s each" | no timing in repo | NO EVIDENCE | model/time unprovable |
| 101 | log:176 | "code quality 'not approved'" | thermos-quality.md:3 "Verdict: not approved" | TRUE | |
| 102 | log:176 | "(registry shallow for screens: 6 hand edits in App.tsx per plugin screen; a second history tracker; test leaks)" | thermos-quality.md:4,6 (6 hand edits, cameFrom second tracker); "test leaks" not seen | PARTLY | |
| 103 | log:176 | "bugs 1 medium-high + 3 medium + 5 low" | thermos-bugs.md: Medium-high 1; Medium 2,3,4; Low 5-9 | TRUE | |
| 104 | log:176 | "The medium-high is a privacy leak: the new side panel and status bar show a locked page's headings and word count while the lock screen is up" | thermos-bugs.md:3 | TRUE | |
| 105 | log:176 | "None of the per-ticket reviews, nor /mp-code-review, caught it." | neither review file mentions lock/privacy (review-round1/2) | TRUE | per-ticket reviews not in repo |
| 106 | log:176 | "Only the release-level 'what else could break' review did." | thermos-bugs.md | TRUE | |
| 107 | log:179 | "10 pictures of a real little notebook ... under Graphite, Day and iPad width: .scratch-out/demo/" | ls: 10 PNGs (01-page ... 09b-ipad-panel-closed); names include 08-day, 09-ipad | TRUE | |
| 108 | log:179 | "(Cardiology: 3 linked pages, tags, a text box, a board, the graph)" | e2e/demoShots.spec.ts has 4 'Cardiology' hits; pictures 02 backlinks, 04 graph, 05 board, 07 tags | PARTLY | page count and text box not checked |
| 109 | log:179 | "Spec: e2e/demoShots.spec.ts (re-runnable)" | file exists | TRUE | |
| 110 | log:180 | "4 side-panel tabs clipped ('T', 'klinks'), now in ticket 13" | issues/13 item "Side panel tabs ... four tabs" | TRUE | |
| 111 | log:180 | "a 'Settings now follow you' toast covers the status bar after a reload; Settings shows 'Plugins 0' though 7 are listed; at iPad width the open side panel covers the page and the status bar; the board screen loses the new-shell switch after navigation; a long notebook name wraps in the narrow sidebar" | observations only; pictures 06-plugins.png, 09-ipad.png exist (images not opened) | NO EVIDENCE | looked at file list only |
| 112 | log:183 | "found 2 browser tests broken by ticket 12 that its builder never ran: the palette's exact command list (Tags added 'Show tags') and 'every tab fits'" | commandPalette.spec.ts:20 lists 'Show tags'; sidePanel.spec.ts:119 | PARTLY | tests were repaired, so the failure itself is unprovable |
| 113 | log:183 | "Same pattern as round 1 (a ticket breaks tests outside the files it touched); the gate caught it again" | RETRO item 2 says same | PARTLY | |
| 114 | log:183 | "Unit suite on that state: 4,848 passed, 0 failed" | no log | NOT RE-RUN | npm test; 4,848 sits between 4,834 and 4,850, consistent |
| 115 | log:184 | "Ticket 13 result: PASS, 7 of 7" | issues/13 has 7 acceptance lines | PARTLY | 7 lines true; PASS unproven |
| 116 | log:184 | "Privacy leak fixed (locked page shows nothing in the side panel or status bar; new lock test went red when the fix was removed)" | src/app/shell/Shell.tsx:164-172 ("A locked page that is not unlocked shows nothing in the side panel or the status bar"); e2e/lock.spec.ts:389 test exists | PARTLY | fix and test exist; "went red" NOT RE-RUN (remove fix, run lock.spec.ts) |
| 117 | log:184 | "Ctrl+P prints again when the new shell is off" | I could not find the Ctrl+P handler or a test (grep ctrlKey/'p' in src/plugins, src/app/shell: no hit) | NO EVIDENCE | looked in CommandPalette.tsx, usePlugins.ts, shell/, main.tsx |
| 118 | log:184 | "no dead 'Show tags'" | grep `when` in coreCommands/paletteCommands: guard exists for Toggle side panel; Show tags guard (builtins.ts:121) not confirmed | NO EVIDENCE | |
| 119 | log:184 | "four tabs wrap and stay readable; board delete asks and offers Undo; board saves catch background/grid/zoom and tab-hidden" | BoardCanvas.tsx:54-57 visibilitychange listener | PARTLY | tab-hidden save true; rest not checked |
| 120 | log:184 | "plugin-off routes show a calm 'This plugin is off' screen" | src/plugins/PluginGate.tsx:24; i18n 'plugins.off.title' = 'This plugin is off' | TRUE | |
| 121 | log:184 | "It also repaired the 2 stale tests (stronger, not weaker)" | tests present in S (commandPalette.spec.ts:20, sidePanel.spec.ts:119) | PARTLY | "stronger" unproven without diff of old vs new |
| 122 | log:184 | "Size 318,458 B (~1.5 KB left)" | 320,000-318,458 = 1,542 | PARTLY | arithmetic right; 318,458 NOT RE-RUN |
| 123 | log:184 | "~35 min, ~159K tokens" | no record | NO EVIDENCE | |
| 124 | log:185 | "at 1200 px with the side panel open, the 'Saved' chip covers the page's 'More options' button (it blocks clicks)" | none | NO EVIDENCE | |
| 125 | log:185 | "Logged." | HANDOFF-night-test.md pending list not checked for this item; not in DECISIONS.md | NO EVIDENCE | |
| 126 | log:186 | "killed test runs leave `vite preview` holding the port; every builder hit it at least once" | RETRO item 5 repeats it; no logs | NO EVIDENCE | |
| 127 | log:189 | "manual-only skill, read from disk" | retro/SKILL.md:4 `disable-model-invocation: true` | TRUE | |
| 128 | log:189 | "it asks to call /writing-for-agents first" | retro/SKILL.md:11 "Call the Skill tool with `writing-for-agents`" | TRUE | |
| 129 | log:189 | "Output: .scratch/RETRO.md, 8 items, worst first" | RETRO.md numbered 1-8 | TRUE | severities run high, high, high, medium x4, low: worst first holds |
| 130 | log:190 | "/retro says builders should not carry coding standards (reviewers should)" | retro/SKILL.md:35 "the review agent should be responsible for imposing coding standards, not the implementation agent" | TRUE | |
| 131 | log:190 | "Tonight's numbers say a short list in builder.md cut hard breaks 5 → 1" | review tables rows 68 | PARTLY | correlation from 2 reviews with different file counts (104 vs 36 files); no control |
| 132 | log:191 | "Guard attack test re-run on the final copy: still 43/43" | I ran `node scripts/sandbox/attack-hooks.mjs` on S: "43/43 behave as the rules promise" | TRUE | |
| 133 | log:194 | "tsc ✓ · lint ✓ · build ✓" | .scratch-out/lint.txt: "3 problems (0 errors, 3 warnings)" with path /home/claude/wt/t13/... (a ticket-13 worktree, not the final copy); build.txt "built in 6.44s" | PARTLY | lint passes with 3 warnings; tsc no log. NOT RE-RUN |
| 134 | log:194 | "size 318,488 B of 320,000" | HANDOFF-night-test.md:19 and HOW-TO-USE say same; limit = scripts/check-size.mjs LIMIT 320_000 | NOT RE-RUN | npm run build && npm run check:size; the figure is only repeated in S's own docs |
| 135 | log:194 | "unit 4,850 passed, 0 failed" | HOW-TO-USE.md:41 "4,850 passed" (same author) | NOT RE-RUN | npm test (~6.5 min); sits at +85 over main's 4,765 |
| 136 | log:194 | "new-part browser tests 48/48" | no log; file counts of e2e not summed | NOT RE-RUN | playwright for the new-part spec files |
| 137 | log:194 | "key-flows set 241/241, 0 flaky" | REAL-APP-RESULTS.md:10 main got "240 passed, 1 flaky (241)"; no S log | NOT RE-RUN | fast-chromium set, 45 min |
| 138 | log:194 | "demo pictures ✓" | 10 PNGs in .scratch-out/demo | TRUE | |
| 139 | RETRO:3 | "Source: this session (13 tickets, 3 rounds, 4 review passes)" | 13 ticket files; rounds 3; review passes: mp-code-review r1, r2, thermos (2 reviewers) = 3 or 4 depending on counting | PARTLY | |
| 140 | RETRO:3 | "the builders' 'Skill notes'" | no file named Skill notes in repo | NO EVIDENCE | |
| 141 | RETRO:5 | "Each round, reviewers re-found the same mechanical breaks" | review-round2.md: hard breaks fell 5 -> 1 and none of the round-1 kinds returned | WRONG | round 2 did NOT re-find the round-1 mechanical breaks (own log line 160 says "none came back") |
| 142 | RETRO:5 | "/retro says a mechanical rule gets a check, not more words" | retro/SKILL.md:19 "a mechanical one ... gets a deterministic check, full stop" | TRUE | |
| 143 | RETRO:10 | "The `noNativeTitle` and `nothingLost` tests already prove this style works here" | src/help/noNativeTitle.test.ts and src/settings/v3/nothingLost.test.ts exist | TRUE | |
| 144 | RETRO:10 | "both caught real mistakes tonight" | no record in log or repo of either test failing tonight | NO EVIDENCE | |
| 145 | RETRO:11 | "Twice a ticket broke tests in other folders that its builder never ran (DB table → 5 unit tests; Tags → 2 browser tests)" | Tags -> 2 browser tests matches log:183; "DB table -> 5 unit tests" not in the log | PARTLY | |
| 146 | RETRO:12 | "A real leak ... passed every per-part review and the two-axis review; only /thermos caught it" | same as row 105 | TRUE | |
| 147 | RETRO:12 | "reviewer.md now (copy) checks locked pages for anything drawn outside the page" | reviewer.md Standards axis: "Anything drawn outside the page ... must respect the privacy lock" | TRUE | |
| 148 | RETRO:13 | "/retro says 'the review agent imposes standards, not the implementation agent'" | retro/SKILL.md:35 real wording: "the review agent should be responsible for imposing coding standards, not the implementation agent" | PARTLY | quote is not word for word |
| 149 | RETRO:13 | "adding six concrete lines to builder.md in round 2 cut hard breaks from 5 to 1" | builder.md round-2 list has 6 items from log:124; breaks 5 -> 1 per row 68 | PARTLY | causation unproven (see row 131); builder.md now has more than six round-2/3 bullets |
| 150 | RETRO:14 | "every Playwright run rebuilds the whole app (~2 min on this machine)" | playwright.config.ts:322 `npm run build && npm run preview`; sp.txt "2 passed (2.1m)" | TRUE | |
| 151 | RETRO:14 | "a killed run leaves `vite preview` holding the port" | same as row 126 | NO EVIDENCE | |
| 152 | RETRO:15 | "when the webServer build fails, Playwright prints 'exit 2' and hides the compiler error" | same as row 55 | PARTLY | |
| 153 | RETRO:16 | "three one-page guides would have saved most search time: 'add a Settings section' (6 searches in ticket 02)" | no search counts in repo | NO EVIDENCE | |
| 154 | RETRO:16 | "'add a database table' (written tonight as a part card)" | docs/features/parts/new-db-table.md exists in S, absent from B (git show B: "exists on disk, but not in"); added in ae008dd | TRUE | |
| 155 | RETRO:17 | "11 KB pushed into every agent's context; much of it is method history" | wc -c CLAUDE.md = 11,756 B | TRUE | "11 KB" = 11.5 KiB rounded down; S added 14 lines to CLAUDE.md |

## Counts of verdicts (rows 1-155)
TRUE 66, WRONG 4 (rows 23, 30, 80, 141), PARTLY 41, NO EVIDENCE 38, NOT RE-RUN 6 = 155.

Count check: rows 155 + skipped sentences 39 (14 headings, RETRO title, 24 opinions/plans) = 194; sentences in slice about 175 because about 19 rows are second facts of two-fact sentences (the three numbers: 155 rows, 39 skipped, ~175 sentences). The count is approximate: the log's tables and bullet lists have no sentence boundary.

## Missed (what the evidence shows that the text does not say, plus contradictions)
1. Whole night is ONE commit ae008dd on B (git log: 2d49b63, ae008dd, 9520316). The log speaks of per-ticket SHAs, "0092750", "6df8ab6..HEAD" and "eebcb8b..HEAD"; none exist. A reader cannot check any per-ticket claim from git.
2. The log says (line 173) the R3 "by name only" switch would break /thermos; in S the two callee skills carry no disable flag (kept on), but `thermos` itself has `disable-model-invocation: true`. Consistent with the fix, but 21 more skills were switched off (35 -> 56), not named in this slice.
3. builder.md's architecture list has 7 items; log:139 says "6 architecture lines".
4. reviewer.md does not contain the log:161 plan "a visible change without a before/after picture = fix item" (that rule went into builder.md only). Log:161 states it for reviewer.md.
5. Round-2 review says "still open: builtins->boards/graph imports" yet log:160 and RETRO say no feature-to-feature import returned.
6. The dated claim "Decisions to review" for the Graphite default: not in docs/DECISIONS.md; only in HANDOFF-night-test.md:25 as a pending question ("a test pins Day"), and the log names the wrong test file.
7. .scratch-out/lint.txt paths show /home/claude/wt/t13/... (ticket-13 worktree), so the "final gate" lint output is the ticket-13 run, not a run on the final copy; lint has 3 warnings, never mentioned.
8. main (1436411, 28 Nov) and B/Pocock branches unchanged by the night (git for-each-ref): main 1436411 = origin/main; install-pocock branch 41eaddaa (9 Dec 19:46) predates the test; only the sandbox ref is newer (10 Dec). Must-be-true (2) holds for what my slice touches; the two named skills branches were not individually diffed here beyond their tips.
9. Test numbers: only the final 4,850 / 48/48 / 241/241 and the 318,488 B are the owner's must-be-true item (3); none can be reproduced from logs in S (the only logged runs are .scratch-out/sp*.txt: 1 failed, 2 passed; and 1 passed; shots 4 passed). Marked NOT RE-RUN.
