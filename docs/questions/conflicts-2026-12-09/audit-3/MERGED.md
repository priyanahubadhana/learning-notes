# Audit 3, merged (10 Dec 2026)

Seven slice files merged: slice-1.md to slice-7.md in this folder. Only the not-OK rows, the PROBLEMS, GAPS and NOT DONE parts, and the extra parts the brief named were read. No source was re-checked here.

Short forms: "s1 C24" = slice 1, row C24. "s2 gap 3" = slice 2, third GAPS bullet. "NC" = NOT CHECKABLE.

## 1. Totals

| slice   | what it checked                                                                                      | claims  | rows    | OK      | NC     | WRONG  | STALE | LINE MOVED | NOT FOUND | LOCAL LINE | not-OK rows | gaps   |
| ------- | ---------------------------------------------------------------------------------------------------- | ------- | ------- | ------- | ------ | ------ | ----- | ---------- | --------- | ---------- | ----------- | ------ |
| 1       | Fourth-chat answers (README 128-133: D11, D20, Tickets)                                              | 137     | 137     | 87      | 40     | 5      | 3     | 1          | 1         | 0          | 10          | 10     |
| 2       | Fifth-chat answers (Order, D12, D15, D16, D18, D19, D21), the two D16 lines, their DECISIONS entries | 96      | 96      | 65      | 30     | 1      | 0     | 0          | 0         | 0          | 1           | 11     |
| 3       | The nine 9 Dec answers in the sheet (README 146-158)                                                 | 61      | 61      | 49      | 3      | 9      | 0     | 0          | 0         | 0          | 9           | 8      |
| 4       | The earlier fact-check's wrong facts (REPORT 2a) and its 2 unsettled items                           | 25      | 25      | 24      | 0      | 1      | 0     | 0          | 0         | 0          | 1           | 5      |
| 5       | The earlier fact-check's 39 "missed" clashes and its sweep                                           | 44      | 44      | 38      | 1      | 2      | 0     | 3          | 0         | 0          | 5           | 8      |
| 6       | The manager's report (audit-2)                                                                       | 137     | 137     | 118     | 11     | 8      | 0     | 0          | 0         | 0          | 8           | 8      |
| 7       | The handoff (Part 1: 101) and answer against answer (Part 2: 17)                                     | 118     | 118     | 79      | 14     | 21     | 4     | 0          | 0         | 0          | 25          | 8      |
| **All** |                                                                                                      | **618** | **618** | **460** | **99** | **47** | **7** | **4**      | **1**     | **0**      | **59**      | **58** |

Notes on the counts:

- Every file's stated "claims listed" and "rows written" match its table. Slices 4 and 5 also state verdict counts; both match their tables. The other five state no verdict counts; the counts above were taken from their tables.
- In slice 4, "OK" means "the earlier report was right", not "today's file is right". Slice 4 found 22 of its 23 wrong wordings are still in today's files.
- In slice 7, all 17 Part 2 rows are clashes found by the slice, so all are not-OK by design.
- Slice 2 has 10 GAPS bullets plus one coverage table (D19); the table is counted as one gap.
- Slice 7 also lists 23 "later, on the owner's yes" items (L01 to L23). They are not table rows; the 8 missing ones are the content of row P99.

## 2. Problems by decision

Labels: CHANGES AN ANSWER / CHANGES WHAT GETS BUILT / WORDING ONLY.

### Tickets

