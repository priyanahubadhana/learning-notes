# Slice 3: the owner's nine answers of 9 Dec, as carried into the decision sheet

claims listed: 61
rows written: 61

Input: docs/questions/conflicts-2026-12-09/README.md:146-158 (paragraph at :146, table header :148, rows :150-158).
Sources opened: `git show refs/audit/claude/pocock-handoff-questions-s578bn:docs/questions/clash-answers-2026-12-09.md` (all 21 lines, cited below as CA:n); the option texts of clashes 1, 2, 9, 10, 11 from `docs/questions/clashes-2026-12-09.html` on the same ref (tags stripped, cited as HTML); research-b-method.md:30-64, 93-110, 129-137; research-a-skills-agents.md:107, 115-123, 133-143; README.md:110-140.

## Claims

1. P1 (:146) The answers below were given by the owner on 9 Dec.
2. P2 (:146) There are 15 V3-vs-Matt clash answers.
3. P3 (:146) They are on branch `claude/pocock-handoff-questions-s578bn`.
4. P4 (:146) The file is `docs/questions/clash-answers-2026-12-09.md`.
5. P5 (:146) These are not asked again.
6. P6 (:146) Where the research disagrees, the new reason is given once.
7. P7 (:146) The owner's answer stands unless the owner changes it.
8. D1a (:150) Clashes 3 and 15 exist and are about how many questions at once.
9. D1b (:150) Owner's answer: one at a time in chat.
10. D1c (:150) Research: "Same" as the owner's answer.
11. D1d (:150) Research: use the multiple-choice box with the pick first.
12. D1e (:150) Status: Answered.
13. D2a (:151) Clash 1 exists and is about tries before escalating.
14. D2b (:151) Owner's answer: C, ladder without Fable.
15. D2c (:151) Research: one ladder in one place.
16. D2d (:151) Research: a try needs new evidence.
17. D2e (:151) Status: Answered.
18. D2f (:151) The number (3/2/1) is still to be written in the one book.
19. D3a (:152) Clash 1 is about when Fable is used.
20. D3b (:152) Owner's answer: no Fable on the ladder.
21. D3c (:152) Research found Fable may bill to usage credits on some plans.
22. D3d (:152) That finding is a further reason for the owner's answer.
23. D3e (:152) Status: Answered.
24. D4a (:153) Clashes 9 and 10 exist and are about the test writer.
25. D4b (:153) Owner's answer: C.
26. D4c (:153) Research: "Same" as C.
27. D4d (:153) Research adds a hook so the builder cannot edit Opus's tests.
28. D4e (:153) Status: Answered.
29. D4f (:153) The hook is new and needs a yes.
30. D13a (:154) Clash 8 exists and is about where handoffs live.
31. D13b (:154) Owner's answer: one repo file, rewritten in place, pushed.
32. D13c (:154) Research: "Same".
33. D13d (:154) Status: Answered.
34. D14a (:155) Clashes 4, 5 and 14 exist and are about decisions.
35. D14b (:155) Owner's answer: big decisions recorded.
36. D14c (:155) Owner's answer: plus a history log.
37. D14d (:155) Owner's answer: a lessons wiki.
38. D14e (:155) The cell carries what the owner answered on clash 5.
39. D14f (:155) Research prefers one home (DECISIONS.md) to avoid drift.
40. D14g (:155) Status: Answered.
41. D14h (:155) Research disagrees on the wiki.
42. D14i (:155) The research's reason: two places that can disagree.
43. D17a (:156) Clash 11 exists and is about test runs.
44. D17b (:156) Owner's answer: full suite once at the end.
45. D17c (:156) Research: fast tests on each push.
46. D17d (:156) Research: full set at merge and nightly in GitHub Actions.
47. D17e (:156) Research: free for public repos, to confirm.
48. D17f (:156) Status: Answered.
49. D17g (:156) Research only adds CI as an option.
50. D22a (:157) Clash 13 exists and is about the push guard.
51. D22b (:157) Owner's answer: lock main now.
52. D22c (:157) Owner's answer: project hook plus a test at the phase end.
53. D22d (:157) Research: "Same".
54. D22e (:157) Research adds three more blocks (git restore ., git stash drop/clear).
55. D22f (:157) Status: Answered.
56. D22g (:157) The extra blocks need a yes.
57. D24a (:158) Clash 12 exists and is about words.
58. D24b (:158) Owner's answer: STE everywhere plus a beginner reply to the owner.
59. D24c (:158) Research: /unslop and /technical-writing only on request.
60. D24d (:158) Research: never reword the owner's words.
61. D24e (:158) Status: Partly answered.

