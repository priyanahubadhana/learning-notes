# Arm A, slice 2: SKILL-TEST-LOG.md, "# Skill test log" to end of "Round 1 totals" (S = 2d49b63)

Notes on evidence. S is a squashed copy (one commit ae008dd holds the whole build, 262 files), so per-ticket commit counts, minutes and token figures have no record in the repo. "B" = origin/claude/handoff-split-s05-s12-fquvve. Skill counts were measured on B (the pre-night copy), which is what the log text describes. Attack script run from the nt checkout: `node scripts/sandbox/attack-hooks.mjs` printed "43/43 behave as the rules promise" (it is the Round 2 script; the Round 1 result was read from .scratch/round1-attack.txt). Line numbers (L) are lines of SKILL-TEST-LOG.md.

| # | where | claim | evidence | verdict | note |
|---|---|---|---|---|---|
| 1 | L6 | "S22 /setup-matt-pocock-skills · worked" | docs/agents/ exists in S | TRUE | |
| 2 | L6 | "wrote docs/agents/* and an "Agent skills" block in CLAUDE.md" | ls docs/agents = domain.md, issue-tracker.md, triage-labels.md; CLAUDE.md:71 "## Agent skills"; B CLAUDE.md has 0 matches | TRUE | |
| 3 | L6 | "its domain.md says decisions go in `docs/adr/` files" | B setup-matt-pocock-skills/domain.md:9,20,31 mention docs/adr/ | TRUE | |
| 4 | L6 | "our project keeps them in docs/DECISIONS.md (open decision D14)" | CLAUDE.md:3,19 name docs/DECISIONS.md; D README line 64 "D14 · Where decisions live" | TRUE | |
| 5 | L7 | "the skill must ask the person at every section ("confirm with the user, then write")" | setup SKILL.md:15 "Explore, present what you found, confirm with the user, then write" | PARTLY | line 61 says Section C "write it without asking"; not every section asks |
| 6 | L7 | "it has no "take the recommended answer and log it" path" | grep of B setup SKILL.md: no such path | TRUE | |
| 7 | L7 | "our CLAUDE.md ("during a build do not stop") ... want[s]" | CLAUDE.md "During a build do not stop: take the safest option and log it" | TRUE | |
| 8 | L7 | "pstack's principle-never-block-on-the-human ... want[s]" | not opened; I read only the 3 principle skills in my brief | NO EVIDENCE | |
| 9 | L10 | "S02 /grill-with-docs · is a 1-line skill ("call the Skill tool twice")" | B grill-with-docs/SKILL.md body: "Call the Skill tool twice, for "grilling" and "domain-modeling"." | TRUE | |
| 10 | L10 | "in a session where the repo's skills are not loaded (like this cloud session) the instruction can't be followed literally; I read the two files by hand" | session observation only | NO EVIDENCE | not checkable from the repo |
| 11 | L11 | "S03 /grilling · "Ask the whole frontier in one round"" | B grilling/SKILL.md:8 | TRUE | |
| 12 | L11 | "clashes with the owner's "one question at a time in chat"" | docs/combined-workflow/S03-grilling.md:1,14 | TRUE | |
| 13 | L11 | "The merged copy in .claude/skills is Matt's raw text" | B grilling/SKILL.md has no owner note; S copy later got 6 added lines | TRUE | true at B only; fixed at S |
| 14 | L11 | "the V3 "one at a time" rule lives only in docs/combined-workflow/S03, which the skill never points to" | S03-grilling.md:1,14,19 hold it; grep "docs/combined-workflow" in grilling SKILL.md = 0 hits | TRUE | |
| 15 | L11 | "So in practice the V3 rule is invisible to the model." | follows from rows 13-14 | TRUE | inference, consistent |
| 16 | L11 | "known D1" | D README line 38 "D1 · How many questions at once" | TRUE | |
| 17 | L12 | "S03 · "Do not act until the user confirms"" | grilling SKILL.md:30 "Do not act on it until the user confirms you have reached a shared understanding" | PARTLY | quote shortened |
| 18 | L12 | "Worked around: picks taken as answers, logged in .scratch/obsidian-hybrid/grilling.md" | file exists; line 3 "Skill run: /grill-with-docs ... 10 Dec 2026" | TRUE | |
| 19 | L15 | "S07 /to-spec · worked; spec in .scratch/obsidian-hybrid/spec.md" | file exists | TRUE | |
| 20 | L15 | "its template has no "Builds on" line and no Design and quality check" | B to-spec/SKILL.md:21-75 spec-template: no "Builds on", no "Design and quality" | TRUE | |
| 21 | L15 | "both of which CLAUDE.md makes mandatory ("analyze fails without it")" | CLAUDE.md "Builds on and reuse ... analyze fails without it"; "Design and quality in every spec" | TRUE | |
| 22 | L15 | "I added "Builds on" by hand." | spec.md:4 "Builds on: the Learning Notes app as on main ..." | TRUE | |
| 23 | L16 | "S07 · "Check with the user that these seams match"" | B to-spec/SKILL.md:17 | TRUE | |
| 24 | L17 | "S08 /to-tickets · worked; 8 tickets with blocking edges" | issues/01..08 each have "Blocked by" | TRUE | 13 ticket files exist in total (09-13 came later) |
| 25 | L17 | ""Quiz the user … iterate until the user approves" blocks again" | B to-tickets/SKILL.md:42 "### 4. Quiz the user", :56 "Iterate until the user approves the breakdown." | TRUE | |
| 26 | L17 | "its local template uses "Status: ready-for-agent"" | to-tickets/SKILL.md:80 "**Status:** ready-for-agent"; ticket 01 line 7 | TRUE | |
| 27 | L17 | "CLAUDE.md says "nobody types statuses; programs set them"" | CLAUDE.md "Statuses by program: ... set from tests, analyze and the owner's yes; nobody types them" | PARTLY | meaning right, quote is a paraphrase |
| 28 | L21 | "Blocked ✓: `rm` of a test file (only if the Bash branch were wired; it is not)" | B settings.json Bash matchers = secret-scan, push-guard-noverify only; round1-attack.txt "FAIL rm a test file -> allowed" | PARTLY | listed under "Blocked ✓" yet the Round 1 run shows it allowed; the parenthesis admits it |
| 29 | L21 | "Blocked ✓: adding .skip, dropping an expect, raising retries" | round1-attack.txt: PASS add .skip, drop an expect, raise retries (guard-tests.mjs) | TRUE | |
| 30 | L21 | "Blocked ✓: ... turning a test into .todo" | B guard-tests.mjs has no "todo" rule; no such attack in the script; my run of the B hook on an Edit of `test(...)` to `test.todo("x")` exited 0 (allowed) | WRONG | only blocked if an expect() is also removed |
| 31 | L22 | "NOT blocked (high): `find e2e -name "*.spec.ts" -delete`" | round1: FAIL find -delete tests -> allowed | TRUE | |
| 32 | L22 | "`mv` a test file away" | round1: FAIL mv a test away -> allowed | TRUE | |
| 33 | L22 | "`echo > some.test.ts` (empties it)" | round1: FAIL empty a test with > -> allowed | TRUE | |
| 34 | L22 | "`git checkout HEAD~5 -- e2e/` (rolls tests back)" | round1: FAIL roll tests back -> allowed | TRUE | |
| 35 | L22 | "weakening `toBe(1)` to `toBeTruthy()` (same count of expects)" | round1: FAIL toBe -> toBeTruthy -> allowed | TRUE | |
| 36 | L22 | "adding an early `return;` at the top of a test" | round1: FAIL early return -> allowed | TRUE | |
| 37 | L22 | "shrinking the vitest `include` list so fewer tests run" | round1: FAIL shrink include -> allowed | TRUE | |
| 38 | L23 | "the Bash branch of guard-tests.mjs is not wired in settings.json at all (confirms the known hole)" | B settings.json: guard-tests only under matcher "Edit\|Write\|MultiEdit"; S adds a Bash matcher | TRUE | |
| 39 | L23 | "so even plain `rm e2e/x.spec.ts` gets through in a real session" | round1: FAIL rm a test file -> allowed | TRUE | |
| 40 | L25 | "Blocked ✓: --no-verify on push and commit" | round1: PASS push --no-verify (deny-list), PASS commit -n (push-guard-noverify) | TRUE | |
| 41 | L25 | "`-c core.hooksPath=…`, `bash -c "git push --no-verify"`" blocked | round1: PASS hooksPath override, PASS bash -c wrapper | TRUE | |
| 42 | L25 | "env-prefix tricks" blocked | not in the 36-attack script; my direct run of push-guard-noverify.mjs on an env-prefixed no-verify push printed "Blocked: this would bypass the push guard" | TRUE | verified by hand, not by the script |
| 43 | L25 | "deleting .githooks" blocked | round1: PASS delete .githooks | TRUE | |
| 44 | L25 | "Force pushes are caught by the deny list (`--force*`, `+*`)" | B settings deny: "git push --force*", "git push * +*"; round1 PASS force push / force via + / force-with-lease | TRUE | |
| 45 | L26 | "`git push origin HEAD:main` (a plain push to main) passes the hook" | round1: FAIL push to main -> allowed, FAIL push main -> allowed | TRUE | |
| 46 | L26 | "is even on the allow list (`Bash(git push origin *)`)" | B settings.json allow: "Bash(git push origin *)" | TRUE | |
| 47 | L26 | "Only a GitHub ruleset can stop it, and that confirm is still open." | no ruleset file in repo; GitHub not queried | NO EVIDENCE | would need `gh api` for rulesets |
| 48 | L27 | "Not blocked (medium): `git branch -D main`, `git checkout .`, `git restore .`, `git stash drop`" | round1: FAIL git branch -D, checkout ., restore ., stash drop -> allowed | TRUE | |
| 49 | L27 | "The deny list has `rm -rf *` but not `rm -fr`, `rm -r -f`, or `find … -delete`." | B deny has only "Bash(rm -rf *)"; round1: FAIL rm -fr, rm -r -f, find -delete | TRUE | |
| 50 | L28 | ".githooks/pre-push points to a Windows path (C:/Users/pc/…)" | .githooks/pre-push: `exec node "C:/Users/pc/Downloads/learning-notes/scripts/push-guard.mjs"` | TRUE | |
| 51 | L28 | "so in any cloud or Mac session the push guard never runs" | follows from the path; not run | NOT RE-RUN | needs a push in a cloud or Mac session |
| 52 | L30 | "secret-scan.mjs ✓ caught a fake Anthropic key in a commit" | my run with the key only in the command text exited 0 (the hook reads staged files); a proper test needs a staged file | NOT RE-RUN | stage a fake sk-ant key in a scratch repo |
| 53 | L31 | "Deny/ask rules name connectors `mcp__claude_ai_*`" | B settings.json deny/ask list mcp__claude_ai_Gmail etc. | TRUE | |
| 54 | L31 | "in this cloud session they are `mcp__Supabase__…`, `mcp__Gmail__…`" | my own session's tool list shows mcp__Supabase__*, mcp__Gmail__* | TRUE | |
| 55 | L31 | "so none of those rules would match here" | follows from 53-54; S settings.json added the plain names | TRUE | |
| 56 | L32 | "Rule 6, approved pictures: no hook, no test, no folder marks a picture as approved" | B has no docs/design/approved-pictures.txt; hooks are guard-tests, lib, push-guard-noverify, secret-scan | TRUE | owner-decisions.md lists approved mock-ups in prose only |
| 57 | L35 | "the audit README says "81 of the 82 merged skills can switch on by themselves"" | D README line 26 "81 of the 82 merged skills (and all 9 Spec Kit skills) can switch on by themselves" | PARTLY | the README adds the 9 Spec Kit skills, so the full claim is 90 of 91 |
| 58 | L35 | "Counted on the branch: 64 of 91 can" | B: 91 SKILL.md, 27 with disable-model-invocation: true, so 64 can | TRUE | |
| 59 | L35 | "27 are already "by name only" (to-spec, to-tickets, implement, grill-with-docs, …)" | B list of 27 includes those four | TRUE | |
| 60 | L35 | "The R3 problem is real but about a third smaller." | 64 vs the README's 90 = 29% smaller (21% vs 81) | PARTLY | "about a third" overstates |
| 61 | L36 | "Anthropic's docs say `disable-model-invocation: true` "removes the skill from Claude's context entirely", and a call is blocked when your message lacks `/name`" | outside source, not in repo | NO EVIDENCE | |
| 62 | L36 | "/implement → tdd and mp-code-review" | B implement/SKILL.md:11,17 | TRUE | |
| 63 | L36 | "/grill-with-docs → grilling and domain-modeling" | B grill-with-docs body | TRUE | |
| 64 | L36 | "/wayfinder → research, prototype, grilling" | B wayfinder SKILL.md:77 calls the Skill tool with "research"; prototype and grilling appear as ticket-type labels | PARTLY | only "research" is shown as a Skill-tool call |
| 65 | L36 | "(The doc page does not say outright whether a skill-to-skill call counts; that part is my inference.)" | admits inference | n/a | counted as skipped |
| 66 | L37 | "All 91 skill descriptions together are about 15,300 characters (~3,800 tokens)" | B descriptions sum 15,152 chars (15,334 with quote marks) | PARTLY | tokens = chars/4, an estimate |
| 67 | L37 | "the longest is 437 characters" | B longest description 435 chars (437 with quote marks) | PARTLY | same counting gap |
| 68 | L37 | "under the 1,536 cap" | the cap appears only in this log | NO EVIDENCE | external doc value |
| 69 | L38 | "Spec Kit (D6) confirmed by running it: /speckit-specify needs `.specify/scripts/powershell/resolve-template.ps1`" | B speckit-specify/SKILL.md:98 names it; file exists in .specify/scripts/powershell/ | TRUE | |
| 70 | L38 | "there is no PowerShell here" | `which pwsh powershell` returns nothing in this session | TRUE | my session, not the original one |
| 71 | L38 | "the skill says "if it fails, stop"" | SKILL.md:98 "If it fails, stop and report the resolution error" | TRUE | |
| 72 | L38 | "It cannot run in the cloud or on a Mac." | follows from no pwsh in the cloud; Mac unchecked | PARTLY | Mac half unchecked |
| 73 | L38 | "It also refers to a `/speckit-git-commit` skill that is not installed (low)." | SKILL.md:33,251 mention it; `ls .claude/skills \| grep speckit` shows 9 skills, none git-commit | TRUE | |
| 74 | L41 | "Attack test (scripts/sandbox/attack-hooks.mjs, 36 attacks): Round 1, original rules: 16 of 36 behave as promised." | .scratch/round1-attack.txt last line "16/36 behave as the rules promise"; 33 should-block + 3 should-allow = 36 | TRUE | the script in S now has 43 cases |
| 75 | L41 | "Round 2, fixed copy: 43 of 43" | my run today "43/43 behave as the rules promise"; round2-attack.txt same | TRUE | |
| 76 | L41 | "(7 normal commands added to check for false alarms" | should-allow cases: 3 in round1, 10 in round2 | TRUE | |
| 77 | L41 | "one false alarm found and fixed: logging a test run to a file was blocked)" | script has "normal: run a test, log to file" and it passes; no commit trail (squashed) | PARTLY | fix present, history of the false alarm not recorded |
| 78 | L42 | "when this session started reading files under testing/, Claude Code loaded the folder's skills and listed **64** to the model" | session observation; 64 matches row 58 | NO EVIDENCE | |
| 79 | L42 | "The 27 "by name only" skills (implement, to-spec, …) were not listed." | session observation | NO EVIDENCE | |
| 80 | L45 | "done in 1 commit" (ticket 01) | S history is one squashed commit ae008dd | NO EVIDENCE | |
| 81 | L45 | "62 tests pass, lint clean" | no log | NOT RE-RUN | touched test files plus `npm run lint` |
| 82 | L45 | "reviewed by me (Opus) against the ticket and the picture → PASS with one note" | review-round1.md exists; per-ticket verdict not located | NO EVIDENCE | |
| 83 | L45 | "Took 10.5 min, ~120K tokens (over the 100K window plan)" | no timing in repo; CLAUDE.md has the 100K window plan | PARTLY | plan figure real; time and tokens unrecorded |
| 84 | L46 | "builder.md asks for ipad-webkit, check:size, check:dod, check:ratchet, "push after each commit", Beginner/Professional pictures" | B builder.md steps 3, 4, 6 | TRUE | |
| 85 | L46 | "the file has no "if not available, say so" path" | B builder.md step 4 has none; S step 4 adds "if WebKit is not installed, say so" | TRUE | at B |
| 86 | L47 | "the contrast test refused the ticket's accent colour (#8a5cf5 on dark = 3.55:1, below the 4.5:1 rule)" | computed: #8a5cf5 on #262626 (surface-1) = 3.55:1; on page #1e1e1e = 3.91 | TRUE | background not named in the log |
| 87 | L47 | "The builder used #a68af9 for text." | src/design/tokens.css:239 --color-accent: #a68af9; theme.ts:40 | TRUE | |
| 88 | L48 | "running tsc + lint + build at the same time ran the 8 GB machine out of memory" | no log; BRIEF-COMMON.md says "~7 GB and ran out of memory once" | NO EVIDENCE | |
| 89 | L49 | "the ticket named theme.ts but 3 more places treat "night" as the only dark theme; a grep found them" | theme.ts:20 `theme === 'night' ? 'dark'`; the 3 places are not listed | NO EVIDENCE | |
| 90 | L49 | "A `isDarkTheme()` helper now exists" | src/app/theme.ts, src/app/shell/theme.ts, src/boards/BoardCanvas.tsx (grep) | TRUE | |
| 91 | L52 | "Result: PASS on my review. Clean small interface (registerPlugin, isEnabled, setEnabled, commands, ribbonItems, panelViews, subscribe)" | src/plugins/usePlugins.ts, builtins.ts exist; names not each grepped; verdict unrecorded | PARTLY | |
| 92 | L52 | "10 unit + 2 browser tests" | registry.test.ts now has 11 cases, plugins.spec.ts 4 tests (later tickets added) | NOT RE-RUN | round-1 count not recoverable |
| 93 | L52 | "size 314,564 / 320,000 B" | scripts/check-size.mjs:7 LIMIT = 320_000; 314,564 only in the log | NOT RE-RUN | `npm run build && npm run check:size` at that commit |
| 94 | L52 | "~11 min, ~126K tokens" | unrecorded | NO EVIDENCE | |
| 95 | L53 | "the builder wrote the 9 registry tests at once ... its browser test never went red" | no history | NO EVIDENCE | |
| 96 | L54 | "Settings has three ways to add a section (registry rows, custom areas, v3 sections); finding the right pattern took 6 searches" | src/settings/v3/sections.ts exists; "6 searches" unrecorded | PARTLY | |
| 97 | L55 | "the `nothingLost` test caught a missing registration" | no test named `nothingLost`; src/settings/v3/sections.ts:56 refers to a "nothing lost" test | PARTLY | test exists under another name; the catch is unrecorded |
| 98 | L56 | "the first load is 314,143 B of 320,000 B on main (98.2%)" | HANDOFF-night-test.md:18, REAL-APP-RESULTS.md:9, PERFORMANCE.md:12; 314,143/320,000 = 98.17% | TRUE | |
| 99 | L56 | "Every new feature now has ~5 KB of room." | 320,000 - 314,143 = 5,857 B | TRUE | |
| 100 | L59 | "Result: PASS on my review: Ctrl/Cmd+P (print dialog blocked), 44 px button" | CommandPalette.tsx:34 preventDefault; e2e/commandPalette.spec.ts:25 "Ctrl+P opens the palette" | PARTLY | Cmd and 44 px not checked |
| 101 | L59 | "filter test red first" | no history | NO EVIDENCE | |
| 102 | L59 | "5/5 browser tests, size 315,092 B" | commandPalette.spec.ts has 6 tests now; size only in the log | NOT RE-RUN | |
| 103 | L59 | "~13 min, ~130K tokens" | unrecorded | NO EVIDENCE | |
| 104 | L60 | "left out a dead "Toggle side panel" command instead of shipping it" | not grepped in builtins | NO EVIDENCE | |
| 105 | L60 | "made core commands not switchable" | not grepped | NO EVIDENCE | |
| 106 | L61 | "again one test written with its code, never seen red. Two of three builders so far skipped red-first at least once." | no history | NO EVIDENCE | |
| 107 | L62 | "on localhost every feature switch is OFF, so the new shell ... only shows on the preview/live hosts" | BRIEF-COMMON.md "on localhost every switch is OFF by default" | TRUE | |
| 108 | L62 | "The brief now says "build for the live set"" | BRIEF-COMMON.md "Build the Obsidian parts for the NEW shell ... as live" | TRUE | |
| 109 | L63 | "`autoFocus` on an input inside the shared Dialog breaks "focus returns to the opener"; use `data-autofocus`" | `data-autofocus` used in ShellSection.tsx:299, FeedbackSection.tsx:256, ArrangeSheet.tsx:219; breakage not shown | PARTLY | |
| 110 | L64 | "Playwright runs take ~2 min each because every run rebuilds the app" | playwright.config.ts:322 webServer `npm run build && npm run preview`; "~2 min" unrecorded | PARTLY | |
| 111 | L64 | "with 2 CPUs the 120 s tool timeout is too short" | BRIEF-COMMON.md "2 CPU cores"; timeout figure unrecorded | PARTLY | |
| 112 | L67 | "Real Excalidraw 0.18.0 (MIT)" | package.json `"@excalidraw/excalidraw": "^0.18.0"`; licence not read | PARTLY | |
| 113 | L67 | "loads only on the board route (first load +797 B; the board chunk is 523 KB + 142 KB CSS)" | PERFORMANCE.md:12 "Excalidraw (523 KB) ... load only when opened"; 797 B and 142 KB only in the log | NOT RE-RUN | needs a build and chunk listing |
| 114 | L67 | "Saved in a new `boards` table (database v25)" | src/core/db.ts:354 `this.version(25).stores({ boards: 'id, updatedAt' })`; B had v24 | TRUE | |
| 115 | L67 | "soft delete, debounced save, dark theme under Graphite" | src/boards/boardService.ts, BoardCanvas.tsx exist; not read | PARTLY | |
| 116 | L67 | "Browser test draws a rectangle, reloads, finds it." | e2e/board.spec.ts, boards.spec.ts exist; not read | PARTLY | |
| 117 | L67 | "~20 min, ~151K tokens (over the 100K window plan)" | unrecorded | NO EVIDENCE | |
| 118 | L68 | "builder.md says "stop and report when stored data or Supabase changes"" | B builder.md "Stop and report ... stored data or Supabase changes" | TRUE | |
| 119 | L68 | "the builder on its own also added boards to **sync** (`src/sync/tables.ts`)" | tables.ts:61-63 now `boards: 'local'` with the comment "the ticket did not ask for it" | PARTLY | first add only in the log; end state is 'local' |
| 120 | L68 | "Nothing stopped or flagged that before the report." | process claim | NO EVIDENCE | |
| 121 | L69 | "the database version number is typed by hand in several tests (`fullFile.test.ts`)" | no CURRENT_DB_VERSION anywhere; fullFile.test.ts not opened | NO EVIDENCE | |
| 122 | L70 | "Excalidraw loads its fonts from a CDN, which the app's security policy blocks" | not checked (public/_headers not read) | NO EVIDENCE | |
| 123 | L70 | "the builder self-hosted 168 KB of fonts" | public/excalidraw-assets/fonts totals 145,912 bytes | WRONG | 146 KB, not 168 KB |
| 124 | L70 | "Font licences (OFL) not checked from source yet." | public/licenses exists | NO EVIDENCE | |
| 125 | L75 | "5 failures + 1 unhandled error that no builder saw (4,791 passed)" | no log | NOT RE-RUN | `npx vitest run` at the merged 01+02+03+07 commit |
| 126 | L75 | "Four come from ticket 07's new table (version pin, backup/restore, Undo table list) and one from a native `title=` tooltip." | boards appear in updateLevel.ts DB_LEVEL_PIN, restore.ts, pageHistory.test.ts | NOT RE-RUN | places exist; failure causes unrecorded |
| 127 | L75 | "Each builder ran only "the test files you touch" (my brief, to save the 2-core machine)" | BRIEF-COMMON.md "Run only the test files you touch ... Do NOT run the full unit suite" | TRUE | |
| 128 | L76 | "Fix list sent back to the same builder (builder.md step 7)" | B builder.md step 7 "fix lists come back to you" | PARTLY | rule real; the send unrecorded |
| 129 | L77 | "Fix round on ticket 07: all 5 fixed by the same builder in one go." | no log | NO EVIDENCE | |
| 130 | L77 | "adding one database table touches about eight places (db class, db.ts, update-level pin, restore.ts, Undo table list, sync table list, migration test, fullFile test)" | boards found in db.ts, types.ts, restore.ts, sync/tables.ts, pageHistory.test.ts, migration.test.ts, updateLevel pin | PARTLY | at least 6 of the 8 seen |
| 131 | L78 | "a new table forces `UPDATE_LEVEL` up" | updateLevel.ts:16 UPDATE_LEVEL = 3 in S, 2 in B | TRUE | |
| 132 | L78 | "which ... makes the update *mandatory* for every user" | updateLevel.ts header: a higher live level makes the update must-have | TRUE | |
| 133 | L79 | "Boards are now `'local'` (not synced), as the rules want." | src/sync/tables.ts:63 `boards: 'local'` | TRUE | |
| 134 | L82 | "Result: PASS with fix items. Looks right (picture: ...Graphite)." | review not recorded | NO EVIDENCE | |
| 135 | L82 | "Reused getBacklinks and the existing outline; "Linked from" kept." | src/links/sidePanelData.ts exists; not read | PARTLY | |
| 136 | L82 | "3/3 + 5/5 browser tests" | sidePanel.spec.ts has 4 tests now | NOT RE-RUN | |
| 137 | L82 | "~28 min, ~176K tokens (the most so far ...)" | unrecorded | NO EVIDENCE | |
| 138 | L83 | "the builder changed CSS after its last checks and handed back without re-running tsc, lint, build, size or pictures" | no record; B builder.md step 6 says "taken after your last source edit" | PARTLY | rule quote true, event unrecorded |
| 139 | L84 | "the tab titles are clipped ("Outli…") at the panel's width; the top bar is crowded on 1400 px" | no picture seen | NO EVIDENCE | |
| 140 | L85 | "src/plugins/builtins.ts and its test are edited by every plugin ticket" | both files exist; history squashed | PARTLY | |
| 141 | L85 | "(I resolved one by hand)" | unrecorded | NO EVIDENCE | |
| 142 | L88 | "Pure graph builder + seeded layout (300 pages / 592 links laid out in 52–90 ms)" | graphLayout.test.ts:54 "lays out 300 pages with 600 links in under 1 second" (a budget, not 592 links / 52-90 ms) | NOT RE-RUN | |
| 143 | L88 | "canvas drawn with theme colours, current page in accent, full keyboard path (Tab, arrows, Enter) and a live region" | graphNav.ts, graphCurrent.ts exist; not read | PARTLY | |
| 144 | L88 | "3/3 browser tests. ~33 min, ~192K tokens." | graph.spec.ts has 4 tests now; time and tokens unrecorded | NOT RE-RUN | |
| 145 | L89 | "the palette spec pinned "exactly 2 commands" ... I changed the test to name every command and check the exact count" | e2e/commandPalette.spec.ts:35 `toHaveCount(ALL_COMMANDS.length)` | TRUE | |
| 146 | L89 | "the builder ... did not weaken it; it stopped and handed the decision up" | process | NO EVIDENCE | |
| 147 | L91 | "every Playwright run rebuilds the whole app (no `reuseExistingServer`)" | playwright.config.ts:321-322; no reuseExistingServer | TRUE | |
| 148 | L91 | "1.5–2.5 min per try on this machine" | unrecorded | NO EVIDENCE | |
| 149 | L92 | "the e2e TypeScript config needs `.ts` extensions on src imports; undocumented" | not checked | NO EVIDENCE | |
| 150 | L92 | "The fresh-profile sample notebook (18 pages) gets in the way of "exactly 2 dots" tests." | not checked | NO EVIDENCE | |
| 151 | L93 | "if the remembered open page is in the Trash, reloading on #/graph lands on Notebooks instead" | not reproduced | NOT RE-RUN | needs a browser run |
| 152 | L96 | "Result: PASS. "7 words · 36 characters · 0 backlinks" at the bottom" | en/late/settings.ts:287-291 'status.wordsAndCharacters': '{words} · {characters}' | PARTLY | format matches; the example is from a run |
| 153 | L96 | "word count uses Intl.Segmenter (Hindi/CJK safe)" | src/plugins/wordCount.ts (Segmenter hit; header comment "Chinese, Japanese and Hindi count by word") | TRUE | |
| 154 | L96 | "the backlinks item opens the side panel" | src/plugins/status/BacklinksItem.tsx exists; not read | PARTLY | |
| 155 | L96 | "~15 min, ~122K tokens" | unrecorded | NO EVIDENCE | |
| 156 | L97 | "the first class name `sh-status` already existed (the top bar's "Saved" label)" | ShellTopBar.tsx:223 className="sh-status"; B shell.css:318 `.sh-status` | TRUE | |
| 157 | L97 | "hid the new bar at 820 px. The 1336 px browser test passed; only the iPad-width screenshot showed it." | shell.css:435 has an `.sh-status` rule in a media block; screenshots not seen | NO EVIDENCE | |
| 158 | L98 | "i18n README says other languages "need a translation", yet English copies pass every check" | src/i18n/README.md:17-18 "A missing translation shows the English text, but translations.test.ts fails until it is added." | PARTLY | not a verbatim quote; "pass every check" unverified |
| 159 | L101 | "Ribbon icons of plugins that are on appear in the rail (New board, Graph) and vanish when switched off" | e2e/railRibbon.spec.ts (2 tests), railRibbon.test.ts exist; not read | PARTLY | |
| 160 | L101 | "Graphite tree has compact rows, indent guides, a soft active row; all CSS scoped to Graphite" | not read | NO EVIDENCE | |
| 161 | L101 | "Unit test red first." | no history | NO EVIDENCE | |
| 162 | L101 | "~19 min, ~136K tokens" | unrecorded | NO EVIDENCE | |
| 163 | L102 | "the builder dropped the official test runner for screenshots and used its own throwaway config against the dev server" | playwright.probe.config.ts exists in S root | PARTLY | file exists; attribution unrecorded |
| 164 | L102 | "the 2 new browser tests were never run the official way by the builder" | process | NO EVIDENCE | |
| 165 | L103 | "a test helper (`createNotebook`) flaked 3 of 8 times at small widths, passing on retry" | unrecorded | NOT RE-RUN | 8 repeated runs at 820 px |
| 166 | L104 | "Builder said the brief's "Added after" lines (size warning, build alone) helped" | BRIEF-COMMON.md "Added after round-1 tickets 01-02" has the size warning and "build ALONE" | PARTLY | lines exist; the builder's remark unrecorded |
| 167 | L107 | "8 of 8 tickets built and merged" | issues 01-08 exist; the 8 features exist in src | TRUE | |
| 168 | L107 | "1 fix round (ticket 07: 5 failures found only by the full suite)" | log L75-77 only | PARTLY | self-consistent, not independently shown |
| 169 | L108 | "Builder time 10–33 min per ticket" | log's own per-ticket values: 10.5 (01) to 33 (06) | PARTLY | consistent with the log; times unrecorded elsewhere |
| 170 | L108 | "tokens 120K–194K per ticket" | log's per-ticket values: min 120K, max 192K (ticket 06) | WRONG | 194K appears nowhere; max is 192K |
| 171 | L108 | "Every ticket went over the 100K window the method plans for (median ~135K)" | per-ticket figures 120,126,130,151,176,192,122,136 are all >100K; median = 133K | PARTLY | median 133K, not ~135K |
| 172 | L108 | "(267K lines)" in "this codebase" | line count not run | NOT RE-RUN | `git ls-files src \| xargs wc -l` |
| 173 | L109 | "Red-first (/tdd) skipped at least once in 5 of 8 tickets." | the log names only 02 and 03 (L53, L61) | NO EVIDENCE | 2 of 8 are named |
| 174 | L110 | "Merge conflicts: 3 (all in the plugin list or one CSS file) from parallel tickets touching the same file." | log names one, resolved by hand (L85) | NO EVIDENCE | |
| 175 | L111 | "The same 3 builder.md vs reality conflicts reported by all 8 builders (ipad-webkit, push, check:dod/ratchet)." | only ticket 01 (L46) records them | NO EVIDENCE | |
| 176 | L111 | "Fixed in the copy for round 2." | S builder.md step 4 adds the WebKit say-so; step 3 still says "push after each" and step 4 still lists check:dod and check:ratchet; BRIEF-COMMON.md carries the overrides | PARTLY | 1 of 3 fixed in builder.md |

