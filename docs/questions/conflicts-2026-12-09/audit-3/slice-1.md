# Slice 1: the owner's answers recorded in the fourth chat (README.md lines 128 to 133)

claims listed: 137
rows written: 137

Input: docs/questions/conflicts-2026-12-09/README.md:128-133 (D11; D20 /to-spec half; D20 /triage half; D20 addition; D20 addition step 6 amended; Tickets). Matt's skills read from refs/audit/claude/handoff-split-s05-s12-fquvve:.claude/skills/; pstack upstream files from the scratchpad copies plus swarm, in-your-own-words and poteto-mode fetched from raw.githubusercontent.com on 10 Dec. Keys in the list: D11, D20s (/to-spec half), D20t (/triage half), D20a (addition), D20b (step 6 amended), Tk (Tickets).

**What a part card is (checked):** docs/features/parts/ holds 11 cards plus _TEMPLATE-part.md (bar-shell, bar-place, colour-picker, customiser, drag-and-dock, font-picker, hold-menu, hover-names, keys-and-shortcuts, more-menu, size-picker). A part card is a shared UI-component card: it "owns one job for the whole app", has the one code file, the looks and numbers, and the specs that use it (_TEMPLATE-part.md:7; bar-shell.md:3-9). It is not a unit of work. The unit of work is a "part" (CLAUDE.md:15 "a phase holds 10 to 20 parts; a part is under a day for one builder"). The Tickets answer mixes the two: "tickets replace part cards and tasks" and lists docs/features/parts/ among the files to change; tickets could replace parts (work) and tasks, not part cards (component contracts, also F-024 in FEATURES.md and the reuse gate CLAUDE.md:36, METHOD-v2 M-N8).

## Claims