## Table

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
|---|---|---|---|---|---|
| P1 | README.md:146 | Answers given by the owner on 9 Dec | OK | CA:1 "# Owner's answers to the 15 V3-vs-Matt clashes (9 Dec 2026)" | |
| P2 | README.md:146 | 15 V3-vs-Matt clash answers | OK | CA:1 "the 15 V3-vs-Matt clashes"; rows CA:7-21 numbered 1 to 15 | |
| P3 | README.md:146 | On branch claude/pocock-handoff-questions-s578bn | OK | `git branch -a`: "remotes/origin/claude/pocock-handoff-questions-s578bn" (same commit f4de2a1 as the audit ref) | |
| P4 | README.md:146 | File docs/questions/clash-answers-2026-12-09.md | OK | `git show <ref>:docs/questions/clash-answers-2026-12-09.md` opens it | |
| P5 | README.md:146 | These are not asked again | NOT CHECKABLE | a plan, not a fact | |
| P6 | README.md:146 | Where research disagrees, the new reason is given once | WRONG | Disagreements not stated in the table: research-b:31 "small, linked questions may go together, at most 4" (D1); research-b:40 ladder "→ Fable → owner" (D2); research-b:49 "Fable is used (a) as the last ladder step, automatically" (D3); research-b:94 several homes (D13); research-b:103 "docs/DECISIONS.md for every decision" (D14); research-b:130 "Delete \"20 of 20\"" (D17) | Only D14 (wiki) and D17 (partly) say so |
| P7 | README.md:146 | Owner's answer stands unless the owner changes it | NOT CHECKABLE | policy line | CA:3 adds: "These are rule changes: they apply only at a phase end, after the owner's OK" |
| D1a | README.md:150 | Clashes 3 and 15 are about questions at once | OK | CA:9 "\| 3 \| Questions in chat \| A: one at a time"; CA:21 "\| 15 \| Loop-me questions \| A: one at a time" | |
| D1b | README.md:150 | Owner: one at a time in chat | OK | CA:9 "A: one at a time"; HTML clash 3 V3 option: "In chat, ask one question at a time. In a page or a doc, ask several together." | |
| D1c | README.md:150 | Research: "Same" | WRONG | research-b:31 "In chat: one heavy question alone; small, linked questions may go together, at most 4 in one round" | Research loosens "one at a time" to up to 4 |
| D1d | README.md:150 | Research: multiple-choice box, pick first | OK | research-b:31 "Ask in Claude Code's multiple-choice question box (AskUserQuestion) ... with Claude's pick as the first option marked \"(recommended)\"" | |
| D1e | README.md:150 | Status: Answered | OK | CA:9, CA:21 both answered | Status hides the research's up-to-4 difference |
| D2a | README.md:151 | Clash 1 is about tries before escalating | OK | CA:7 "\| 1 \| Stuck helper \| C, without Fable"; HTML clash 1 "Who fixes a task when a helper gets stuck" | |
| D2b | README.md:151 | Owner: C, ladder without Fable | OK | CA:7 "C, without Fable \| \"No fable rest all ok\" \| The ladder ends at Opus high, then the owner." HTML option C: "keep V3's ladder, but each step runs in a fresh helper window (Opus helper, then Opus high, then Fable)" | C also means each step in a fresh window; the cell leaves that out |
| D2c | README.md:151 | Research: one ladder in one place | OK | research-b:40 "One ladder, written once in CLAUDE.md" | |
| D2d | README.md:151 | Research: a try needs new evidence | OK | research-b:40 "A try counts only if it is new: a fresh context ... and new evidence" | |
| D2e | README.md:151 | Status: Answered | OK | CA:7 | |
| D2f | README.md:151 | 3/2/1 still to be written in the one book | OK | research-b:40 "Sonnet 3 tries → Opus medium 2 → Opus high 1 → Fable → owner (the owner's 26 Nov answer)"; CLAUDE.md today: "Sonnet fails the same thing three times → Opus at medium → Opus at high effort → Fable" | 3/2/1 comes from 26 Nov, not 9 Dec; the research's ladder still ends at Fable, against CA:7 |
| D3a | README.md:152 | Clash 1 is about when Fable is used | OK | CA:7 "Stuck helper ... without Fable" | Only the ladder part of D3; planning with Fable is not in clash 1 |
| D3b | README.md:152 | Owner: no Fable on the ladder | OK | CA:7 "\"No fable rest all ok\"" | |
| D3c | README.md:152 | Research: Fable may bill to usage credits | OK | research-b:51 "Depending on your plan and seat tier, Fable usage can bill to usage credits" | |
| D3d | README.md:152 | That is a further reason for the owner's answer | WRONG | research-b:49 "Fable is used (a) as the last ladder step, automatically ... Opus may also ask Fable short questions, at most 3 a day" | Research keeps Fable on the ladder and gates it by money; it disagrees with the owner |
| D3e | README.md:152 | Status: Answered | WRONG | CA:7 covers the stuck-helper ladder only; research-b:49 D3 also covers planning windows and Opus's questions to Fable | Fairer: "Partly answered (ladder only)". Unsure: the owner's "No fable" may be meant wider |
| D4a | README.md:153 | Clashes 9 and 10 are about the test writer | OK | CA:15 "\| 9 \| Test order \| C"; CA:16 "\| 10 \| Test writer \| C"; HTML clash 10: "This is the other half of card 9" | Clash 9 is test order, linked |
| D4b | README.md:153 | Owner: C | OK | CA:15, CA:16 "C"; HTML clash 10 C: "Opus writes the final exam; the builder may add its own small tests, but never changes Opus's" | CA gives only the letter; meaning from HTML |
| D4c | README.md:153 | Research: "Same" | OK | research-b:58 "Opus (the test-writer) writes the scenario tests ... the builder (Sonnet) may add smaller unit tests ... but may not edit or delete Opus's tests" | |
| D4d | README.md:153 | Research adds a hook against builder edits | OK | research-b:58 "a PreToolUse hook (or deny rule) that blocks the builder from writing to the scenario-test folder" | |
| D4e | README.md:153 | Status: Answered | OK | CA:15-16 | |
| D4f | README.md:153 | The hook is new, needs a yes | OK | HTML clash 10 C con: "Needs a rule: the builder cannot edit Opus's tests" (a rule, no hook named) | "needs a yes" follows CLAUDE.md rule changes |
| D13a | README.md:154 | Clash 8 is about where handoffs live | OK | CA:14 "\| 8 \| Handoff place \|" | |
| D13b | README.md:154 | Owner: one repo file, rewritten in place, pushed | OK | CA:14 "C: one repo file, rewritten in place, pushed (changed from B after research)" | |
| D13c | README.md:154 | Research: "Same" | WRONG | research-b:94 "Builder to builder: `HANDOFF-<task>.md` on the branch plus git commits. Chat to chat: docs/STATE.md ... may also get a Claude Docs copy" | Same spirit (repo first), but several homes, not one file. Wording mostly |
| D13d | README.md:154 | Status: Answered | OK | CA:14 | |
| D14a | README.md:155 | Clashes 4, 5, 14 are about decisions | OK | CA:10 "What to log"; CA:11 "Old decisions"; CA:20 "Lessons place" | |
| D14b | README.md:155 | Owner: big decisions recorded | OK | CA:10 "B: only big decisions get a record" | |
| D14c | README.md:155 | Owner: plus a history log | OK | CA:10 "Plus a separate history/change log"; CA:11 "Plus a change-history log kept for the future, not read by bots" | |
| D14d | README.md:155 | Owner: a lessons wiki | OK | CA:20 "B: a lessons wiki" | |
| D14e | README.md:155 | Cell carries the clash 5 answer | WRONG | CA:11 "B: delete from the live files \| Plus a change-history log kept for the future, not read by bots" | The cell drops "delete old decisions from the live files" and "not read by bots". Changes what gets built (DECISIONS.md pruning) |
| D14f | README.md:155 | Research prefers one home, DECISIONS.md, against drift | OK | research-b:103 "One home: docs/DECISIONS.md for every decision ... No PENDING.md, no ADR folder, no separate wiki."; :107 "five homes is how decisions got lost and contradicted" | |
| D14g | README.md:155 | Status: Answered | OK | CA:10, 11, 20 | |
| D14h | README.md:155 | Research disagrees on the wiki | OK | research-b:103 "Skills that want an \"ADR\" or a \"wiki\" are told: ... STATE.md is your wiki" | Research also disagrees on "only big decisions" (it says "every decision"); not stated |
| D14i | README.md:155 | Reason: two places that can disagree | OK | research-b:104 "if two instructions contradict each other, Claude may pick one arbitrarily"; CA:20 case against "A second place that can disagree with DECISIONS.md and STATE.md." | |
| D17a | README.md:156 | Clash 11 is about test runs | OK | CA:17 "\| 11 \| Check timing \| B: full suite once at the end" | |
| D17b | README.md:156 | Owner: full suite once at the end | OK | CA:17 "B: full suite once at the end" | HTML: Claude's pick was C (task tests on save, full set before each merge) |
| D17c | README.md:156 | Research: fast tests on each push | OK | research-b:130 "Every pull request and push runs the checks and the fast test set" | |
| D17d | README.md:156 | Research: full set at merge and nightly, GitHub Actions | OK | research-b:130 "the full set runs on every merge to main and every night"; :131 "in GitHub Actions" | |
| D17e | README.md:156 | Free for public repos, to confirm | OK | research-b:132 "Secondary, not fetched ... free for public repositories ... the owner confirms once" | |
| D17f | README.md:156 | Status: Answered | OK | CA:17 | |
| D17g | README.md:156 | Research only adds CI as an option | WRONG | research-b:130 "Best solution: Every pull request and push runs the checks ... Delete \"20 of 20\" from CLAUDE.md" | Research's best answer replaces "once at the end" and drops 20 of 20, which CA:17 relies on ("Fits CLAUDE.md (20 of 20 before a merge)"). Could change what gets built |
| D22a | README.md:157 | Clash 13 is about the push guard | OK | CA:19 "\| 13 \| Push guard \|" | |
| D22b | README.md:157 | Owner: lock main now | OK | CA:19 "C: lock main on GitHub (no force-push, no delete) now" | Since widened by R2 rule 5 (see GAPS) |
| D22c | README.md:157 | Owner: project hook plus a test at the phase end | OK | CA:19 "a project hook (refuse force-push, push to main, reset --hard, clean -f, restore ., branch -D) plus a test at the phase end" | |
| D22d | README.md:157 | Research: "Same" | WRONG | research-a:116 "Turn both skills off ... Add the useful extra blocks as deny rules in `.claude/settings.json`, which is simpler and harder to bypass than a bash+jq hook"; :118 "the push guard hook stays the real protection" | Research does not mention the GitHub lock; it prefers deny rules to a new hook. Partly same |
| D22e | README.md:157 | Research adds three blocks: restore ., stash drop/clear | WRONG | research-a:116 six deny rules: "`git branch -D *`, `git checkout -- .`, `git checkout .`, `git restore .`, `git stash drop*`, `git stash clear*`" | "restore ." and "branch -D" are already in CA:19; the new ones are four: checkout -- ., checkout ., stash drop, stash clear |
| D22f | README.md:157 | Status: Answered | OK | CA:19 | |
| D22g | README.md:157 | The extra blocks need a yes | NOT CHECKABLE | research-a:117 lists the change, no "yes" line | Consistent with README:115 (R2 rule 3) "later, on the owner's yes, widen the deny rules" |
| D24a | README.md:158 | Clash 12 is about words | OK | CA:18 "\| 12 \| Words to you \| B: STE everywhere" | |
| D24b | README.md:158 | Owner: STE everywhere plus beginner reply | OK | CA:18 "B: STE everywhere \| Plus a beginner-friendly reply to the owner" | |
| D24c | README.md:158 | Research: /unslop, /technical-writing only on request | OK | research-a:134 "`unslop` and `technical-writing` become user-only (R3)"; :135 "one writing-clean-up tool: /unslop, on request" | |
| D24d | README.md:158 | Research: never reword the owner's words | OK | research-a:134 "never rewrite the owner's words" | |
| D24e | README.md:158 | Status: Partly answered | OK | CA:18 is about how Claude writes to the owner; research-a:133 D24 is about skills rewording the owner's words | Fair |