- "Tickets replace part cards" mixes two things: part cards are the 11 shared-piece cards (and the reuse check), not work units. — s1 C106, C130, C134; s7 X01; s6 gap 2 (the handoff still says "tickets in place of part cards" while audit-2 says the cards stay) — CHANGES WHAT GETS BUILT
- Tickets remove "parts", but D8 (review per part), D18 (size test) and D19 (switch a part ON) are written in parts. — s7 X02 — CHANGES WHAT GETS BUILT
- Tickets replace "tasks", but scripts (tasks.csv, weekly card, dashboard) and the builder setting count tasks; not named. — s7 X03 — CHANGES WHAT GETS BUILT
- Four size scales clash: big/small (D7), tiny under 3 files, "one or two files", "larger than a part". — s7 X17 — CHANGES WHAT GETS BUILT
- A ticket's proof needs a named scenario, but under D20-B the scenario may go stale. — s7 X16 — CHANGES WHAT GETS BUILT
- The file list is used as the builder's limit; pstack says a written fence is not a lock. — s1 gap 3 — CHANGES WHAT GETS BUILT
- The file list moves from the plan to hand-out time; a change from pstack, not flagged as one. — s1 gap 4 — WORDING ONLY
- The speed box drops pstack's "measure the trunk baseline first". — s1 gap 5 — CHANGES WHAT GETS BUILT
- The two-file shortcut drops pstack's condition "with an obvious approach". — s1 gap 6 — CHANGES WHAT GETS BUILT
- Matt's setup skill edits CLAUDE.md and picks the issue tracker (the open "where tickets are saved"); the handoff says only "creates labels". — s7 G3 — CHANGES WHAT GETS BUILT
- The handoff plans a new part-manager.md though tickets replace parts. — s7 G4 — CHANGES WHAT GETS BUILT

### D11

- How many reviews and which layers: "only our reviewer per part", "review every ticket", plus fresh checker and auditors. — s7 X10 — CHANGES WHAT GETS BUILT
- Builder limit "starts at three" is already above today's "two lanes at most"; phase-1m "2 to 3 worktrees" not named. — s1 gap 2; s7 X13 — WORDING ONLY
- "(/to-tickets, D20, open)" is wrong: D20 names only /to-spec and /triage; tickets were a separate item. — s1 C27 — WORDING ONLY
- "swarm is not for feature builds" is not in pstack's swarm skill; poteto-mode says "Fan-out → swarm". — s1 C24 — WORDING ONLY
- The handoff calls swarm a poteto-mode playbook; it is a separate skill (and the README rules it out). — s7 P67 — WORDING ONLY

### D20

- Dropping the confirm sheet breaks analyze: it spots new-template specs by the sheet heading, so statuses stop being worked out. — s7 X06; s6 gap 4 — CHANGES WHAT GETS BUILT
- Two skills write the spec (/to-spec and /speckit-specify) and three places save it; audit-2 misses that D7 made speckit check-only. — s7 X05; s6 gap 5 — CHANGES WHAT GETS BUILT
- The read-back is said to carry the sheet's rows, but drops its rules, scenarios and design check rows. — s1 C36 — CHANGES WHAT GETS BUILT
- "Two owner stops per feature" is undercounted: tickets, try-outs, owner's test and switch ON add more. — s7 X08; s1 gap 9 — CHANGES AN ANSWER
- Step 6 still shows the 30,000-token gate that D18 removed; README:132 is not marked; the handoff copied it. — s1 C95, C96; s2 gap 5; s7 X04, P97 — CHANGES AN ANSWER
- Matt writes the regression test "only if there is a correct seam"; the README quote drops that condition. — s1 gap 1; s6 gap 3 — CHANGES AN ANSWER
- Matt says tickets from /to-tickets are not triaged; the D20 bug flow does not say they skip /triage. — s1 gap 7 — CHANGES WHAT GETS BUILT
- /triage reproduces the bug, then pstack's step 1 reproduces it again; not reconciled. — s1 gap 8 — CHANGES WHAT GETS BUILT
- The read-back is our own design: pstack's /in-your-own-words carries none of the sheet's rows. — s1 gap 10 — WORDING ONLY
- "The /triage half of D20 is still open" stays after it was answered on the next line. — s1 C52; s7 X15 — WORDING ONLY
- The "relentlessly ... shared understanding" quote is in /grilling, not /grill-with-docs. — s1 C44 — WORDING ONLY
- Clash 2 (grill before the spec) is not carried into a row, but later answers repeat it; no clash. — s3 gap 1 — WORDING ONLY

### D4

