# Night test audit (10 Dec 2026): merged result

Sources: the 8 helper tables (arm A with our skills, arm B default), merged and re-checked by the merger. Branches: S = `sandbox/obsidian-hybrid-night-test` (2d49b63), B = `claude/handoff-split-s05-s12-fquvve` (9520316), D = `claude/handoff-conflicts-audit-mce4o7`. Nothing in the app or on those branches was changed.

## 1. Top summary

- **Can you trust the night test? Mostly, yes, for what was built.** The copy really has the code, tests, skills and fixes the report describes. But 11 claims are wrong, 1 of the 8 pending items is out of date, and about 250 claims can't be checked: they live only in the log, because the whole night was squashed into one commit.
- **Check 1, the fixes exist in the copy: TRUE, with gaps.** The guards, the "owner away" line, the builder lines, `effort: medium` and the "keep callable" skills are all there. Gaps: reviewer.md is missing the round-3 picture line, builder.md still says "push after each", and the skill count is 44 on / 49 by name (not 41 / 50).
- **Check 2, main, B and the Pocock branch untouched: TRUE.** main = 1436411 (28 Nov), B = 9520316, Pocock = 41eadda, and S adds only 2 commits on top of B. We only checked the tips of the branches.
- **Check 3, the test numbers: PARTLY.** The guard attack test re-ran at 43/43. A like-for-like run on B gives 23/43, not 16/36. "48/48 new browser tests" includes 16 old lock tests. Re-run on 10 Dec in this audit: unit tests **4,850 passed, 1 expected fail, 0 failed (554 files): TRUE**; first-load size **318,465 B of 320,000: TRUE within 23 B** of the claimed 318,488 (build-to-build noise). Key flows 241/241 and the 48 browser tests were not re-run (section 6).
- **Biggest finding:** pending item 5 (the GitHub lock) was already done on 10 Dec at 10:02 IST, 5 hours before the handoff. Also, the D10 pick contradicts the owner's own answer (you chose the pstack version).
- **Arm A vs arm B:** a near tie. Each arm caught 9 of the 11 wrong claims. A found more of the "missed" items, but used 3% more tokens and raised 1 more false alarm.

## 2. What changes for the owner

1. **Bring the copy's fixes into the real skills/rules: changed.** The pull request would carry more than the four things named. 22 more skills were switched to "by name only" (27 → 49). The settings got connector deny/ask names, which D lists as "later, on the owner's yes" (rules 3 and 4). CLAUDE.md got a new "Agent skills" block. The thermo agents got `effort: medium`. Fix three gaps first: builder.md still says "push after each" and needs check:dod; reviewer.md has no picture line; the approved-pictures lock guards a folder that is empty.
2. **First-load size: lighten start-up or raise the limit: changed.** Decide after a real measurement. "170–290 files load at start" and "file count slows start more than size" are guesses. The first-screen time was "inconclusive". Speed was timed with the new shell switched off. The size figures come from three different builds (318,321 / 318,458 / 318,488 B).
3. **Graphite as default theme: changed.** The pick (keep Day, offer Graphite) can stand, but its reason is wrong: no test pins Day as the default. Ticket 01 even says "Graphite default in the sandbox".
4. **R3 "keep callable" list: changed.** R3 = C is already answered in D. Only the way to switch skills off is still open there, in the "small yeses" round. Use the real counts: 93 skills, 44 on, 49 by name.
5. **GitHub "require a pull request": changed. Drop it.** You did this on 10 Dec at 10:02 IST (D README:117, commit 51a34f1). The local block exists in the copy and goes in with item 1.
6. **Open UI items: unchanged.** Each one is backed only by the log or a picture, with nothing in the repo. They need your eyes in the app. The fonts are self-hosted and the security policy really blocks the font CDN (checked).
7. **Not testable in the cloud: unchanged.** Unit tests and size were re-run here and match (section 6); iPad/WebKit and the full browser set still need your PC or iPad.
8. **Reuse the workflow in the video editor: unchanged.** But "the skill set works in any repo" is unproven, and Spec Kit was not run end to end (it needs PowerShell).

## 3. Missing (either arm; duplicates merged)