1. [D11, line 128] Owner chose B, widened (owner's idea: small tickets let more builders run)
2. [D11, line 128] One merged build skill is the decision
3. [D11, line 128] Matt's ticket graph and "next ready ticket" frontier come from /implement-spec
4. [D11, line 128] Our check and review run on every ticket, not once at the end
5. [D11, line 128] pstack asks four questions before any split
6. [D11, line 128] The four: what first, side by side, what shared, smallest safe split
7. [D11, line 128] A small part may answer "one builder, no split"
8. [D11, line 128] Builder limit starts at three, plus one per green phase with no queue
9. [D11, line 128] Matt's skill has a "clean up all worktrees" step
10. [D11, line 128] That step is replaced by our safe clean-up
11. [D11, line 128] Claude's earlier pick was A + C
12. [D11, line 128] Claude's pick changed to B for the owner's argument
13. [D11, line 128] Matt offers /implement, one ticket per chat
14. [D11, line 128] /implement-spec builds the whole spec with maximum concurrency
15. [D11, line 128] /implement-spec runs one review at the end
16. [D11, line 128] pstack has no such skill installed
17. [D11, line 128] The Feature playbook belongs to poteto-mode
18. [D11, line 128] poteto-mode was left out
19. [D11, line 128] Read from github.com/michael-denyer/pstack-claude on 10 Dec
20. [D11, line 128] Feature playbook has one lead
21. [D11, line 128] Coupled work goes to a single owner
22. [D11, line 128] Each unit verified before the next
23. [D11, line 128] swarm is for coverage and races
24. [D11, line 128] swarm is not for feature builds
25. [D11, line 128] Case against: queue at the check, PC load, tokens, upkeep of merged copy
26. [D11, line 128] It needs Matt's tickets (/to-tickets)
27. [D11, line 128] /to-tickets is part of D20, still open
28. [D11, line 128] The owner setting is "two lanes at most on this PC"
29. [D11, line 128] That setting is at METHOD-v2 line 60
30. [D11, line 128] DECISIONS 24 Nov holds the two-lane setting
31. [D11, line 128] So it is a rule change applied at a phase end
32. [D11, line 128] Nothing edited until the design is shown; owner "check completely ... tell me first"
33. [D20s, line 129] Owner chose A2, quote "while asking the question itself, it can do it"
34. [D20s, line 129] /in-your-own-words is pstack's
35. [D20s, line 129] Keep /to-spec; read-back moves to the end of the questions
36. [D20s, line 129] The read-back carries what the confirm sheet carries: built, not built, must-never, picture
37. [D20s, line 129] The owner's yes at the read-back is the confirmation
38. [D20s, line 129] /to-spec then writes the spec with no separate sheet
39. [D20s, line 129] Two owner stops per feature instead of three
40. [D20s, line 129] Claude's earlier pick was A
41. [D20s, line 129] Changed to A2 for the owner's argument
42. [D20s, line 129] Claude's first picture of Matt was unfair
43. [D20s, line 129] Matt does not skip the owner's yes
44. [D20s, line 129] /grill-with-docs interviews "relentlessly until you reach a shared understanding"
45. [D20s, line 129] /grill-with-docs runs before /to-spec
46. [D20s, line 129] /to-spec checks the test seams with the user
47. [D20s, line 129] /to-tickets repeats the ticket list until approved
48. [D20s, line 129] What Matt's flow lacks is only the read-back of the write-up
49. [D20s, line 129] Case against: a writing slip is unseen until the ticket list
50. [D20s, line 129] METHOD-v2 has a separate confirm sheet that this replaces
51. [D20s, line 129] A rule change for a phase end
52. [D20s, line 129] The /triage half of D20 is still open
53. [D20t, line 130] Owner chose B, Matt's way; quotes "no need of a bell" etc.
54. [D20t, line 130] Claude's pick was A
55. [D20t, line 130] /triage sorts the report
56. [D20t, line 130] /triage writes the agent brief with testable acceptance criteria
57. [D20t, line 130] A builder fixes from the brief
58. [D20t, line 130] Claude's spoken picture "Matt: no test" was wrong
59. [D20t, line 130] Matt's flow still writes a test for the fix
60. [D20t, line 130] The test is by the builder with no owner step
61. [D20t, line 130] /implement calls /tdd
62. [D20t, line 130] /diagnosing-bugs Phase 5 says "Write the regression test before the fix"
63. [D20t, line 130] B drops only our extra step (scenario before code)
64. [D20t, line 130] METHOD-v2 says "a bug changes the scenario before the code"
65. [D20t, line 130] METHOD-v2 lists M-N3 as must-never
66. [D20t, line 130] Under B the owner's test scenario can go stale
67. [D20t, line 130] Rule change touches METHOD-v2 line 34
68. [D20t, line 130] Rule change touches M-N3
69. [D20t, line 130] Rule change touches scenario S3
70. [D20t, line 130] Applied at a phase end
71. [D20a, line 131] Owner's idea; quote "I like that the way she ... will test the root cause"
72. [D20a, line 131] Sources are pstack's bug-fix playbook and principle-fix-root-causes
73. [D20a, line 131] The playbook is part of poteto-mode, not installed
74. [D20a, line 131] (1) Reproduce on the real app first
75. [D20a, line 131] ...before any theory
76. [D20a, line 131] (2) List causes, rule out one by one with runtime evidence
77. [D20a, line 131] Take the check that removes the most (binary search)
78. [D20a, line 131] No guess ships
79. [D20a, line 131] (3) Fix where the system first went wrong
80. [D20a, line 131] The smallest change the evidence justifies
81. [D20a, line 131] (4) Verify on the same surface the bug no longer happens
82. [D20a, line 131] (5) Look for every other place with the same fault
83. [D20a, line 131] (6) Failing test before the fix when cheap
84. [D20a, line 131] Skipped when costly, integration-heavy or unclear
85. [D20a, line 131] Matt's /diagnosing-bugs is the tool for hard bugs
86. [D20a, line 131] It agrees: no theory before a feedback loop red on this bug
87. [D20a, line 131] The playbook names helper skills why, interrogate, loop, architect fan-out
88. [D20a, line 131] Only the method is copied; helper skills not required
89. [D20a, line 131] Case against: reproducing trivial bugs costs tokens
90. [D20a, line 131] Step 6 lets a builder skip a test
91. [D20a, line 131] CLAUDE.md "build, tests first" does not allow that today
92. [D20a, line 131] Written into the one rule book at a phase end; no skill edited now
93. [D20b, line 132] A costly test is not skipped silently
94. [D20b, line 132] The owner has an existing token gate
95. [D20b, line 132] The gate is about 30,000 tokens today
96. [D20b, line 132] Under the gate builder writes the test; over it, gives size and waits for yes
97. [D20b, line 132] D18 sets the gate's final form
98. [D20b, line 132] Only the owner's no skips the test; skip logged; unclear test reported the same
99. [D20b, line 132] This removes the clash with "build, tests first"
100. [D20b, line 132] Case against: the wait holds the fix open
101. [Tk, line 133] Tickets item is unnumbered and needed by D11
102. [Tk, line 133] Owner chose tickets only, with pstack's extras; three quotes
103. [Tk, line 133] Work is cut by /to-tickets into small tickets
104. [Tk, line 133] A ticket is a thin, complete slice a user can try
105. [Tk, line 133] Sized for one fresh builder window
106. [Tk, line 133] Tickets replace part cards and tasks
107. [Tk, line 133] From Matt: the "blocked by" links
108. [Tk, line 133] From Matt: the acceptance checks
109. [Tk, line 133] pstack's plan is in playbooks/multi-phase-plan.md and feature.md
110. [Tk, line 133] Read from github on 10 Dec
111. [Tk, line 133] Each ticket lists the files it edits
112. [Tk, line 133] Each ticket has "the result you see"
113. [Tk, line 133] Three proof boxes: unit, live, speed
114. [Tk, line 133] Live box: real app, named scenario, pass line
115. [Tk, line 133] Speed box names the number that fails
116. [Tk, line 133] Quote "Tests alone are not sufficient verification"
117. [Tk, line 133] One name only for the scope
118. [Tk, line 133] Exact files written by the manager just before hand-out
119. [Tk, line 133] Matt's worry: "they go stale fast"
120. [Tk, line 133] The files are given to the builder as its limit
121. [Tk, line 133] Different files run together; a shared file one after the other
122. [Tk, line 133] Every builder in its own copy
123. [Tk, line 133] A check at the merge
124. [Tk, line 133] A ticket that changes on-screen behaviour waits for the owner's look before merge
125. [Tk, line 133] Open questions settled by a quick prototype before tickets
126. [Tk, line 133] A one-or-two-file change gets no ticket plan
127. [Tk, line 133] Claude's pick changed from A-mix (tickets inside part cards)
128. [Tk, line 133] Reason: owner's argument on long-run upkeep
129. [Tk, line 133] Case against: heavy boxes, owner stops, wrong file lists
130. [Tk, line 133] Replacing part cards means redoing stage plan, FEATURES.md and part-card rules
131. [Tk, line 133] CLAUDE.md says "a phase holds 10 to 20 parts; a part is under a day"
132. [Tk, line 133] rules/planning.md holds the same rule
133. [Tk, line 133] METHOD-v2 holds the same rule
134. [Tk, line 133] docs/features/parts/ changes with the part rule
135. [Tk, line 133] Applied at a phase end; nothing edited now
136. [Tk, line 133] Bugs already use issue numbers
137. [Tk, line 133] Features have ids in docs/FEATURES.md

## Table

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
| --- | --- | --- | --- | --- | --- |
| C1 | README.md:128 (D11) | Owner chose B, widened (owner's idea: small tickets let more builders run) | NOT CHECKABLE | Owner's chat; not quoted in any file |  |
| C2 | README.md:128 (D11) | One merged build skill is the decision | NOT CHECKABLE | A pick |  |
| C3 | README.md:128 (D11) | Matt's ticket graph and "next ready ticket" frontier come from /implement-spec | OK | implement-spec/SKILL.md:13 "They are a **task graph** ... always a **frontier** of tickets which are ready to be grabbed." |  |
| C4 | README.md:128 (D11) | Our check and review run on every ticket, not once at the end | NOT CHECKABLE | A design pick; contrast is true: implement-spec:38 one mp-code-review "Once all tickets are complete" |  |
| C5 | README.md:128 (D11) | pstack asks four questions before any split | OK | pstack feature.md:7 "Write the throughput checkpoint as four todo items"; :8 "Gates run before fan-out." |  |
| C6 | README.md:128 (D11) | The four: what first, side by side, what shared, smallest safe split | OK | feature.md:8-11 "Blocking first steps" / "Independent workstreams" / "Shared mutable state" / "Smallest safe decomposition" |  |
| C7 | README.md:128 (D11) | A small part may answer "one builder, no split" | OK | feature.md:11 "If one worker is best, name why."; :7 "n/a: <reason>" |  |
| C8 | README.md:128 (D11) | Builder limit starts at three, plus one per green phase with no queue | NOT CHECKABLE | A pick; see GAPS (today two) |  |
| C9 | README.md:128 (D11) | Matt's skill has a "clean up all worktrees" step | OK | implement-spec:42 "9. Clean up all **implementer subagent** worktrees." | Matt's step is limited to implementer worktrees |
| C10 | README.md:128 (D11) | That step is replaced by our safe clean-up | NOT CHECKABLE | A pick |  |
| C11 | README.md:128 (D11) | Claude's earlier pick was A + C | OK | README.md:58 "**Pick A + C.**" |  |
| C12 | README.md:128 (D11) | Claude's pick changed to B for the owner's argument | NOT CHECKABLE | Chat |  |
| C13 | README.md:128 (D11) | Matt offers /implement, one ticket per chat | OK | ask-matt:26 "**/implement** per ticket, **/clear**ing context between each one" |  |
| C14 | README.md:128 (D11) | /implement-spec builds the whole spec with maximum concurrency | OK | ask-matt:27 "for the whole spec in one run"; implement-spec:36 "This allows for maximum concurrency." |  |
| C15 | README.md:128 (D11) | /implement-spec runs one review at the end | OK | implement-spec:38 "Once all tickets are complete, call ... mp-code-review on the integration branch." |  |
| C16 | README.md:128 (D11) | pstack has no such skill installed | OK | LOCAL-CHANGES.md:15 poteto-mode left out; :20 "**arena**, **swarm**" left out |  |
| C17 | README.md:128 (D11) | The Feature playbook belongs to poteto-mode | OK | upstream path plugins/pstack/skills/poteto-mode/playbooks/feature.md |  |
| C18 | README.md:128 (D11) | poteto-mode was left out | OK | LOCAL-CHANGES.md:15 "Left out ... **poteto-mode** (101 files ...)" |  |
| C19 | README.md:128 (D11) | Read from github.com/michael-denyer/pstack-claude on 10 Dec | NOT CHECKABLE | The file exists upstream (fetched here); the read date is chat |  |
| C20 | README.md:128 (D11) | Feature playbook has one lead | OK | feature.md:3 "Delegate implementation. Stay in the lead." |  |
| C21 | README.md:128 (D11) | Coupled work goes to a single owner | OK | feature.md:19 "Code-coupled work (one feature, one migration) goes to a single owner" |  |
| C22 | README.md:128 (D11) | Each unit verified before the next | OK | feature.md:15 "building, verifying, and committing each small unit before the next." |  |
| C23 | README.md:128 (D11) | swarm is for coverage and races | OK | swarm/SKILL.md:3 "parallel coverage, races, gauntlets, and exploration." | upstream file |
| C24 | README.md:128 (D11) | swarm is not for feature builds | NOT FOUND | swarm/SKILL.md (60 lines) has no such limit; poteto-mode/SKILL.md:25 "Fan-out → **swarm**." | feature.md:19 limits parent-level fan-out for coupled work, which partly supports it; inference, not pstack's words |
| C25 | README.md:128 (D11) | Case against: queue at the check, PC load, tokens, upkeep of merged copy | NOT CHECKABLE | Opinions |  |
| C26 | README.md:128 (D11) | It needs Matt's tickets (/to-tickets) | OK | implement-spec:7 "This spec should have tickets associated with it" |  |
| C27 | README.md:128 (D11) | /to-tickets is part of D20, still open | WRONG | README.md:76 D20 names only /to-spec and /triage; tickets were settled as the separate unnumbered "Tickets" item (README.md:133) | Also stale: both answered in the same chat |
| C28 | README.md:128 (D11) | The owner setting is "two lanes at most on this PC" | OK | METHOD-v2.md:60 "Two lanes at most on this PC; one iPad-size test run at a time." | Under "Limits", not in CLAUDE.md "Owner settings" |
| C29 | README.md:128 (D11) | That setting is at METHOD-v2 line 60 | OK | METHOD-v2.md:60 (as above) |  |
| C30 | README.md:128 (D11) | DECISIONS 24 Nov holds the two-lane setting | OK | DECISIONS.md:38 (24 Nov evening) "(2) two builders at a time" | Different words ("builders", not "lanes"); DECISIONS.md:118 (22 Nov D3) said "two or three lanes" |
| C31 | README.md:128 (D11) | So it is a rule change applied at a phase end | OK | METHOD-v2.md:50 "**M-N4** A rule changed in the middle of a phase." |  |
| C32 | README.md:128 (D11) | Nothing edited until the design is shown; owner "check completely ... tell me first" | NOT CHECKABLE | Owner's chat |  |
| C33 | README.md:129 (D20s) | Owner chose A2, quote "while asking the question itself, it can do it" | NOT CHECKABLE | Owner's chat |  |
| C34 | README.md:129 (D20s) | /in-your-own-words is pstack's | OK | upstream plugins/pstack/skills/in-your-own-words/SKILL.md:5 "Restate in your own words what you think the user's goals are" | It restates goals; it is not a confirm read-back |
| C35 | README.md:129 (D20s) | Keep /to-spec; read-back moves to the end of the questions | NOT CHECKABLE | A pick |  |
| C36 | README.md:129 (D20s) | The read-back carries what the confirm sheet carries: built, not built, must-never, picture | WRONG | _TEMPLATE.md:68-76 sheet rows: "The goal line says what I meant." / "The two non-negotiables are right." / "Rule ..." / "Scenario S1 ..." / "Design and quality: the check list ... is complete." | The sheet's rows are goal, non-negotiables, each rule, each scenario, the D&Q check; the read-back as described drops rules, scenarios and the D&Q row |
| C37 | README.md:129 (D20s) | The owner's yes at the read-back is the confirmation | NOT CHECKABLE | A pick |  |
| C38 | README.md:129 (D20s) | /to-spec then writes the spec with no separate sheet | NOT CHECKABLE | A pick; consistent with to-spec:7 "Do NOT interview the user" |  |
| C39 | README.md:129 (D20s) | Two owner stops per feature instead of three | NOT CHECKABLE | A count of a proposed flow; no file lists "three stops" |  |
| C40 | README.md:129 (D20s) | Claude's earlier pick was A | OK | README.md:76 "**Pick A, with Claude free to use their good parts**" |  |
| C41 | README.md:129 (D20s) | Changed to A2 for the owner's argument | NOT CHECKABLE | Chat |  |
| C42 | README.md:129 (D20s) | Claude's first picture of Matt was unfair | NOT CHECKABLE | Chat |  |
| C43 | README.md:129 (D20s) | Matt does not skip the owner's yes | OK | grilling/SKILL.md:30 "Do not act on it until the user confirms you have reached a shared understanding." |  |
| C44 | README.md:129 (D20s) | /grill-with-docs interviews "relentlessly until you reach a shared understanding" | LINE MOVED | Words are in grilling/SKILL.md:6 "Interview the user relentlessly until you reach a shared understanding."; grill-with-docs/SKILL.md:7 only calls "grilling" and "domain-modeling" | Same meaning; quote belongs to /grilling |
| C45 | README.md:129 (D20s) | /grill-with-docs runs before /to-spec | OK | ask-matt:19 step 1 /grill-with-docs; :25 "**Yes** → **/to-spec**" |  |
| C46 | README.md:129 (D20s) | /to-spec checks the test seams with the user | OK | to-spec:17 "Check with the user that these seams match their expectations." |  |
| C47 | README.md:129 (D20s) | /to-tickets repeats the ticket list until approved | OK | to-tickets:56 "Iterate until the user approves the breakdown." |  |
| C48 | README.md:129 (D20s) | What Matt's flow lacks is only the read-back of the write-up | NOT CHECKABLE | Judgement; to-spec:19 publishes and labels "ready-for-agent" without showing the spec |  |
| C49 | README.md:129 (D20s) | Case against: a writing slip is unseen until the ticket list | NOT CHECKABLE | Opinion |  |
| C50 | README.md:129 (D20s) | METHOD-v2 has a separate confirm sheet that this replaces | OK | METHOD-v2.md:26 "... spec page, confirm sheet, plan and tasks ..." |  |
| C51 | README.md:129 (D20s) | A rule change for a phase end | OK | METHOD-v2.md:50 M-N4 |  |
| C52 | README.md:129 (D20s) | The /triage half of D20 is still open | STALE | README.md:130 records the /triage half answered in the same fourth chat |  |
| C53 | README.md:130 (D20t) | Owner chose B, Matt's way; quotes "no need of a bell" etc. | NOT CHECKABLE | Owner's chat; quotes found in no other file |  |
| C54 | README.md:130 (D20t) | Claude's pick was A | OK | README.md:76 "**Pick A ...**" |  |
| C55 | README.md:130 (D20t) | /triage sorts the report | OK | triage/SKILL.md:3 "categorise, verify, grill if needed, and write agent-ready briefs." |  |
| C56 | README.md:130 (D20t) | /triage writes the agent brief with testable acceptance criteria | OK | triage/AGENT-BRIEF.md:30 "Every agent brief must have concrete, testable acceptance criteria." |  |
| C57 | README.md:130 (D20t) | A builder fixes from the brief | OK | ask-matt:46 "produces agent-ready issues, which **/implement** later picks up." |  |
| C58 | README.md:130 (D20t) | Claude's spoken picture "Matt: no test" was wrong | NOT CHECKABLE | Chat |  |
| C59 | README.md:130 (D20t) | Matt's flow still writes a test for the fix | OK | implement:11 "Call the Skill tool with "tdd" where possible, at pre-agreed seams." | Conditional in Matt ("where possible"); see GAPS |
| C60 | README.md:130 (D20t) | The test is by the builder with no owner step | OK | implement/SKILL.md:7-17 has no user step |  |
| C61 | README.md:130 (D20t) | /implement calls /tdd | OK | implement:11 (as above) |  |
| C62 | README.md:130 (D20t) | /diagnosing-bugs Phase 5 says "Write the regression test before the fix" | OK | diagnosing-bugs:114-116 "## Phase 5: Fix + regression test" / "Write the regression test **before the fix**, but only if there is a **correct seam** for it." | Quote cuts the condition; see GAPS |
| C63 | README.md:130 (D20t) | B drops only our extra step (scenario before code) | NOT CHECKABLE | Judgement |  |
| C64 | README.md:130 (D20t) | METHOD-v2 says "a bug changes the scenario before the code" | OK | METHOD-v2.md:34 "a bug changes the scenario before the code." |  |
| C65 | README.md:130 (D20t) | METHOD-v2 lists M-N3 as must-never | OK | METHOD-v2.md:44 "**Must never happen**"; :49 "**M-N3** A bug fixed in code while its scenario still says the old behaviour." |  |
| C66 | README.md:130 (D20t) | Under B the owner's test scenario can go stale | NOT CHECKABLE | Reasoning |  |
| C67 | README.md:130 (D20t) | Rule change touches METHOD-v2 line 34 | OK | METHOD-v2.md:34 (as above) |  |
| C68 | README.md:130 (D20t) | Rule change touches M-N3 | OK | METHOD-v2.md:49 |  |
| C69 | README.md:130 (D20t) | Rule change touches scenario S3 | OK | METHOD-v2.md:66 "scenario S3 of that spec is changed ... a red test exists, and only then is the code changed." |  |
| C70 | README.md:130 (D20t) | Applied at a phase end | OK | METHOD-v2.md:50 M-N4 |  |
| C71 | README.md:131 (D20a) | Owner's idea; quote "I like that the way she ... will test the root cause" | NOT CHECKABLE | Owner's chat |  |
| C72 | README.md:131 (D20a) | Sources are pstack's bug-fix playbook and principle-fix-root-causes | OK | upstream skills/poteto-mode/playbooks/bug-fix.md; skills/principle-fix-root-causes/SKILL.md (scratchpad copies) |  |
| C73 | README.md:131 (D20a) | The playbook is part of poteto-mode, not installed | OK | LOCAL-CHANGES.md:15 poteto-mode left out |  |
| C74 | README.md:131 (D20a) | (1) Reproduce on the real app first | OK | bug-fix.md:9 "Reproduce it yourself on the matching surface via the driver skill" |  |
| C75 | README.md:131 (D20a) | ...before any theory | OK | principle-fix-root-causes:11 "Reproduce first." |  |
| C76 | README.md:131 (D20a) | (2) List causes, rule out one by one with runtime evidence | OK | bug-fix.md:10 "Form the candidate hypotheses, then rule them out until one survives ... get runtime evidence, eliminate." |  |
| C77 | README.md:131 (D20a) | Take the check that removes the most (binary search) | OK | bug-fix.md:10 "Binary-search the cause ... take the split that cuts the most remaining problem space" |  |
| C78 | README.md:131 (D20a) | No guess ships | OK | bug-fix.md:5 "a hypothesis, not a fix. It does not ship."; :10 "Don't guess." |  |
| C79 | README.md:131 (D20a) | (3) Fix where the system first went wrong | OK | principle-fix-root-causes:3 "Trace each symptom back to the first place the system went wrong and fix it there." |  |
| C80 | README.md:131 (D20a) | The smallest change the evidence justifies | OK | bug-fix.md:5 "The smallest change the evidence justifies ships, nothing more." |  |
| C81 | README.md:131 (D20a) | (4) Verify on the same surface the bug no longer happens | OK | bug-fix.md:12 "Verify on the same surface. The original repro now passes." |  |
| C82 | README.md:131 (D20a) | (5) Look for every other place with the same fault | OK | principle-fix-root-causes:13 "Find every place with the same fault." |  |
| C83 | README.md:131 (D20a) | (6) Failing test before the fix when cheap | OK | bug-fix.md:13 "failing-test-first cadence when the bug has a cheap local test path." |  |
| C84 | README.md:131 (D20a) | Skipped when costly, integration-heavy or unclear | OK | bug-fix.md:13 "Skip it when the test would be expensive, integration-heavy, or unclear." |  |
| C85 | README.md:131 (D20a) | Matt's /diagnosing-bugs is the tool for hard bugs | OK | diagnosing-bugs:3 "Diagnosis loop for hard bugs and performance regressions." |  |
| C86 | README.md:131 (D20a) | It agrees: no theory before a feedback loop red on this bug | OK | diagnosing-bugs:20 "(one that goes red on _this_ bug)"; :66 "No red-capable command, no Phase 2." |  |
| C87 | README.md:131 (D20a) | The playbook names helper skills why, interrogate, loop, architect fan-out | OK | bug-fix.md:10 "the **why** skill"; "`loop` skill"; "step 3's `architect` or an `interrogate` fan-out" | "fan-out" belongs to interrogate, not architect; wording only |
| C88 | README.md:131 (D20a) | Only the method is copied; helper skills not required | NOT CHECKABLE | A pick |  |
| C89 | README.md:131 (D20a) | Case against: reproducing trivial bugs costs tokens | NOT CHECKABLE | Opinion |  |
| C90 | README.md:131 (D20a) | Step 6 lets a builder skip a test | OK | bug-fix.md:13 "Skip it when ..." |  |
| C91 | README.md:131 (D20a) | CLAUDE.md "build, tests first" does not allow that today | OK | CLAUDE.md:13 "→ build, tests first →"; METHOD-v2.md:50 "**M-N5** A test weakened, skipped or deleted to go green." |  |
| C92 | README.md:131 (D20a) | Written into the one rule book at a phase end; no skill edited now | NOT CHECKABLE | A pick |  |
| C93 | README.md:132 (D20b) | A costly test is not skipped silently | NOT CHECKABLE | A pick |  |
| C94 | README.md:132 (D20b) | The owner has an existing token gate | OK | V3/16-principles-personal-preference.md:67 "A job under about 30,000 tokens: Claude decides and does it." | The gate is in V3 (owner's text); no file in force (CLAUDE.md, rules/, METHOD-v2) has it |
| C95 | README.md:132 (D20b) | The gate is about 30,000 tokens today | STALE | README.md:138 (D18, fifth chat) "No per-job token gate: a part approved in the plan runs without asking." | D18 has since removed the 30,000 line |
| C96 | README.md:132 (D20b) | Under the gate builder writes the test; over it, gives size and waits for yes | STALE | V3/16:67 "Claude stops, gives a rough size ... and waits for my yes"; replaced by README.md:138 "D20 step 6 uses the same test: a costly test inside an approved part runs; an unplanned one larger than a part is asked." |  |
| C97 | README.md:132 (D20b) | D18 sets the gate's final form | OK | README.md:138 "D20 step 6 uses the same test" |  |
| C98 | README.md:132 (D20b) | Only the owner's no skips the test; skip logged; unclear test reported the same | NOT CHECKABLE | A pick |  |
| C99 | README.md:132 (D20b) | This removes the clash with "build, tests first" | NOT CHECKABLE | Judgement |  |
| C100 | README.md:132 (D20b) | Case against: the wait holds the fix open | NOT CHECKABLE | Opinion |  |
| C101 | README.md:133 (Tk) | Tickets item is unnumbered and needed by D11 | OK | README.md:128 "it needs Matt's tickets" |  |
| C102 | README.md:133 (Tk) | Owner chose tickets only, with pstack's extras; three quotes | NOT CHECKABLE | Owner's chat |  |
| C103 | README.md:133 (Tk) | Work is cut by /to-tickets into small tickets | OK | to-tickets:9 "Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices" |  |
| C104 | README.md:133 (Tk) | A ticket is a thin, complete slice a user can try | OK | to-tickets:31-32 "a narrow but COMPLETE path through every layer" / "demoable or verifiable on its own" | Matt allows "verifiable", not only user-tryable |
| C105 | README.md:133 (Tk) | Sized for one fresh builder window | OK | to-tickets:33 "Each slice is sized to fit in a single fresh context window" |  |
| C106 | README.md:133 (Tk) | Tickets replace part cards and tasks | WRONG | parts/_TEMPLATE-part.md:7 "A part card owns one job for the whole app. Every feature that needs the job points here"; bar-shell.md:7 "the one job; no other code may do it" | A part card is a shared UI-component card (FEATURES.md:42 F-024 "The eleven shared parts"); the work unit is a "part" (CLAUDE.md:15). Tickets can replace parts and tasks, not part cards |
| C107 | README.md:133 (Tk) | From Matt: the "blocked by" links | OK | to-tickets:75 "**Blocked by:** the numbers/titles of the tickets that gate this one" |  |
| C108 | README.md:133 (Tk) | From Matt: the acceptance checks | OK | to-tickets:94-96 "## Acceptance criteria" |  |
| C109 | README.md:133 (Tk) | pstack's plan is in playbooks/multi-phase-plan.md and feature.md | OK | upstream skills/poteto-mode/playbooks/multi-phase-plan.md, feature.md |  |
| C110 | README.md:133 (Tk) | Read from github on 10 Dec | NOT CHECKABLE | Read date is chat |  |
| C111 | README.md:133 (Tk) | Each ticket lists the files it edits | OK | multi-phase-plan.md:9 "checkboxes for what it depends on, the files it edits" |  |
| C112 | README.md:133 (Tk) | Each ticket has "the result you see" | OK | multi-phase-plan.md:9 "the result you see" |  |
| C113 | README.md:133 (Tk) | Three proof boxes: unit, live, speed | OK | multi-phase-plan.md:10 "its unit, live, and perf boxes are all checked" |  |
| C114 | README.md:133 (Tk) | Live box: real app, named scenario, pass line | OK | multi-phase-plan.md:10 "drives the real surface ... with a concrete scenario and a pass predicate" |  |
| C115 | README.md:133 (Tk) | Speed box names the number that fails | OK | multi-phase-plan.md:10 "The perf box names the metric, the probe, the trunk baseline measured first, and the number that fails." | Also a baseline measured first, left out of the answer |
| C116 | README.md:133 (Tk) | Quote "Tests alone are not sufficient verification" | OK | multi-phase-plan.md:10 "Tests alone are not sufficient verification." |  |
| C117 | README.md:133 (Tk) | One name only for the scope | NOT CHECKABLE | A pick |  |
| C118 | README.md:133 (Tk) | Exact files written by the manager just before hand-out | NOT CHECKABLE | A pick; pstack writes them in the plan (multi-phase-plan.md:9 "the files each may touch") |  |
| C119 | README.md:133 (Tk) | Matt's worry: "they go stale fast" | OK | to-tickets:105 "avoid specific file paths or code snippets: they go stale fast." |  |
| C120 | README.md:133 (Tk) | The files are given to the builder as its limit | NOT CHECKABLE | A pick; see GAPS (pstack: prose fence is not a lock) |  |
| C121 | README.md:133 (Tk) | Different files run together; a shared file one after the other | OK | feature.md:9 "Disjoint files, services, or layers parallelize. Shared writes serialize." |  |
| C122 | README.md:133 (Tk) | Every builder in its own copy | OK | feature.md:12 "**Give every file-writing delegate its own worktree**" |  |
| C123 | README.md:133 (Tk) | A check at the merge | NOT CHECKABLE | Our addition; a pick |  |
| C124 | README.md:133 (Tk) | A ticket that changes on-screen behaviour waits for the owner's look before merge | OK | multi-phase-plan.md:10 "A PR that changes an interaction waits for the operator's review before merge." |  |
| C125 | README.md:133 (Tk) | Open questions settled by a quick prototype before tickets | OK | multi-phase-plan.md:8 "Settle open questions by prototype before you write" |  |
| C126 | README.md:133 (Tk) | A one-or-two-file change gets no ticket plan | OK | multi-phase-plan.md:7 "When the change is one or two files with an obvious approach, skip the plan." | Answer drops "with an obvious approach" |
| C127 | README.md:133 (Tk) | Claude's pick changed from A-mix (tickets inside part cards) | NOT CHECKABLE | No option "A-mix" in README.md; chat only |  |
| C128 | README.md:133 (Tk) | Reason: owner's argument on long-run upkeep | NOT CHECKABLE | Chat |  |
| C129 | README.md:133 (Tk) | Case against: heavy boxes, owner stops, wrong file lists | NOT CHECKABLE | Opinions |  |
| C130 | README.md:133 (Tk) | Replacing part cards means redoing stage plan, FEATURES.md and part-card rules | WRONG | FEATURES.md:42 "F-024 ... The eleven shared parts: Bar shell, Bar place, ..."; stage-1-plan.md:75 "the eleven part cards built, P1 to P11" | Rests on the part card mix-up: part cards are things to build, not a planning unit |
| C131 | README.md:133 (Tk) | CLAUDE.md says "a phase holds 10 to 20 parts; a part is under a day" | OK | CLAUDE.md:15 "a phase holds 10 to 20 parts; a part is under a day for one builder." | Quote stops before "for one builder" |
| C132 | README.md:133 (Tk) | rules/planning.md holds the same rule | OK | rules/planning.md:11 "it holds 10 to 20 parts; a part is under a day for one builder." |  |
| C133 | README.md:133 (Tk) | METHOD-v2 holds the same rule | OK | METHOD-v2.md:38 "a phase holds 10 to 20 parts; a part is under a day." |  |
| C134 | README.md:133 (Tk) | docs/features/parts/ changes with the part rule | WRONG | docs/features/parts/ holds 11 part cards + _TEMPLATE-part.md (bar-shell, colour-picker, hold-menu ...), each "owns one job for the whole app" (_TEMPLATE-part.md:7) | The folder is the shared-component cards, not work parts |
| C135 | README.md:133 (Tk) | Applied at a phase end; nothing edited now | NOT CHECKABLE | A pick |  |
| C136 | README.md:133 (Tk) | Bugs already use issue numbers | OK | CLAUDE.md:17 "Bugs: GitHub Issues (the issue number is the bug id)." |  |
| C137 | README.md:133 (Tk) | Features have ids in docs/FEATURES.md | OK | FEATURES.md:7 "Each row has a stable id (F-001 …)" |  |

## PROBLEMS

- C106 (Tickets) WRONG: "tickets replace part cards and tasks". Part cards are shared-component cards (one job, one code file, its numbers), not work units; the work unit is the "part" of CLAUDE.md:15. Changes what gets built: taken literally, the reuse gate (CLAUDE.md:36, METHOD-v2 M-N8) and F-024 lose their home.
- C134 (Tickets) WRONG: docs/features/parts/ is listed with the "10 to 20 parts" rule, but that folder holds the 11 component cards, not work parts. Changes what gets built (the wrong folder would be redone).
- C130 (Tickets) WRONG: "replacing part cards" as a one-time redo of the stage plan and FEATURES.md rests on the same mix-up; FEATURES.md:42 F-024 and stage-1-plan.md:75 treat the part cards as things to build. Changes what gets built.
- C36 (D20 /to-spec half) WRONG: the read-back is said to carry what the confirm sheet carries, listed as built / not built / must-never / picture; the sheet's rows are goal, non-negotiables, each rule, each scenario and the Design and quality check (_TEMPLATE.md:68-76). Changes what gets built: the read-back as described drops the rule, scenario and D&Q rows.
- C95, C96 (D20 step 6 amended) STALE: the 30,000-token gate was removed by D18 in the fifth chat (README.md:138: "No per-job token gate"; step 6 now asks only for an unplanned job larger than a part). Changes an answer (the D20 step 6 text needs the D18 wording).
- C52 (D20 /to-spec half) STALE: "The /triage half of D20 is still open"; answered on the next line (README.md:130). Wording only.
- C27 (D11) WRONG: "(/to-tickets, D20, open)": D20 (README.md:76) names only /to-spec and /triage; /to-tickets was settled as the unnumbered "Tickets" item. Wording only.
- C24 (D11) NOT FOUND: "swarm is ... not feature builds" is not in swarm/SKILL.md; pstack's poteto-mode/SKILL.md:25 routes every "Fan-out → swarm". Partly backed by feature.md:19. Wording only (D11 pick stands either way).
- C44 (D20 /to-spec half) LINE MOVED: the quote "relentlessly until you reach a shared understanding" is in grilling/SKILL.md:6, not grill-with-docs (which calls grilling). Wording only.

## GAPS

- Matt's test is conditional. The D20 /triage answer says Matt's flow "still writes a test for the fix"; the sources say implement:11 "Call the Skill tool with "tdd" where possible, at pre-agreed seams." and diagnosing-bugs:116 "Write the regression test **before the fix**, but only if there is a **correct seam** for it." (:120 "If no correct seam exists, that itself is the finding."). The quote at README.md:130 stops before the condition.
- Builder limit: D11 (README.md:128) starts the limit "at three"; today METHOD-v2.md:60 "Two lanes at most on this PC" and DECISIONS.md:38 "(2) two builders at a time". The answer names this as a rule change, but not that the first step (3) is already above today's limit.
- File scope as a limit: the Tickets answer gives the exact files "to the builder as its limit"; pstack feature.md:12 says "Fencing a file in the brief's prose is not a lock" and asks for a worktree per delegate. The answer keeps the worktree ("every builder in its own copy") but leans on the file list as the limit.
- Where the file list is written: pstack writes "the files each may touch" in the plan (multi-phase-plan.md:9); the answer moves it to just before hand-out. A named change from pstack, not flagged as one.
- Speed box: pstack's perf box also needs "the trunk baseline measured first" (multi-phase-plan.md:10); the answer keeps only "the number that fails".
- Two-file shortcut: pstack skips the plan only for "one or two files with an obvious approach" (multi-phase-plan.md:7); the answer drops "with an obvious approach".
- Triage on our own tickets: ask-matt:48 "Tickets that /to-tickets produced are already agent-ready, so **don't triage them**." The bug flow in D20 addition puts /triage first for bugs; fine for owner reports, but nothing says tickets skip it.
- /triage also reproduces: triage/SKILL.md:74 "For a bug, reproduce it from the reporter's steps." D20 addition step (1) asks to reproduce again in pstack's way; the two reproductions are not reconciled (token cost already named in the case against).
- Matt's ticket stop: to-tickets:56 "Iterate until the user approves the breakdown" is one of the two owner stops in D20 A2; the Tickets answer adds a further owner stop per screen-changing ticket (multi-phase-plan.md:10). The count "two owner stops per feature" (README.md:129) does not include these per-ticket looks.
- /in-your-own-words (pstack upstream :5) only restates "the user's goals ... and what problem they're trying to solve"; it carries none of the confirm-sheet rows, so the A2 read-back is our own design, not pstack's skill.

## NOT DONE

- Owner quotes and "read from GitHub on 10 Dec" dates: no file records the fourth chat; marked NOT CHECKABLE.
- I did not open docs/plans/stage-1-plan.md beyond the grep lines, docs/HOW-WE-BUILD.md, or the V3 files other than V3/16:67.