- Who writes the tests: Opus first (D4), or the builder (D20 /triage, D20 step 6, /implement-spec's tdd)? — s7 X07; s3 gap 7 — CHANGES WHAT GETS BUILT
- audit-2 says a hook already stops builders editing Opus's tests; the hook is only proposed and needs a yes. — s6 row 60 — WORDING ONLY

### D17

- The research's best answer runs checks on every PR and deletes "20 of 20"; the sheet says it "only adds CI as an option". — s3 D17g; s3 gap 8 (the 9 Dec case against leans on "20 of 20"); s5 gap 4 (README:70 already notes it) — CHANGES WHAT GETS BUILT
- "Check on every ticket" (D11, Tickets) may reverse the 9 Dec "full suite once at the end" without saying so. — s3 gap 6 — CHANGES AN ANSWER
- rules/sessions.md:7 "full set nightly and before each release" is one more place to change, not listed. — s5 gap 2 — WORDING ONLY

### D19

- D19's five items leave out many owner stops: rule changes, stack switches, replan, iPad traces, "we will prove", and stops added by D11, D18, D20, Tickets, D21. — s2 gap 11; s7 X09 — CHANGES AN ANSWER
- audit-2 and the handoff say a PR opens only on the owner's ask; D19 says routine PRs simply go ahead. — s6 gap 1 — CHANGES WHAT GETS BUILT
- The merge table (README:175) still says seven items plus a routine list; the answer has five and no list. — s2 gap 7 — WORDING ONLY

### D16

- Rail icons: V3/09 says "Lucide only", also in the rail; V3/13:59 lists "Lucide rail icons vs my own drawings"; rules/architecture.md:36 settles it. — s2 gap 1; s4 gap 1 — CHANGES AN ANSWER
- quality-standard.md:26 and README:68 call Lucide "old look replaced by V3"; V3 keeps Lucide except perhaps the rail. — s2 C87 — CHANGES WHAT GETS BUILT
- The D16 lines name only four old-look items; V3/13 lists more new ones (font, titles, wine red, ease, radii, toasts, selection colour). — s2 gap 2 — CHANGES WHAT GETS BUILT
- HOW-WE-BUILD:80 "Lucide icons only" is named as old look though V3 agrees; quality-standard:28 is not marked. — s2 gap 3 — WORDING ONLY

### D23

- Our read-only lock removes Write, but the quality reviewer writes its report to a folder. — s7 G1 — CHANGES WHAT GETS BUILT
- "Bash stays for the PR comments" fits one of the two reviewers only. — s7 P52 — CHANGES WHAT GETS BUILT
- The proposal has inspectors re-check the fixes; D8 says /thermos runs once at release. — s7 G2 — CHANGES AN ANSWER
- pstack's model sheet needs a CLAUDE.md line, and its per-job effort pick points to poteto-mode, which we left out. — s7 G5 — CHANGES WHAT GETS BUILT
- Upstream thermos sets the model per role from the sheet; only effort is per job. audit-2 and the 9 Dec handoff say both per job. — s6 row 64; s6 gap 6 — WORDING ONLY
- Our thermos already names the base branch; README:82 says it compares against main. — s7 G6 — WORDING ONLY
- "Test first" in the release flow ignores step 6 and D18. — s7 P58 — WORDING ONLY

### R3 and D8

- R3 says the workflow calls skills by name, but to-spec, implement-spec, triage, retro and others are user-only. — s7 X12 — CHANGES WHAT GETS BUILT
- The R3 line is not marked with D12's /prototype exception. — s7 X11 — WORDING ONLY
- audit-2 says D8 switched /mp-code-review "off"; D8 made it user-only. — s6 row 57 — WORDING ONLY
- Earlier "missed" clash M26 is not a clash: the caller reads the files, and the swarm line runs in the parent. Drop it. — s5 M26 — WORDING ONLY

### D6 and D7

- No separate problem. The spec-writer clash is under D20 (s7 X05, s6 gap 5); the size scales under Tickets (s7 X17).

### D12

- 9 Dec clash 6 (rough sketches; anything in the app is polished) is not carried into D12 or D15. — s3 gap 2 — CHANGES WHAT GETS BUILT
- 9 Dec clash 7 (a history log of losing sketches) is not carried anywhere later. — s3 gap 3 — CHANGES WHAT GETS BUILT
- The merge table (README:171) still says "by name only, docs/prototypes/, never src/", the opposite of D12. — s2 gap 10 — WORDING ONLY
- V3's "Frankencomp" warning has no line number given; it is at V3/13:162. — s5 gap 7 — WORDING ONLY

### D15

- Three ask formats: questionnaires as Artifacts (D15), one at a time in chat (D1), 2 to 5 at once (CLAUDE.md). — s7 X14 — CHANGES AN ANSWER
- D15 keeps plans and reports on the repo site, against V3/13:37 "every page for me is an Artifact"; the override is not said. — s2 gap 4 — WORDING ONLY

### D18

- V3/04:74 has another owner stop near the 150,000-token or usage limit; D18 does not mention it. — s2 gap 6 — CHANGES AN ANSWER
- audit-2 counts six answers that differ from the merge table; D18 differs too (seven). — s6 row 98 — WORDING ONLY

### D21

- chief-of-staff:51 already says "every change starts as an offer"; only line 23 differs, but the README treats the whole skill as "decides itself". — s2 gap 8 — WORDING ONLY
- LOCAL-CHANGES.md, which D21 says to fix, is only on the skills branch, not in this working copy. — s2 gap 9; s4 gap 5 — WORDING ONLY

### D10

- No problem found.

### D14

- The sheet's D14 cell drops the 9 Dec main answer, "delete old decisions from the live files", and "not read by bots". — s3 D14e; s3 gap 4 — CHANGES WHAT GETS BUILT

### D2 and D3

- The sheet promises "where research disagrees, the new reason is given once", but does not for D1, D2, D3, D13, D14, D17. — s3 P6 — CHANGES AN ANSWER
- Research keeps Fable as the last automatic ladder step; the sheet calls it a further reason for "no Fable". — s3 D3d; s5 gap 3 — CHANGES AN ANSWER
- D3 "Answered" overstates: clash 1 covers the ladder only, not planning or Opus's questions to Fable; audit-2 adds "only on the owner's word". — s3 D3e; s6 row 36 — CHANGES AN ANSWER
- The D2 number (3/2/1) "still to be written in the one book" is not on the handoff's list. — s7 G8 — CHANGES WHAT GETS BUILT
- More copies of the ladder with Fable: rules/sessions.md:9 and phase-manager.md:8. — s5 gap 1; s5 gap 8 — WORDING ONLY
- CLAUDE.md:48 "five for Opus" is still in force; HOW-WE-BUILD:43 says it was replaced. — s4 gap 3 — WORDING ONLY
- Earlier clash M03 cites research-b:42; the line is :40. — s5 M03 — WORDING ONLY

### D22

- The extra git blocks differ three ways: two (README:80), three (README:157), four new in research; the guardrails script has no stash block. — s3 D22e; s4 gap 2 — CHANGES WHAT GETS BUILT
- The push-to-main block moved from a phase-end hook to the GitHub lock now; R2 rule 5 and the table do not say so. — s3 gap 5 — WORDING ONLY
- Research prefers deny rules to a new hook and is silent on the GitHub lock; "Same" overstates. — s3 D22d — WORDING ONLY

### D1

- Research allows up to 4 linked questions per round; the sheet says "Same" as "one at a time". — s3 D1c — CHANGES WHAT GETS BUILT

### D13

- Research names several homes (per-task handoff files plus STATE.md), not one file; "Same" is a stretch. — s3 D13c — WORDING ONLY

### D24

- No problem found.

### R1

- R1 and D5 carry no "case against", though the handoff and audit-2 say every answer does. — s7 P05; s6 row 112 — WORDING ONLY
- STATE.md cites are one line off in the working copy (:20 and :30); which 26 Nov rules are in force is still open. — s5 M13; s5 gap 5 — WORDING ONLY

### R2

- Rule 5's lock means "bookkeeping files are written on main" no longer works as a plain push; the handoff does not say so. — s7 G7 — CHANGES WHAT GETS BUILT
- STATE.md:9 says main is locked "since 10 Dec"; the lock dates from 9 Dec (only the PR rule came on 10 Dec). — s6 gap 8 — WORDING ONLY
- The rule 7 "could not be read" line is at README:184, not :172, and is now stale. — s5 M37 — WORDING ONLY

### Part 3

- Earlier clash M27 is not a clash as described: one quote is about committing a check script, the other about work commits. — s5 M27 — WORDING ONLY
- pstack's own change log says fourteen principle files were shortened, not four. — s4 gap 4 — WORDING ONLY

### The handoff

- The rule-book list misses 8 "later, on the owner's yes" items (R2 rule 2, D6, D12, D15, D16, D18, D19, D21), plus parts folder, S3, comments. — s7 P99 — CHANGES WHAT GETS BUILT
- "Small yeses: 2" is 4 (the R2 rule 1 line and the R3 mechanism are left out). — s7 P72 — CHANGES WHAT GETS BUILT
- "Bring pstack onto the skills branch": pstack is already there; only the clash-answers file is missing. — s7 P79 — WORDING ONLY

### The decision log (docs/DECISIONS.md)

- No problem found (slice 2 checked the fifth-chat entries; slice 7 confirmed the three late entries exist).

### audit-2 (the manager's report)

- It says the dashboard reads the confirm sheet; it reads the Status cell. — s6 row 42 — CHANGES WHAT GETS BUILT
- It says "Confirmed" is worked out from the sheet; analyze reads only the sheet's heading, never its rows. — s6 row 43 — CHANGES WHAT GETS BUILT
- Its counts (about 22 wrong facts, 39 clashes) differ from the earlier report's own "about 20 and about 40". — s6 gap 7 — WORDING ONLY

### Other

- 22 of the earlier report's 23 wrong wordings are still in today's files (README, research-a, research-b, merge-check, five detail files). — s4 PROBLEMS (not a row) — WORDING ONLY
- mapping.ts import split is 26 outside src/editor and 15 inside, not 27 and 14 (total 41 is right). D9. — s4 W14 — WORDING ONLY
- The earlier report files M19 under D21 and M36 under R2 rule 1; neither matches its subject. — s5 gap 6 — WORDING ONLY

### Count check

| slice   | not-OK rows read | gaps read | total read | placed  |
| ------- | ---------------- | --------- | ---------- | ------- |
| 1       | 10               | 10        | 20         | 20      |
| 2       | 1                | 11        | 12         | 12      |
| 3       | 9                | 8         | 17         | 17      |
| 4       | 1                | 5         | 6          | 6       |
| 5       | 5                | 8         | 13         | 13      |
| 6       | 8                | 8         | 16         | 16      |
| 7       | 25               | 8         | 33         | 33      |
| **All** | **59**           | **58**    | **117**    | **117** |

One extra item was placed that is neither a row nor a gap: slice 4's PROBLEMS note on the 22 uncorrected wordings (under Other). Slice 5's "still-open clashes" list is used in section 4, not here.

## 3. Where the slices disagree

1. **Rail icons: decided or open in V3?** s2 C87 note: "V3 keeps Lucide everywhere except the rail" and s6 row 90 OK "Only rail icons become own drawings", both reading V3/13:59 "| 10 | Lucide rail icons vs my own drawings | new |" as decided. s4 gap 1 reads the same line as "an open item", so rules/architecture.md:36 "settles something V3 marks as open". s2 gap 1 adds that V3 contradicts itself (V3/09:132-133 "Lucide only ... 24 in the side rail"). All three quote the same line. Needs one more look: what the "new" column of V3/13's table means.
2. **D22: how many extra blocks?** s7 P74 OK: "Three extra push-guard blocks", checked only against README:157. s3 D22e WRONG: research-a:116 gives four new ones ("checkout -- ., checkout ., stash drop, stash clear"). s4 gap 2: three lists disagree, and block-dangerous-git.sh:7-13 "has no stash block". s3 and s4 quote sources, s7 does not, so s7's OK is weaker. But s3 and s4 compare against different sources (research deny rules vs the guardrails script). Needs one more look: which list D22 means.
3. **Is the test writer settled?** s5 M13 note: "Test writer settled by D4 (README:44 C, README:153)". s7 X07 WRONG: "Who writes tests: Opus (D4) or the builder (D20)", quoting README:130 "by the builder" and :132 "the builder writes the test by itself". s3 gap 7: "the test-writer's role in the ticket flow is unstated". All quote the README. Needs one more look; s7 and s3 quote the later lines that s5 did not.
4. **swarm and feature builds.** s1 C24 NOT FOUND: swarm/SKILL.md has no such limit; poteto-mode/SKILL.md:25 "Fan-out → swarm". s7 P67 note uses README:128 "swarm is for coverage and races, not feature builds" as the ruling. s1 quotes pstack's files; s7 quotes only the README. On what pstack says, s1 stands.
5. **Handoff pending count.** s7 P31 OK "Pending: 15 items". s7 P72 WRONG "Small yeses: 2 ... 4, not 2" (which makes 17). The same slice; P31's note admits it. The count needs fixing.
6. **Is M08 (Artifacts) settled by D15?** s5 lists M08 as "settled by a recorded answer (D15)". s7 X14 finds D15's "Artifacts only for things the owner looks at and answers (... questionnaires ...)" clashes with D1 "One at a time in chat" and CLAUDE.md "2 to 5 questions at once". s2 gap 4 finds D15 overrides V3/13:37 without saying so. Not the same fact, but "settled" needs one more look.
7. **What D3's "no Fable" covers.** s6 row 36: audit-2's "Fable only on the owner's word" is not in the answer, "plain meaning may follow". s3 D3e: "Answered" overstates, "Unsure: the owner's 'No fable' may be meant wider". Both are unsure; only the owner can settle it.
8. **METHOD-v2.md:60 quoted two ways.** s1 gap 2 quotes it as "Two lanes at most on this PC" (s5 M34 agrees). s7 X13 quotes it as "one iPad-size test run at a time" but its note also says "Two lanes at most". Probably the same line holds both; one more look.
9. **M11 "missed".** s5 row M11 is OK as a missed clash, but s5 gap 4 says README:70 already carries it, "so it is not fully missed". Same slice; it affects section 4.

No count disagreement between files: each file's stated counts match its table. The earlier report's 2a size agrees too: s4 "22 table lines (44 to 65)", s6 row 78 "about 22 (23 table lines, header line included)".

## 4. What the earlier lists are worth

From slice 4 (REPORT 2a, wrong facts):

- 23 wrong-fact rows (22 table lines, one split in two). All 23 hold: the original wording was wrong as the report said. One (W14) holds only in part: the total of 41 is right, but the split is 26/15, not 27/14.
- The 2 unsettled items both settle: U1 (to-tickets:63) the cite is right; U2 (= W23) "Never open a PR or push" is at upstream reflect:49, not :44 and not missing.
- 22 of the 23 wrong wordings are still in today's files (all but W17, which needed no fix).

From slice 5 (REPORT 2d, 39 "missed" clashes):

- 37 of 39 are real clashes. The two that come off the list: **M26** (the thermo agent does not read the files itself) and **M27** (two different kinds of commit).
- Three cites are a little off (M03, M13, M37: line moved). M11 is partly already in the sheet (README:70).
- Settled by a recorded answer, edit still pending (6): M02, M03, M04, M05, M08, M34.
- Partly settled (6): M01, M07, M09, M13, M14, M16.
- Still open (25): M06, M10, M11, M12, M15, M17, M18, M19, M20, M21, M22, M23, M24, M25, M28, M29, M30, M31, M32, M33, M35, M36, M37, M38, M39. Slice 5's worst still-open ones: M01 (/implement calls a user-only review), M10 to M12 (test runs), M06 (no real effort setting in our thermos), M07 (ask lists outside D19).
- The sweep: SW2 ("only writing-fragments has a clash") was not checked (NC).

## 5. For the owner

### (a) Needs your answer (worst first)

1. Tickets: keep the 11 part cards (shared pieces and the reuse check) and replace only work "parts" and tasks? And which unit do D8, D18, D19 now use? (s1 C106; s7 X01 to X03)
2. Reviews: per part, per ticket, or both? Do the fresh checker and outside auditors stay? Can the flow call Matt's user-only skills? (s7 X10, X12)
3. Who writes the tests in the ticket and bug flow: Opus first, or the builder? (s7 X07; s3 gap 7)
4. Specs: which one skill writes the spec, where is it saved, and what must the read-back carry now that the confirm sheet goes? (s7 X05, X06; s1 C36)
5. Owner stops: which stops beyond D19's five stay (rule changes, stack switch, replan, iPad trace, "we will prove", the new ticket and try-out looks)? (s2 gap 11; s7 X08, X09)
6. Tests (D17): full set per ticket, nightly or once at the end? Does "20 of 20" stay? (s3 D17g, gap 6)
7. Fable (D3): does "no Fable" also cover planning and Opus's short questions, or only the ladder? (s3 D3e, D3d; s6 row 36)
8. Review lock (D23): the quality reviewer must write a report and one reviewer reads PRs; do inspectors re-check fixes, or run once? (s7 G1, G2, P52)
9. Rail icons: Lucide, or your own drawings? V3 says both. (s2 gap 1; s4 gap 1)
10. Asking you questions: one at a time in chat, up to 4 linked, 2 to 5 at once, or an Artifact questionnaire? (s7 X14; s3 D1c)

### (b) Can be corrected without you

WORDING ONLY lines and plain-fact fixes, counted by the file that needs the fix (counts are approximate where one fix covers two rows):

| file                                       | fixes                                                                                                                                                                                                                                            |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| README.md (the decision sheet)             | about 28 (22 from this audit, plus 6 more earlier wordings still there)                                                                                                                                                                          |
| HANDOFF                                    | about 12                                                                                                                                                                                                                                         |
| audit-2                                    | 12 (8 rows, 4 gaps)                                                                                                                                                                                                                              |
| research-a                                 | 3 (from the earlier list, still there)                                                                                                                                                                                                           |
| research-b                                 | 2 (from the earlier list, still there)                                                                                                                                                                                                           |
| merge-check                                | 1                                                                                                                                                                                                                                                |
| detail files                               | 8 places in 5 files (2-pstack-principles-a, 4-matt-a, 5-matt-b-speckit, 6-skill-vs-skill, 7-our-own-rules)                                                                                                                                       |
| docs/DECISIONS.md                          | 0                                                                                                                                                                                                                                                |
| rules or design files                      | about 9 (quality-standard.md:26 and :28, HOW-WE-BUILD:80, rules/sessions.md:7 and :9, phase-manager.md:8, CLAUDE.md:48, STATE.md:9, LOCAL-CHANGES.md:35 on the skills branch). Rule files and CLAUDE.md change only at a phase end with your OK. |
| also: the earlier report (audit/REPORT.md) | 6 (M26 and M27 off the list, 3 line cites, 2 wrong decision labels)                                                                                                                                                                              |

The three most important:

1. README:132 still shows the 30,000-token gate that D18 removed, and the handoff copied it (s1 C95, C96; s7 X04, P97).
2. README:68 and quality-standard.md:26 say V3 replaced Lucide; V3 keeps it (s2 C87).
3. README:189 still says main is unguarded; the GitHub lock now needs a PR (s4 W06, W07, still in the file).

## 6. Not done

| slice | NOT DONE items       | NC rows |
| ----- | -------------------- | ------- |
| 1     | 2                    | 40      |
| 2     | 3                    | 30      |
| 3     | 1                    | 3       |
| 4     | 0 (one re-read note) | 0       |
| 5     | 3                    | 1       |
| 6     | 4                    | 11      |
| 7     | 3                    | 14      |

NOT DONE, one line each:

- s1: Owner quotes and "read on 10 Dec" dates: no file records the fourth chat.
- s1: stage-1-plan.md beyond grep, HOW-WE-BUILD.md, and V3 files other than V3/16:67 not opened.
- s2: Owner's chat quotes and the 10 Dec read date not checkable.
- s2: Whether LOCAL-CHANGES's "edits skills by itself" was true of the earlier pstack version: upstream history not read.
- s2: owner-decisions.md and rules/planning.md (named by D15) not opened.
- s3: Whether the owner's "No fable" was meant for planning too could not be settled (chat not recorded).
- s4: Nothing left out; re-read W18, W23, U2 if pstack upstream changes.
- s5: SW2: three of the four sweep skills not read in full.
- s5: M06: not tested whether upstream's effort line works in Claude Code.
- s5: M31: Prettier not run to prove it rewrites tab-indented code.
- s6: Rows 67, 68, 73 rest on Anthropic's sub-agents page (effort, disallowedTools, background helpers).
- s6: Row 56 (can the build skill call an owner-only skill) rests on Anthropic's docs.
- s6: Row 112 checked only against the README answers, not every handoff sentence.
- s6: Row 78: the 2a count was not counted one by one.
- s7: Step 2b content and the three g1 branches checked only for existence.
- s7: The 403s for ruleset writes and api.github.com not re-tested.
- s7: Anthropic pages not read, so X12's meaning of `disable-model-invocation` rests on the front matter only.

NOT CHECKABLE groups worth a second look:

- Anthropic pages (sub-agents, skill flags): s6 rows 8, 56, 67, 68, 73; s7 P54 and X12's note. They decide whether D23's lock works and whether the flow can call user-only skills. Worth a look by someone who can open the pages.
- Owner quotes from the fourth chat with no file behind them: s1 C1, C32, C33, C53, C71, C102 (and C127: an option "A-mix" that is in no file). Worth logging in docs/DECISIONS.md so they can be checked later. The fifth-chat quotes are mostly backed by DECISIONS.md (s2 C1, C44, C49, C62).
- s6 row 30: "a PR is opened only when the owner asks" is in no rule file (git grep), but the handoff says it; ties to the D19 line in section 2.
- s3 D22g: "the extra blocks need a yes": research-a has no such line.
- s7 P11: a new account needs GitHub linked: owner's chat only.
- The rest are picks, opinions and cases against (most of s1's 40 and s2's 30); no second look needed.

## 7. Settled after the merge (the manager read the lines)

- **Disagreement 1, rail icons.** V3 says both. V3/09 lines 132 to 133: "Lucide only ... 24 in the side rail"; line 146: "Rail icons. Decided: A, ruled notebook and repeat arrows around a card". V3/13 line 59, in the table "Clash log (which side won)": "Lucide rail icons vs my own drawings | new". So it is not "open" (slice 4's reading); it is decided twice, two ways. The D16 line in `rules/architecture.md` line 36 follows V3/13 only. Stays on the owner's list (item 9).
- **Disagreement 5, the handoff count.** The README has four small yeses, not two: the Bash matcher for the test guard (README line 113), the R3 mechanism (line 120), the D4 hook (line 153), the D22 blocks (line 157). The handoff now says 4, and 17 items pending.
- **Matt's flow skills.** On the skills branch, `disable-model-invocation: true` is set on to-spec, to-tickets, implement, implement-spec, triage, retro, grill-with-docs and chief-of-staff; not set on tdd, mp-code-review, prototype, diagnosing-bugs. What that flag allows rests on Anthropic's skills page, not read in this chat.
- **D23.** thermo-nuclear-code-quality-review line 172: "Write the review to its own directory (for example `/tmp/<project>-thermo/`)". thermo-nuclear-review line 42 is the only place that reads a pull request's discussion. Anthropic's sub-agents page, read in this chat: `effort` and `disallowedTools` are agent settings; a background helper keeps Read, Grep, Glob, Bash, Edit, Write and NotebookEdit unless they are removed.
- **Still needing one more look (not done):** disagreements 2 (which list D22 means), 3 (the test writer), 6 (D15 against D1), 7 (what "no Fable" covers), 8 and 9. Numbers 3, 6 and 7 are on the owner's list as items 3, 10 and 7.