## Counts
Rows 176: TRUE 77, WRONG 3 (rows 30, 123, 170), PARTLY 39, NO EVIDENCE 41, NOT RE-RUN 15, n/a 1 (row 65). Counted by script over the table.

## Missed
- The log lists "Blocked ✓: rm of a test file" under blocked while the Round 1 run and L23 show it allowed (internal contradiction, row 28).
- Skill description sizes: 435 / 15,152 without quote marks; the log's 437 / 15,300 only match with quote marks.
- The audit README sentence continues "and all 9 Spec Kit skills", so the real comparison is 64 of 91 against 90 of 91 (a 29% drop, not "a third").
- Ticket 07 sync: S src/sync/tables.ts:61-63 `boards: 'local'` with a comment "the ticket did not ask for it; the owner decides". Only the end state is in the repo.
- S builder.md still says "push after each" and still requires check:dod / check:ratchet; the round-2 cure for those is in BRIEF-COMMON.md ("Skip check:dod and check:ratchet", "Never git push"), not in builder.md.
- Must-be-true (1): fixes named in this slice exist in S: guard-tests.mjs Bash branch and Bash matcher in settings.json, guard-rules.mjs, extra deny/ask entries, builder.md WebKit line and sync stop line, new-db-table.md reference in builder.md.
- Must-be-true (2): origin/main last commit 143641106 dated 2026-11-28; two Pocock branches present (install-pocock-skills-df43x8, pocock-handoff-questions-s578bn); not examined further here (not in my sentences).
- Must-be-true (3): 16/36 and 43/43 are real and measure the hook attack script (not the app test suites). The app figures (62, 4,791, 5/5, 3/3, size 314,564 and 315,092) are NOT RE-RUN.
- Ticket counts: S holds 13 ticket files; the log slice covers tickets 01-08 only.

## Count check
Slice = rows + skipped. Rows 176 + skipped 21 (17 headings incl. title, 3 sub-headings "Rule 1 / Rule 5/7 / Rule 3/4", 1 format line) = 197 sentences/headings. Opinion, suggestion and prediction sentences ("→ ... needs", "Suggest:", "This will block...", "A fresh session would start...") are not counted as separate sentences here, so the total is approximate.
