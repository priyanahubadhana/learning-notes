# Slice 6: hostile check of the manager's audit report (audit-2-2026-12-10.md)

claims listed: 137
rows written: 137

Input: `docs/questions/conflicts-2026-12-09/audit-2-2026-12-10.md` (101 lines), all sections. Skills ref = `refs/audit/claude/handoff-split-s05-s12-fquvve` (9520316). pstack upstream = saved copies in the scratchpad `pstack/` folder. "README" = `docs/questions/conflicts-2026-12-09/README.md` in this working copy.

## Claims

1. L3 Read only: no answer was changed.
2. L3 Three log lines and the handoff were brought up to date.
3. L5 The app's code and tests were not audited.
4. L5 An earlier chat already checked the 229 findings twice.
5. L5 Four of its results were re-checked here; all four held.
6. L7 Skills branch `claude/handoff-split-s05-s12-fquvve` is at 9520316.
7. L7 pstack's own files were read from github (main).
8. L7 Anthropic's sub-agents page was read.
9. L7 GitHub's "Lock main" ruleset was read through the API.
10. L11 Section A holds 8 items.
11. L14 A phase holds 10 to 20 parts (CLAUDE.md).
12. L14 Each part is 3 to 8 tasks (phase-1m plan line 70).
13. L15 There are 11 part cards in `docs/features/parts/`.
14. L15 Each card says "the one job; no other code may do it".
15. L15 The cards are the reuse list behind CLAUDE.md "Builds on and reuse".
16. L15 ... and behind METHOD-v2 lines 31 to 32.
17. L15 ... and behind M-N8.
18. L15 ... and behind the private-copy counter (M-06).
19. L15 `scripts/analyze.mjs` reads the part cards.
20. L16 The Tickets answer says "tickets replace part cards and tasks".
21. L16 The Tickets answer lists `docs/features/parts/` as a file to change.
22. L16 Read as written, that removes the reuse list.
23. L17 Proposed wording (part cards stay) needs the owner's yes.
24. L20 Lock: no deleting, no force-push, PR only, 0 approvals, nobody can bypass.
25. L21 `docs/STATE.md` line 142 says bookkeeping files "are written on `main`".
26. L21 The next build chat's push to main will be refused.
27. L22 47 commits of audit work before this chat.
28. L22 None of this audit work is on main.
29. L22 Main's STATE.md does not mention the lock.
30. L23 A pull request is opened only when the owner asks.
31. L26 D19 lists five things.
32. L26 A rule change is an owner stop (CLAUDE.md line 3).
33. L26 D21 says every lesson change is shown first.
34. L26 D18: an unplanned job larger than one part is an owner stop.
35. L26 Tickets: a screen-changing ticket waits for the owner's look.
36. L26 D3: Fable only on the owner's word.
37. L26 D20: the read-back and the ticket list are owner stops.
38. L26 These stops are not on the D19 list.
39. L26 Small yes: add "a rule change" as the sixth item.
40. L29 `scripts/analyze.mjs` line 89 reads the confirm sheet.
41. L29 `scripts/docs-site.mjs` lines 192 to 250 read the confirm sheet.
42. L29 The dashboard reads the confirm sheet.
43. L29 The status "Confirmed" is worked out from the confirm sheet.
44. L29 METHOD-v2 M-N2 rests on the confirm sheet.
45. L29 Scenario S2 rests on the confirm sheet.
46. L29 CLAUDE.md: Design and quality check filled "before the confirm sheet".
47. L29 Under A2 the owner's yes comes before the spec is written.
48. L32 D6 keeps /speckit-specify.
49. L32 D20 keeps Matt's /to-spec.
50. L32 /to-spec publishes the spec as an issue labelled "ready-for-agent" (line 19).
51. L32 Our spec is a file in `docs/features/`.
52. L32 Two skills would both write the spec (reasoned conflict).
53. L35 /implement calls /tdd through the Skill tool (line 11).
54. L35 /implement calls /mp-code-review through the Skill tool (line 17).
55. L35 implement-spec line 38 calls /mp-code-review.
56. L35 If those are owner-only, the build skill cannot call them.
57. L35 D8 switched /mp-code-review off.
58. L35 The earlier fact-check found this (its missed item 1).
59. L38 D4: Opus writes the scenario tests.
60. L38 D4: a hook stops builders editing them.
61. L38 D20 B: a bug is fixed without changing the scenario first.
62. L38 So a fix may need a scenario test the builder may not touch (reasoned conflict).
63. L41 pstack's thermos runs two reviewers at once.
64. L41 Thermos picks model and effort per job.
65. L41 Our copy removed that.
66. L41 Both our agent files still say "default base `main`".
67. L41 Anthropic's page lists `effort` and `disallowedTools` as agent settings.
68. L41 Anthropic's page says background helpers keep Edit, Write and Bash.
69. L42 The model sheet is written by /setup-pstack.
70. L42 The sheet is loaded by a line added to CLAUDE.md.
71. L42 The effort choice points into poteto-mode.
72. L42 All three were left out on 9 Dec.
73. L42 One line `effort: medium` in each agent file gives the same result.
74. L43 The proposal said both "once per release" and "the inspectors re-check the fixes".
75. L44 The reviewers need the command line to read a PR's discussion, not to post.
76. L44 Here only `gh api` works.
77. L50 A side chat checked every finding twice, on branch `...-cdj1i6`.
78. L50 It found about 22 wrong facts.
79. L50 It found 39 clashes no finding covers.
80. L50 The handoff did not mention it.
81. L50 None of its corrections reached the sheet.
82. L50 Its files are now on this branch.
83. L53 README line 26 says 81 of 82 skills can switch on by themselves.
84. L53 58 of 82 can; 24 are owner-only.
85. L53 Spec Kit: 6 of 9 can.
86. L54 README line 58 says "recursive worktree delete".
87. L54 implement-spec line 42 says "Clean up all implementer subagent worktrees"; no forced delete.
88. L55 README line 68 says V3 replaced Lucide.
89. L55 V3 keeps Lucide (V3/09 lines 34 and 132).
90. L55 Only the rail icons become the owner's drawings (V3/13 clash 10).
91. L56 README line 189 "force-push and deletion only" is out of date.
92. L58 quality-standard.md line 26 says "violet, glass, Sepia, Lucide".
93. L58 It slipped in today (10 Dec).
94. L58 rules/architecture.md line 36 says "own icons in place of Lucide on the rail".
95. L60 V3 is on the skills branch only, not on this branch or main.
96. L62 README line 160 is the "Still open, with the researched best answer" table.
97. L62 14 of its 17 rows are answered; open: D23 and two Part 3 rows.
98. L62 Six were answered differently: D10, D11, D12, D19, D20, D21.
99. L64 D5 says "tasks come from our plan step".
100. L64 The Tickets answer makes tasks Matt's tickets.
101. L66 `claude/pensive-galileo-0d73fh` records D11 as "A + C" at 09:25 UTC.
102. L66 The main line records "B, widened" about two hours later.
103. L66 The later one is the owner's answer; the side branch is stale.
104. L68 The handoff had an out-of-date item 2.
105. L68 Its rule-book list missed D12, D15, D16, D18, D19, D21, rule 2's test, D2's number.
106. L68 Fixed in this chat.
107. L74 The main lock was not in DECISIONS.md; added.
108. L75 Order C override was not logged; added.
109. L76 D19 was not logged; added.
110. L77 D20 /triage entry is at the top under "Decisions to review"; others at the bottom.
111. L83 229 findings = 33 high, 113 medium, 83 low; the seven files add up.
112. L84 Every answer in the handoff is in the README with its case against.
113. L84 Overrides D10, D12, D18, D20 (/triage), D21 are in the decision log.
114. L85 CLAUDE.md, METHOD-v2 and `.claude/settings.json` are untouched.
115. L85 `rules/` changed by one line only, the D16 scope line.
116. L86 implement-spec 13: task graph and "frontier".
117. L86 implement-spec 19 and 36: "maximum concurrency".
118. L86 implement 11: /implement calls /tdd.
119. L86 to-tickets 56: "Iterate until the user approves the breakdown".
120. L86 grilling 6: the "relentless" interview.
121. L86 diagnosing-bugs 114: the regression test in Phase 5.
122. L87 Feature playbook step 3: the four questions before a split.
123. L87 Multi-phase plan step 4: "Tests alone are not sufficient verification" and three proof boxes.
124. L87 Bug-fix playbook: six steps.
125. L87 principle-fix-root-causes: "Find every place with the same fault".
126. L87 reflect line 44: "wait for approval before editing any skill".
127. L87 principle-test-behavior line 16: "Rewrite or delete the rest".
128. L88 Every branch the handoff names exists.
129. L88 The 9 Dec answers file and the 26 Nov rule-change file exist.
130. L92 The nine 9 Dec answers are D1 to D4, D13, D14, D17, D22, D24.
131. L93 `claude/lucid-lamport-ihxoy5` holds a night-test audit, 13 files, not on main.
132. L95/97 DECISIONS.md: three log entries.
133. L98 Handoff: branch pointer, this audit, the stale lines.
134. L99 STATE.md: the pointer line and a main-is-PR-only note.
135. L100 CHANGELOG.md: one entry.
136. L101 `audit/` (19 files) and `audit-prompt.md` brought in unchanged.
137. L95 No rule, skill or setting was changed in this chat.

