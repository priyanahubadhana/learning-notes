# Slice 2: the owner's answers in the fifth chat (Order, D12, D15, D16, D18, D19, D21), the two D16 file lines, and their DECISIONS.md entries

claims listed: 96
rows written: 96

Sources opened: README.md lines 60-78 (sheet), 110-140 (answers), 150-180 (tables, by grep only); rules/architecture.md:34-41; docs/design/quality-standard.md:26-31; docs/DECISIONS.md:1815-1846; CLAUDE.md (grep and lines 26-30); on ref `refs/audit/claude/handoff-split-s05-s12-fquvve`: .claude/skills/prototype/SKILL.md and UI.md, chief-of-staff/SKILL.md, retro/SKILL.md, principle-encode-lessons-in-structure/SKILL.md, docs/tools/pstack/LOCAL-CHANGES.md, V3/04, V3/09, V3/13, V3/16 (grep and the cited lines); upstream pstack reflect/SKILL.md (scratchpad) and principle-encode-lessons-in-structure (curl); GitHub ruleset 29131157; git log of the two D16 lines.

## Claims

Order (README:134)
1. Owner chose C for the order.
2. The open decisions then were 8: D12, D15, D16, D18, D19, D21, D23, Part 3.
3. After them comes the in-depth design of the merged build skill (D11 follow-up).
4. Claude's pick was A (design first).
5. Case against: some answers may need redoing once the design exists.

D12 (README:135)
6. Owner chose Matt's /prototype as it is.
7. Claude's pick was C.
8. C meant look try-outs only when the owner asks.
9. Under Matt's way, Claude may start a try-out when a design question comes up.
10. A logic try-out is one throwaway page opened with a double-click.
11. A look try-out shows several versions on the real app screen with a switch bar.
12. The look try-out lives on a throwaway branch kept out of main.
13. The owner flips between versions and picks.
14. Only the winning idea goes into the real code.
15. Main is PR-only.
16. Owner said "I like Matt's way".
17. Case against: unasked try-outs cost tokens; a picked look may skip the picture check.
18. It makes /prototype an exception to R3 (work skills by name only).
19. Later: a rule-book line on V3 picture approval.

D15 (README:136)
20. Owner chose A.
21. A was Claude's pick.
22. Owner said "your recommendations".
23. Artifacts only for things the owner looks at and answers (mock-ups, pickers, questionnaires).
24. "Matt's HTML try-outs" are such things.
25. Specs, state and reports stay on the repo site.
26. Lasting copy is an HTML file in the repo; repo copy wins; answers copied same day.
27. Case against: the copy step can be forgotten, a comment missed.
28. CLAUDE.md has the line "No Claude artifacts for the owner's reading".
29. Changing it is a rule change for the phase end.

D16 (README:137)
30. Owner chose C.
31. C was Claude's pick.
32. C = the old rules stay until the migration, plus one scope line now.
33. The scope line was done 10 Dec in rules/architecture.md, Design System.
34. The scope line was also done in docs/design/quality-standard.md.
35. New screens follow V3's Sketchbook design.
36. An existing screen keeps the old look until its move; never both on one screen.
37. The full rewrite of rules/ comes at the phase end.
38. Case against: two looks stay live for a while.

D18 (README:138)
39. Owner chose their own version of C.
40. Owner quote "in planning I'll be available ... can proceed without asking".
41. No per-job token gate: a part approved in the plan runs without asking.
42. Claude asks first only for an unplanned job larger than one normal part.
43. No 80% check or warning; amended the same day.
44. Owner quote "No need of 80 percent, I'll see it".
45. D20 step 6 uses the same test.
46. Case against: with no check, a week can run out mid-phase.
47. V3 has a 30,000-token line.
48. CLAUDE.md has the owner setting "Weekly quota: 80% is a reference, not a cap".

D19 (README:139)
49. Owner chose their own version: always ask for five things (money/credits; logins, secrets, Supabase; ON switch; data loss; feature drop or approved picture).
50. Items 1, 2, 4, 5 are already R2 never-ever rules.
51. Owner quote "not needed, it will be done by default ...".
52. Real-iPad tests and product decisions are settled in planning before the build.
53. No written "never ask" list; routine work simply goes ahead.
54. A mid-build product question: safest option, logged, is an existing rule.
55. Case against: an unplanned product question or iPad-only fault is decided without the owner.
56. CLAUDE.md has a "Do it yourself" rule.
57. V3 has a four-item list of what needs the owner.

