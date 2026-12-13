# Audit of the conflicts audit: merged report (10 Dec 2026)

**What this is.** Helpers checked the conflicts audit word for word, twice. Run S used our skills and run D used Claude's default way of working. Each run split the work into 9 slices. This page merges the 18 result files in audit/run-S/ and audit/run-D/. It does not read the sources again, and it changes nothing in the decision sheet. Every correction goes to you first.

**How to read the verdicts.** OK: the source says it. WRONG: the source says something else. LINE MOVED: the words exist, but on another line. NOT FOUND: the words are not there. LOCAL LINE: the quote is a line our project added to someone else's skill. NOT CHECKABLE: the claim has no source this helper was allowed to open (web pages, owner chat, files outside its list). MISSED: a clash the helper saw that no finding covers.

Decision names: R1 to R3 and D1 to D24 are the decisions in README.md. Part 3 is the list of smaller findings.

## 1. Totals per verdict, per run

Slices 1-8 (one row per finding, or per fact sentence in slice 8):

| verdict             | run S | run D |
| ------------------- | ----- | ----- |
| OK                  | 280   | 305   |
| LINE MOVED          | 43    | 47    |
| WRONG               | 11    | 15    |
| NOT FOUND           | 1     | 2     |
| LOCAL LINE          | 6     | 7     |
| NOT CHECKABLE       | 61    | 57    |
| rows                | 402   | 433   |
| MISSED (slices 1-9) | 24    | 33    |

Slice 9, the sweep (is every skill, rule file and V3 file named by at least one finding?):

| verdict     | run S | run D |
| ----------- | ----- | ----- |
| COVERED     | 100   | 107   |
| NOT COVERED | 4     | 12    |
| rows        | 104   | 119   |

Per slice, S / D: 1: 36/36 rows, missed 3/2. 2: 21/21, missed 4/4. 3: 22/22, missed 2/6. 4: 41/41, missed 3/2. 5: 41/41, missed 3/3. 6: 37/37, missed 1/2. 7: 31/31, missed 4/7. 8: 173/204, missed 3/4. 9: 104/119, missed 1/3.

In short, neither run found a core clash that was false. Most problems are wrong line numbers. About 20 are wrong facts, and about 40 are clashes that no finding covered.

## 2. Every problem row, merged

"Both" means S and D both found it. Ids: F1-NN to F7-NN are findings in heading order. For slice 6, S's letter id is in brackets. Slice 8 ids are given as S id / D id.

### 2a. WRONG and NOT FOUND (a fact is false or missing)