## Table

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
|---|---|---|---|---|---|
| 1 | audit-2:3 | No answer was changed | OK | `git show --stat 571ea46` lists no README.md | |
| 2 | audit-2:3 | Three log lines and the handoff updated | OK | stat: DECISIONS.md +12 (3 entries), HANDOFF 18 +- | STATE and CHANGELOG also changed; listed at the end |
| 3 | audit-2:5 | App code and tests not audited | NOT CHECKABLE | | what the chat did |
| 4 | audit-2:5 | Earlier chat checked findings twice | OK | audit/REPORT.md:3 "Helpers checked the conflicts audit word for word, twice" | |
| 5 | audit-2:5 | Four results re-checked, all held | NOT CHECKABLE | | which four is not named |
| 6 | audit-2:7 | Skills branch at 9520316 | OK | `git rev-parse --short refs/audit/...fquvve` = 9520316 | |
| 7 | audit-2:7 | pstack files read from github main | NOT CHECKABLE | | the scratchpad copies agree with what A8/D cite |
| 8 | audit-2:7 | Anthropic sub-agents page read | NOT CHECKABLE | | page code.claude.com/docs/en/sub-agents |
| 9 | audit-2:7 | Ruleset read through the API | OK | `gh api .../rulesets/29131157` returns "name":"Lock main" | |
| 10 | audit-2:11 | Section A holds 8 items | OK | A1 to A8 at audit-2:13-44 | |
| 11 | audit-2:14 | Phase holds 10 to 20 parts (CLAUDE.md) | OK | CLAUDE.md:15 "a phase holds 10 to 20 parts; a part is under a day" | |
| 12 | audit-2:14 | Part = 3 to 8 tasks (phase-1m:70) | OK | phase-1m-build-machine.md:70 "**Part:** 3 to 8 tasks; **phase:** 10 to 20 parts" | |
| 13 | audit-2:15 | 11 part cards in docs/features/parts/ | OK | `ls`: 11 cards plus _TEMPLATE-part.md | |
| 14 | audit-2:15 | Each says "the one job; no other code may do it" | OK | 11 of 11 cards: "## Job (the one job; no other code may do it)" | |
| 15 | audit-2:15 | Reuse list behind CLAUDE.md "Builds on and reuse" | OK | CLAUDE.md:36 "No new code for a job a part card owns" | |
| 16 | audit-2:15 | METHOD-v2 lines 31 to 32 | OK | METHOD-v2:31 "Builds on ... part cards it extends"; :32 "may not create code for a job a part card owns" | |
| 17 | audit-2:15 | M-N8 | OK | METHOD-v2:54 "M-N8 A new file for a job a part card already owns." | |
| 18 | audit-2:15 | Private-copy counter M-06 | OK | METHOD-v2:161 "M-06 Private-copy ratchet: the count of components outside `src/design/parts/`" | counts code, not cards; link is indirect |
| 19 | audit-2:15 | analyze.mjs reads part cards | OK | scripts/analyze.mjs:242 "walk(join(root, 'docs/features/parts')" | |
| 20 | audit-2:16 | Tickets says "tickets replace part cards and tasks" | OK | README:133 "tickets replace part cards and tasks" | |
| 21 | audit-2:16 | Tickets lists docs/features/parts/ to change | OK | README:133 "a rule change (CLAUDE.md ..., rules/planning.md, METHOD-v2, docs/features/parts/)" | |
| 22 | audit-2:16 | Read as written, removes the reuse list | OK | README:133 "replacing part cards is a one-time redo of the stage plan, docs/FEATURES.md and the part-card rules" | the answer seems to mean it literally; the mix-up reading is a fair inference (it cites CLAUDE.md "10 to 20 parts" in the same list) |
| 23 | audit-2:17 | Proposed wording needs owner's yes | NOT CHECKABLE | | a pick |
| 24 | audit-2:20 | No delete, no force-push, PR only, 0 approvals, no bypass | OK | ruleset: "deletion", "non_fast_forward", "pull_request" "required_approving_review_count":0, "bypass_actors":[], "current_user_can_bypass":"never" | |
| 25 | audit-2:21 | STATE.md:142 says written on main | OK | docs/STATE.md:142 "(this file, PENDING, CHANGELOG, DECISIONS) are written on `main`" | audit omits PENDING; also STATE.md:9 now carries the PR-only note |
| 26 | audit-2:21 | The push to main will be refused | OK | ruleset rule "pull_request", enforcement "active" | |
| 27 | audit-2:22 | 47 commits before this chat | OK | `git rev-list --count origin/main..96fd9df` = 47 (origin/main = 1436411, same as local main) | all 47 subjects are audit/handoff work |
| 28 | audit-2:22 | None of the audit work is on main | OK | 47 commits not reachable from origin/main | |
| 29 | audit-2:22 | Main's STATE.md does not know the lock | OK | origin/main STATE.md:141 "are written on `main`"; grep "lock" finds no ruleset line | |
| 30 | audit-2:23 | PR opened only when the owner asks | NOT CHECKABLE | no such line in CLAUDE.md, rules/, METHOD-v2, HOW-WE-BUILD (git grep) | likely the session's tool rule; clashes with D19, see GAPS |
| 31 | audit-2:26 | D19 lists five things | OK | README:139 "Always ask the owner for five things: (1) ... (5)" | |
| 32 | audit-2:26 | Rule change stop, CLAUDE.md line 3 | OK | CLAUDE.md:3 "for money, data loss, secrets or a rule change, stop and ask" | |
| 33 | audit-2:26 | D21: every lesson change shown first | OK | README:140 "every change, a new check or a rule edit, is shown to the owner first" | |
| 34 | audit-2:26 | D18: unplanned job larger than one part | OK | README:138 "Claude asks first only for an unplanned job larger than one normal part" | |
| 35 | audit-2:26 | Screen-changing ticket waits for owner's look | OK | README:133 "A ticket that changes how something behaves on screen waits for the owner's look before merge." | |
| 36 | audit-2:26 | D3: Fable only on the owner's word | WRONG | README:152 D3 answer "No Fable on the ladder (clash 1)"; "only on your word" is V3's side in the D3 heading, README:42 | plain meaning may follow (no automatic use left), but the recorded answer does not say it |
| 37 | audit-2:26 | D20: read-back and ticket list are stops | OK | README:129 "Two owner stops per feature (questions with read-back, ticket list)" | |
| 38 | audit-2:26 | These stops are not on D19's list | OK | README:139 the five items are money, logins, live switch, data loss, feature/picture | |
| 39 | audit-2:26 | Add "a rule change" as sixth item | NOT CHECKABLE | | a pick |
| 40 | audit-2:29 | analyze.mjs:89 reads the confirm sheet | OK | scripts/analyze.mjs:89 ": heads.some((h) => /^Confirm sheet/i.test(h))" | reads the heading only, not its rows |
| 41 | audit-2:29 | docs-site.mjs:192-250 reads it | OK | scripts/docs-site.mjs:192 "function confirmSheet(table)"; :245 "if (/confirm sheet/i.test(t.text)) mode = 'confirm'"; :250 "out.push(confirmSheet(t))" | |
| 42 | audit-2:29 | The dashboard reads the confirm sheet | WRONG | scripts/dashboard.mjs:101 "t.indexOf('\| Status')"; :105 "/^confirmed/i.test(cell)" | dashboard reads the status cell; grep "sheet" in dashboard.mjs: no hit |
| 43 | audit-2:29 | "Confirmed" is worked out from the sheet | WRONG | scripts/analyze.mjs:264-268 word from header 'Status'; "computed = word === 'Confirmed' ? 'Confirmed' : 'Draft'" | only the sheet heading gates v2 (:89, :250); the sheet's rows are never read. Overstated |
| 44 | audit-2:29 | M-N2 rests on it | OK | METHOD-v2:48 "M-N2 Code written for a part whose confirm sheet has a row that is not Yes." | |
| 45 | audit-2:29 | S2 rests on it | OK | METHOD-v2:65 "S2, the confirm sheet." | |
| 46 | audit-2:29 | DQ check filled "before the confirm sheet" | OK | CLAUDE.md:39 "is filled before the confirm sheet" | |
| 47 | audit-2:29 | Under A2, yes comes before the spec | OK | README:129 "the owner's yes there is the confirmation; /to-spec then writes the spec" | |
| 48 | audit-2:32 | D6 keeps /speckit-specify | OK | README:121 "Keep only /speckit-specify and /speckit-clarify" | |
| 49 | audit-2:32 | D20 keeps /to-spec | OK | README:129 "Keep /to-spec." | |
| 50 | audit-2:32 | to-spec:19 publishes issue "ready-for-agent" | OK | to-spec SKILL.md:19 "publish it to the project issue tracker. Apply the `ready-for-agent` triage label" | skills ref |
| 51 | audit-2:32 | Our spec is a file in docs/features/ | OK | CLAUDE.md:67 "Specs: docs/features/ on template v2" | |
| 52 | audit-2:32 | Two skills would both write the spec | OK | README:121 keeps /speckit-specify; README:129 "/to-spec then writes the spec" | real; D7 (README:123) gives speckit-specify a checker role, which the audit does not mention |
| 53 | audit-2:35 | implement:11 calls /tdd | OK | implement SKILL.md:11 "Call the Skill tool with \"tdd\"" | |
| 54 | audit-2:35 | implement:17 calls mp-code-review | OK | implement SKILL.md:17 "call the Skill tool with \"mp-code-review\"" | |
| 55 | audit-2:35 | implement-spec:38 calls mp-code-review | OK | implement-spec:38 "call the Skill tool with `mp-code-review` on the integration branch" | also :31 calls `tdd` |
| 56 | audit-2:35 | Owner-only skills cannot be called by the build skill | NOT CHECKABLE | | rests on Anthropic docs for disable-model-invocation; today tdd and mp-code-review have no such line (skills ref) |
| 57 | audit-2:35 | D8 switched /mp-code-review off | WRONG | README:125 "Per part only our reviewer agent gates; ... the rest user-only" | user-only, not off; the conflict still holds. Wording only |
| 58 | audit-2:35 | Earlier fact-check missed item 1 | OK | audit/REPORT.md:113 "1. Making mp-code-review user-only breaks /implement ... (implement:17; implement-spec:38)" | |
| 59 | audit-2:38 | D4: Opus writes the scenario tests | OK | README:44 "C Opus writes the scenario tests from the spec"; README:152 "D4 ... C" | |
| 60 | audit-2:38 | A hook stops builders editing them | WRONG | README:152 "plus a hook so the builder cannot edit Opus's tests \| Answered; the hook is new, needs a yes" | no hook yet; D4 C says in words "may not change Opus's tests" (README:44). Conflict stands, mechanism overstated |
| 61 | audit-2:38 | D20 B: no scenario change first | OK | README:130 "B drops only our extra step, changing the spec's scenario before the code" | |
| 62 | audit-2:38 | Builder may not touch the scenario test (conflict) | OK | README:44 "may not change Opus's tests" vs README:130 "a builder fixes from the brief" | real conflict |
| 63 | audit-2:41 | thermos runs two reviewers at once | OK | upstream thermos:16 "Run the two thermo review passes as async background subagents in parallel" | |
| 64 | audit-2:41 | Picks model and effort per job | WRONG | upstream thermos:26 "Set `model` on both to the `thermos reviewers` line"; :26 "Pick each subagent's reasoning level for the job" | model is per role from the sheet; only effort is per job |
| 65 | audit-2:41 | Our copy removed that | OK | our thermos:26 "Set `model: \"opus\"` on both and no effort field"; :34 "The pstack model sheet and effort levels are not used here." | |
| 66 | audit-2:41 | Both agent files say default base main | OK | thermo-nuclear-review-subagent.md:29 and ...code-quality...:24 "(default base `main`)" | skills ref |
| 67 | audit-2:41 | Anthropic page lists effort, disallowedTools | NOT CHECKABLE | | Anthropic sub-agents page |
| 68 | audit-2:41 | Background helpers keep Edit, Write, Bash | NOT CHECKABLE | | Anthropic sub-agents page |
| 69 | audit-2:42 | Sheet written by /setup-pstack | OK | upstream setup-pstack:22 "Write the current runtime's per-role model override sheet." | |
| 70 | audit-2:42 | Sheet loaded by a line in CLAUDE.md | OK | setup-pstack:88 "if `<config>/CLAUDE.md` does not already include ... append an `@` line" | |
| 71 | audit-2:42 | Effort choice points into poteto-mode | OK | upstream thermos:26 "per the Subagents section of the **poteto-mode** skill" | |
| 72 | audit-2:42 | All three left out on 9 Dec | OK | LOCAL-CHANGES.md:15 "poteto-mode ..., setup-pstack, ... the `pstack-models.md` sheet"; :3 "(9 Dec 2026 ...)"; skills-ref CLAUDE.md has no "pstack-models" | |
| 73 | audit-2:42 | `effort: medium` line gives same result | NOT CHECKABLE | | rests on Anthropic's agent settings page |
| 74 | audit-2:43 | Proposal had both phrases | OK | 96fd9df HANDOFF:24 "inspectors re-check the fixes"; "once per release (D8)" | |
| 75 | audit-2:44 | Reviewers need gh to read PR discussion | OK | upstream thermo-nuclear-review-subagent:19 "use `gh` or `glab` to read PR/MR discussion" | the 9 Dec proposal said "needed for the PR comments" |
| 76 | audit-2:44 | Here only `gh api` works | OK | LOCAL-CHANGES.md:22 "`gh pr` is refused in our cloud sessions"; `gh api` ran in this window | |
| 77 | audit-2:50 | Side chat checked twice, branch cdj1i6 | OK | REPORT.md:3 "twice"; ref refs/audit/claude/handoff-conflicts-audit-cdj1i6 exists | |
| 78 | audit-2:50 | About 22 wrong facts | OK | REPORT.md section 2a (lines 40-66) holds about 22 rows | REPORT.md:34 itself says "About 20 are wrong facts" |
| 79 | audit-2:50 | 39 clashes no finding covers | OK | REPORT.md 2d numbered 1 to 39 (lines 113-151) | REPORT.md:34 says "about 40" |
| 80 | audit-2:50 | Handoff did not mention it | OK | 571ea46^ HANDOFF: 0 hits for "cdj1i6\|word-by-word\|audit/REPORT" | |
| 81 | audit-2:50 | No correction reached the sheet | OK | README:26 still "81 of the 82"; 571ea46^ README: 0 hits for "audit/REPORT" | |
| 82 | audit-2:50 | Its files now on this branch | OK | docs/questions/conflicts-2026-12-09/audit/REPORT.md present | |
| 83 | audit-2:53 | README:26 says 81 of 82 | OK | README:26 "Today 81 of the 82 merged skills (and all 9 Spec Kit skills) can switch on by themselves" | |
| 84 | audit-2:53 | 58 of 82 can; 24 owner-only | OK | counted on skills ref: 82 non-speckit SKILL.md, 24 with "disable-model-invocation: true" in front matter | |
| 85 | audit-2:53 | Spec Kit 6 of 9 | OK | 9 speckit-* skills, 3 with "disable-model-invocation: true" | |
| 86 | audit-2:54 | README:58 says recursive worktree delete | OK | README:58 "an integration branch, recursive worktree delete" | |
| 87 | audit-2:54 | implement-spec:42 "Clean up ..." ; no forced delete | OK | implement-spec:42 "9. Clean up all **implementer subagent** worktrees." ; grep "rm \|--force\|delete\|recurs": no hit | |
| 88 | audit-2:55 | README:68 says V3 replaced Lucide | OK | README:68 "(violet, glass, Sepia, Lucide; V3 replaced all four)" | |
| 89 | audit-2:55 | V3 keeps Lucide (09:34, 132) | OK | V3/09:34 "\| Icons \| Lucide, one meaning each"; V3/09:132 "**Style:** Lucide only, 1.75 stroke" | |
| 90 | audit-2:55 | Only rail icons become own drawings | OK | V3/13:59 "\| 10 \| Lucide rail icons vs my own drawings \| new \|" | |
| 91 | audit-2:56 | README:189 out of date | OK | README:189 "stops force-push and deletion only"; ruleset now has "pull_request" | |
| 92 | audit-2:58 | quality-standard:26 says "violet, glass, Sepia, Lucide" | OK | quality-standard.md:26 "keeps the old look (violet, glass, Sepia, Lucide) until its move" | |
| 93 | audit-2:58 | Slipped in today | OK | f467461 2026-12-10 "D16 answered: C, scope line" touches quality-standard.md | |
| 94 | audit-2:58 | architecture:36 "own icons ... on the rail" | OK | rules/architecture.md:36 "own icons in place of Lucide on the rail" | |
| 95 | audit-2:60 | V3 not on this branch or main | OK | `git ls-tree -r` 571ea46 and origin/main: 0 paths with "v3-source" | |
| 96 | audit-2:62 | README:160 is the "Still open" table | OK | README:160 "**Still open, with the researched best answer:**" | |
| 97 | audit-2:62 | 14 of 17 answered; 3 open | OK | README:164-180 = 17 rows; D23 and two Part 3 rows have no answer in README:112-140 | |
| 98 | audit-2:62 | Six differ: D10, D11, D12, D19, D20, D21 | WRONG | README:173 "D18 ... ask for unplanned large jobs or past 80% of the week" vs README:138 "No 80% check or warning" | seven differ; D18 left out |
| 99 | audit-2:64 | D5 says "tasks come from our plan step" | OK | README:122 "tasks come from our plan step, tests first" | |
| 100 | audit-2:64 | Tickets makes them Matt's tickets | OK | README:133 "Work is cut by Matt's /to-tickets into small tickets" | |
| 101 | audit-2:66 | Side branch D11 "A + C", 09:25 UTC | OK | 8970da4 2026-12-10 09:25:29 +0000 "D11 answered (A + C)"; its README:128 "D11 (10 Dec): A + C." | |
| 102 | audit-2:66 | "B, widened" about two hours later | OK | 809a75b 2026-12-10 16:48:23 +0530 = 11:18 UTC; gap 1 h 53 min | |
| 103 | audit-2:66 | Later one is the owner's answer | OK | README:128 "owner chose **B, widened**" | |
| 104 | audit-2:68 | Handoff had out-of-date item 2 | OK | 571ea46 diff: "-2. Then the open decisions, one at a time: D12 ..." | |
| 105 | audit-2:68 | List missed D12...D21, rule 2, D2 | OK | 571ea46 diff of item 7 adds "one test per feature ... (R2 rule 2), the escalation number 3/2/1 (D2), ... (D12) ... (D21)" | |
| 106 | audit-2:68 | Fixed in this chat | OK | 571ea46 changes HANDOFF items 2 and 7 | |
| 107 | audit-2:74 | Main lock added to DECISIONS | OK | DECISIONS.md:1836 "### 10 Dec 2026 (conflicts audit, R2 rule 5): main is locked to pull requests" | |
| 108 | audit-2:75 | Order C override added | OK | DECISIONS.md:1840 "(conflicts audit, order): owner override" | |
| 109 | audit-2:76 | D19 added | OK | DECISIONS.md:1844 "(conflicts audit, D19): owner's own version" | |
| 110 | audit-2:77 | D20 /triage at top; others bottom | OK | DECISIONS.md:5 "## Decisions to review", :7 "D20 /triage half"; others :1815-1844 | |
| 111 | audit-2:83 | 229 = 33/113/83, seven files add up | OK | "- Severity:" counts in files 1-7: high 33, medium 113, low 83; 229 "###" headings | |
| 112 | audit-2:84 | Every handoff answer in README with case against | WRONG | README:112 R1 and README:122 D5 carry no "case against"; HANDOFF:18 "R1 one merged book", :20 "D5 (follows D6)" | small; wording only |
| 113 | audit-2:84 | Overrides D10, D12, D18, D20, D21 logged | OK | DECISIONS.md:1815 D10, :1820 D12, :1828 D18, :7 D20, :1832 D21 | D18 is logged as "owner setting change", not "override" |
| 114 | audit-2:85 | CLAUDE.md, METHOD-v2, settings.json untouched | OK | `git diff --stat origin/main..571ea46` on these: no change | |
| 115 | audit-2:85 | rules/ changed by one line (D16) | OK | diff rules/: one "+" line in architecture.md, the D16 scope line | |
| 116 | audit-2:86 | implement-spec 13 frontier | OK | implement-spec:13 "a **task graph** ... a **frontier** of tickets" | |
| 117 | audit-2:86 | "maximum concurrency" 19, 36 | OK | implement-spec:19 "for maximum concurrency"; :36 "This allows for maximum concurrency." | |
| 118 | audit-2:86 | implement 11 calls /tdd | OK | implement:11 "Call the Skill tool with \"tdd\"" | |
| 119 | audit-2:86 | to-tickets 56 | OK | to-tickets:56 "Iterate until the user approves the breakdown." | |
| 120 | audit-2:86 | grilling 6 relentless | OK | grilling:6 "Interview the user relentlessly until you reach a shared understanding." | |
| 121 | audit-2:86 | diagnosing-bugs 114 Phase 5 | OK | diagnosing-bugs:114 "## Phase 5: Fix + regression test" | the rule itself is at :116, with "only if there is a **correct seam**" (see GAPS) |
| 122 | audit-2:87 | Feature step 3 four questions | OK | upstream feature.md:7-11 "3. Write the throughput checkpoint as four todo items" (Blocking first steps, Independent workstreams, Shared mutable state, Smallest safe decomposition) | |
| 123 | audit-2:87 | Multi-phase step 4 quote and three boxes | OK | multi-phase-plan.md:10 "4. Tests alone are not sufficient verification. ... its unit, live, and perf boxes" | |
| 124 | audit-2:87 | Bug-fix playbook six steps | OK | bug-fix.md:9-15 steps 1 to 6 | |
| 125 | audit-2:87 | "Find every place with the same fault" | OK | principle-fix-root-causes:13 "Fix the pattern, not the instance. Find every place with the same fault." | |
| 126 | audit-2:87 | reflect line 44 | OK | upstream reflect:44 "and wait for approval before editing any skill." | |
| 127 | audit-2:87 | principle-test-behavior line 16 | OK | upstream principle-test-behavior-not-implementation:16 "Rewrite or delete the rest." | |
| 128 | audit-2:88 | Every branch the handoff names exists | OK | focused-franklin-kr3y50, handoff-conflicts-audit-yg7ocb, handoff-split-s05-s12-fquvve, pensive-galileo-0d73fh all in origin refs | |
| 129 | audit-2:88 | 9 Dec answers and 26 Nov files exist | OK | `git show ...s578bn:docs/questions/clash-answers-2026-12-09.md` works; docs/plans/rule-changes-2026-11-26.md exists | |
| 130 | audit-2:92 | Nine 9 Dec answers: D1-D4, D13, D14, D17, D22, D24 | OK | README:150-158 rows D1, D2, D3, D4, D13, D14, D17, D22, D24 | "not re-read" itself is not checkable |
| 131 | audit-2:93 | lucid-lamport: night-test audit, 13 files, not on main | OK | diff origin/main...lucid-lamport: 13 files (12 under docs/audits/night-test/ + CHANGELOG); not an ancestor of main | |
| 132 | audit-2:97 | DECISIONS: three entries | OK | 571ea46 diff: three "### 10 Dec 2026" headings added | |
| 133 | audit-2:98 | Handoff: pointer, audit, stale lines | OK | 571ea46 HANDOFF diff: branch line, "## Audit of the whole audit", items 2 and 7 | |
| 134 | audit-2:99 | STATE: pointer line, PR-only note | OK | STATE.md:9 "...audit-2-2026-12-10.md ... **Main is locked since 10 Dec: changes reach it only by a pull request**" | one line changed (2 +-) |
| 135 | audit-2:100 | CHANGELOG: one entry | OK | 571ea46 CHANGELOG +3: "### 10 Dec 2026: conflicts audit, sixth chat" | |
| 136 | audit-2:101 | audit/ 19 files, audit-prompt.md unchanged | OK | stat: REPORT + 9 run-D + 9 run-S = 19; `git diff cdj1i6 571ea46` on these paths: empty | |
| 137 | audit-2:95 | No rule, skill or setting changed | OK | 571ea46 stat: only docs/ files (CHANGELOG, DECISIONS, STATE, questions/) | |