D21 (README:140)
58. Owner chose D, the pstack version.
59. pstack's reflect says "wait for approval before editing any skill".
60. pstack was read from github.com/michael-denyer/pstack-claude on 10 Dec.
61. Claude's pick was C.
62. Owner said "better for developing trust".
63. Matt's /chief-of-staff and /retro may propose lessons.
64. Every change is shown to the owner first and made at once on the yes.
65. pstack's principle: a repeated correction becomes a check, not more text.
66. Case against: more small questions during the week.
67. Case against: a mid-phase rule edit breaks "rules change only at a phase end".
68. Later: the one book allows an owner-approved lesson change mid-phase.
69. /chief-of-staff says "decide yourself ... then pursue them".
70. That is replaced by reflect's wait for approval.
71. docs/tools/pstack/LOCAL-CHANGES.md says reflect "edits skills by itself".
72. The current pstack file waits for approval.

(b) rules/architecture.md:36
73. Line made by the owner on 10 Dec 2026 under D16.
74. New screens follow V3's Sketchbook design, its tokens and approved pictures.
75. New look: blue accent.
76. New look: no glass.
77. New look: no Sepia.
78. New look: own icons in place of Lucide on the rail.
79. An existing screen keeps the old look below until its move.
80. Old-look lines also in rules/quality.md.
81. Old-look lines also in rules/testing.md.
82. Old-look lines also in .claude/agents/builder.md.
83. Old-look lines also in docs/HOW-WE-BUILD.md.

(b) docs/design/quality-standard.md:26
84. Old look includes violet, replaced in V3.
85. Old look includes glass, replaced in V3.
86. Old look includes Sepia, replaced in V3.
87. Old look includes Lucide, replaced in V3.
88. Detail is in rules/architecture.md, Design System.

(c) docs/DECISIONS.md entries
89. D12 entry: same choice as README:135.
90. D12 entry: same reason against as README:135.
91. D16 entry: same choice and reason against as README:137.
92. D18 entry: same choice as README:138.
93. D18 entry: same reason against as README:138.
94. D21 entry: same choice and reason against as README:140.
95. Order entry: same choice and reason against as README:134.
96. D19 entry: same choice and reason; Claude's pick C kept real-device tests.