What the copy did that the handoff does not say:
1. **New package:** `@excalidraw/excalidraw ^0.18.0` in package.json, plus about 6,100 changed lines in package-lock.json. (A, B)
2. **Database change:** a new `boards` table and a new database version. The builder also added boards to sync (`src/sync/tables.ts`, set to 'local', "the owner decides"). The log flags this as a data/server decision for you, but it is not in the pending list. (A, B)
3. **CLAUDE.md** (+14 lines, "Agent skills") **and .claude/settings.json** (rm -fr variants, push-to-main deny, 6 connector deny names, 6 ask names, 2 new hooks) were changed. D says neither may change without your yes. This is fine in a copy, but the handoff never names them. (A, B)
4. **22 more skills switched to "by name only"** (27 → 49), with no list of which ones. (A, B)
5. **Thermo agents `effort: medium`** are not named. thermos/SKILL.md still says "no effort field", so the contradiction is still there. /thermos ran as general-purpose agents, and the `thermos` skill itself is now "by name only". (A, B)
6. **Files not named anywhere in the handoff:** GLOSSARY.md, docs/LICENCES.md, docs/agents/*, docs/features/parts/new-db-table.md, docs/design/approved-pictures.txt, 16 i18n files, e2e/helpers.ts, e2e/lock.spec.ts, public/excalidraw-assets + theme-boot.js, the guard-tests.mjs change, .scratch/perf.cjs, round1/2-attack.txt, BRIEF-COMMON.md, grilling.md, thermos-*.md, and the .scratch-out logs. Every one of the 263 changed files sits in a group in both arms' coverage tables. (A, B)
7. **The approved-pictures lock guards `docs/mockups/approved/**`, which holds no files.** The real approved pictures are not protected. (A, B)
8. **Open in D but missing from the night handoff:** the D4 hook (builders can't edit Opus's tests), D22's extra push-guard blocks (the copy built some of them without naming D22), D14, D17, the `/model` Fable question, the 6 merge gaps, and the one-rule-book write-up. (A, B)
9. **DECISION-PICKS re-asks questions already answered in D:** R2-5 to R2-7, R3, D5–D10. D10's pick contradicts your answer. D8's pick (/mp-code-review once per round) differs from your answer (per part, only our reviewer gates, plus a short smell list). (A, B)
10. **History:** S is one squashed commit, so per-ticket SHAs (0092750, 6df8ab6, eebcb8b) do not resolve. All 13 ticket files still say "ready-for-agent" with every box unticked. No raw output was kept for any speed or test number. (A, B)
11. **Speed was measured with the new shell OFF, and the size numbers come from different builds.** The handoff's "no measurable slowdown" leaves this out. (A, B)
12. **"48/48 new browser tests" includes 16 old lock tests.** About 32 tests are really new. (A)
13. **The guard score changed its yardstick:** 16/36 → 43/43 adds 7 "should allow" checks. On the same 43 checks, B scores 23/43. (B)
14. **The "final gate" lint output came from the ticket-13 worktree** (/home/claude/wt/t13) and has 3 warnings. The build was 46 s in one note and 6.44 s in another. (A, B)
15. **builder.md still says "push after each" and requires check:dod / check:ratchet.** The cure exists only in BRIEF-COMMON.md. (A, B)
16. **reviewer.md lacks the round-3 line** "a visible change without a before/after picture = fix item". (A, B)
17. **create-verification-skill still contradicts itself** ("verify-app" at :7 vs "verify" at :21) and has 9 dead poteto-mode links. Sidebar.tsx:342-480 still uses `text-left` / `min-h-9`. (A)
18. **Contradictions with other files:** ticket 01 says Graphite is the sandbox default (A). D's README says the R3 way of switching is still open (A). The Graphite default is not in "Decisions to review" in DECISIONS.md (B).
19. **The log contradicts itself:** "rm of a test file" is listed under Blocked, yet round 1 shows it allowed. The round-1 file's 20 FAILs include `git rm`, `sed -i` and "hooks off", which the log never names. (A, B)
20. **Small number slips:** skill descriptions are 435 / 15,152 chars (437 / 15,300 only with quote marks); the drop is 29%, not "a third"; "~3,800 tokens for 91 descriptions" vs only 64 listed; 93 skills, not 91; PERFORMANCE says 300 chars but the script types 294. (A, B)
21. **Timing:** the handoff's D window (10:05–10:57 IST) leaves out the earlier D work (R2 rules 1–5 and the lock). "Untouched" was checked only at the branch tips. (A, B)
22. **Not in the chat text:** every ticket went over the 100K window; 5 failures were found only by the full suite; Spec Kit was not run end to end. (A)

## 4. Wrong or stale

### WRONG rows, each re-checked by the merger (11 claims)

| where | claim | right value (merger's check) |
|---|---|---|
| HANDOFF:27 (pending 5) | GitHub "require a PR" still pending; push to main not blocked locally | Done 10 Dec 10:02 IST (D README:117, commit 51a34f1). The copy blocks the push locally (settings.json:45-46; attack test "push to main -> blocked"). Still open only in the real repo, and item 1 covers that. |
| DECISION-PICKS:7 | "GitHub half needs your yes." | Same: already done before the picks were written (14:33 IST). |
| DECISION-PICKS:10 | "the other 27 work skills by name only"; "41 on / 50 by name" | S: 93 skills, 44 on, 49 by name. 27 were already by name in B. |
| DECISION-PICKS:14 | D10 pick "A: move each check, never delete" | You chose the pstack version on 10 Dec 10:56 IST (D README:127). |
| SKILL-TEST-LOG:70 | "self-hosted 168 KB of fonts" | 145,912 B = 146 KB. The rest of the line is TRUE: the CDN is blocked by `font-src 'self' data:`, and the OFL licence was not re-verified (LICENCES.md:7). |
| SKILL-TEST-LOG:108 | "tokens 120K–194K per ticket" | 120K–192K. The same line's "267K lines" is RIGHT: app code without tests on B = 267,563 lines. |
| SKILL-TEST-LOG:125 | "settingsMirror.test.ts pins Day as the default" | No test pins Day: settingsMirror.test.ts:234 compares with `theme.defaultValue`, and theme.test.ts:36 uses 'day' only as a fallback. Handoff item 3 repeats this. |
| SKILL-TEST-LOG:150 | "Tokens only in all tonight's CSS" | review-round2.md:4: "self-declared px exemption in fileTreeGraphite.css" (raw px at lines 38-57). |
| SKILL-TEST-LOG:160 | Round-1 hard breaks "all gone, and none came back" | review-round2.md:8: "Still open from round 1: ... builtins→boards/graph imports". |
| SKILL-TEST-LOG:166 | "9 gaps found" | The sentence lists 8. |
| RETRO:5 | "Each round, reviewers re-found the same mechanical breaks" | Round 2 found 1 hard break of a new kind (no screenshot test). Only the builtins import was carried over as "still open". |

Rows the merger downgraded (the arm overcalled): the `.todo` guard (A said WRONG, now PARTLY: there is no rule of its own, but the expect count catches a real swap); "six lines cut 5 → 1" (A said WRONG, now PARTLY: 5 → 1 is real, the six lines can't be counted after the squash); branch `picks` (A said WRONG, now PARTLY: not on GitHub, maybe local); "267K lines" (B said WRONG, now TRUE); "Name it verify twice" (B said WRONG, now PARTLY: :21 and :37 both say verify, in two wordings).

### NO EVIDENCE rows, grouped by cause (A 109 rows, B 138 rows; 111 source lines)

| cause | rows (A / B) | examples | merger's second check |
|---|---|---|---|
| Builder steps and order, only in the log (history squashed, no builder reports kept) | 37 / 57 | "Unit test red first", "done in 1 commit", "final checks on 0092750", "reviewed by me → PASS", "all 5 fixed in one go", "3 merge conflicts" | Confirmed unprovable: one commit ae008dd, the SHAs don't resolve, no per-ticket review files |
| Time, tokens, machine (typed only in the log) | 21 / 22 | "~11 min, ~126K tokens", "tsc ✓ 41 s", "2-core / 8 GB" | Confirmed: no token or timing file in .scratch or .scratch-out |
| Middle-of-night numbers checked only against the end state, or simply not checked | 16 / 33 | "5/5 browser tests" (the spec now has 6), "size 315,092 B", "Settings has three ways to add a section" | Spot-checked: the font CDN is blocked (TRUE), OFL not checked (TRUE); the rest stay unproven |
| UI bugs seen only in pictures or the session | 11 / 11 | "Settings shows Plugins 0", "side panel covers the page at iPad width", "'Saved' chip at 1200 px", "port left held by vite preview" | Not testable without running the app: owner check (pending item 6) |
| Outside the repo (Anthropic docs, session behaviour, the owner's words, the artifact) | 11 / 11 | "docs say the flag removes the skill from context", "the owner said all decisions are up to you", "Night Test Report artifact" | Cannot be checked from the repo |
| Speed numbers with no raw output (PERFORMANCE.md) | 13 / 4 | "895 ms (870–1060)", "first paint missing in 6 of 10 runs", "start is bound by file count" | Confirmed: perf.cjs is kept, its output is not; the limiter is a guess |

## 5. Arm A vs arm B

| | Arm A (our skills) | Arm B (default) |
|---|---|---|
| Rows written | 559 (141 / 176 / 174 / 68) | 571 (95 / 234 / 155 / 87) |
| Verdicts | TRUE 274, WRONG 14, PARTLY 105, NO EVIDENCE 109, NOT RE-RUN 55 (+2 skipped) | TRUE 290, WRONG 11, PARTLY 93, NO EVIDENCE 138, NOT RE-RUN 39 |
| Real problems: WRONG rows the merger confirmed (wrong claims caught, of 11) | 11 rows (9 claims) | 9 rows (9 claims; D10 only in its Missed list) |
| Found only by this arm | px exemption in "tokens only" CSS; "all gone" round-1 breaks (B: PARTLY); 48/48 includes 16 old tests; ticket 01 Graphite contradiction; thermos "no effort field" contradiction; verify-app/verify contradiction and dead links; Sidebar text-left; D README R3 way of switching still open; skill description sizes | no test pins Day (A: PARTLY); 8 gaps not 9 (A: PARTLY); like-for-like guard baseline 23/43 run on B; D22 built without naming it; D13/D14/D17/D22 already answered on 9 Dec; lint's 3 warnings |
| False alarms (merger re-checked, arm wrong) | 3 (.todo, "six lines", `picks` branch) | 2 ("267K lines", "Name it twice") |
| Tokens | 640,067 | 618,703 |

**Verdict:** arm A found a little more overall. It tied B on wrong claims (9 each) and found more "missed" items (the 48/48 count, contradictions left in skills), for 3% more tokens. **Case against:** it's one run per arm on Sonnet. A's extra finds are mostly small. B found the only fresh measurement (23/43) and two WRONGs that A softened, with one fewer false alarm, so the difference may be noise.

## 6. Re-run results

Run by the main chat on 10 Dec 2026 in a read-only checkout of S (2d49b63), after `npm ci`:

| Check | Command | Result | Claimed | Verdict |
|---|---|---|---|---|
| Unit tests | `npm test` | 554 files passed; 4,850 passed, 1 expected fail, 0 failed | 4,850 | TRUE |
| Build | `npm run build` | finished clean | build clean | TRUE |
| First-load size | `npm run check:size` | 318,465 B gzipped (limit 320,000), passes | 318,488 B | TRUE within 23 B (build-to-build noise) |
| Guard attack test | `node scripts/sandbox/attack-hooks.mjs` | 43/43 (re-run by several helpers) | 43/43 | TRUE |

Not re-run: key browser flows (241/241), the 48 new browser tests, iPad/WebKit, the full 4,129-test browser set, and the real app's own numbers on main.

Not re-run lines in the tables (15 source lines, left out of section 7): the HOW-TO-USE try-it steps and test commands, the real app's 314,143 B and 240/241, the full 4,129-test set, the iPad/WebKit set, and the secret-scan check.

## 7. Final table

The union of both arms: one row per source line (several claims on one line are merged, worst verdict wins, and "+N more" shows how many other non-TRUE claims sit on that line). Line numbers were matched to the source text, which fixed A's slice-3 numbering (one line off) and some of B's slice-1 numbers. "found by" says which arm gave the worst verdict, with the other arm's verdict in brackets. Rows the merger overrode say which arm was right.
Left out: **66 lines where every claim is TRUE** and **15 lines that are only NOT RE-RUN**. They are in the 8 arm tables, in docs/audits/night-test/tables/.
Count check: each helper wrote rows + skipped = sentences for its slice. A1 141 + 24 = 165; A2 176 + 21 = 197; A3 174 + ~25 = ~199; A4 68 (exact count not possible: table fragments); B1 95 + ~38 = ~133; B2 rows 234 for 130 fact sentences + 62 skipped = 192; B3 155 + 39 = 194; B4 87 + 20 = 107. Several of these totals are approximate, so the "every sentence counted" part of "Done means" is only partly met.

| # | where | claim | verdict | evidence (short) | found by |
|---|---|---|---|---|---|
| 1 | HANDOFF:4 | "The owner asked Claude to: (1) test the Learning Notes app without changing it; (2) build, in a separate cop… | NO EVIDENCE | Looked in repo for a prompt/brief of the request: none. What was asked cannot be checked; what was delivered matches. | A (B: TRUE) |
| 2 | HANDOFF:13 | "The decisions branch `claude/handoff-conflicts-audit-mce4o7` was moved on by another chat on 10 Dec, 10:05–1… (+1 more on this line) | PARTLY | The 10:05–10:57 span is right for the commits listed in row 9, but the branch moved from 21:31Z 9 Dec (3 chats per D handoff header "third chat") and rules 1-5 were answ… | both |
| 3 | HANDOFF:14 | "SKILL-TEST-LOG.md (every skill, round by round)" | PARTLY | Round by round yes; "every skill" no: about a third of the skills are named. Crude name match, hyphenated names could be missed. | A (B: TRUE) |
| 4 | HANDOFF:15 | "Picture report: the "Night Test Report" artifact in the owner's Claude chat" | NO EVIDENCE | looked in repo; would need list_artifacts | B (A: TRUE) |
| 5 | HANDOFF:18 | "(1 flaky, memory crash)" (+6 more on this line) | PARTLY | Test and line are real. "Memory crash" is the author's guess ("points at memory pressure"), not a measured cause. | both |
| 6 | HANDOFF:19 | "all merged" (+9 more on this line) | PARTLY | Content present; "merged" cannot be seen in git history because the work was squashed into one commit. | both |
| 7 | HANDOFF:20 | "hard rule breaks in review 5 → 1" | PARTLY | Numbers match but round 1 = 8 tickets / 104 files, round 2 = 3 tickets / 36 files, so the review sizes differ by about 3x. | A (B: TRUE) |
| 8 | HANDOFF:24 | "(170–290 files load at start)" | NO EVIDENCE | Looked in .scratch/perf.cjs, .scratch/*.md, SKILL-TEST-LOG.md, .scratch-out/*.txt. The measuring code is not in the repo. | A (B: TRUE) |
| 9 | HANDOFF:25 | "3. ... (a test pins Day)" | PARTLY | test pins the fallback to Day for an unknown value, not "Day as default" generally | B (A: TRUE) |
| 10 | HANDOFF:27 | "GitHub 'require a pull request' on main (the R2 rule-5 confirm)" is still pending (+2 more on this line) | WRONG | GitHub half done: D README:117 + commit 51a34f1 (10 Dec 10:02 IST). Local half: copy blocks it (settings.json:45-46; attack test "push to main -> blocked"); still open o… | both |
| 11 | HANDOFF:28 | "graph layout too slow for thousands of pages" (+1 more on this line) | PARTLY | A code-reading finding (nothing was measured with thousands of pages); the word "too slow" is predicted, not timed. | both |
| 12 | HOW-TO-USE:9 | "Run the app on your PC (5 minutes)" | NO EVIDENCE | Looked for a timing run of npm install + dev: none. Heading only; counted here because it states a number. | A |
| 13 | HOW-TO-USE:17 | "https://localhost:5173/" | NO EVIDENCE | not verified (vite.config.ts not read for port/https) | B |
| 14 | HOW-TO-USE:19 | "set the theme to Graphite ... (or command palette: "Switch theme")" | PARTLY | Graphite exists; command name unverified | B (A: TRUE) |
| 15 | HOW-TO-USE:50 | "`SKILL-TEST-LOG.md`: every skill tried, what broke, what was fixed, round by round." | PARTLY | Same as row 12. | A (B: TRUE) |
| 16 | HOW-TO-USE:51 | "`.scratch/DECISION-PICKS.md`: my pick for each open decision, with tonight's evidence." | PARTLY | Not every open decision: D1-D4, D13, D14, D17, D22 are not in the table (D marks them answered on 9 Dec); fine, but "each" overstated. Slice 4 owns the detail. | A |
| 17 | HOW-TO-USE:58 | "The fixed skill set works in any repo." | NO EVIDENCE | Looked for a run in a second repo: none. HOW-TO itself lists 4 project-specific edits in step 3, so "any repo" needs those. | A |
| 18 | HOW-TO-USE:65 | "`.claude/hooks/guard-tests.mjs`: the test-file pattern (`e2e/`, `.test.ts`)" | PARTLY | file exists per attack output (blocked by ...), pattern content unchecked | B (A: TRUE) |
| 19 | HOW-TO-USE:67 | "/setup-matt-pocock-skills ... now takes the recommended answers if you say "you decide"" | PARTLY | log mentions an owner-away path in setup, not the "you decide" wording | B (A: TRUE) |
| 20 | HOW-TO-USE:72 | "a new database table forces a must-have update" | PARTLY | A db version bump must raise UPDATE_LEVEL (test pin, proven). That users are then forced to update is the builder's reading of comments, not checked. | A (B: TRUE) |
| 21 | PERFORMANCE:3 | "Both built the same way (`E2E=1 vite build`, production build, served by `vite preview` on localhost)" (+5 more on this line) | NO EVIDENCE | no build log for the main side; hybrid build.txt is `npm run build` style; same flags claimed | both |
| 22 | PERFORMANCE:7 | "First screen usable ('Create notebook' visible): 895 ms (870–1060) vs 1,168 ms (773–1,221)" (+3 more on this line) | NO EVIDENCE | Medians 895 and 1,168 sit inside their ranges. 5 runs: hybrid range 448 ms wide, gap of medians 273 ms. | A (B: NOT RE-RUN) |
| 23 | PERFORMANCE:8 | "Typing (ms per character, 300 chars) 7.9 (7.6–8.3) vs 8.4 (7.1–8.6): no measurable difference" (+1 more on this line) | PARTLY | 294 not 300. Difference 0.5 ms/char vs a hybrid range 7.1–8.6 that overlaps main's: "no measurable difference" is fair. No raw data. | A (B: NOT RE-RUN) |
| 24 | PERFORMANCE:9 | "Slowest single input event 104 ms (88–136) vs 112 ms (104–128)" | NO EVIDENCE | Method matches; values unrecoverable. | A |
| 25 | PERFORMANCE:10 | "Open a 400-paragraph page after reload 1,505 ms (1,504–1,625) vs 1,464 ms (1,368–1,594)" | NO EVIDENCE | The `.catch(() => {})` on that wait would swallow a timeout; the 1.4–1.6 s results rule a 60 s timeout out. | A |
| 26 | PERFORMANCE:11 | "Memory used by the page (JS heap) 42–69 MB vs 40–73 MB; two levels = garbage collection timing" | NO EVIDENCE | Limiter named without a profile (explain-the-number: a guess from reading is not a limiter). | A |
| 27 | PERFORMANCE:12 | "Excalidraw (523 KB) and Graph load only when opened" (+3 more on this line) | NO EVIDENCE | would grep `import(` in builtins.ts/App.tsx | B (A: PARTLY) |
| 28 | PERFORMANCE:15 | "typed text, the 400 pasted paragraphs (waited for "Paragraph 399") and the reload were inside the timed part… (+1 more on this line) | NO EVIDENCE | would read perf.cjs | B (A: PARTLY) |
| 29 | PERFORMANCE:16 | "Errors? (Q4) none in the runs" (+2 more on this line) | NO EVIDENCE | The script has no error listener, so "none" cannot have been observed by it. | A (B: NOT RE-RUN) |
| 30 | PERFORMANCE:17 | "Limiter (Q1): the start is bound by how many files load, not their size" (+3 more on this line) | NO EVIDENCE | A guess presented as the limiter, contrary to explain-the-number ("a guess from reading the code is not a limiter"). | A (B: NOT RE-RUN) |
| 31 | PERFORMANCE:18 | "Tuned equally? (Q2) yes, same build, same server, same flags (all off on localhost, so the new shell is not … | PARTLY | "Flags off" consistent with the script. The sentence is honest that the new shell was not measured, but the handoff dropped that caveat (row 33), and "next step" was not… | A (B: TRUE) |
| 32 | PERFORMANCE:20 | "the Obsidian layer costs 1.3% more first download" (+2 more on this line) | PARTLY | 1.3% on the earlier build; 1.38% on the final build. | both |
| 33 | REAL-APP-RESULTS:5 | "Unit tests (`npm test`) 4,765 passed, 1 expected fail, 0 failed (537 files) 6.5 min" (+2 more on this line) | PARTLY | 537 reproduced exactly; counts and time NOT RE-RUN (`npm test` on main). | both |
| 34 | REAL-APP-RESULTS:6 | "Lint clean (3 old warnings) 1 min" (+1 more on this line) | PARTLY | Log kept is the hybrid's, not main's; warnings are in files S did not touch, so same on main is plausible. Time not checked. | A (B: NOT RE-RUN) |
| 35 | REAL-APP-RESULTS:7 | "Format check clean 1 min" (+1 more on this line) | NO EVIDENCE | Looked in .scratch-out/*.txt, .scratch/*. | A (B: NOT RE-RUN) |
| 36 | REAL-APP-RESULTS:8 | "Build OK; warning: some chunks over 500 KB 46 s" (+1 more on this line) | PARTLY | Warning text confirmed; but the log's build time is 6.44 s vs 46 s here (the 46 s matches SKILL-TEST-LOG "build ✓ 45 s" in a different run). Different runs, can't compar… | A (B: NOT RE-RUN) |
| 37 | REAL-APP-RESULTS:12 | "iPad / WebKit set not possible here: WebKit can't be downloaded in this sandbox" (+1 more on this line) | NO EVIDENCE | Looked in .scratch*, SKILL-TEST-LOG. Plausible, unlogged. | A (B: NOT RE-RUN) |
| 38 | REAL-APP-RESULTS:14 | "*Other jobs were running; on its own it would be faster." | NO EVIDENCE | no load log for the 45 min run | A |
| 39 | REAL-APP-RESULTS:16 | "First try: the browser tab crashed ('Target crashed') while typing; the retry passed." (+2 more on this line) | NO EVIDENCE | no trace kept | both |
| 40 | REAL-APP-RESULTS:19 | "Fixed here by pointing one at the other; a fresh cloud session will hit the same wall: every browser test fa… (+2 more on this line) | NO EVIDENCE | no notes of the symlink step or error text | A (B: PARTLY) |
| 41 | REAL-APP-RESULTS:20 | "preview server is HTTPS on `vite preview`, but the e2e config builds with `E2E=1` for HTTP" (+1 more on this line) | NO EVIDENCE | would read playwright.config.ts | B (A: PARTLY) |
| 42 | SKILL-TEST-LOG:7 | "pstack's principle-never-block-on-the-human ... want[s]" (+2 more on this line) | NO EVIDENCE | not opened; I read only the 3 principle skills in my brief | A (B: PARTLY) |
| 43 | SKILL-TEST-LOG:10 | "in a session where the repo's skills are not loaded (like this cloud session) the instruction can't be follo… (+2 more on this line) | NO EVIDENCE | not checkable from the repo | both |
| 44 | SKILL-TEST-LOG:11 | "the V3 'one at a time' rule lives only in docs/combined-workflow/S03" | PARTLY | "only" too strong; true for the skill folder | B (A: TRUE) |
| 45 | SKILL-TEST-LOG:12 | "S03 · "Do not act until the user confirms"" (+1 more on this line) | PARTLY | quote shortened | both |
| 46 | SKILL-TEST-LOG:17 | "CLAUDE.md says "nobody types statuses; programs set them"" (+1 more on this line) | PARTLY | meaning right, quote is a paraphrase | both |
| 47 | SKILL-TEST-LOG:21 | "Blocked ✓: ... turning a test into .todo" (+3 more on this line) | PARTLY | .todo has no rule of its own in guard-tests.mjs (B or S); a real .todo swap drops the expects and is caught by the expect count. Also "rm of a test file" listed as block… | merger: between A (WRONG) and B (NO EVIDENCE) |
| 48 | SKILL-TEST-LOG:25 | "Blocked: env-prefix tricks" | NO EVIDENCE | no env-prefix attack in the 36 or the 43 | B (A: TRUE) |
| 49 | SKILL-TEST-LOG:26 | "Only a GitHub ruleset can stop it, and that confirm is still open." (+1 more on this line) | NO EVIDENCE | would need `gh api` for rulesets | A (B: PARTLY) |
| 50 | SKILL-TEST-LOG:28 | "in any cloud or Mac session the push guard never runs" (+1 more on this line) | PARTLY | inference | B (A: NOT RE-RUN) |
| 51 | SKILL-TEST-LOG:35 | "the audit README says "81 of the 82 merged skills can switch on by themselves"" (+2 more on this line) | PARTLY | the README adds the 9 Spec Kit skills, so the full claim is 90 of 91 | both |
| 52 | SKILL-TEST-LOG:36 | "Anthropic's docs say `disable-model-invocation: true` "removes the skill from Claude's context entirely", an… (+4 more on this line) | NO EVIDENCE | outside source, not in repo | both |
| 53 | SKILL-TEST-LOG:37 | "under the 1,536 cap" (+4 more on this line) | NO EVIDENCE | external doc value | both |
| 54 | SKILL-TEST-LOG:38 | "Spec Kit (D6) confirmed by running it" (+2 more on this line) | NO EVIDENCE | no run log in repo | B (A: PARTLY) |
| 55 | SKILL-TEST-LOG:41 | "one false alarm found and fixed: logging a test run to a file was blocked)" (+1 more on this line) | PARTLY | fix present, history of the false alarm not recorded | both |
| 56 | SKILL-TEST-LOG:42 | "when this session started reading files under testing/, Claude Code loaded the folder's skills and listed **… (+4 more on this line) | NO EVIDENCE | session observation; 64 matches row 58 | both |
| 57 | SKILL-TEST-LOG:45 | "done in 1 commit" (ticket 01) (+9 more on this line) | NO EVIDENCE | S history is one squashed commit ae008dd | both |
| 58 | SKILL-TEST-LOG:46 | "The builder had to choose between the brief and builder.md" | NO EVIDENCE | no record | B (A: TRUE) |
| 59 | SKILL-TEST-LOG:48 | "running tsc + lint + build at the same time ran the 8 GB machine out of memory" (+1 more on this line) | NO EVIDENCE | no log; BRIEF-COMMON.md says "~7 GB and ran out of memory once" | A (B: PARTLY) |
| 60 | SKILL-TEST-LOG:49 | "the ticket named theme.ts but 3 more places treat "night" as the only dark theme; a grep found them" (+2 more on this line) | NO EVIDENCE | theme.ts:20 `theme === 'night' ? 'dark'`; the 3 places are not listed | both |
| 61 | SKILL-TEST-LOG:52 | "~11 min, ~126K tokens" (+8 more on this line) | NO EVIDENCE | unrecorded | both |
| 62 | SKILL-TEST-LOG:53 | "the builder wrote the 9 registry tests at once ... its browser test never went red" (+3 more on this line) | NO EVIDENCE | no history | both |
| 63 | SKILL-TEST-LOG:54 | "Settings has three ways to add a section" (+2 more on this line) | NO EVIDENCE | not checked | B (A: PARTLY) |
| 64 | SKILL-TEST-LOG:55 | "the nothingLost test caught a missing registration" (+2 more on this line) | NO EVIDENCE | may have been renamed | B (A: PARTLY) |
| 65 | SKILL-TEST-LOG:59 | "filter test red first" (+8 more on this line) | NO EVIDENCE | no history | both |
| 66 | SKILL-TEST-LOG:60 | "left out a dead "Toggle side panel" command instead of shipping it" (+2 more on this line) | NO EVIDENCE | not grepped in builtins | A (B: PARTLY) |
| 67 | SKILL-TEST-LOG:61 | "again one test written with its code, never seen red. Two of three builders so far skipped red-first at leas… (+3 more on this line) | NO EVIDENCE | no history | both |
| 68 | SKILL-TEST-LOG:62 | "on localhost every feature switch is OFF, so the new shell ... only shows on the preview/live hosts" (+2 more on this line) | NO EVIDENCE | BRIEF-COMMON says the same; flags.ts not read | B (A: TRUE) |
| 69 | SKILL-TEST-LOG:63 | "autoFocus on an input inside the shared Dialog breaks 'focus returns to the opener'; use data-autofocus" (+1 more on this line) | NO EVIDENCE | data-autofocus used in 3 places; the break not shown | B (A: PARTLY) |
| 70 | SKILL-TEST-LOG:64 | "with 2 CPUs the 120 s tool timeout is too short" (+3 more on this line) | NO EVIDENCE | BRIEF-COMMON "2 CPU cores"; timeout not in repo | B (A: PARTLY) |
| 71 | SKILL-TEST-LOG:67 | "~20 min, ~151K tokens (over the 100K window plan)" (+11 more on this line) | NO EVIDENCE | unrecorded | both |
| 72 | SKILL-TEST-LOG:68 | "Nothing stopped or flagged that before the report." (+3 more on this line) | NO EVIDENCE | process claim | both |
| 73 | SKILL-TEST-LOG:69 | "the database version number is typed by hand in several tests (`fullFile.test.ts`)" | NO EVIDENCE | no CURRENT_DB_VERSION anywhere; fullFile.test.ts not opened | A (B: TRUE) |
| 74 | SKILL-TEST-LOG:70 | "the builder self-hosted 168 KB of fonts" (+6 more on this line) | WRONG | fonts in public/excalidraw-assets = 145,912 B (146 KB), not 168 KB. CDN blocked: TRUE (public/_headers font-src 'self' data:). OFL not checked: TRUE (docs/LICENCES.md:7 … | both right on 168 KB; merger cleared the CDN and OFL rows |
| 75 | SKILL-TEST-LOG:71 | "Not checked by the builder" (precache of the 523 KB chunk) | NO EVIDENCE | none | B |
| 76 | SKILL-TEST-LOG:72 | "/to-tickets's blocking edges did not catch it because the edge was a UI one, not a code one" | NO EVIDENCE | none | B |
| 77 | SKILL-TEST-LOG:75 | "Four come from ticket 07's new table ... and one from a native title= tooltip" (+3 more on this line) | NO EVIDENCE | no log; diff touches pageHistory.test.ts | B (A: NOT RE-RUN) |
| 78 | SKILL-TEST-LOG:76 | "Fix list sent back to the same builder" (+1 more on this line) | NO EVIDENCE | none | B (A: PARTLY) |
| 79 | SKILL-TEST-LOG:77 | "Fix round on ticket 07: all 5 fixed by the same builder in one go." (+3 more on this line) | NO EVIDENCE | no log | both |
| 80 | SKILL-TEST-LOG:79 | "as the rules want" | NO EVIDENCE | rule not named | B (A: TRUE) |
| 81 | SKILL-TEST-LOG:82 | "Result: PASS with fix items. Looks right (picture: ...Graphite)." (+7 more on this line) | NO EVIDENCE | review not recorded | both |
| 82 | SKILL-TEST-LOG:83 | "changed CSS after its last checks and handed back without re-running ..." (+1 more on this line) | NO EVIDENCE | none | B (A: PARTLY) |
| 83 | SKILL-TEST-LOG:84 | "the tab titles are clipped ("Outli…") at the panel's width; the top bar is crowded on 1400 px" (+2 more on this line) | NO EVIDENCE | no picture seen | both |
| 84 | SKILL-TEST-LOG:85 | "(I resolved one by hand)" (+4 more on this line) | NO EVIDENCE | unrecorded | both |
| 85 | SKILL-TEST-LOG:88 | "300 pages / 592 links laid out in 52-90 ms" (+6 more on this line) | NO EVIDENCE | graphLayout.test.ts:54 "300 pages with 600 links in under 1 second"; 592 and 52-90 ms not recorded | B (A: PARTLY) |
| 86 | SKILL-TEST-LOG:89 | "the builder ... did not weaken it; it stopped and handed the decision up" (+2 more on this line) | NO EVIDENCE | process | both |
| 87 | SKILL-TEST-LOG:90 | "Every plugin ticket breaks it" | NO EVIDENCE | none | B |
| 88 | SKILL-TEST-LOG:91 | "1.5–2.5 min per try on this machine" (+2 more on this line) | NO EVIDENCE | unrecorded | both |
| 89 | SKILL-TEST-LOG:92 | "the e2e TypeScript config needs `.ts` extensions on src imports; undocumented" (+4 more on this line) | NO EVIDENCE | not checked | both |
| 90 | SKILL-TEST-LOG:93 | "if the remembered open page is in the Trash, reloading on #/graph lands on Notebooks" (+1 more on this line) | NO EVIDENCE | none | B (A: NOT RE-RUN) |
| 91 | SKILL-TEST-LOG:96 | "~15 min, ~122K tokens" (+5 more on this line) | NO EVIDENCE | unrecorded | both |
| 92 | SKILL-TEST-LOG:97 | "hid the new bar at 820 px. The 1336 px browser test passed; only the iPad-width screenshot showed it." (+1 more on this line) | NO EVIDENCE | shell.css:435 has an `.sh-status` rule in a media block; screenshots not seen | both |
| 93 | SKILL-TEST-LOG:98 | "i18n README says other languages "need a translation", yet English copies pass every check" (+1 more on this line) | PARTLY | not a verbatim quote; "pass every check" unverified | both |
| 94 | SKILL-TEST-LOG:101 | "Graphite tree has compact rows, indent guides, a soft active row; all CSS scoped to Graphite" (+7 more on this line) | NO EVIDENCE | not read | both |
| 95 | SKILL-TEST-LOG:102 | "the 2 new browser tests were never run the official way by the builder" (+3 more on this line) | NO EVIDENCE | process | both |
| 96 | SKILL-TEST-LOG:103 | "a test helper (createNotebook) flaked 3 of 8 times at small widths" (+1 more on this line) | NO EVIDENCE | e2e/helpers.ts:144 exists; flake count unrecorded | B (A: NOT RE-RUN) |
| 97 | SKILL-TEST-LOG:104 | "Builder said ... helped" (+1 more on this line) | NO EVIDENCE | none | B (A: PARTLY) |
| 98 | SKILL-TEST-LOG:107 | "1 fix round (ticket 07: 5 failures ...)" (+1 more on this line) | NO EVIDENCE | only the log itself (:75-77) | B (A: PARTLY) |
| 99 | SKILL-TEST-LOG:108 | "tokens 120K–194K per ticket" (+5 more on this line) | WRONG | per-ticket tokens in the log: 120K-192K, not 194K. "267K lines" is RIGHT: app code in src without tests on B = 267,563 lines (B's WRONG was a false alarm). | 194K: both; 267K: A right |
| 100 | SKILL-TEST-LOG:109 | "Red-first (/tdd) skipped at least once in 5 of 8 tickets." (+1 more on this line) | NO EVIDENCE | 2 of 8 are named | both |
| 101 | SKILL-TEST-LOG:110 | "Merge conflicts: 3 (all in the plugin list or one CSS file) from parallel tickets touching the same file." (+1 more on this line) | NO EVIDENCE | log names one, resolved by hand (L85) | both |
| 102 | SKILL-TEST-LOG:111 | "The same 3 builder.md vs reality conflicts reported by all 8 builders (ipad-webkit, push, check:dod/ratchet)… (+3 more on this line) | NO EVIDENCE | only ticket 01 (L46) records them | both |
| 103 | RETRO:3 | "the builders' 'Skill notes'" (+1 more on this line) | NO EVIDENCE | no file named Skill notes in repo | B (A: TRUE) |
| 104 | RETRO:5 | "Each round, reviewers re-found the same mechanical breaks" (+2 more on this line) | WRONG | round 2 did not re-find the same breaks (log :159 says they were all gone) | both |
| 105 | RETRO:10 | "both caught real mistakes tonight" (+1 more on this line) | NO EVIDENCE | no record in log or repo of either test failing tonight | B (A: PARTLY) |
| 106 | RETRO:11 | "Twice a ticket broke tests in other folders that its builder never ran (DB table → 5 unit tests; Tags → 2 br… (+1 more on this line) | PARTLY | Tags → 2 = SKILL-TEST-LOG:182; DB table → 5 unit tests: no source | both |
| 107 | RETRO:12 | "A real leak ... passed every per-part review and the two-axis review; only /thermos caught it" | PARTLY | review-round1/2 no mention; per-part reviews not in repo | A (B: TRUE) |
| 108 | RETRO:13 | "adding six concrete lines to builder.md in round 2 cut hard breaks from 5 to 1" (+2 more on this line) | PARTLY | 5 -> 1 hard breaks is real (review-round1/2). "six lines" cannot be checked: builder.md now holds 11 round-2/3 bullets, history squashed; cause not proven. | B right (A said WRONG) |
| 109 | RETRO:14 | "a killed run leaves `vite preview` holding the port" (+1 more on this line) | NO EVIDENCE | same as row 148 | both |
| 110 | RETRO:15 | "when the webServer build fails, Playwright prints 'exit 2' and hides the compiler error" (+1 more on this line) | NO EVIDENCE | same as row 67 | A (B: PARTLY) |
| 111 | RETRO:16 | "'add a Settings section' (6 searches in ticket 02)" (+1 more on this line) | NO EVIDENCE | none | both |
| 112 | SKILL-TEST-LOG:114 | "~125K tokens each, ~1 min each" (+1 more on this line) | NO EVIDENCE | no token or timing log | both |
| 113 | SKILL-TEST-LOG:115 | "my per-ticket reviews (Opus, reviewer.md) passed" those breaks (+3 more on this line) | NO EVIDENCE | no per-ticket review files in .scratch/obsidian-hybrid (only review-round1/2, thermos-*) | both |
| 114 | SKILL-TEST-LOG:116 | "the review's 'Shotgun Surgery' finding is exactly the hot-file problem from merges" | PARTLY | finding exists; the link to merge hot-file problems is unprovable | B (A: TRUE) |
| 115 | SKILL-TEST-LOG:117 | "its only stop was 'if no fixed point, ask', which I supplied" (+2 more on this line) | NO EVIDENCE | text of skill not re-read for that phrase; no record of the answer | B (A: PARTLY) |
| 116 | SKILL-TEST-LOG:120 | "tsc ✓ 41 s · lint ✓ · build ✓ 45 s" (+5 more on this line) | NO EVIDENCE | timings not in repo; NOT RE-RUN (npx tsc --noEmit, npm run build) | B (A: NOT RE-RUN) |
| 117 | SKILL-TEST-LOG:121 | "tsc ✓ 41 s" (+1 more on this line) | NO EVIDENCE | no log | A (B: TRUE) |
| 118 | SKILL-TEST-LOG:124 | "the R3 switch set" (+1 more on this line) | PARTLY | cannot tell which set is "R3" | both |
| 119 | SKILL-TEST-LOG:125 | "settingsMirror.test.ts pins Day as the default on purpose" (+3 more on this line) | WRONG | no test pins Day as the default: settingsMirror.test.ts:234 compares with theme.defaultValue; theme.test.ts:36 uses 'day' only as a fallback argument. | B right (A said PARTLY) |
| 120 | SKILL-TEST-LOG:130 | "the body says 'Name it verify' twice" (+2 more on this line) | PARTLY | "Name it `verify`" appears once (:21); :37 also says `name: verify`, so the body names verify twice in two wordings. | A right (B said WRONG) |
| 121 | SKILL-TEST-LOG:134 | "The key-flows set could not start: its build was killed for lack of memory (exit 137) while two builders wer… (+5 more on this line) | NO EVIDENCE | searched .scratch, scratch-out | both |
| 122 | SKILL-TEST-LOG:137 | "~15 min, ~118K tokens (round-1 median ~135K)" (+6 more on this line) | NO EVIDENCE | none | both |
| 123 | SKILL-TEST-LOG:138 | "'grep first' made it reuse/extend helpers.ts instead of copying" (+7 more on this line) | NO EVIDENCE | builder report not in repo; helpers.ts exists | both |
| 124 | SKILL-TEST-LOG:139 | "the builder skipped 'read rules/architecture.md' as impractical (long file)" (+2 more on this line) | NO EVIDENCE | none | both |
| 125 | SKILL-TEST-LOG:140 | "builder.md checklist items 3–10 are n/a for refactor tickets" | PARTLY | rule written differently (12 and 13 also n/a) | B (A: TRUE) |
| 126 | SKILL-TEST-LOG:143 | "proven by a test that went red when the wiring was cut" (+3 more on this line) | NO EVIDENCE | none | both |
| 127 | SKILL-TEST-LOG:144 | "The flaky test was the test ... page order follows random ids, so 3 in 10 runs Tab left the canvas. Reproduc… (+3 more on this line) | NO EVIDENCE | none | both |
| 128 | SKILL-TEST-LOG:145 | "Round-2 builder.md lines: 'grep first' ✓ (found routeToHash and a helper), 'SHA + build alone' ✓ (no out-of-… (+1 more on this line) | NO EVIDENCE | none | A (B: PARTLY) |
| 129 | SKILL-TEST-LOG:146 | "when Playwright's webServer build fails, it prints only 'exit 2' and hides the compile error" (+1 more on this line) | NO EVIDENCE | builder.md now carries the workaround line | A (B: PARTLY) |
| 130 | SKILL-TEST-LOG:147 | "Possible real bug, not chased: going to the same open page by hash while on the graph may not leave the grap… | NO EVIDENCE | (stated as not chased, no check possible) | A |
| 131 | SKILL-TEST-LOG:150 | "Tokens only in all tonight's CSS" (ticket 11) (+5 more on this line) | WRONG | review-round2.md:4 lists "self-declared px exemption in fileTreeGraphite.css" (raw px indent guides, lines 38-57). | A right (B said TRUE) |
| 132 | SKILL-TEST-LOG:151 | "the Day and Sepia swatch accents don't match their tokens either (real app, low)" (+1 more on this line) | NO EVIDENCE | not checked (would need theme.ts vs tokens.css diff) | both |
| 133 | SKILL-TEST-LOG:152 | "its dev-server launch worked, but `shot` could not open a screen with the side panel open, so the builder wr… (+3 more on this line) | NO EVIDENCE | none | both |
| 134 | SKILL-TEST-LOG:154 | table: "Round 1 (8 tickets, 104 files) / Round 2 (3 fix tickets, 36 files)" | PARTLY | 36 ok, 104 and 8/3 ticket counts: tickets 01-08 and 09-11 exist; 104 not shown | A |
| 135 | SKILL-TEST-LOG:155 | Table: "Round 1 (8 tickets, 104 files)" (+1 more on this line) | PARTLY | 8 true; 104 / 36 files unprovable (104+36 = 140 > 123 overlaps) | B |
| 136 | SKILL-TEST-LOG:157 | table: Judgement smells 9 vs 12 | PARTLY | round-1 list has 7-8 entries by my count (dup hash, Shotgun, Data Clumps, two pref stores, stale comments (2), swatch, ' · '), not clearly 9; round 2 = 12 | A (B: TRUE) |
| 137 | SKILL-TEST-LOG:158 | Table: judgement smells "9" and "12" | PARTLY | round 2 = 12 TRUE; round 1 = 9 not reproducible from the summary file | B (A: TRUE) |
| 138 | SKILL-TEST-LOG:160 | "The round-1 hard breaks (db in UI, raw hex, 36 px rows, non-RTL class, copied helpers, feature-to-feature im… (+3 more on this line) | WRONG | review-round2.md:8 "Still open from round 1: ... builtins->boards/graph imports". | A right (B said PARTLY) |
| 139 | SKILL-TEST-LOG:161 | "reviewer.md: 'a visible change without a before/after picture = fix item'" | NO EVIDENCE | listed as a round-3 change; not in S's reviewer.md | A (B: TRUE) |
| 140 | SKILL-TEST-LOG:162 | "Matt's flow has no 'review finding → ticket or written decision' step, so findings can fall through" | PARTLY | reviewer.md now has "Every finding ends somewhere (round-3 addition)", consistent | B (A: TRUE) |
| 141 | SKILL-TEST-LOG:164 | "Ticket 12 (Tags plugin) built from the new add-plugin skill alone (no manager hints)" | PARTLY | skill and feature exist; "no hints" unprovable | A |
| 142 | SKILL-TEST-LOG:165 | "switch-off test through Settings" (+4 more on this line) | NO EVIDENCE | not located by name | both |
| 143 | SKILL-TEST-LOG:166 | "9 gaps found, worst first: [8 items listed]" (+3 more on this line) | WRONG | the sentence lists 8 gaps, not 9. | B right (A said PARTLY) |
| 144 | SKILL-TEST-LOG:167 | "doctor and shot worked for a second builder; it still can't seed data" | PARTLY | limitation stated; "worked for second builder" no evidence | A (B: TRUE) |
| 145 | SKILL-TEST-LOG:168 | "with four tabs the side-panel tab labels run together ('BacklinksOutgoing linksOutline Tags')" (+1 more on this line) | NO EVIDENCE | none (screenshots only; not opened) | A (B: TRUE) |
| 146 | SKILL-TEST-LOG:169 | "seven small plugins" (count) | PARTLY | count of plugins not confirmed to be 7 | B (A: TRUE) |
| 147 | SKILL-TEST-LOG:172 | "a custom agent type that exists only when Claude Code is opened at the repo root. In this session ... the ty… (+4 more on this line) | NO EVIDENCE | runtime behaviour | both |
| 148 | SKILL-TEST-LOG:173 | "Anthropic's docs say such a skill is removed from Claude's context and its calls are blocked" (+5 more on this line) | NO EVIDENCE | external doc, not in repo | both |
| 149 | SKILL-TEST-LOG:176 | "two Opus reviewers, ~80 s each" (+3 more on this line) | NO EVIDENCE | model/time unprovable | B (A: PARTLY) |
| 150 | SKILL-TEST-LOG:178 | "a builder with the verify + add-plugin skills, ~9 min" | NO EVIDENCE | none | A |
| 151 | SKILL-TEST-LOG:179 | "(Cardiology: 3 linked pages, tags, a text box, a board, the graph)" | PARTLY | page count and text box not checked | B (A: TRUE) |
| 152 | SKILL-TEST-LOG:180 | "Settings shows 'Plugins 0' though 7 are listed" (+5 more on this line) | NO EVIDENCE | none | both |
| 153 | SKILL-TEST-LOG:183 | "The round-3 gate (run after ticket 12, before 13) found 2 browser tests broken by ticket 12 that its builder… (+5 more on this line) | NO EVIDENCE | none (ticket 13 lists the "Show tags" and tabs fixes) | A (B: PARTLY) |
| 154 | SKILL-TEST-LOG:184 | "new lock test went red when the fix was removed" (+13 more on this line) | NO EVIDENCE | none | both |
| 155 | SKILL-TEST-LOG:185 | "at 1200 px with the side panel open, the 'Saved' chip covers the page's 'More options' button (it blocks cli… (+2 more on this line) | NO EVIDENCE | "Logged" not found in handoff grep either | both |
| 156 | SKILL-TEST-LOG:186 | "killed test runs leave `vite preview` holding the port; every builder hit it at least once" (+1 more on this line) | NO EVIDENCE | verify/SKILL.md Known noise lacks it; none | both |
| 157 | SKILL-TEST-LOG:190 | "a short list in builder.md cut hard breaks 5 → 1" (+1 more on this line) | PARTLY | measured the number, but see row 87: not a clean cause | both |
| 158 | SKILL-TEST-LOG:193 | "after a machine restart" | NO EVIDENCE | none | A |
| 159 | SKILL-TEST-LOG:194 | "tsc ✓ · lint ✓ · build ✓" (+9 more on this line) | PARTLY | lint passes with 3 warnings; tsc no log. NOT RE-RUN | B (A: NOT RE-RUN) |
| 160 | D-handoff:Answered | "D5 (follows D6), D6 C, D7 C plus ... D8 C, D9 C, D10 the pstack version (owner override, logged in docs/DECI… (+2 more on this line) | PARTLY | README side TRUE; DECISIONS.md log not checked | A (B: NOT RE-RUN) |
| 161 | D-handoff:Pending 1 | "Against: worth a second look if we ever run more than two builders." | PARTLY | different case-against from the sheet | B (A: TRUE) |
| 162 | D-handoff:Pending 3 | "Small yeses (2): the hook so builders can't edit Opus's tests (D4); the three extra push-guard blocks (D22)." | PARTLY | README:80 (D22 body) names two blocks (git branch -D, git checkout .), the table names three different ones | B |
| 163 | D-handoff:Pending 6 | "check fix/flaky-g1, slice/g1-c25 and g1-c25b against main" (+1 more on this line) | NO EVIDENCE | not checked (branches outside my evidence) | both |
| 164 | D-handoff:Pending head | "Pending: 22 items, about 11 real decisions" (+1 more on this line) | PARTLY | 1 (D11) + 9 = 10 real decisions listed, not 11 | both |
| 165 | DECISION-PICKS:3 | "These picks were **tried in a copy only** (branch `picks` in the testing folder)." (+2 more on this line) | PARTLY | copy-only is true; no branch `picks` exists on GitHub (git branch -a); the work is on sandbox/obsidian-hybrid-night-test, a local name in the night folder cannot be chec… | B right (A said WRONG) |
| 166 | DECISION-PICKS:7 | "GitHub half needs your yes." (+1 more on this line) | WRONG | already done; DP is stale | both |
| 167 | DECISION-PICKS:8 | "a list file `docs/design/approved-pictures.txt` + a hook that refuses edits to those files" | PARTLY | mechanism real, but the list covers a folder that does not exist; the existing approved pictures (e.g. docs/design/refs/paste-mock2-approved.png) are not on the list. RE… | B (A: TRUE) |
| 168 | DECISION-PICKS:10 | "the other 27 work skills by name only" (+4 more on this line) | WRONG | 27 is the number already by-name in B before the night; S has 49 | both |
| 169 | DECISION-PICKS:11 | R3, D5-D7, D8, D9, D10 listed as open "picks" | PARTLY | R3, D6, D9, D8 picks agree with the answer; D10 contradicts; D8 adds /mp-code-review once per round which the answer does not include | A (B: TRUE) |
| 170 | DECISION-PICKS:12 | "~270K per /thermos)" (+2 more on this line) | NO EVIDENCE | grepped SKILL-TEST-LOG, RETRO, thermos-*.md for 270/K | both |
| 171 | DECISION-PICKS:14 | "**A:** move each check, never delete" (D10 pick) | WRONG | D README:127: owner chose the pstack version over pick A on 10 Dec 10:56 IST, before DECISION-PICKS (14:33 IST). | A in a row; B in its Missed list |
| 172 | DECISION-PICKS:19 | "You wrote it because tokens ran out once" | NO EVIDENCE | nothing found (looked in README D18 line, CLAUDE.md) | B |
| 173 | DECISION-PICKS:21 | "Tried: a /to-spec spec lacks both" and "Yes (note added in copy)" | PARTLY | box exists (TRUE); the "tried" run not found | A (B: TRUE) |
| 174 | DECISION-PICKS:25 | "They stalled 4 times tonight" (+1 more on this line) | NO EVIDENCE | no count of stalls in SKILL-TEST-LOG, RETRO, grilling.md; SKILL-TEST-LOG:7 only says one skill "blocks" with owner asleep | A (B: PARTLY) |
| 175 | DECISION-PICKS:26 | "builder.md says "all tests first"; /tdd says that's the wrong way" | PARTLY | quote is not word for word; meaning holds | A (B: TRUE) |
| 176 | DECISION-PICKS:27 | "Merged V3 rules sit in docs/combined-workflow, but no skill points there" | PARTLY | folder exists; second half NOT CHECKED | A (B: TRUE) |
| 177 | chat:Q1 | "approved pictures locked" (+3 more on this line) | PARTLY | see row 9 | both |
| 178 | chat:Q2 | "file count slows start more than size" (+5 more on this line) | NO EVIDENCE | claim not backed by a measurement of its own | A (B: PARTLY) |
| 179 | chat:WIH 3 | "The guard attack test went from 16/36 to 43/43." (+5 more on this line) | PARTLY | different totals: 36 attacks before, 43 checks after (7 false-alarm checks added); 16 of 36 vs 43 of 43 not the same set | both |
| 180 | chat:WIH 4 | "D11 onward is still open there." | PARTLY | D13, D14, D17, D22 and D24 (part) were answered 9 Dec; D11 asked, D12 to D23 open | B (A: TRUE) |
