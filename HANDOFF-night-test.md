# Handoff: night test of 10 Dec 2026 (for a new chat)

## Purpose
The owner asked Claude to: (1) test the Learning Notes app without changing it; (2) build, in a separate copy, a hybrid of Obsidian (look, toolbar, backlinks, plugins like Excalidraw, graph) and Learning Notes (pen, text boxes, pages, recall cards; these come first); (3) build it with the owner's merged skill set (own method + Matt Pocock's skills + pstack + Spec Kit) and test that workflow end to end, 3 rounds, fixing problems in a COPY only; (4) make a skill; (5) report problems, fixes, results and what is pending.

## Vision
One calm, premium notes app: Obsidian's look and plugin system on top of Learning Notes' pen, text boxes and pages. One best rule book and one best skill set that can also be reused for the owner's next project (a video editor).

## Locations
- Repo: github.com/priyanahubadhana/learning-notes
- This work: branch `sandbox/obsidian-hybrid-night-test` (based on `claude/handoff-split-s05-s12-fquvve` = main + merged skills). Not for merging as it is.
- Untouched: `main` (1436411), `claude/handoff-split-s05-s12-fquvve`, `claude/install-pocock-skills-df43x8`.
- The decisions branch `claude/handoff-conflicts-audit-mce4o7` was moved on by another chat on 10 Dec, 10:05–10:57 IST (R2 rules 6–7, R3 = C, D5–D10 answered); read its docs/questions/HANDOFF-conflicts-audit.md.
- On this branch: HOW-TO-USE.md (run, test, reuse); SKILL-TEST-LOG.md (every skill, round by round); .scratch/DECISION-PICKS.md, RETRO.md, PERFORMANCE.md, REAL-APP-RESULTS.md; .scratch/obsidian-hybrid/ (spec, 13 tickets, reviews); .scratch-out/demo/ (pictures); new skills .claude/skills/verify/ and .claude/skills/add-plugin/; guard test scripts/sandbox/attack-hooks.mjs.
- Picture report: the "Night Test Report" artifact in the owner's Claude chat.

## Results
- Real app (main): 4,765 unit tests passed; key browser flows 240/241 (1 flaky, memory crash); lint/format/build clean; first-load size 314,143 / 320,000 B.
- Hybrid: 13 tickets in 3 rounds, all merged; final 4,850 unit tests, 48/48 new browser tests, 241/241 key flows; size 318,488 / 320,000 B; no measurable slowdown (typing, long pages, memory).
- Skills: guard attack test 16/36 → 43/43; hard rule breaks in review 5 → 1; a privacy leak (locked page headings in the new side panel) found only by /thermos and fixed.

## Pending (owner decisions first)
1. Bring the copy's fixes into the real skills/rules (guards, "owner away" line, builder/reviewer lines, R3 callable list)? Pick: yes, one pull request, at a phase end.
2. First-load size limit nearly full: lighten start-up (170–290 files load at start) or raise the limit?
3. Graphite as default theme? Pick: keep Day, offer Graphite (a test pins Day).
4. R3 answer (C) needs the "keep callable" list: tdd, mp-code-review, grilling, domain-modeling, codebase-design, research, prototype, thermo-nuclear-review, thermo-nuclear-code-quality-review.
5. GitHub "require a pull request" on main (the R2 rule-5 confirm): a plain push to main is not blocked locally.
6. Open UI items: side panel covers the page at iPad width; a toast covers the status bar; Settings shows "Plugins 0"; "Saved" chip blocks a button at 1200 px; graph layout too slow for thousands of pages; only 2 of 9 Excalidraw fonts self-hosted.
7. Not testable in the cloud: iPad/WebKit tests (owner's PC or real iPad); the full 4,129-test browser set.
8. Reuse the workflow in the video editor (HOW-TO-USE.md section 5).