## Table

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
| --- | --- | --- | --- | --- | --- |
| C1 | README:134 | Owner chose C for the order | NOT CHECKABLE | owner's chat; DECISIONS.md:1842 records the same | no sheet for "order" in README |
| C2 | README:134 | 8 open decisions: D12, D15, D16, D18, D19, D21, D23, Part 3 | OK | count of the list is 8; README:158 "D24 words ... Partly answered" | D24 marked "Partly answered" may also have been open; not sure |
| C3 | README:134 | Then in-depth design of merged build skill (D11 follow-up) | OK | README:128 D11 "nothing is edited until the in-depth design is shown to the owner first" | |
| C4 | README:134 | Claude's pick A, design first | NOT CHECKABLE | no written sheet for the order question | DECISIONS.md:1842 says the same |
| C5 | README:134 | Case against: answers may need redoing | NOT CHECKABLE | a pick's case against | |
| C6 | README:135 | Owner chose Matt's /prototype as it is | NOT CHECKABLE | owner's chat | |
| C7 | README:135 | Claude's pick was C | OK | README:60 "**Pick C** (with R3)" | |
| C8 | README:135 | C = look try-outs only when the owner asks | OK | README:60 "**C** logic prototypes allowed any time ...; UI prototypes only when you ask" | |
| C9 | README:135 | Matt's way: Claude may start a try-out on a design question | OK | prototype/SKILL.md:2-3 "description: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check ..." (no disable-model-invocation) | not sure: the description ties it to "when the user wants"; Claude can invoke it, but Matt does not say "on its own" |
| C10 | README:135 | Logic try-out: one throwaway page, double-click | OK | prototype/SKILL.md:22 "A logic demo is a single HTML file the user double-clicks" | |
| C11 | README:135 | Look try-out: several versions on real screen, switch bar | OK | UI.md:3 "several radically different UI variations on a single route, switchable from a floating bottom bar"; UI.md:16 "butting up against the rest of the app" | |
| C12 | README:135 | Look try-out on a throwaway branch out of main | OK | SKILL.md:26 "commit it to a throwaway branch, out of main"; UI.md:100 "move the rest onto the throwaway branch, not into main" | variants are first built in the working tree, then moved |
| C13 | README:135 | Owner flips between versions and picks | OK | UI.md:3 "The user flips between variants in the browser, picks one" | |
| C14 | README:135 | Only the winning idea goes into the real code | OK | UI.md:100 "Fold the winner into the real code"; UI.md:112 "Rewrite it properly when you fold it in" | "through the normal steps" is ours |
| C15 | README:135 | Main is PR-only | OK | gh api rulesets/29131157: rules ["deletion","non_fast_forward","pull_request"], bypass [] | |
| C16 | README:135 | Owner: "I like Matt's way" | NOT CHECKABLE | owner's chat | |
| C17 | README:135 | Case against: tokens, picture check skipped | NOT CHECKABLE | a pick's case against | |
| C18 | README:135 | Makes /prototype an exception to R3 | OK | README:120 R3 "work skills ... run only when the owner or the workflow calls them by name"; prototype/SKILL.md frontmatter has no disable-model-invocation | whether /prototype counts as a "work skill" is a judgement |
| C19 | README:135 | Later: rule-book line on V3 picture approval | NOT CHECKABLE | a future plan | V3/13:42 does name "the approved pictures" |
| C20 | README:136 | Owner chose A | NOT CHECKABLE | owner's chat | |
| C21 | README:136 | A was Claude's pick | OK | README:66 "**Pick A.**" | |
| C22 | README:136 | Owner: "your recommendations" | NOT CHECKABLE | owner's chat | |
| C23 | README:136 | Artifacts for mock-ups, pickers, questionnaires | OK | README:66 "**A** artifacts for things you comment on (mock-ups, pickers, questionnaires)" | |
| C24 | README:136 | "Matt's HTML try-outs" | OK | prototype/SKILL.md:22 "A logic demo is a single HTML file" | only logic try-outs are HTML; look try-outs run in the app (UI.md:20) |
| C25 | README:136 | Specs, state, reports stay on the repo site | OK | README:66 "the repo site for specs, state and reports" | V3/13:37 says otherwise, see GAPS |
| C26 | README:136 | Repo HTML copy wins; answers copied same day | NOT CHECKABLE | pick details | |
| C27 | README:136 | Case against: copy forgotten, comment missed | NOT CHECKABLE | a pick's case against | README:66 "a decision made in an artifact comment must still reach the repo" (same idea) |
| C28 | README:136 | CLAUDE.md: "No Claude artifacts for the owner's reading" | OK | CLAUDE.md:63 "No Claude artifacts for the owner's reading; the site renders the repo." | |
| C29 | README:136 | Rule change, at the phase end | OK | CLAUDE.md:51 "Rule changes wait for the owner's OK and never happen in the middle of a phase." | |
| C30 | README:137 | Owner chose C | NOT CHECKABLE | owner's chat | |
| C31 | README:137 | C was Claude's pick | OK | README:68 "**Pick C.**" | |
| C32 | README:137 | C = old rules stay until migration, plus one line now | OK | README:68 "**C** B, plus one line now: new screens follow V3, old screens keep the old look until their migration part" | |
| C33 | README:137 | Done 10 Dec in rules/architecture.md, Design System | OK | architecture.md:34 "## Design System (owner-approved 9 Nov 2026)"; :36 the line; git log f467461 2026-12-10 "D16 answered: C, scope line" | |
| C34 | README:137 | Also done in docs/design/quality-standard.md | OK | quality-standard.md:26 "> **Which look applies (owner, 10 Dec 2026, D16):**"; same commit f467461 | |
| C35 | README:137 | New screens follow V3's Sketchbook design | OK | V3/09:3 "The theme is Sketchbook ... Where an older shared rule differs from Sketchbook, Sketchbook wins." | |
| C36 | README:137 | Existing screen keeps old look; never both | OK | architecture.md:36 "An existing screen keeps the old look below until its move ... Never mix the two looks on one screen." | the file says what the README says |
| C37 | README:137 | Full rewrite of rules/ at the phase end | OK | architecture.md:36 "The full rewrite of rules/ comes at the phase end."; README:173 | |
| C38 | README:137 | Case against: two looks live a while | OK | README:68 "Against: two design systems live for a while." | |
| C39 | README:138 | Owner's version of C | NOT CHECKABLE | owner's chat | C exists: README:72 |
| C40 | README:138 | Owner quote about planning and small parts | NOT CHECKABLE | owner's chat | |
| C41 | README:138 | No per-job gate; approved part runs | NOT CHECKABLE | owner's pick | |
| C42 | README:138 | Ask only for unplanned job larger than a part | NOT CHECKABLE | owner's pick | sheet C (README:72) also had "or a set share of the week's quota", dropped |
| C43 | README:138 | No 80% check; amended the same day | OK | git log 53c9e92 2026-12-10 "D18 amended: no 80% check, the owner watches usage" | |
| C44 | README:138 | Owner: "No need of 80 percent, I'll see it" | NOT CHECKABLE | owner's chat; DECISIONS.md:1830 quotes the same | |
| C45 | README:138 | D20 step 6 uses the same test | OK | README:132 "under the gate (about 30,000 tokens today; D18 sets its final form)" | README:132 still names 30,000 and the owner's yes; not updated, see GAPS |
| C46 | README:138 | Case against: week can run out mid-phase | NOT CHECKABLE | a pick's case against | |
| C47 | README:138 | V3 has a 30,000-token line | OK | V3/16:67 "A job under about 30,000 tokens: Claude decides and does it. A job over that: Claude stops ... and waits for my yes." | |
| C48 | README:138 | CLAUDE.md "Weekly quota: 80% is a reference, not a cap" | OK | CLAUDE.md:28 "- Weekly quota: 80% is a reference, not a cap." | |
| C49 | README:139 | Owner's own five-item list | NOT CHECKABLE | owner's chat; DECISIONS.md:1846 records the same five | |
| C50 | README:139 | Items 1, 2, 4, 5 already R2 never-ever rules | OK | README:116 rule 4 "never spend money or use logins or passwords without asking"; :115 rule 3 "never lose notes or data"; :114 rule 2 "never take away a feature"; :118 rule 6 "never change an approved picture" | "usage credits", "secrets" and "Supabase" are not words of rule 4; Supabase only as a later guard (README:116) |
| C51 | README:139 | Owner quote "not needed ..." | NOT CHECKABLE | owner's chat | |
| C52 | README:139 | iPad tests and product decisions settled in planning | NOT CHECKABLE | owner's pick | V3/04:84 "in planning, Claude talks things through with you often" points the same way |
| C53 | README:139 | No "never ask" list; routine work goes ahead | NOT CHECKABLE | owner's pick | README:175 says "plus a list of routine steps that need no approval", see GAPS |
| C54 | README:139 | Mid-build product question: safest option, logged (existing) | OK | CLAUDE.md:45 "During a build do not stop: take the safest option and log it." | |
| C55 | README:139 | Case against: decided without the owner | NOT CHECKABLE | a pick's case against | |
| C56 | README:139 | CLAUDE.md has "Do it yourself" | OK | CLAUDE.md:44 "**Do it yourself:** ask the owner only for money, logins and Supabase, switching a part ON in the live app, possible data loss, a test on a real device, or a real product decision." | |
| C57 | README:139 | V3 has a four-item list | OK | V3/04:85 "**Ask you only about four things:** money, logins, live changes, and tests on your device." | |
| C58 | README:140 | Owner chose D, the pstack version | NOT CHECKABLE | owner's chat | the sheet README:78 lists only A and C; D was added in chat |
| C59 | README:140 | reflect: "wait for approval before editing any skill" | OK | upstream reflect/SKILL.md:44 "Present Accepted ..., Rejected ... and Backlog, and wait for approval before editing any skill." | |
| C60 | README:140 | Read from github on 10 Dec | NOT CHECKABLE | date of a read in chat | upstream file today matches |
| C61 | README:140 | Claude's pick was C | OK | README:78 "**C** Claude may apply pure tooling fixes ... **Pick C.**" | |
| C62 | README:140 | Owner: "better for developing trust" | NOT CHECKABLE | owner's chat; DECISIONS.md:1834 quotes the same | |
| C63 | README:140 | /chief-of-staff and /retro may propose lessons | OK | retro/SKILL.md:25 "Present these candidates to the user"; chief-of-staff/SKILL.md:51 "offer it to the user, and delegate it once they accept" | |
| C64 | README:140 | Every change shown first, made at once on yes | NOT CHECKABLE | owner's pick | |
| C65 | README:140 | pstack: repeated correction becomes a check, not text | OK | upstream principle-encode-lessons-in-structure description "notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text."; reflect:26 | |
| C66 | README:140 | Case against: more small questions | NOT CHECKABLE | a pick's case against | |
| C67 | README:140 | "rules change only at a phase end" | OK | CLAUDE.md:27 "Rules change only at a phase end, from the numbers."; CLAUDE.md:51 | |
| C68 | README:140 | Later: mid-phase lesson change allowed | NOT CHECKABLE | a future plan | |
| C69 | README:140 | /chief-of-staff: "decide yourself ... then pursue them" | OK | chief-of-staff/SKILL.md:23 "In place of retro's last step, decide yourself which candidates are worth pursuing, then pursue them." | |
| C70 | README:140 | Replaced by reflect's wait for approval | NOT CHECKABLE | a future plan | |
| C71 | README:140 | LOCAL-CHANGES.md says reflect "edits skills by itself" | OK | ref:docs/tools/pstack/LOCAL-CHANGES.md:23 "**reflect**: runs scripts over chat transcripts and edits skills by itself (our /retro covers it)." | file exists only on the audit ref; docs/tools/ is absent in this working copy |
| C72 | README:140 | Current pstack file waits for approval | OK | upstream reflect/SKILL.md:44 "wait for approval before editing any skill"; :49 "After approval, copy the skill folder there" | |
| C73 | architecture.md:36 | Owner, 10 Dec 2026, D16 | OK | git log f467461 2026-12-10 13:59 "D16 answered: C, scope line for which look applies" | |
| C74 | architecture.md:36 | New screens follow Sketchbook, its tokens and approved pictures | OK | V3/13:42 "The new design (Sketchbook system, its tokens and the approved pictures) wins on a clash." | |
| C75 | architecture.md:36 | Blue accent | OK | V3/09:54 "The accent (blue) is for main buttons and focus only."; V3/13:50 clash 1 won "new" | |
| C76 | architecture.md:36 | No glass | OK | V3/09:3 "No violet, no glass."; V3/13:51 "new: solid parts" | |
| C77 | architecture.md:36 | No Sepia | OK | V3/09:42 "Sepia is removed (my own removal)"; V3/13:52 | |
| C78 | architecture.md:36 | Own icons in place of Lucide on the rail | OK | V3/13:59 "10 \| Lucide rail icons vs my own drawings \| new" | V3/09:132-133 says "Lucide only ... 24 in the side rail": V3 contradicts itself, see GAPS |
| C79 | architecture.md:36 | Existing screen keeps the old look below | OK | architecture.md:39 "Glass is for the frame only"; :41 "Accent (violet) only for primary actions" | the old look sits below line 36 |
| C80 | architecture.md:36 | Old-look lines in rules/quality.md | OK | rules/quality.md:24 "Works in light, dark and sepia themes" | |
| C81 | architecture.md:36 | Old-look lines in rules/testing.md | OK | rules/testing.md:7 "all three themes (Day, Night, Sepia)" | |
| C82 | architecture.md:36 | Old-look lines in .claude/agents/builder.md | OK | builder.md:44 "(Sepia and PC at the release bar.)" | |
| C83 | architecture.md:36 | Old-look lines in docs/HOW-WE-BUILD.md | OK | HOW-WE-BUILD.md:80 "Lucide icons only" | not sure: V3/09:132 also says "Lucide only"; the line is old-look only for the rail (V3/13:59) |
| C84 | quality-standard.md:26 | Violet is old look, replaced in V3 | OK | V3/13:50 "violet accent ... vs blue accent and warm paper \| new"; V3/09:3 "No violet" | |
| C85 | quality-standard.md:26 | Glass is old look, replaced in V3 | OK | V3/13:51 "glass bars ... vs no glass ... \| new: solid parts" | |
| C86 | quality-standard.md:26 | Sepia is old look, replaced in V3 | OK | V3/13:52 "Night, Day, Sepia vs Day and Night \| new; I removed Sepia" | |
| C87 | quality-standard.md:26 | Lucide is old look, replaced in V3 | WRONG | V3/09:132 "**Style:** Lucide only, 1.75 stroke on a 24 grid"; V3/09:34 "Icons \| Lucide, one meaning each"; V3/13:59 only "Lucide rail icons vs my own drawings" | V3 keeps Lucide everywhere except the rail; README:68 "V3 replaced all four" carries the same error |
| C88 | quality-standard.md:26 | Detail: rules/architecture.md, Design System | OK | architecture.md:34 "## Design System"; :36 the full line | |
| C89 | DECISIONS:1822 | D12 entry, same choice as README | OK | DECISIONS.md:1822 "owner chose Matt's way as it is (Claude may start logic or look try-outs; ... throwaway branch kept out of main; the owner picks)" | does not name Claude's pick C |
| C90 | DECISIONS:1822 | D12 entry, same reason against | OK | DECISIONS.md:1822 "try-outs the owner did not ask for cost tokens, and a picked look may skip the picture check unless the normal steps run" | omits README's third point, the R3 exception |
| C91 | DECISIONS:1826 | D16 entry, same choice and reason | OK | DECISIONS.md:1826 "owner chose C: one line now ... The case against: two looks stay live for a while." | |
| C92 | DECISIONS:1830 | D18 entry, same choice | OK | DECISIONS.md:1830 "Claude neither checks nor warns at 80%" | covers only the quota half; the "no per-job gate, ask for unplanned jobs larger than a part" half and the V3 30,000 line are not logged |
| C93 | DECISIONS:1830 | D18 entry, same reason against | OK | DECISIONS.md:1830 "a week can run out mid-phase if it is missed" | |
| C94 | DECISIONS:1834 | D21 entry, same choice and reason | OK | DECISIONS.md:1834 "owner chose the pstack version (every change ... shown to the owner first and made at once on the yes ...); the reason against was: more small questions during the week, and a rule edited mid-phase breaks ..." | does not name Claude's pick C |
| C95 | DECISIONS:1842 | Order entry, same choice and reason | OK | DECISIONS.md:1842 "owner chose C ... over Claude's pick A (design first); the reason against was: some answers may need redoing once the design exists" | |
| C96 | DECISIONS:1846 | D19 entry same; Claude's C kept real-device tests | OK | DECISIONS.md:1846 "over Claude's pick C, which also kept real-device tests"; README:74 "**C** one list ...: money, logins and secrets, live switches, real-device tests, ..." | |

