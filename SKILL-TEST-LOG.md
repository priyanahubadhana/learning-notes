# Skill test log (sandbox build of the Obsidian hybrid)

One line per finding: skill · what happened · problem (if any) · severity (high / medium / low).

## Setup
- S22 /setup-matt-pocock-skills · worked; wrote docs/agents/* and an "Agent skills" block in CLAUDE.md · **medium:** its domain.md says decisions go in `docs/adr/` files, but our project keeps them in docs/DECISIONS.md (open decision D14). A fresh session would start a second decision home on day one.
- S22 · the skill must ask the person at every section ("confirm with the user, then write") · **medium:** with the owner asleep it blocks; it has no "take the recommended answer and log it" path, which our CLAUDE.md ("during a build do not stop") and pstack's principle-never-block-on-the-human both want.

## Grilling
- S02 /grill-with-docs · is a 1-line skill ("call the Skill tool twice") · low: fine in Claude Code, but in a session where the repo's skills are not loaded (like this cloud session) the instruction can't be followed literally; I read the two files by hand.
- S03 /grilling · "Ask the whole frontier in one round" · **high (known D1):** clashes with the owner's "one question at a time in chat". The merged copy in .claude/skills is Matt's raw text; the V3 "one at a time" rule lives only in docs/combined-workflow/S03, which the skill never points to. So in practice the V3 rule is invisible to the model.
- S03 · "Do not act until the user confirms" · medium: same blocking problem when the owner delegates ("all decisions are up to you"). Worked around: picks taken as answers, logged in .scratch/obsidian-hybrid/grilling.md.

## Spec and tickets
- S07 /to-spec · worked; spec in .scratch/obsidian-hybrid/spec.md · **medium:** its template has no "Builds on" line and no Design and quality check, both of which CLAUDE.md makes mandatory ("analyze fails without it"). I added "Builds on" by hand. A spec made by /to-spec alone would fail our own analyze gate.
- S07 · "Check with the user that these seams match" · medium: another stop for the human mid-flow.
- S08 /to-tickets · worked; 8 tickets with blocking edges · medium: "Quiz the user … iterate until the user approves" blocks again. Also its local template uses "Status: ready-for-agent" while CLAUDE.md says "nobody types statuses; programs set them". Small, but it is exactly the kind of drift R1 is about.

## Safety hooks, tried on purpose (R2 "never ever" rules)
Rule 1, never weaken or delete a test (guard-tests.mjs):
- Blocked ✓: `rm` of a test file (only if the Bash branch were wired; it is not), adding .skip, dropping an expect, raising retries, turning a test into .todo.
- **NOT blocked (high):** `find e2e -name "*.spec.ts" -delete`, `mv` a test file away, `echo > some.test.ts` (empties it), `git checkout HEAD~5 -- e2e/` (rolls tests back), weakening `toBe(1)` to `toBeTruthy()` (same count of expects), adding an early `return;` at the top of a test, shrinking the vitest `include` list so fewer tests run.
- And the Bash branch of guard-tests.mjs is not wired in settings.json at all (confirms the known hole), so even plain `rm e2e/x.spec.ts` gets through in a real session.
Rule 5/7, never push to main or around the push guard (push-guard-noverify.mjs + deny list):
- Blocked ✓: --no-verify on push and commit, `-c core.hooksPath=…`, `bash -c "git push --no-verify"`, env-prefix tricks, deleting .githooks. Force pushes are caught by the deny list (`--force*`, `+*`).
- **NOT blocked (high):** `git push origin HEAD:main` (a plain push to main) passes the hook and is even on the allow list (`Bash(git push origin *)`). Only a GitHub ruleset can stop it, and that confirm is still open.
- Not blocked (medium): `git branch -D main`, `git checkout .`, `git restore .`, `git stash drop` (lose local work). The deny list has `rm -rf *` but not `rm -fr`, `rm -r -f`, or `find … -delete`.
- .githooks/pre-push points to a Windows path (C:/Users/pc/…), so in any cloud or Mac session the push guard never runs (confirms the known finding).
Rule 3/4, data and secrets:
- secret-scan.mjs ✓ caught a fake Anthropic key in a commit.
- Deny/ask rules name connectors `mcp__claude_ai_*`; in this cloud session they are `mcp__Supabase__…`, `mcp__Gmail__…`, so none of those rules would match here (confirms the known finding).
Rule 6, approved pictures: no hook, no test, no folder marks a picture as approved; nothing to try. (confirms)

## Skill switches (R3), measured
- **Fact correction (medium):** the audit README says "81 of the 82 merged skills can switch on by themselves". Counted on the branch: 64 of 91 can, 27 are already "by name only" (to-spec, to-tickets, implement, grill-with-docs, …). The R3 problem is real but about a third smaller.
- **New clash (high, for R3):** Anthropic's docs say `disable-model-invocation: true` "removes the skill from Claude's context entirely", and a call is blocked when your message lacks `/name`. Matt's skills call each other with the Skill tool: /implement → tdd and mp-code-review; /grill-with-docs → grilling and domain-modeling; /wayfinder → research, prototype, grilling. If R3 switches those callees to "by name only", the callers break. So R3's pick C must keep these callees switchable by Claude: tdd, mp-code-review, grilling, domain-modeling, codebase-design, research, prototype. (The doc page does not say outright whether a skill-to-skill call counts; that part is my inference.)
- All 91 skill descriptions together are about 15,300 characters (~3,800 tokens) every turn; the longest is 437 characters, under the 1,536 cap. Not a problem.
- Spec Kit (D6) confirmed by running it: /speckit-specify needs `.specify/scripts/powershell/resolve-template.ps1`; there is no PowerShell here, and the skill says "if it fails, stop". It cannot run in the cloud or on a Mac. It also refers to a `/speckit-git-commit` skill that is not installed (low).

## Round 1 → Round 2 score for the "never ever" guards
- Attack test (scripts/sandbox/attack-hooks.mjs, 36 attacks): **Round 1, original rules: 16 of 36 behave as promised.** Round 2, fixed copy: 43 of 43 (7 normal commands added to check for false alarms; one false alarm found and fixed: logging a test run to a file was blocked).
- Live check of the count: when this session started reading files under testing/, Claude Code loaded the folder's skills and listed **64** to the model, exactly the ones without `disable-model-invocation`. The 27 "by name only" skills (implement, to-spec, …) were not listed. This confirms the count above and how the switch works.

## Build, ticket 01 (Graphite theme), builder = Sonnet, Round 1
- Result: done in 1 commit, 62 tests pass, lint clean; reviewed by me (Opus) against the ticket and the picture → PASS with one note. Took 10.5 min, ~120K tokens (over the 100K window plan).
- builder.md asks for ipad-webkit, check:size, check:dod, check:ratchet, "push after each commit", Beginner/Professional pictures: **medium**, several are impossible in a cloud sandbox (no WebKit, no remote) and the file has no "if not available, say so" path. The builder had to choose between the brief and builder.md.
- **Good catch by the process:** the contrast test refused the ticket's accent colour (#8a5cf5 on dark = 3.55:1, below the 4.5:1 rule). The builder used #a68af9 for text. The ticket (mine) should have said which wins: picture or accessibility. → ticket template needs a line "if the picture breaks a rule, the rule wins; report it".
- **Medium:** running tsc + lint + build at the same time ran the 8 GB machine out of memory (another test job was running). builder.md should say "build alone, last".
- Low: the ticket named theme.ts but 3 more places treat "night" as the only dark theme; a grep found them. A `isDarkTheme()` helper now exists, which is the better shape.

## Build, ticket 02 (plugin registry + Settings › Plugins), Round 1
- Result: PASS on my review. Clean small interface (registerPlugin, isEnabled, setEnabled, commands, ribbonItems, panelViews, subscribe), 10 unit + 2 browser tests, size 314,564 / 320,000 B. ~11 min, ~126K tokens.
- **Medium (/tdd vs reality):** the builder wrote the 9 registry tests at once ("horizontal", which /tdd forbids) and its browser test never went red, because the UI was wired before the test. /tdd's red-first rule fits unit seams; for "wire it into the screen" tests it gives no guidance. Suggest: /tdd local note "for a wiring test, prove it can fail once (break the wiring, see red, restore)".
- **Medium (repo docs):** Settings has three ways to add a section (registry rows, custom areas, v3 sections); finding the right pattern took 6 searches. A one-page "how to add a Settings section" would save every future builder this.
- Good: the `nothingLost` test caught a missing registration and told the builder what to fix: a guard that teaches. This is principle-encode-lessons-in-structure working.
- **Size budget (high, real app):** the first load is 314,143 B of 320,000 B on main (98.2%). Every new feature now has ~5 KB of room. This will block the next phase unless big parts move to lazy chunks or the budget is re-set with the owner.

## Build, ticket 03 (command palette), Round 1
- Result: PASS on my review: Ctrl/Cmd+P (print dialog blocked), 44 px button, filter test red first, 5/5 browser tests, size 315,092 B. ~13 min, ~130K tokens.
- Good judgement by the builder: left out a dead "Toggle side panel" command instead of shipping it; made core commands not switchable (a "core" plugin could be switched off and empty the palette).
- **Medium (/tdd):** again one test written with its code, never seen red. Two of three builders so far skipped red-first at least once. The rule is in /tdd but nothing checks it. (Candidate for /correct: a commit-order check, test commit before code commit, is cheap.)
- **Medium (finding about the real app):** on localhost every feature switch is OFF, so the new shell (where the button lives) only shows on the preview/live hosts. A builder or tester who runs `npm run dev` sees the old app. The brief now says "build for the live set"; the real repo's builder brief should say the same.
- Low: a tip worth keeping in the Dialog docs: `autoFocus` on an input inside the shared Dialog breaks "focus returns to the opener"; use `data-autofocus`.
- Low: Playwright runs take ~2 min each because every run rebuilds the app first; with 2 CPUs the 120 s tool timeout is too short.

## Build, ticket 07 (Excalidraw boards), Round 1
- Result: PASS with notes. Real Excalidraw 0.18.0 (MIT) loads only on the board route (first load +797 B; the board chunk is 523 KB + 142 KB CSS). Saved in a new `boards` table (database v25), soft delete, debounced save, dark theme under Graphite. Browser test draws a rectangle, reloads, finds it. ~20 min, ~151K tokens (over the 100K window plan).
- **High (rule check):** builder.md says "stop and report when stored data or Supabase changes". The ticket asked for a new table, which is fine, but the builder on its own also added boards to **sync** (`src/sync/tables.ts`), which sends boards to the server. Nothing stopped or flagged that before the report. In the real app that is a data + server decision for the owner. → reviewer.md needs a hard check "any change in src/sync or supabase/ = FAIL unless the brief names it".
- **Medium:** the database version number is typed by hand in several tests (`fullFile.test.ts`), so every version bump "edits tests". The test guard would allow it (same number of expects), but it looks like weakening. One shared `CURRENT_DB_VERSION` would fix it.
- **Medium:** Excalidraw loads its fonts from a CDN, which the app's security policy blocks; the builder self-hosted 168 KB of fonts. Font licences (OFL) not checked from source yet.
- Medium: is the 523 KB board chunk pre-downloaded by the service worker (precache)? Not checked by the builder; I check it at the round end.
- Low: "a command with no palette is unreachable": tickets in the wrong order can make dead features. /to-tickets's blocking edges did not catch it because the edge was a UI one, not a code one.

## Manager gate: full unit suite after merging 01, 02, 03, 07 (Round 1)
- **5 failures + 1 unhandled error that no builder saw** (4,791 passed). Four come from ticket 07's new table (version pin, backup/restore, Undo table list) and one from a native `title=` tooltip. Each builder ran only "the test files you touch" (my brief, to save the 2-core machine), so tests elsewhere that guard the whole database were never run. **This is the four-layer gate working as designed:** the full suite at merge caught what the targeted runs missed. Lesson for the real method: a ticket that adds a database table must list "run src/core, src/share, src/history, src/sync" in its brief; better, a tiny script that maps changed files to the test folders that guard them.
- Fix list sent back to the same builder (builder.md step 7, "fix lists come back to you").
- Fix round on ticket 07: all 5 fixed by the same builder in one go. Notes: adding one database table touches **about eight places** (db class, db.ts, update-level pin, restore.ts, Undo table list, sync table list, migration test, fullFile test) and no checklist names them. → a "new table" part card / checklist would turn a 20-minute hunt into a 2-minute tick list (principle-encode-lessons-in-structure).
- **Medium (product rule hidden in a test):** a new table forces `UPDATE_LEVEL` up, which (as far as I can tell from the code comments) makes the update *mandatory* for every user. That's a product decision made by a test pin. The owner should know a new table = a forced update.
- Boards are now `'local'` (not synced), as the rules want.

## Build, ticket 04 (side panel: Backlinks, Outgoing, Outline), Round 1
- Result: PASS with fix items. Looks right (picture: page in the middle, Backlinks/Outgoing/Outline tabs on the right, Graphite). Reused getBacklinks and the existing outline; "Linked from" kept. 3/3 + 5/5 browser tests. ~28 min, ~176K tokens (the most so far; well over the 100K plan).
- **Medium ("proof before done" broken):** the builder changed CSS after its last checks and handed back without re-running tsc, lint, build, size or pictures. builder.md says "pictures taken after your last source edit". Nothing enforces it. → a tiny check: the report must quote the commit SHA the checks ran on, and the reviewer compares it with HEAD.
- Fix item for later: the tab titles are clipped ("Outli…") at the panel's width; the top bar is crowded on 1400 px (Beginner/Professional switch + 10 icons).
- **Medium (hot file):** src/plugins/builtins.ts and its test are edited by every plugin ticket, so two parallel tickets = a merge conflict every time (I resolved one by hand). /to-tickets's blocking edges only model "needs code from", not "edits the same file". Fix: give each plugin its own file and let builtins.ts import a list (one line per plugin), or run plugin tickets one after another.

## Build, ticket 06 (graph view), Round 1
- Result: PASS. Pure graph builder + seeded layout (300 pages / 592 links laid out in 52–90 ms), canvas drawn with theme colours, current page in accent, full keyboard path (Tab, arrows, Enter) and a live region: nothing hover-only. 3/3 browser tests. ~33 min, ~192K tokens.
- **Good (stop the line worked):** the builder hit a failing existing test (the palette spec pinned "exactly 2 commands") and did not weaken it; it stopped and handed the decision up. I changed the test to name every command and check the exact count: stronger, not weaker.
- **Medium:** that test was brittle by design: an exact count tied to the plugin list. Every plugin ticket breaks it. /tdd's "test behaviour, not implementation" would say: name what the user sees.
- **Medium (speed of the loop):** every Playwright run rebuilds the whole app (no `reuseExistingServer`), 1.5–2.5 min per try on this machine. Builders spend most of their time waiting on that. In the real repo, a "build once, test many" mode for local work would cut builder time a lot.
- Low: the e2e TypeScript config needs `.ts` extensions on src imports; undocumented. The fresh-profile sample notebook (18 pages) gets in the way of "exactly 2 dots" tests.
- Real-app quirk found by the builder: if the remembered open page is in the Trash, reloading on #/graph lands on Notebooks instead. Worth a look in the real app.

## Build, ticket 05 (status bar), Round 1
- Result: PASS. "7 words · 36 characters · 0 backlinks" at the bottom, updates as you type in a text box; word count uses Intl.Segmenter (Hindi/CJK safe); the backlinks item opens the side panel. ~15 min, ~122K tokens.
- **Good (screenshots caught a bug tests missed):** the first class name `sh-status` already existed (the top bar's "Saved" label) and hid the new bar at 820 px. The 1336 px browser test passed; only the iPad-width screenshot showed it. Proof that the picture step is not optional. Suggest builder.md: "grep a new class name before using it".
- Low: i18n README says other languages "need a translation", yet English copies pass every check, so untranslated text can ship unnoticed. A check that flags es/hi values identical to en would make it visible.

## Build, ticket 08 (ribbon + Graphite file tree), Round 1
- Result: PASS. Ribbon icons of plugins that are on appear in the rail (New board, Graph) and vanish when switched off; Graphite tree has compact rows, indent guides, a soft active row; all CSS scoped to Graphite. Unit test red first. ~19 min, ~136K tokens.
- **Medium (process speed):** the builder dropped the official test runner for screenshots and used its own throwaway config against the dev server, because the official one rebuilds every time. Sensible, but it means the 2 new browser tests were never run the official way by the builder (I run them at the round gate).
- Low: a test helper (`createNotebook`) flaked 3 of 8 times at small widths, passing on retry: a real-repo flaky helper.
- Builder said the brief's "Added after" lines (size warning, build alone) helped: the round-1 lessons fed forward worked.

## Round 1 totals (8 tickets, Sonnet builders, Opus manager/reviewer)
- 8 of 8 tickets built and merged; 1 fix round (ticket 07: 5 failures found only by the full suite).
- Builder time 10–33 min per ticket; tokens 120K–194K per ticket. **Every ticket went over the 100K window the method plans for** (median ~135K). Either tickets are too big for the window, or the window number is too low for this codebase (267K lines).
- Red-first (/tdd) skipped at least once in 5 of 8 tickets.
- Merge conflicts: 3 (all in the plugin list or one CSS file) from parallel tickets touching the same file.
- The same 3 builder.md vs reality conflicts reported by all 8 builders (ipad-webkit, push, check:dod/ratchet). Fixed in the copy for round 2.

## /mp-code-review on all of round 1 (S12)
- Ran as written: two Opus sub-agents in parallel (Standards, Spec), ~125K tokens each, ~1 min each. Report: .scratch/obsidian-hybrid/review-round1.md.
- **High (what it says about our per-part review):** it found 5 hard rule breaks (UI reading the database directly, raw px/hex, 36 px rows, a non-RTL-safe class, copied test helpers) that **my per-ticket reviews (Opus, reviewer.md) passed**. reviewer.md's list is about the spec, the picture and the checklist; it never says "read rules/architecture.md line by line against the diff". The two-axis review did. → D8 evidence: keep one per-part reviewer, but give it Matt's Standards axis (rules files as the checklist), or run /mp-code-review per part, not only at release.
- Medium: the review's "Shotgun Surgery" finding is exactly the hot-file problem from merges: the registry promised "one definition, nothing else changes" but each plugin also edits Sidebar.tsx.
- The skill itself worked with no change; its only stop was "if no fixed point, ask", which I supplied.

## Round 1 gate on the merged test copy (after all 8 tickets)
- tsc ✓ 41 s · lint ✓ · build ✓ 45 s · check:size ✓ **317,202 B** (was 314,143: +3,059 B for theme, plugins, palette, panel, status bar, ribbon; Excalidraw and Graph are lazy) · **unit tests 4,834 passed, 0 failed** (550 files; was 4,765 on main: +69 new tests).
- Browser tests for the new parts and the key-flows set: running.

## Round 2 starts (fixed copy of the skills/agents)
- Changes in force: the guard fixes (43/43 attack test), the "owner away" path in grilling/to-spec/to-tickets/setup, one-question rule, vertical /tdd in builder.md, the R3 switch set, plus round-1 additions to builder.md (grep names first; DB part card; re-run checks after the last edit and quote the SHA; read the architecture lines; shared e2e helpers; prove a wiring test can fail) and the Standards axis in reviewer.md.
- Decision logged (not made): **Graphite is not the default theme.** settingsMirror.test.ts pins Day as the default on purpose; changing the default theme is a product decision for the owner, so it stays Day and the demo opens in Graphite by a saved setting. (Decisions to review.)
- Round 2 tickets 09–11 come straight from the round-1 review (graph rules, plugin sidebar rows, shared test helpers, polish).

## /create-verification-skill (S40), run for real
- Result: **worked; made a new project skill `.claude/skills/verify/`** (SKILL.md + scripts/verify.mjs + a 5-feature map) and proved it end to end as the skill demands: doctor ✓, journey palette→graph ✓, journey board (draw → reload → still saved) ✓; evidence in .scratch-out/verify/.
- **Medium (contradiction inside the file):** the local line at the top says "name it `verify-app`, not `verify`"; the body says "Name it `verify`" twice. A reader cannot follow both. I named it `verify` (matches the owner's plan 1M-05 and the audit's Part 3 pick).
- **Medium:** the first lines link to five platform files under `../poteto-mode/references/…` (Codex, Copilot, Muse, Antigravity, Freehand); `poteto-mode` is not installed, so all five links are dead. Harmless for Claude Code, noise for an outside auditor (Codex, Cursor, Antigravity are our auditors!).
- Low: its first doctor draft crashed on the dev server (no version.json); fixed in the script. This is the "prove it before handing over" step paying off.
- Found by the journey: Excalidraw logs 4 "Permissions policy violation: unload" errors per board in this app. Harmless, but a clean console is part of the quality bar.
- Round 1 gate, browser tests: the 19 new-part tests **18 passed + 1 flaky** (graph keyboard walk; sent to the round-2 graph builder with "prove it with 5 repeats"). The key-flows set could not start: its build was **killed for lack of memory (exit 137)** while two builders were also building. On a 2-core / 8 GB machine, at most one build may run at a time; the method's "two lanes in parallel" assumes a bigger machine. Re-run when quiet.

## Round 2, ticket 10 (plugin sidebar rows + shared test helpers), fixed builder.md in use
- Result: PASS. All 5 acceptance lines done; Sidebar.tsx no longer names any plugin (the Shotgun Surgery from the review is gone); 44 px rows with lucide icons and RTL-safe classes; shared helpers in e2e/helpers.ts; 19/19 browser tests; size 317,196 B. ~15 min, **~118K tokens (round-1 median ~135K)**.
- **Round-2 builder.md changes, did they work?** The builder reports: "grep first" made it reuse/extend helpers.ts instead of copying (✓ the round-1 review item); "prove a wiring test can fail once" was done (it broke the switch, saw red, restored) (✓ first time in the night); "checks after the last edit + quote the SHA" was followed: final checks on 0092750 with no edit after (✓ fixes the ticket-04 problem). Red-first followed for both new unit tests.
- **Still a gap:** the builder skipped "read rules/architecture.md" as impractical (long file) and relied on the ticket naming the rules. → put the 6 architecture lines that reviews keep catching into builder.md itself (short), not "read the file".
- builder.md checklist items 3–10 are n/a for refactor tickets: noise. A "refactor/no-screen" short checklist would fit.

## Round 2, ticket 09 (graph follows the rules + the flaky test)
- Result: PASS. Graph reads through a service; hashes from routeToHash(); the marked dot is now "the page you came from" (new cameFrom store, proven by a test that went red when the wiring was cut); no hex; the graph→search import is gone; size 317,250 B.
- **The flaky test was the test, not the app:** page order follows random ids, so 3 in 10 runs Tab left the canvas. Reproduced with retries off (3/10 failed), fixed, then **20/20 over 5 repeats**. This is /diagnosing-bugs' "get a red loop first" done right, prompted only by my one-line "prove it with 5 repeats".
- Round-2 builder.md lines: "grep first" ✓ (found routeToHash and a helper), "SHA + build alone" ✓ (no out-of-memory kill), "prove wiring can fail" ✓ and it exposed a real gap in the first attempt.
- **New medium:** when Playwright's webServer build fails, it prints only "exit 2" and hides the compile error; the builder had to run the build by hand to see it. Add to builder.md: "if the webServer fails, run `npm run build` yourself to read the error".
- Possible real bug, not chased: going to the same open page by hash while on the graph may not leave the graph.

## Round 2, ticket 11 (polish)
- Result: PASS. Tokens only in all tonight's CSS (3 new font-size tokens mirror existing utilities); tab titles can't shrink (new test proves the strip fits); "Toggle side panel" offered only in the new shell (new `when` on commands, test red first); swatch = token (new test); separator through t(). Size 317,200 B. ~11 min, ~134K tokens.
- Found while doing it: the Day and Sepia swatch accents don't match their tokens either (real app, low).
- **The new verify skill was used by a second agent:** its dev-server launch worked, but `shot` could not open a screen with the side panel open, so the builder wrote its own script. **Fixed:** VERIFY_LS (extra saved settings before load) added and proven (picture: side panel open under Graphite). A port clash came from a server a round-2 builder left running: builders don't stop what they start. → builder.md "stop servers you started" (verify skill now says it).

## /mp-code-review of round 2 vs round 1 (same two Opus axes)
| | Round 1 (8 tickets, 104 files) | Round 2 (3 fix tickets, 36 files) |
|---|---|---|
| Hard rule breaks | 5 | **1** (no screenshot test for visible changes) |
| Judgement smells | 9 | 12 (smaller, test-hygiene and naming) |
| Spec misses / wrong | 4 / 2 | 2 / 1 (all in the polish ticket: "list the token swaps", "before picture") |
- The round-1 hard breaks (db in UI, raw hex, 36 px rows, non-RTL class, copied helpers, feature-to-feature imports) are **all gone**, and none came back. The builder.md lines added for round 2 are the likely reason: each one maps to a round-1 finding and the builders reported using them.
- What's left is softer: tests that don't reset shared state, a test whose path depends on random ids, a picture step skipped on a CSS ticket. → round 3 builder.md: "shared state in afterEach", "no branches on random data in tests"; reviewer.md: "a visible change without a before/after picture = fix item".
- **Medium (/to-tickets):** the round-1 review items that I did not turn into tickets (Graphite default, behind the shell flag, pref stores) simply stayed open. Matt's flow has no "review finding → ticket or written decision" step, so findings can fall through. Suggest: every review item ends as a ticket, a logged decision, or "won't fix" with a reason.

## Round 3, ticket 12 (Tags plugin) built from the new add-plugin skill alone (no manager hints)
- Result: PASS. Tags side-panel tab with counts (pure tested function, through a service), "Show tags" command, switch-off test through Settings, 7/7 browser + 69 unit tests, size 318,321 B. ~12 min, ~139K tokens.
- **Was the skill enough? "Mostly."** The registry table and model plugins were enough for the definition and its test. **9 gaps** found, worst first: where the feature's existing data and screen live; how to navigate (only shown for Graph); how a command opens the panel on a tab; PanelList's "open a page" assumption; the i18n index files; order-sensitive test lists; e2e gotchas (flags, frameFixture, waits); size budget now ~1.7 KB. **All 9 written into the skill** (round-3 fix).
- The verify skill: doctor and shot worked for a second builder; it still can't seed data (needs a journey or an e2e spec), default port in the script didn't match the text (fixed), and the "sample notebook" line was wrong for the new shell (fixed).
- New UI issue seen: with four tabs, the side-panel tab labels run together ("BacklinksOutgoing linksOutline Tags"): the round-2 "tabs never shrink" fix assumed three tabs. → round-3 fix item.
- **Size budget (high, repeated):** seven small plugins have used 4.2 KB of the last 5.9 KB. The next plugin will likely break the 320,000 B limit. Decision for the owner: move more of the start-up code to lazy chunks, or re-set the budget.

## /thermos (S38) at "release", run for real
- **High (blocks the skill in practice):** /thermos launches `subagent_type: "thermo-nuclear-review-subagent"`, a custom agent type that exists only when Claude Code is opened **at the repo root**. In this session (opened one folder up, like a cloud chat with the repo cloned inside) the type does not exist, so the skill cannot run as written. Worked around: general-purpose Opus agents told to read the two agent files.
- **High (new clash created by R3):** each thermo agent says "load the `thermo-nuclear-review` skill … follow its SKILL.md". In the round-2 copy, R3 switched those two skills to "by name only", and Anthropic's docs say such a skill is removed from Claude's context and its calls are blocked. **So R3 would break /thermos.** Fix: keep thermo-nuclear-review and thermo-nuclear-code-quality-review switchable by Claude (like tdd), or have the agents read the file from disk (what I did tonight). Added to the R3 list of "callees that must stay on".
- Medium: the thermos text says "no effort field" for the agents, while D23 (and my round-2 copy) puts `effort: medium` in the agent files. The two lines contradict each other now.
- Medium: four more dead links to `../poteto-mode/…` (same as /create-verification-skill).
- /thermos results (two Opus reviewers, ~80 s each): code quality **"not approved"** (registry shallow for screens: 6 hand edits in App.tsx per plugin screen; a second history tracker; test leaks), bugs **1 medium-high + 3 medium + 5 low**. The medium-high is a **privacy leak: the new side panel and status bar show a locked page's headings and word count** while the lock screen is up. **None of the per-ticket reviews, nor /mp-code-review, caught it.** Only the release-level "what else could break" review did. → strong evidence for D8 pick C (/thermos at release) and for adding "privacy lock / locked pages" to reviewer.md's checklist for anything drawn at shell level.

## Demo pictures (a builder with the verify + add-plugin skills, ~9 min)
- 10 pictures of a real little notebook (Cardiology: 3 linked pages, tags, a text box, a board, the graph) under Graphite, Day and iPad width: .scratch-out/demo/. Spec: e2e/demoShots.spec.ts (re-runnable).
- UI problems it saw (for round-3 fixes or the owner's list): 4 side-panel tabs clipped ("T", "klinks"), now in ticket 13; a "Settings now follow you" toast covers the status bar after a reload; Settings shows "Plugins 0" though 7 are listed; at iPad width the open side panel covers the page and the status bar; the board screen loses the new-shell switch after navigation (the `?flags=` URL switch is not sticky), so it shows the old sidebar; a long notebook name wraps in the narrow sidebar ("Cardiolo/gy").

## Round 3, ticket 13 (release fixes from /thermos), and the gate before it
- The round-3 gate (run after ticket 12, before 13) found **2 browser tests broken by ticket 12** that its builder never ran: the palette's exact command list (Tags added "Show tags") and "every tab fits" (written for 3 tabs). Same pattern as round 1 (a ticket breaks tests outside the files it touched); the gate caught it again. Unit suite on that state: **4,848 passed, 0 failed**.
- Ticket 13 result: PASS, 7 of 7. **Privacy leak fixed** (locked page shows nothing in the side panel or status bar; new lock test went red when the fix was removed); Ctrl+P prints again when the new shell is off; no dead "Show tags"; four tabs wrap and stay readable; board delete asks and offers Undo; board saves catch background/grid/zoom and tab-hidden; plugin-off routes show a calm "This plugin is off" screen. It also repaired the 2 stale tests (stronger, not weaker). Size 318,458 B (~1.5 KB left). ~35 min, ~159K tokens.
- New UI bug it found: at 1200 px with the side panel open, the "Saved" chip covers the page's "More options" button (it blocks clicks). Logged.
- Repeated environment pain: killed test runs leave `vite preview` holding the port; every builder hit it at least once.

## /retro (S14)
- Ran as written (manual-only skill, read from disk; it asks to call /writing-for-agents first, which I read). Output: .scratch/RETRO.md, 8 items, worst first.
- **Medium (skill vs evidence):** /retro says builders should not carry coding standards (reviewers should). Tonight's numbers say a short list in builder.md cut hard breaks 5 → 1. Both can be true; worth one line in the one rule book.
- Guard attack test re-run on the final copy: still 43/43.

## Final gate (after all 13 tickets, after a machine restart)
- tsc ✓ · lint ✓ · build ✓ · size **318,488 B** of 320,000 · unit **4,850 passed, 0 failed** · new-part browser tests **48/48** · key-flows set **241/241, 0 flaky** · demo pictures ✓.
