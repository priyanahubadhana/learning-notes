# Owner's answers to the 15 V3-vs-Matt clashes (9 Dec 2026)

Asked on the page `clashes-2026-12-09.html`. These are rule changes: they apply only at a phase end, after the owner's OK (CLAUDE.md). Nothing in CLAUDE.md, METHOD-v2 or V3 is changed yet. Cards 8 and 13 were changed to C on 9 Dec after the research in docs/research/reports/.

| # | Clash | Answer | Owner's note | Case against (logged) |
|---|---|---|---|---|
| 1 | Stuck helper | C, without Fable | "No fable rest all ok" | The ladder ends at Opus high, then the owner. CLAUDE.md still names Fable; changing that is a rule change. |
| 2 | Grill timing | B: grill before the spec | | It overlaps with "what I heard" and the questionnaire, so the owner gets more questions. |
| 3 | Questions in chat | A: one at a time | | |
| 4 | What to log | B: only big decisions get a record | Plus a separate history/change log | Small reasons go only to the history log, which helpers do not read. |
| 5 | Old decisions | B: delete from the live files | Plus a change-history log kept for the future, not read by bots | "Not read by bots" is a rule (like docs/ARCHIVE.md), not a lock: a tool can still open the file. |
| 6 | Sketch polish | B: rough sketches in Claude | Anything that goes into the app (notes, maps and so on) is polished | A rough sketch can steer toward a look the owner later dislikes. |
| 7 | Old looks | B: losing sketches are thrown away | Plus a change-history log, not read by bots | A thrown-away sketch can't be turned into a theme later without redrawing it. |
| 8 | Handoff place | C: one repo file, rewritten in place, pushed (changed from B after research) | Owner: "pick your recommendations" | More commits; the note can go stale or keep a secret in git history (fix: timestamp, "check before acting" line, no secrets). |
| 9 | Test order | C | | |
| 10 | Test writer | C | | |
| 11 | Check timing | B: full suite once at the end | | Fits CLAUDE.md (20 of 20 before a merge); an old break is found at the end, not at the save. |
| 12 | Words to you | B: STE everywhere | Plus a beginner-friendly reply to the owner | Two versions of each reply make messages longer. |
| 13 | Push guard | C: lock main on GitHub (no force-push, no delete) now; a project hook (refuse force-push, push to main, reset --hard, clean -f, restore ., branch -D) plus a test at the phase end (changed from B after research) | Owner: "yes, lock main", small lock | On the PC Claude pushes its own branch without asking; the hook only matches command words. |
| 14 | Lessons place | B: a lessons wiki | | A second place that can disagree with DECISIONS.md and STATE.md. |
| 15 | Loop-me questions | A: one at a time | | |