## PROBLEMS

- C87 (quality-standard.md:26, D16): "Lucide" is listed as old look that V3 replaced, but V3/09:132 keeps "Lucide only"; only rail icons change (V3/13:59). The same error is on the sheet (README:68 "V3 replaced all four"). Matters: changes what gets built (a builder could drop Lucide from new screens).

## GAPS

- D16, V3 contradicts itself on rail icons: V3/09:132-133 "Lucide only ... 24 in the side rail" vs V3/13:59 "Lucide rail icons vs my own drawings | new". architecture.md:36 follows V3/13. Needs one answer in the one book.
- D16, the two lines name only four old-look items, but V3/13:50-63 lists more "new" wins: clash 4 font (Inter to Atkinson Hyperlegible), 5 handwritten titles, 6 wine red Delete, 7 ease curve, 8 radii, 9 toasts, 13 selection colour (purple to ink grey). A new screen could keep old fonts, radii or toasts while "following" a four-item list.
- D16, HOW-WE-BUILD.md:80 "Lucide icons only" is named as an old-look line (architecture.md:36) though V3/09:132 says the same; and quality-standard.md:28 "consistent icons (Lucide)" is not marked at all.
- D15 vs V3: V3/13:37 "Every page for me (a picture for a yes, a plan, a report) is a private Claude Artifact I can comment on" and V3/13:111 "Pages for me are Artifacts". D15 (README:136) keeps plans and reports on the repo site. The README D15 line does not mention that it overrides this V3 line.
- D18 vs D20 step 6: README:132 still says "about 30,000 tokens today ... over the gate it tells the owner ... and waits for the yes". D18 (README:138) removes the gate; line 132 is not updated in place.
- D18 vs CLAUDE.md:29 "one task, one fresh builder window planned under 100K tokens": fine with D18, but V3/04:74 "near the chat limit (150,000 tokens) or the usage limit, Claude ... stops, and asks you" is another owner stop on usage that D18 ("Claude does not report it") does not mention.
- D19 vs README:175: the merge table says "D19 needs the owner | One list of seven items in the one book, plus a list of routine steps that need no approval"; the answer has five items and "no written never-ask list".
- D21 vs /chief-of-staff itself: chief-of-staff/SKILL.md:51 already says "Every change to your own setup and tools starts as an offer"; only line 23 ("decide yourself ... then pursue them") differs. The README treats the whole skill as "decides itself".
- D21: README:140 tells us to fix docs/tools/pstack/LOCAL-CHANGES.md, but that file is not in this working copy (only on the audit ref).
- D12 vs V3 rough-sketch rule: README:171 merge table "D12 /prototype | By name only; one page in docs/prototypes/, never src/" is the opposite of the D12 answer (Claude may start; look try-outs in the real app). The table is not updated.