## PROBLEMS

- P6 (all nine rows): the promise "where the research disagrees, the new reason is given once" is not kept for D1, D2, D3, D13, D14 (every decision), D17. Changes an answer (the owner never sees the disagreement).
- D1c (D1): "Same" is wrong; research allows up to 4 linked questions per round. Changes what gets built (the ask rule).
- D3d (D3, D2): research does not back "no Fable"; it keeps Fable as the last automatic ladder step plus 3 questions a day. Changes an answer.
- D3e (D3): "Answered" overstates; clash 1 covers only the ladder, not planning or Opus's questions to Fable. Changes an answer (D3 half open).
- D13c (D13): "Same" is a stretch; research names per-task handoff files plus STATE.md, not one file. Wording only.
- D14e (D14): the cell drops clash 5's main answer, "delete old decisions from the live files", and "not read by bots". Changes what gets built.
- D17g (D17): research replaces "once at the end" and deletes 20 of 20; "adds CI as an option" understates it. Changes what gets built.
- D22d (D22): research uses deny rules, not a new hook, and is silent on the GitHub lock. Wording mostly.
- D22e (D22): the extra blocks are four (checkout -- ., checkout ., stash drop, stash clear), not three; "restore ." is already in the owner's answer. Changes what gets built (the deny list).

