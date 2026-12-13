# Night test decisions (13 Dec 2026)

Sources: `HANDOFF-night-test.md` "Pending" (this branch); `docs/audits/night-test/AUDIT.md` section 2 (branch `claude/lucid-lamport-ihxoy5`); `docs/questions/HANDOFF-conflicts-audit.md` and `docs/questions/conflicts-2026-12-09/README.md` (branch `claude/handoff-conflicts-audit-yg7ocb`, called "D" below).
Rule for this file: an item already answered in D is not asked again. It is saved here with D's answer, where it is in D, and the case against.

## Already answered in D (saved, not asked again)

### Item 1 · Bring the copy's fixes into the real skills and rules

- **Answer (from D):** No separate pull request. The fixes go in with the one rule book, at a phase end, on the owner's OK (D "Pending" item 7). The audit's extra items are already placed in D:
  - `effort: medium` in the two thermo agent files: answered, D "Point 8" (A).
  - Connector deny/ask names: "later, on the owner's yes", D rules 3 and 4.
  - Approved-pictures folder and its guard: D rule 6, in the rule book list. (Audit: the folder is empty today.)
  - The 22 extra "by name only" skills: these depend on the R3 mechanism, still one of D's "small yeses" (D "Pending" item 3).
  - Builder and reviewer lines ("push after each", check:dod, the picture line): these go into the D11 design of the one merged build skill (D "Next").