### D19 coverage: every other required owner stop in README 110-140 and CLAUDE.md

D19's five: money/credits; logins, secrets, Supabase; ON switch; data loss; feature drop or approved-picture change.

| place | the stop | covered by D19's five? |
| --- | --- | --- |
| CLAUDE.md:3 | "for money, data loss, secrets or a rule change, stop and ask" | money, data loss, secrets yes; **rule change no** |
| CLAUDE.md:51 | "Rule changes wait for the owner's OK" | **no** |
| CLAUDE.md:19 | owner settings "change only on the owner's word" | **no** (a rule change) |
| CLAUDE.md:7 | "No new spending without the owner's OK" | yes (money) |
| CLAUDE.md:15 | "live every second Friday on the owner's yes" | yes in part (ON switch); a release is wider than one part |
| CLAUDE.md:24 | escalation ends with "the owner last"; iPad-only fault: "no new try without a new trace from the owner" | **no** |
| CLAUDE.md:25 | replan trigger: "asks the owner to open a Fable window" | **no** |
| CLAUDE.md:37 | statuses set from "the owner's yes" | **no** (Live yes is close to the ON switch) |
| CLAUDE.md:44 | Do it yourself: "a test on a real device, or a real product decision" | **no**, dropped on purpose by D19 |
| CLAUDE.md:47 | "we will prove" list, owner replies yes; 5-minute iPad check after fixes | **no** |
| CLAUDE.md:61 | "No switching from BlockNote or the stack without asking" | **no** |
| README:113-119 (R2 rules 1, 3, 4, 6, 7) | each "later, on the owner's yes" guard change | **no** (rule/settings changes) |
| README:124 D7 size split | "the owner can overrule" | not a required stop |
| README:128 D11 | "nothing is edited until the in-depth design is shown to the owner first" | **no** |
| README:132 D20 step 6 | costly test "waits for the yes" (now via D18) | **no** |
| README:129 D20 /to-spec | "Two owner stops per feature (questions with read-back, ticket list)" | **no** (planning stops; D19 calls these "settled in planning") |
| README:133 Tickets | "A ticket that changes how something behaves on screen waits for the owner's look before merge" | **no** |
| README:135 D12 | the owner flips and picks the try-out | **no** (approved-picture change only in part) |
| README:138 D18 | "Claude asks first ... for an unplanned job larger than one normal part" | **no** |
| README:140 D21 | every lesson change "shown to the owner first" | **no** |
| README:113-140 | every "Later, on the owner's yes" rule change | **no** |

So D19's five do not cover: rule and owner-setting changes (CLAUDE.md:3, :19, :51), stack switches (CLAUDE.md:61), the replan trigger (:25), the ladder's owner step and iPad traces (:24), the "we will prove" yes and iPad checks (:47), and the stops added by D11, D18, D20, Tickets and D21. If the five replace "Do it yourself" ("ask the owner only for ..."), these clash.

## NOT DONE

- Owner's chat quotes and the 10 Dec read date of pstack: not checkable (no file).
- Whether LOCAL-CHANGES.md's "edits skills by itself" was true of the pstack version installed earlier: the upstream history was not read (api.github.com refused; not needed for the slice).
- docs/design/owner-decisions.md and rules/planning.md (named by the D15 sheet) not opened: outside this slice's input.
