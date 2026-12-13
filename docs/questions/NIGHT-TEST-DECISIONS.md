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

## Still open (not in D)

- Item 3 · Graphite as default theme. Pick: keep Day, offer Graphite. The audit says the old reason is wrong: no test pins Day.
- Item 6 · Open UI items: need the owner's eyes in the app (side panel at iPad width, toast over the status bar, "Plugins 0", "Saved" chip at 1200 px, slow graph, 2 of 9 Excalidraw fonts).
- Item 7 · Not testable in the cloud: iPad/WebKit and the full browser set, on the owner's PC or iPad.
- Item 8 · Reuse the workflow in the video editor. The audit says "works in any repo" is unproven and Spec Kit was not run end to end.