## PROBLEMS

- 36 WRONG: A3 credits D3 with "Fable only on the owner's word"; the recorded answer is "No Fable on the ladder". Touches D3, D19. Wording only.
- 42 WRONG: A4 says the dashboard reads the confirm sheet; it reads the Status cell. Touches D20 (A2), D11 design. Changes what gets built a little: dashboard.mjs needs no change for the sheet.
- 43 WRONG: A4 says "Confirmed" is worked out from the sheet; analyze reads only the sheet heading (to spot template v2), never its rows. Touches D20, D11 design. Changes what gets built a little: dropping the sheet makes analyze treat every spec as old template (line 250), which the audit does not say.
- 57 WRONG: A6 says D8 switched /mp-code-review off; D8 made it user-only. Touches D8, R3, D11. Wording only (the clash holds).
- 60 WRONG: A7 says a hook stops builders editing Opus's tests; the hook is proposed and "needs a yes". Touches D4, D20. Wording only (the clash holds by the D4 words).
- 64 WRONG: A8 says upstream thermos picks model per job; model is per role from the sheet, only effort is per job. Touches D23. Wording only.
- 98 WRONG: B5 counts six answers that differ from the table; D18 differs too (80% line dropped). Touches D18, B5. Wording only.
- 112 WRONG: D says every handoff answer carries its case against; R1 and D5 do not. Touches R1, D5. Wording only.

