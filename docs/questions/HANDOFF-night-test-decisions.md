# Handoff: night test decisions (13 Dec 2026, for a new chat)

**To start the next chat, the owner types:** "Read docs/questions/HANDOFF-night-test-decisions.md on branch claude/night-test-decisions in github.com/priyanahubadhana/learning-notes and continue with the video editor. Never push to main. Tokens are scarce: give a rough size and wait for my yes on any job over about 30,000 tokens."

## Where things are

- **This branch:** `claude/night-test-decisions` (made from `sandbox/obsidian-hybrid-night-test`). It holds `docs/questions/NIGHT-TEST-DECISIONS.md`: every night-test decision with its answer, the case against, and a first-grader line. Read it first.
- **Night test sources:** `HANDOFF-night-test.md` (branch `sandbox/obsidian-hybrid-night-test`); `docs/audits/night-test/AUDIT.md` section 2 (branch `claude/lucid-lamport-ihxoy5`).
- **Decisions list ("D"):** `docs/questions/HANDOFF-conflicts-audit.md` and `docs/questions/conflicts-2026-12-09/README.md` (branch `claude/handoff-conflicts-audit-yg7ocb`). Anything answered there is never asked again.
- **Untouched, and must stay so without the owner's yes:** `main` (pull request only, "Lock main" ruleset), the merged-skills branches `claude/handoff-split-s05-s12-fquvve` and `claude/install-pocock-skills-df43x8`, CLAUDE.md, rules/, `.claude/settings.json`.

## The owner's order of work (13 Dec)

1. Finish the night-test learnings, one by one (this chat: the decisions are done).
2. **The video editor: next.**
3. The Skill Lab.
4. Branch clean-up.
5. Last: the one rule book, which then applies to every project.

_In simple words:_ First we finish the lessons from the night test. Then the video editor, then the Skill Lab, then tidying branches. The big rule book comes last and covers everything.

## Decisions (all answered 13 Dec; details in NIGHT-TEST-DECISIONS.md)

- **1. Bring the copy's fixes in:** with the one rule book at a phase end (already in D). Builder/reviewer gaps go into the D11 design.
- **2. Start-up size (318,488 of 320,000 B):** C, measure first (Claude times the PC; the iPad speed needs the real iPad), then lighten or raise.
- **3. Default theme:** Day for everyone (already decided 22 Nov, Q14). **Graphite becomes the new Night** (Mac-style charcoals and the Obsidian file tree); Graphite leaves the theme list.
- **4. R3 list:** R3 = C in D; how to switch skills off stays in D's "small yeses".
- **5. Require a pull request:** done ("Lock main").
- **8. Video editor:** C, a labelled trial copy now; the rule book replaces it at the end.

## Next chat: the video editor

- Give it a **trial copy** of the skill set, labelled "trial". It carries the decisions answered so far, not the night-test copy as it is. Example: our checker is `verify-app`, run after Claude Code's own untouched `/verify`; never keep a `verify` skill in `.claude/skills/` (D, Part 3). HOW-TO-USE.md section 5 on the sandbox branch is out of date on this point.
- Write down every problem the video editor shows (a different test-file pattern, big media files, Spec Kit needing PowerShell), so it reaches the rule book.
- Case against the trial copy: until the rule book is done, every rule change must be made in both projects.
- Give the size first and wait for the owner's yes if the job is over about 30,000 tokens.

## Claude runs these itself (re-sorted 14 Dec; details and reasons in NIGHT-TEST-DECISIONS.md "On hold")

- **Item 2, PC part:** time the first screen (the notes page) on the PC; record which files load at start.
- **Item 6, open UI items:** side panel covers the page at iPad width; Settings shows "Plugins 0"; the "Saved" chip blocks a button at 1200 px; graph layout too slow for thousands of pages; only 2 of 9 Excalidraw fonts self-hosted.
- **Item 7:** iPad/WebKit tests and the full 4,129-test browser set, in GitHub Actions.

## Needs the owner's real iPad (no tool can do it)

- **Item 2, iPad speed:** Playwright's iPad WebKit is about 3.5 times off the real iPad (1,834 to 1,911 ms against 534 ms, 14 Dec).
- **Item 6, toast over the status bar:** only the real iPad's Safari has the status bar.
- **Item 7, real touch** and **the real Apple Pencil feel:** software taps are not a finger or a Pencil on glass.

## Waits for the one rule book

- **Build the new Night** (Graphite becomes Night), on its own branch, with contrast tests and screenshots; about 35,000 to 45,000 tokens. Add the Mac-style Night line to `docs/design/system.md` as part of the rule book. The owner has not seen pictures yet: a picture-only mock-up (about 5,000 tokens) is offered if wanted first.
- Bring NIGHT-TEST-DECISIONS.md into the rule-book work so none of it is lost.

## How the owner wants to work (this chat)

- Asked to go **one decision at a time in chat** for this short round (D's default is a questionnaire page; follow what the owner asks in the chat).
- Each question: Claude's pick first, its one worry, a first-grader line with an example from the app itself.
- Check D and the repo before asking; the owner does not want questions that contradict earlier answers. Say concerns honestly.
- Once the owner says yes, do it; never ask them to repeat it.