- **Case against:** The real skills keep the weaker guards until the phase end (16 of 36 attacks were stopped before the copy's fixes, 43 of 43 after). The three gaps the audit found can be forgotten, because no single list holds them; the D11 design must name them.
- _In simple words:_ The fixes don't get their own trip to the real app. They go with the big rule book. The worry is that the real app keeps its weaker locks until then.

### Item 4 · R3 "keep callable" list

- **Answer (from D):** R3 = C. Small advice skills load by themselves; every work skill runs only when called by name or by the workflow, and Claude may suggest one in one line. Every work skill stays callable by name, so a separate "keep callable" list is not needed. The way to switch skills off (skillOverrides or disable-model-invocation) is still open in D's "small yeses" and is asked there, not here. Real counts (audit): 93 skills, 44 on, 49 by name.
- **Case against (from D):** You will type a few more slash names.
- _In simple words:_ The app's helpers only start when you call them. All of them can still be called. How to switch them off is a question for the other list.

### Item 5 · GitHub "require a pull request" on main

- **Answer (from D):** Done. Ruleset "Lock main" (id 29131157) has deletion, non_fast_forward and pull_request (0 approvals, no bypass), set by the owner on 10 Dec and checked. Drop this item.
- **Case against:** Every small fix to main now needs a pull request. Claude cannot change the ruleset (the session proxy refuses it, 403), so any change to the lock needs the owner's clicks.
- _In simple words:_ Main already has a lock. Nobody can change it without a pull request.

## Answered on 13 Dec

### Item 2 · First-load size limit nearly full (318,488 of 320,000 B)

- **Answer (owner, 13 Dec, typed): C, measure first.** Before lightening start-up or raising the limit, run one real test: time the first screen (the notes page) on the owner's PC and iPad, and record which files load at start. Then pick A (lighten start-up: load graph, Excalidraw and similar only when opened) or B (raise the limit).
- **Case against:** It adds a step before the next feature. The test needs the owner's PC or iPad (the cloud cannot time an iPad), and until it is done any new feature in the copy fails the size check.
- _In simple words:_ The app's bag is almost full. We weigh what is inside before we buy a bigger bag or take books out.

### Item 3 · Graphite as default theme

- **Answer (already decided, owner, 22 Nov 2026, Q14; checked 13 Dec):** Day is the default for everyone; it does not follow the device and is not Night (`docs/design/system.md` line 41). Graphite stays a choice in the theme list. The night test's ticket 01 ("Graphite default in the sandbox") and its reason ("a test pins Day") were both wrong; the real reason is the owner's 22 Nov answer.
- **Checked 13 Dec:** the theme can be switched in three places: the Day/Night button on the rail (flips Day and Night only, never Graphite), the theme list in Settings (Day, Night, Sepia, Graphite), and the command palette ("Switch theme").
- **Checked 13 Dec:** the owner's stated dark look (Design Rulebook) is the Mac-style mix of two charcoals (main area about #1E1E1E, lighter side bar), not pure black. Graphite matches it (#1e1e1e main, #262626 surfaces). The app's Night theme does not (#0f0e13, near black with a purple tint). This is not yet written in the repo; see the open follow-up below.
- **Case against Day as default:** The hybrid is meant to feel like Obsidian, which opens dark; starting on Day may make it feel like the old app.
- _In simple words:_ Everyone starts on white pages. You switch to dark yourself, from the rail, Settings or the command palette.

### Item 3 follow-up · Night theme look

- **Answer (owner, 13 Dec, typed: "choose the one we already answered"):** Night takes the owner's Mac-style look already chosen in the Design Rulebook: two charcoals, main area about #1E1E1E, a lighter side bar, not pure black and not purple-black. Graphite's colours already match it, so Night uses them. Not built yet: a token change in `src/design/tokens.css` plus a line in `docs/design/system.md`, done on its own branch with the contrast tests first.
- **Graphite:** decided below (the last piece).
- **Case against:** The Night colours change for every screen, so the contrast tests and the dark-look screenshots must be re-run (pen colours, reading mode's own Night setting, recall cards). The rule lives today only in the Design Rulebook doc, not in the repo; until it is written into `docs/design/system.md`, a builder following the repo would keep the old Night.
- _In simple words:_ The dark room gets painted in the colour you already picked. We then check that every pen and every card still shows up on it.

### Item 3 follow-up, last piece · Graphite once Night has its colours

- **Answer (owner, 13 Dec, typed): A. No second dark theme: the Obsidian one (Graphite) becomes the new Night.** Night takes Graphite's colours and its Obsidian-style file tree (compact rows, folder arrows, indent lines); Graphite is removed from the theme list, leaving Day, Night and Sepia. A saved "graphite" choice opens as Night. The rail's Day/Night button goes to this Night.
- **Case against:** The side bar looks different in Day (plain) and Night (Obsidian-style), so switching may feel like two apps. The owner has not yet used the file tree in the app (an open UI item). Every dark screen needs the contrast tests and screenshots again.
- _In simple words:_ Two dark rooms become one. It is painted in your Mac charcoal and keeps the Obsidian shelves.

### Item 8 · Reuse the workflow in the video editor

- **Answer (owner, 13 Dec, typed): C, a labelled trial copy, by the owner's order of work.** The order: (1) finish the night-test learnings one by one; (2) the video editor; (3) the Skill Lab; (4) branch clean-up; (5) last, the one rule book, which then applies to every project. So the video editor gets the skill set before the rule book exists, as a trial, and is replaced by the rule book at the end. The copy carries the decisions answered so far (for example `verify-app`, never a `verify` skill at the root), not the night-test copy as it is (HOW-TO-USE.md section 5 is out of date on that point).
- **Case against:** Two projects run on a not-yet-final skill set, so every later rule-book change must be made in both (or the video editor drifts). Problems found in the video editor must be written down so they reach the rule book.
- _In simple words:_ The second kitchen gets today's best draft of the recipe book, marked "draft". When the real book is printed, both kitchens get it.

## On hold (owner, 13 Dec): nothing here can be answered now

Not skipped, only waiting. Each item waits for what it names; take it up again when that is ready.

- **Needs the owner's PC or iPad:**
  - Item 6 · Open UI items: the owner's eyes in the app (side panel at iPad width, toast over the status bar, "Plugins 0", "Saved" chip at 1200 px, slow graph, 2 of 9 Excalidraw fonts).
  - Item 7 · The real iPad check (Point 6 moves the full browser set to GitHub Actions; a real iPad still needs the owner).
  - Item 2 · First-load size: measure first (owner's answer C): time the first screen on the PC and the iPad, then choose.
- **Needs the one rule book first:** build the new Night (Graphite becomes Night), about 35,000 to 45,000 tokens, own branch.
- **Needs the D11 design (later, owner, 13 Dec):** the three agent-file gaps (builder.md push step and check:dod, reviewer.md picture line, the empty approved-pictures lock), lessons 3 and 4, and the reviewer's scope-creep question (night-test finding 1).
- **Answerable now:** none left; the lessons above were settled on 13 Dec.

## Still open (not in D)

- Item 6 · Open UI items: need the owner's eyes in the app (side panel at iPad width, toast over the status bar, "Plugins 0", "Saved" chip at 1200 px, slow graph, 2 of 9 Excalidraw fonts).
- Item 7 · Not testable in the cloud: iPad/WebKit and the full browser set, on the owner's PC or iPad.

## Waits for the one rule book

- Build the new Night (item 3 follow-up: Graphite becomes Night). Owner, 13 Dec: build only after the one rule book is applied, so it is built with the final flow. About 35,000 to 45,000 tokens, own branch. Add the Mac-style Night line to `docs/design/system.md` as part of the rule book.

## Night-test lessons for the conflict audit (from `.scratch/RETRO.md`, 13 Dec)

The owner takes these into the conflict audit and settles them there. Status is against D as of 13 Dec. Source of each: `.scratch/RETRO.md` on `sandbox/obsidian-hybrid-night-test`.

1. **Lint checks for repeated review findings (settled: settled 13 Dec in the conflict audit README "Owner's answers", branch `claude/handoff-conflicts-audit-yg7ocb`; "no database from screens" in ESLint, hex/px and left/right spacing in `check:ratchet`, all counting down, no new tools; the feature-folder and `.ts` import checks dropped as not needed).** Add four ESLint rules: no `core/db` import from `*.tsx`; no hex colours and no `[NNpx]` values in `*.tsx` class names; no `text-left`, `text-right`, `pl-`, `pr-` (right-to-left); imports between feature folders only via core, app, i18n, help, settings (`import/no-restricted-paths`). Claude's pick: yes to all four, one small ticket after the rule book. Case against: old code may already break them; needs fixing first or a "block new, allow old" list.
   - _In simple words:_ a spell-checker for code, so the reviewer stops circling the same mistakes.
2. **Run the tests a change can break (settled: settled 13 Dec in the conflict audit README "Owner's answers", branch `claude/handoff-conflicts-audit-yg7ocb`; Point 6 runs the full set in GitHub Actions; the existing push guard, which already runs `vitest related`, also runs in the cloud; no folder map).** Was open: a small local script that maps changed folders to the test folders that guard them (src/core → core, share, history, sync; src/plugins → every plugin spec), so breaks show before the push.
   - _In simple words:_ if you change the kitchen pipes, also test the bathroom tap, not just the kitchen one.
3. **Reviewer checks the privacy lock and the Standards axis (goes to the D11 design).** A real leak (locked page headings in the side panel) passed every review; only /thermos caught it. The copy's reviewer.md now checks locked pages for anything drawn outside the page.
   - _In simple words:_ the reviewer must look for secrets showing where they shouldn't.
4. **Builders get a short list of the mistakes that keep coming back (goes to the D11 design; links to Point 3).** Six lines in builder.md cut hard breaks from 5 to 1. Standards stay enforced at review; the short list stays until lesson 1 turns them into lint.
   - _In simple words:_ give the builder a sticky note of the usual mistakes until the spell-checker exists.
5. **Faster browser tests (settled: covered by Part 3, settled 13 Dec in the conflict audit README "Owner's answers", branch `claude/handoff-conflicts-audit-yg7ocb`; the verify-app launch model keeps one app running and its doctor checks the exact version, the commit in `/version.json`, before reuse).** Each Playwright run rebuilds the app (about 2 min). Add a local mode that reuses a running server (`reuseExistingServer` when `PW_REUSE=1`) and `npm run e2e:clean` to free the port a killed run leaves behind.
   - _In simple words:_ don't rebuild the whole app before every test; reuse the one already open.
6. **Show the real build error (settled: settled 13 Dec in the conflict audit README "Owner's answers", branch `claude/handoff-conflicts-audit-yg7ocb`; one line, `stdout: 'pipe'` in the Playwright webServer, no wrapper).** When the test server's build fails, Playwright only prints "exit 2". A 3-line wrapper prints the build log.
   - _In simple words:_ when something breaks, say what broke, not just "it broke".
7. **Three one-page how-to guides (settled: settled 13 Dec in the conflict audit README "Owner's answers", branch `claude/handoff-conflicts-audit-yg7ocb`; no guides folder: part-card labels by Point 1, and the table list becomes one register in `db.ts`, night-test finding 4).** "Add a Settings section" (6 searches in ticket 02), "add a database table" (written that night as a part card), "e2e may import src only with `.ts` extensions".
   - _In simple words:_ short recipes for jobs builders do often, so they stop searching.
8. **Slim CLAUDE.md (covered by R1, the one rule book).** 11 KB goes into every agent; keep pointers and hard rules, move method history to docs.
   - _In simple words:_ the rule sheet every helper reads first should be short.

Also for the conflict audit (already written into D's D11 list, 13 Dec): builder.md "push after each" and check:dod; reviewer.md picture line; the empty approved-pictures folder.