## GAPS

- A2 says a PR is opened only on the owner's ask; D19's answer says the opposite for routine work. README:139 "routine work (editing, tests, pushing to a work branch, a pull request, docs) simply goes ahead" vs audit-2:23 "(a pull request is opened only when the owner asks)". HANDOFF:26 repeats "Open a PR only on the owner's yes".
- A1's own fix is not carried into the handoff written in the same commit: 571ea46 HANDOFF item 7 still lists "tickets in place of part cards and tasks" for the rule book, while audit-2:17 proposes "the part cards stay".
- The D20 answer quotes Matt's Phase 5 without its condition. diagnosing-bugs:116 "Write the regression test **before the fix**, but only if there is a **correct seam** for it." vs README:130 "/diagnosing-bugs Phase 5 says \"Write the regression test before the fix\"". The audit's D bullet (audit-2:86) confirms the line without the condition.
- A4 leaves out a consequence: analyze skips every spec without a "Confirm sheet" heading. scripts/analyze.mjs:89 the heading marks v2; :250 "if (!page.isV2) {". Under A2 (no sheet), analyze would treat new specs as old template.
- D7 gives /speckit-specify a check-only role. README:123 "/speckit-specify's quality checks run on the top (owner) layer only". A5 (audit-2:32) treats it as a spec writer, and does not say whether D7 already settles who writes.
- Upstream thermos: the model comes from a per-role line, not a per-job choice. upstream thermos:36 "- thermos reviewers: `opus`" vs the 9 Dec proposal (96fd9df HANDOFF:24) "the original pstack does pick an effort per job (its sheet)". The audit's A8 bullet repeats it as "model and effort per job".
- The earlier report gives rounder counts than B1 does. REPORT.md:34 "About 20 are wrong facts, and about 40 are clashes" vs audit-2:50 "about 22 wrong facts and 39 clashes". Both fit the tables; HANDOFF:31 uses 22/39.
- STATE.md:9 says "Main is locked since 10 Dec", but the ruleset "created_at":"2026-12-09T18:55:46" (lock since 9 Dec; only the pull-request rule came on 10 Dec, "updated_at":"2026-12-10T04:31:49").

## NOT DONE

- A8's two Anthropic-page claims (rows 67, 68) and row 73 rest on code.claude.com/docs/en/sub-agents: NOT CHECKABLE here.
- Row 56: whether an owner-only skill can be called through the Skill tool rests on Anthropic's docs: NOT CHECKABLE.
- Row 112 was checked for the README answers (R1 to D21), not item by item against every handoff sentence.
- Row 78: the 2a row count is about 22 (23 table lines, header line included); not counted one by one.