## GAPS

Clash answers the table does not carry into any D-row:
1. Clash 2. CA:8 "Grill timing \| B: grill before the spec" (HTML: Claude's pick was A). Later answers cover and repeat it: README:129 (D20, /to-spec half) "the last interview round ends with a read-back ... /to-spec then writes the spec", README:121 (D6) "his grill-me / grilling skills ask question after question". No contradiction.
2. Clash 6. CA:12 "Sketch polish \| B: rough sketches in Claude \| Anything that goes into the app (notes, maps and so on) is polished". Not covered: README:135 (D12) "a look try-out shows several versions on the real app screen with a switch bar" and README:136 (D15) "Artifacts only for things the owner looks at and answers (mock-ups ...)" say nothing on rough vs polished.
3. Clash 7. CA:13 "Old looks \| B: losing sketches are thrown away \| Plus a change-history log, not read by bots". Partly repeated: README:135 (D12) "on a throwaway branch kept out of main ... only the winning idea goes into the real code". The history log for losing sketches is not mentioned anywhere later.
4. Clash 5 is cited for D14 but its main answer is not carried (see D14e): CA:11 "B: delete from the live files". No later answer in README:110-140 covers it.

9 Dec answers that a later answer changes or strains without saying so:
5. D22 (clash 13) vs R2 rule 5. CA:19 "lock main on GitHub (no force-push, no delete) now; a project hook (refuse ... push to main ...) ... at the phase end" vs README:117 "add \"require a pull request\" to Lock main, 0 approvals, no bypass ... Done by the owner". The push-to-main block moved from a phase-end hook to the GitHub lock now; R2 rule 5 does not name D22 or clash 13, and the table at :157 still shows the 9 Dec form.
6. D17 (clash 11) vs D11 and Tickets. CA:17 "B: full suite once at the end" vs README:128 "our check and review on every ticket (not once at the end)" and README:133 "three proof boxes (unit, live ..., speed)" per ticket. Unsure whether "check" means the full suite; if it does, D11 reverses clash 11 without saying so.
7. D4 (clash 9, 10) vs D11 and D20 /triage. HTML clash 10 C "the builder may add its own small tests, but never changes Opus's"; README:128 (D11) adopts Matt's /implement-spec, whose builder "calls the Skill tool with tdd to build the ticket, so it writes its own tests" (HTML clash 10, Matt side), and does not restate that Opus writes the scenario tests first; README:130 (D20 B) "Matt's flow still writes a test for the fix, by the builder". Not a direct contradiction; the test-writer's role in the ticket flow is unstated.
8. D17 inside the sources: CA:17 case against "Fits CLAUDE.md (20 of 20 before a merge)" vs research-b:130 "Delete \"20 of 20\" from CLAUDE.md (the owner dropped it on 26 Nov)". The table does not mention this.

## NOT DONE

- The owner's chat around the 9 Dec page is not recorded; whether "No fable" was meant for planning too (D3e) could not be settled.
- Nothing else left undone.