| where                                 | what is wrong                                                                                                                                                                                                                                              | touches     | found by                                                        |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| README:26-27 (R07 / RM-07)            | "81 of 82 skills and all 9 Spec Kit can start by themselves" is false. 24 of 82 already have disable-model-invocation: true, so 58 of 82 can. 3 of 9 Spec Kit are already user-only, so 6 of 9 can. The pick still stands, but the problem is smaller.     | R3          | both                                                            |
| research-a:46 (RA-13)                 | "82 descriptions are a lot of trigger surface" uses the same wrong number.                                                                                                                                                                                 | R3          | D                                                               |
| README:57-58 (R18 / RM-25)            | "/implement-spec does a recursive worktree delete" is false. The skill says "Clean up all implementer subagent worktrees", with no forced or recursive delete. The owner section (README:128) already corrects this, but Part 2 still has the old wording. | D11         | both                                                            |
| research-a:86 (RA-24)                 | The same false "recursive clean-up risks data loss".                                                                                                                                                                                                       | D11         | D                                                               |
| README:68 (R23 / RM-31)               | "rules/ has violet, glass, Sepia, Lucide" is wrong on Lucide: no file in rules/ names Lucide, and V3 keeps Lucide (V3 09:34, :132). The other three are right.                                                                                             | D16         | both                                                            |
| README:177 (R79 / RM-99)              | "Lock main stops force-push and deletion only" is out of date. Since 10 Dec the ruleset also requires a pull request (README:117 and :140 say so). The README contradicts itself.                                                                          | R2 rule 5   | both                                                            |
| research-a:28-31 (A07 / RA-08)        | "push to main is guarded by deny rules + push-guard + pre-push" is false. No deny rule names main. The pre-push hook calls a Windows path, and hooksPath is not set.                                                                                       | R2 rule 5   | both                                                            |
| merge-check:45-47 (M26 / MC-23)       | "Agents: only the model line was removed" has it backwards. Our copy ADDS model: opus and drops the pstack: prefix.                                                                                                                                        | D23, Part 3 | S (D marked it NOT CHECKABLE, but D's note shows the same fact) |
| README:82 (RM-40), README:167 (RM-88) | git-guardrails adds THREE blocks beyond our guards, not two: branch -D, checkout . and restore . The 9 Dec answer's list of "new" blocks is also off.                                                                                                      | D22         | D (S found the same in F4-39)                                   |
| F4-39                                 | The same "only two it adds" error inside the finding's option C.                                                                                                                                                                                           | D22         | S as WRONG; D as OK with a note                                 |
| README:92 (RM-44)                     | "verify/ in four places": the skill folder has 3 lines with verify/ (5 mentions). Minor.                                                                                                                                                                   | Part 3      | D (S said "close enough")                                       |
| README:140 (RM-59)                    | Commit c86f76e is labelled docs(state); it is "docs: owner rule for live...". Minor.                                                                                                                                                                       | R2 rule 5   | D                                                               |
| README:150 (RM-71)                    | "27 non-test files import mapping.ts": D counted 41 (26 outside src/editor, 15 inside; corrected by the 10 Dec check). D opened src/, which was outside the allowed sources; S marked it NOT CHECKABLE.                                                    | D9          | D                                                               |
| research-b:43 (RB-13)                 | "HOW-WE-BUILD says 5 for Opus" names the wrong file. The words are in CLAUDE.md:48.                                                                                                                                                                        | D2          | D                                                               |
| research-b:62 (RB-19)                 | "never marks its own exam" is called the owner's 26 Nov word. It is V3 01:89 (8 Dec).                                                                                                                                                                      | D4          | D                                                               |
| README:62 (RM-29)                     | NOT FOUND: the handoff "may be out of date" stamp. S found the meaning at handoff:10 ("may have moved on"), so it is a paraphrase, not missing.                                                                                                            | D13         | D (S is right: OK)                                              |
| F2-10                                 | "Four principle bodies were cut short in our port; restore them from upstream" is false. The files are the same as upstream, which shortened them itself (upstream CHANGES.md:407). LOCAL-CHANGES.md:35 repeats the same wrong claim.                      | Part 3      | both                                                            |
| F4-11                                 | The figure "33-43 min" is cited to testing.md:11-12, but it is not there. D's slice 7 found it at HOW-WE-BUILD.md:62, so it is in the wrong file.                                                                                                          | D17         | S as NOT FOUND; D as OK with a note                             |
| F5-02                                 | "Three spec shapes, including a Spec Kit default" is wrong on the third. SPEC-KIT.md:6 says there is one template, and Spec Kit reads a copy of _TEMPLATE.md.                                                                                              | D7, D6      | S                                                               |
| F6-28 [F4]                            | "CLAUDE.md, about 90 dense lines": it has 69.                                                                                                                                                                                                              | Part 3      | S as WRONG; D as OK with a note                                 |
| F7-00                                 | "Every clash line follows V3 except S27 and S42" overstates. S38, S39, S40 and S45 settle another way. The finding also cites V3/13:43, which should be :44.                                                                                               | R1          | S as WRONG; D as LINE MOVED with the same note                  |
| F6-36 [I3]                            | "Never open a PR or push" in upstream reflect: S says it is at line 49, not 44. D's search found no match.                                                                                                                                                 | Part 3      | S as LINE MOVED, D as NOT FOUND                                 |

### 2b. LOCAL LINE (the quote is our own line, not the author's)

In every case the finding already says the quote is a local line, so none of these is an error in the audit.

- F1-17: correct:6 (Part 3). Both runs.
- F1-21: create-verification-skill:6, "verify-app" (Part 3). Both runs.
- F3-02 and F7-04: thermos:26 and :34 (D23). F3-02 both runs. F7-04: S as LOCAL LINE, D as OK.
- F3-15: subtract:7 (Part 3). Both runs.
- F6-31 [G3]: correct:6 (Part 3). S as LOCAL LINE, D as OK.
- README:55, :151 and research-a:74 (RM-24, RM-75, RA-21): the "pstack DEEPENING fix" is our own line in test-behavior:7 (D10). D only; S marked these OK, with the same fact in its notes.

### 2c. LINE MOVED (right words, wrong line)

Two patterns explain most of these. In slice 7, every HOW-WE-BUILD cite is 181 too high, and the V3/05 and V3/16 cites point past the end of those files. None of these changes a clash.

- F1-02: architecture.md:22 (Part 3). Both runs.
- F2-06: METHOD:48 and CLAUDE.md:25 (D19). Both runs.
- F2-19: CLAUDE.md:23 and :7 (D3). Both runs.
- F3-01: testing.md:13 (D23). Both runs.
- F3-03: quality.md:42 (D8). D only.
- F3-04: quality.md:14 (Part 3). D only.
- F3-06: agent :20 (Part 3). Both runs.
- F3-07: CLAUDE.md:28 (R3, D8). Both runs.
- F3-09: S38:26 (D24). Both runs.
- F3-11: planning.md:10 (D24). Both runs.
- F3-14: planning.md:8 (Part 3). Both runs.
- F3-16: testing.md:14 (D10). Both runs.
- F3-18: building.md:21 (Part 3). Both runs.
- F3-21 (Part 3). Both runs.
- F3-22: CLAUDE.md:29 (R3). Both runs.
- F4-13: diagnosing-bugs:120 (Part 3). Both runs.
- F4-24: METHOD:20 and :15 (Part 3). Both runs.
- F5-06, F5-12, F5-17: CLAUDE.md:13, not :9 (D5, D6, R3). Both runs.
- F5-11: specify:232 (D1, D7). Both runs.
- F5-29: CLAUDE.md:7 (Part 3). Both runs.
- F5-34: CLAUDE.md:15 and :60 (Part 3). Both runs.
- F6-04 [A4]: CLAUDE.md:33 (D24). Both runs.
- F6-10 [B6]: to-tickets:77 (D20). D only.
- F6-37 [J1]: upstream :18 (Part 3). D as LINE MOVED; S as OK with the same note.
- F7-02, 05, 06, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 21, 22, 23, 24, 25, 26. Both runs. Decisions touched: 05 D3; 06 D4; 08 D18; 09 D1; 10 D19; 14 D24; 15 D17; 17 D20; 21 D15; 24 D16; 25 D15 and D12; the rest Part 3.
- research-b:140-146 (B25 / RB-29): V3/16:67, not :250 (D18). Both runs.

Other small errors D noted inside slice 7, with no verdict change: F7-05 cites 26 Nov item 1.4 for a line that is item 1.1. F7-18 labels a quote testing.md that is building.md:8. F7-11's "must-never lines in every spec" is not shown at METHOD:45-54.

### 2d. MISSED (clashes no finding covers), merged

1. Making mp-code-review user-only breaks /implement, which calls it with the Skill tool (implement:17; implement-spec:38). Touches R3, D8. Found by D.
2. CLAUDE.md:48 still says "five for Opus", against CLAUDE.md:24. The D2 change list misses it. Touches D2. Found by S.
3. The 26 Nov ladder still ends "→ Fable → owner" (rule-changes:74; research-b:40), but the 9 Dec answer drops Fable. Touches D2, D3. Found by D.
4. V3 contradicts itself on Fable: 04:39 makes it an automatic step, but 04:31 and 04:41 say "only when I say so". METHOD:59 is a third version. Touches D3. Found by both.
5. V3 contradicts itself on who reviews: 04:29 says "Sonnet", but 04:28 and :33 say the Opus manager. Touches D8. Found by both.
6. Upstream thermos:40 has a working effort mechanism, and our local line removed it. Touches D23. Found by D.
7. Three "ask the owner" lists disagree: CLAUDE.md:3, CLAUDE.md:44 and building.md:9. Touches D19. Found by both.
8. planning.md:4 "Artifact first" and HOW-WE-BUILD:32 "an artifact or a picture", against CLAUDE.md:63 "No Claude artifacts". Touches D15. Found by both.
9. experience-first:15 "prototype in throwaway HTML" against CLAUDE.md:63 (S). /prototype "steals bits" against V3's Frankencomp warning (D). Touches D12, D15.
10. ipad-webkit: CLAUDE.md:26 says nightly, but HOW-WE-BUILD:60 and builder.md:19 say per task. HOW:62 runs the full set on every push to main. Touches D17. Found by both.
11. The 9 Dec D17 case against relies on "20 of 20 before a merge", which was dropped on 26 Nov. Touches D17. Found by D.
12. builder.md:19's 20-minute limit, against the pending 26 Nov "60 minutes at most". Touches D17, R1. Found by D.
13. STATE.md "Step 2b (rule files), part done, NOT in force" (line 20 today), against STATE.md "Rules in force from 26 Nov: tests are written by Opus" (line 30 today). Touches R1, D4. Found by S.
14. V3/07:14 makes V3 "the one source" for design, demoting the design files CLAUDE.md names. Touches R1, D16. Found by D.
15. V3/12:70: a later written rule beats an approved mock-up, against CLAUDE.md:39. Touches R2 rule 6, D16. Found by D.
16. reviewer.md:20 still checks "including sepia". Touches D16. Found by D.
17. ask-matt:40's ~150K working window, against our 100K plan and 120K compaction. Touches D18. Found by both.
18. V3 04:71 keeps a Notion copy of decisions, against METHOD:35 (M-N6). Touches D14. Found by S.
19. chief-of-staff starts subagents with no model named, against CLAUDE.md:21. Touches the Owner settings (which model each helper uses), not D21 (D21 is about lessons). Found by D.
20. tdd:38 sends refactoring to a second review, and tdd can load by itself. Touches D8. Found by S.
21. The constitution's list of rule files lacks planning, sessions and phase-end. Touches D6. Found by S.
22. The local line "never main", against HOW-WE-BUILD:52-53, which merges into main. Touches R2 rule 5. Found by S.
23. ketchup:14 also needs gh pr, which is refused here. Part 3. Found by both.
24. create-verification-skill:32 may add scaffolding files, against "No extras". Part 3. Found by D.
25. model-the-domain:13 also argues against one-implementation seams. Touches D9. Found by S.
26. Dropped after the 10 Dec check, not a clash: the caller, not the thermo agent, reads the changed files, and the swarm line runs in the parent.
27. Dropped after the 10 Dec check, not a clash: prove-it-works:17 is about committing a check script, "small commits after each step" is about work commits.
28. S25:20 links anchor b16-0011, but the words are b16-0012. Touches D24. Found by both.
29. /why:16 links a missing poteto-mode file. Part 3. Found by S.
30. Who writes STATE.md: sessions.md:7 does not say; METHOD:124 says Opus. Part 3. Found by D.
31. technical-writing:69 says "tabs", but the repo formatter decides. Touches D24. Found by D.
32. "Six got a local line" (S45:74), but LOCAL-CHANGES lists eight. Part 3. Found by D.
33. V3 review report: "15 lines" (01:213) against "under 25" (04:47). Part 3. Found by D.
34. METHOD:60 "two lanes at most", but phase-manager.md has no cap. Touches D11. Found by D.
35. "The owner only types continue" (CLAUDE.md:50) against "restart" (HOW-WE-BUILD:101). Part 3. Found by D.
36. HOW-WE-BUILD:55 "Never delete folders" against :91 "delete the empty folder". Touches R2 rule 3 (never lose data), not rule 1 (tests). Found by D.
37. README's R2 rule 7 entry says the quote was found, but the fact-check note near the end of the README says it could not be read word for word. Touches R2 rule 7. Found by S.
38. writing-fragments:75 "re-read before every write", against CLAUDE.md:49 "no re-reading". Low. Part 3. Found by both.
39. LOCAL-CHANGES.md:35 blames our port for upstream's trimming. Part 3. Found by S (D put it inside F2-10).

The sweep agrees on four skills that no finding names: grill-me, make-operations-idempotent, sequence-verifiable-units and writing-fragments. Only writing-fragments has a clash (#38). D also counted the 16 V3 files one by one and found 8 that no finding names (06 to 12, 15). Two of them hold the new clashes #14 and #15. S counted V3 as one row, so it could not see this.

## 3. Where S and D disagree, and who is right

- F3-03: S says OK ("quality.md:145 checked"). D says LINE MOVED (the file has 54 lines; the words are at :42). D is right: S's own slice 1 cites quality.md:54 as the last section, so S wrote OK without a real quote.
- F3-04: S says OK ("quality.md:117 read"). D says LINE MOVED (:14). D is right: S's own F1-34 quotes the reuse gate at quality.md:14.
- F4-11: S says NOT FOUND. D says OK with a note. S is right on the verdict. The best label is "wrong file", since the words are at HOW-WE-BUILD:62.
- F4-39: S says WRONG. D says OK with the same note. S is right: a false part makes the row WRONG.
- F5-02: S says WRONG and quotes SPEC-KIT.md:6. D says OK. S is right.
- F6-10 [B6]: S says OK, with :63 holding the label sentence. D says LINE MOVED to :77. S is likely right: it quotes the exact sentence on :63. One look settles it.
- F6-28 [F4]: S says WRONG. D says OK with the same fact. S is right on the label.
- F6-31 [G3] and F7-04: S says LOCAL LINE. D says OK. S is right on the label, and it changes nothing.
- F6-36 [I3]: S says LINE MOVED to upstream reflect:49. D says NOT FOUND. Not settled: one look at upstream reflect/SKILL.md:49 decides it.
- F6-37 [J1]: S says OK with a note. D says LINE MOVED. D is right on the label.
- F7-00: S says WRONG. D says LINE MOVED, with the same faults. S is right: the worse fault wins.
- merge-check:47: S says WRONG. D says NOT CHECKABLE, but D's note agrees with S. S is right.
- README:62 handoff stamp: S says OK (a paraphrase). D says NOT FOUND. S is right.
- README:82 git-guardrails: S says OK. D says WRONG. D is right; S's own F4-39 agrees.
- README:92 verify/: S says "close enough". D says WRONG. D is right, but it is minor.
- research-b:41-43 "5 for Opus": S says OK. D says WRONG (wrong file). D is right.
- DEEPENING fix rows: S says OK with a note. D says LOCAL LINE. D is right on the label.
- README:140, README:150 and research-b:62: S says OK or NOT CHECKABLE. D says WRONG. D is right on the facts, but D read files outside its allowed list.

## 4. Which run did better

Run D did better at finding: 15 WRONG against 11, 33 MISSED against 24, and its per-file V3 sweep found 8 unnamed files and 2 new clashes. It also caught two OKs from S whose quotes could not be real.
Run S did better at labels and at keeping to its rules: it marked false details as WRONG or NOT FOUND, and it never opened files outside its list.
Overall D is more useful, but S's strict labels are worth keeping. S's skills did not stop the two unproven OKs (F3-03, F3-04).

## 5. Slices whose counts did not match

- Inside each run, every slice matched: rows written = ids expected, in all 18 files.
- Slice 8: S has 173 rows and D has 204, because each run chose its own fact sentences. Per file, S has README 79, research-a 29, research-b 29, merge-check 36. D has 99, 45, 32 and 28. README line cites also differ by 1 or 2 between runs.
- Slice 9: S has 104 rows and D has 119. S counted V3 as one row; D counted all 16 files.
- Slice 6: the runs used different ids (S A1-J1; D F6-01 to F6-37). They map one to one: A=01-04, B=05-11, C=12-17, D=18-21, E=22-24, F=25-28, G=29-32, H=33, I=34-36, J=37.

**How you can help:** (1) say which of the top five problems you want fixed first in the decision sheet; (2) one look at upstream reflect line 49 and to-tickets line 63 settles the two open disagreements.
