# Slice 5: re-check of REPORT.md "2d. MISSED" (39 clashes no finding covers, plus the sweep paragraph)

claims listed: 44
rows written: 44

Input: docs/questions/conflicts-2026-12-09/audit/REPORT.md lines 111 to 155. Ref used for skills, agents, V3, combined workflow and LOCAL-CHANGES: `refs/audit/claude/handoff-split-s05-s12-fquvve` (written "ref"). Owner's answers: README.md lines 110 to 158 (read once). The 9 Dec answers: `refs/audit/claude/pocock-handoff-questions-s578bn:docs/questions/clash-answers-2026-12-09.md` (written "9Dec").

Working copy against ref: CLAUDE.md, docs/HOW-WE-BUILD.md, docs/METHOD-v2.md, rules/sessions.md, rules/planning.md, rules/building.md, .claude/agents/reviewer.md, builder.md, phase-manager.md are the same. **docs/STATE.md differs**: the working copy has one more line at the top, so ref :19/:29 are working :20/:30. docs/HOW-WE-BUILD.md has 103 lines; every HOW cite in this section was at the right line (the "181 too high" problem does not touch this section).

## Claims

1. M01: making mp-code-review user-only breaks /implement (implement:17; implement-spec:38).
2. M02: CLAUDE.md:48 "five for Opus" against CLAUDE.md:24; the D2 change list misses it.
3. M03: the 26 Nov ladder ends "→ Fable → owner" (rule-changes:74; research-b:42); 9 Dec drops Fable.
4. M04: V3 04:39 makes Fable automatic; 04:31 and 04:41 "only when I say so"; METHOD:59 a third version.
5. M05: V3 04:29 "Sonnet" reviewers; 04:28 and :33 the Opus manager.
6. M06: upstream thermos:40 has an effort mechanism; our local line removed it.
7. M07: CLAUDE.md:3, CLAUDE.md:44 and building.md:9 "ask the owner" lists disagree.
8. M08: planning.md:4 "Artifact first" and HOW:32 "an artifact or a picture" against CLAUDE.md:63.
9. M09: experience-first:15 throwaway HTML against CLAUDE.md:63; /prototype "steals bits" against V3 Frankencomp.
10. M10: ipad-webkit nightly (CLAUDE.md:26) against per task (HOW:60, builder.md:19); HOW:62 full set every push to main.
11. M11: the 9 Dec D17 case against relies on "20 of 20", dropped on 26 Nov.
12. M12: builder.md:19 20-minute limit against the pending 26 Nov "60 minutes at most".
13. M13: STATE.md:19 "NOT in force" against STATE.md:29 "in force: Opus writes tests".
14. M14: V3/07:14 makes V3 "the one source" for design.
15. M15: V3/12:70 a later rule beats an approved mock-up, against CLAUDE.md:39.
16. M16: reviewer.md:20 still checks "including sepia".
17. M17: ask-matt:40 ~150K window against our 100K plan and 120K compaction.
18. M18: V3 04:71 keeps a Notion copy of decisions, against METHOD:35 (M-N6).
19. M19: chief-of-staff starts subagents with no model named, against CLAUDE.md:21.
20. M20: tdd:38 sends refactoring to a second review; tdd can load by itself.
21. M21: the constitution's rule-file list lacks planning, sessions and phase-end.
22. M22: local line "never main" against HOW:52-53, which merges into main.
23. M23: ketchup:14 also needs gh pr, refused here.
24. M24: create-verification-skill:32 may add scaffolding files, against "No extras".
25. M25: model-the-domain:13 also argues against one-implementation seams.
26. M26: thermo agent reads every changed file in full (M-N7); forbids nested subagents but skill fans out swarm.
27. M27: prove-it-works:17 "commit proof only when needed" against "small commits after each step".
28. M28: S25:20 links anchor b16-0011, but the words are b16-0012.
29. M29: /why:16 links a missing poteto-mode file.
30. M30: sessions.md:7 does not say who writes STATE.md; METHOD:124 says Opus.
31. M31: technical-writing:69 says "tabs", but the repo formatter decides.
32. M32: "Six got a local line" (S45:74), but LOCAL-CHANGES lists eight.
33. M33: V3 review report "15 lines" (01:213) against "under 25" (04:47).
34. M34: METHOD:60 "two lanes at most", but phase-manager.md has no cap.
35. M35: "owner only types continue" (CLAUDE.md:50) against "restart" (HOW:101).
36. M36: HOW:55 "Never delete folders" against :91 "delete the empty folder".
37. M37: README:119 says the rule 7 quote was found; README:172 says it could not be read.
38. M38: writing-fragments:75 "re-read before every write" against CLAUDE.md:49 "no re-reading".
39. M39: LOCAL-CHANGES.md:35 blames our port for upstream's trimming.
40. SW1: the sweep: four skills no finding names: grill-me, make-operations-idempotent, sequence-verifiable-units, writing-fragments.
41. SW2: only writing-fragments of the four has a clash (#38).
42. SW3: D counted 16 V3 files and found 8 no finding names (06 to 12, 15).
43. SW4: two of those 8 hold #14 and #15.
44. SW5: S counted V3 as one row, so could not see this.

## Table

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
|---|---|---|---|---|---|
| M01 | REPORT:113 | User-only mp-code-review breaks /implement and /implement-spec, which call it by Skill tool | OK | ref implement/SKILL.md:17 "Then call the Skill tool with "mp-code-review" to review the work."; ref implement-spec/SKILL.md:38 "call the Skill tool with `mp-code-review` on the integration branch". README:121 (R3) "work skills (review, ...) run only when the owner or the workflow calls them by name"; README:122 (D8) "the rest user-only". | Partly settled: D11 (README:124) makes one merged build skill with "our check and review on every ticket", which replaces implement-spec's call. /implement:17 (one-ticket flow) is not named: still open. |
| M02 | REPORT:114 | CLAUDE.md:48 "five for Opus" clashes with :24; D2 change list misses it | OK | CLAUDE.md:48 "the same thing three times for Sonnet, five for Opus"; CLAUDE.md:24 "Sonnet fails the same thing three times → Opus at medium → Opus at **high** effort → Fable"; research-b:41 "Concretely what changes: ... V3's "2" and HOW-WE-BUILD's "5 for Opus" are removed" (CLAUDE.md:48 not named). | Settled by D2 (README:40 C "One number in CLAUDE.md, which every other file points to"; README:151 "Answered; the number (3/2/1) still to be written"). Edit still to do. |
| M03 | REPORT:115 | 26 Nov ladder ends Fable → owner (rule-changes:74; research-b:42); 9 Dec drops Fable | LINE MOVED | docs/plans/rule-changes-2026-11-26.md:74 "Sonnet 3 tries → Opus at medium effort 2 → Opus at high effort 1 → Fable → the owner"; research-b:40 (not :42) "Sonnet 3 tries → Opus medium 2 → Opus high 1 → Fable → owner"; 9Dec row 1 "C, without Fable" / "The ladder ends at Opus high, then the owner." | research-b:42 is the "Anthropic says" line. Clash real. Settled by D2/D3 (9 Dec clash 1; README:151-152 "No Fable on the ladder"). |
| M04 | REPORT:116 | V3 self-contradicts on Fable (04:39 vs 04:31, 04:41); METHOD:59 third version | OK | ref V3/04:39 "the advisor (Opus, high effort) → Fable."; V3/04:31 "**Fable:** only when you ask for it, because it is expensive."; V3/04:41 "**Added 8 Dec:** Fable only when I say so."; METHOD:59 "Fable plans a phase ...; otherwise it is reached only by the ladder." | Settled by D3 (README:152 "No Fable on the ladder"; 9Dec row 1). METHOD:59 still to be edited. |
| M05 | REPORT:117 | V3 04:29 says Sonnet reviews; 04:28 and :33 say the Opus manager | OK | ref V3/04:29 "**Builders and code reviewers** (currently Sonnet)"; V3/04:28 "**Manager** (currently Opus, medium effort): manages the work and reviews each task"; V3/04:33 "the manager reviews each task once." | Settled by D8 (README:122 "Per part only our reviewer agent gates"; reviewer.md:4 "model: opus"). |
| M06 | REPORT:118 | Upstream thermos:40 has an effort mechanism; our local line removed it | OK | upstream thermos SKILL.md:40 "A role value in the override sheet may name a reasoning effort after its model, as in `opus @xhigh`."; ref thermos:26 "Set `model: "opus"` on both and no effort field"; ref thermos:34 "The pstack model sheet and effort levels are not used here." | "Working" not tested here. Still open: D23 has no answer (README:134 lists D23 as open; sheet README:82). |
| M07 | REPORT:119 | Three ask-the-owner lists disagree: CLAUDE.md:3, :44, building.md:9 | OK | CLAUDE.md:3 "for money, data loss, secrets or a rule change, stop and ask"; CLAUDE.md:44 "ask the owner only for money, logins and Supabase, switching a part ON ..., possible data loss, a test on a real device, or a real product decision"; rules/building.md:9 "anything on the "said no to" list; a rule conflict; a blocker; or Sonnet stuck". | Partly settled by D19 (README:132: five items; "CLAUDE.md "Do it yourself" and V3's four-item list become this one list"). CLAUDE.md:3 (rule change) and building.md:9 (said-no list, rule conflict, blocker, Sonnet stuck) are not named: open for those. |
| M08 | REPORT:120 | planning.md:4 and HOW:32 allow artifacts, against CLAUDE.md:63 | OK | rules/planning.md:4 "a clickable mock-up (e.g. a Claude artifact)"; HOW:32 "a small mock-up (an artifact or a picture) first"; CLAUDE.md:63 "No Claude artifacts for the owner's reading". | Settled by D15 (README:130 "Artifacts only for things the owner looks at and answers (mock-ups, ...)"). CLAUDE.md:63 edit at phase end. |
| M09 | REPORT:121 | experience-first throwaway HTML vs CLAUDE.md:63; /prototype "steals bits" vs Frankencomp | OK | ref principle-experience-first:15 "design decisions are cheaper in throwaway HTML than production code"; CLAUDE.md:63 as M08; ref prototype/UI.md:3 "picks one (or steals bits from each)"; ref V3/13:162 "people mix pieces into a "Frankencomp" and feel falsely finished". | "steals bits" is in UI.md:3, not SKILL.md. HTML half settled by D15 ("Matt's HTML try-outs"). Frankencomp half still open: D12 (README:129) takes /prototype "as it is" and says "picks", but does not address V3's warning. |
| M10 | REPORT:122 | ipad-webkit nightly (CLAUDE.md:26) vs per task (HOW:60, builder:19); HOW:62 full set per push | OK | CLAUDE.md:26 "ipad-webkit nightly and before each release"; HOW:60 "the task's own e2e files on chromium and ipad-webkit"; builder.md:19 "your spec files on chromium and ipad-webkit"; HOW:62 "The full set (33 to 43 minutes) runs on every push to `main`, every night". | Still open. D17's 9 Dec answer (9Dec row 11 "full suite once at the end") does not decide per-task ipad-webkit runs, and itself differs from HOW:62. |
| M11 | REPORT:123 | 9 Dec D17 case against relies on "20 of 20", dropped 26 Nov | OK | 9Dec row 11 case against "Fits CLAUDE.md (20 of 20 before a merge)"; rule-changes:13 "**1.5 and 2.3 (20 of 20 before a merge no longer holds): ok.**" | The drop was approved, not applied: CLAUDE.md:26 still says it. The sheet already noted it (README:70 D17 title). Still open: no new D17 answer. |
| M12 | REPORT:124 | builder.md:19 20-minute limit vs pending 26 Nov "60 minutes at most" | OK | builder.md:19 "always add `--global-timeout=1200000`"; rule-changes:118 "the fixed 20-minute run limit becomes the measured length plus a margin, 60 minutes at most". | Still open. |
| M13 | REPORT:125 | STATE.md:19 "NOT in force" vs STATE.md:29 "in force: Opus writes tests" | LINE MOVED | working STATE.md:20 "Step 2b (rule files), part done, NOT in force."; working :30 "Rules in force from 26 Nov (owner): tests are written by Opus". Ref has them at :19 and :29. | Lines right on the ref, one off in the working copy. Test writer settled by D4 (README:44 C, README:153). Which 26 Nov rules are in force: still open (R1 says each point is settled one by one). |
| M14 | REPORT:126 | V3/07:14 makes V3 "the one source" for design | OK | ref V3/07:14 "**Design lives here, in full.** ... This doc is the one source for how my apps look and behave"; CLAUDE.md:58 "Design: docs/design/quality-standard.md, docs/design/owner-ui-patterns.md, docs/design/owner-decisions.md". | Partly settled by D16 (README:131: new screens follow V3, old screens keep the old rules until the move). "The one source" wording still open (R1 one book). |
| M15 | REPORT:127 | V3/12:70: a later rule beats an approved mock-up, against CLAUDE.md:39 | OK | ref V3/12:70 "Where a later rule in Parts 1 to 3 differs ..., that later rule wins most of the time; the old approvals stay as a record."; CLAUDE.md:39 "verified by the reviewer: the approved picture ... No new UI where an approved one exists." | Still open. R2 rule 6 (README:118) forbids changing an approved picture without asking; it does not decide whether a later written rule overrides one. |
| M16 | REPORT:128 | reviewer.md:20 still checks "including sepia" | OK | reviewer.md:20 "the full Definition of Done in rules/quality.md section 3, including sepia, PC"; rules/architecture.md:36 "new screens follow V3's Sketchbook design (... no Sepia ...)". | Partly settled by D16 (old rules stay until the migration; full rewrite of rules/ at phase end). reviewer.md:20 does not split new and old screens: open until that rewrite. |
| M17 | REPORT:129 | ask-matt:40 ~150K window vs our 100K plan and 120K compaction | OK | ref ask-matt:40 "the window (~150k tokens on state-of-the-art models)"; CLAUDE.md:29 "one fresh builder window planned under 100K tokens, safety compaction at 120K". | Still open. D18 (README:131) is about asking before large jobs, not window size. |
| M18 | REPORT:130 | V3 04:71 keeps a Notion copy of decisions, against METHOD:35 (M-N6) | OK | ref V3/04:71 "decisions go straight into their real home: the workflow doc (Claude Docs) and its Notion copy"; METHOD:35 "The repo is the only source. ... No copy is kept by hand."; METHOD:52 "**M-N6** A second copy of a list kept by hand". | Still open. D14's 9 Dec answer (README:155) names records, a history log and a wiki, not the Notion copy. |
| M19 | REPORT:131 | chief-of-staff starts subagents with no model named, vs CLAUDE.md:21 | OK | ref chief-of-staff:11 "Hand each task's work to a background subagent started with a fresh context window." (no model word in the file but front matter "disable-model-invocation"); CLAUDE.md:21 "Builders: Sonnet at medium effort (`builder`)". | Still open. The decision named (D21) is about lesson changes (README:133), not models. |
| M20 | REPORT:132 | tdd:38 sends refactoring to a second review; tdd can load itself | OK | ref tdd:38 "**Refactoring is not part of the loop.** It belongs to the review stage (see the `mp-code-review` skill)"; ref tdd front matter :1-4 has no `disable-model-invocation`. | Still open. D8 makes mp-code-review user-only, but no answer says what tdd's pointer becomes. |
| M21 | REPORT:133 | Constitution's rule-file list lacks planning, sessions and phase-end | OK | ref .specify/memory/constitution.md:6 "`quality.md` ..., `global.md`, `security.md`, `architecture.md`, `testing.md`, `building.md`, `scalability.md`."; `ls rules/` also has phase-end.md, planning.md, sessions.md. | Still open. D6 (README:121) keeps specify and clarify, says nothing about the constitution. |
| M22 | REPORT:134 | Local line "never main" vs HOW:52-53 merging into main | OK | ref create-verification-skill:6 "A PR or push goes to our own branch, never main."; ref maintain-verification-skill:6 "the one PR goes to our own branch, never main"; HOW:53 "small task branches merge into `main`". | Still open. R2 rule 5 (README:117) makes main PR-only; it does not say whether these skills' PRs may target main. |
| M23 | REPORT:135 | ketchup:14 also needs gh pr, which is refused here | OK | ref ketchup:14 "Check the current state of each PR, CI run, or agent this chat touched."; ref LOCAL-CHANGES:36 "`ketchup` ... read pull requests with `gh pr` or `glab`; here only `gh api` (REST) works." | ketchup:14 does not name `gh pr`; LOCAL-CHANGES does. Still open (Part 3, no answer). |
| M24 | REPORT:136 | create-verification-skill:32 may add scaffolding files, against "No extras" | OK | ref create-verification-skill:32 "the generated skill may create it, clearly marked as verification scaffolding, and remove it in cleanup."; CLAUDE.md:62 "No extras". | Weak: the scaffolding is removed in cleanup. Still open (Part 3). |
| M25 | REPORT:137 | model-the-domain:13 also argues against one-implementation seams | OK | ref principle-model-the-domain:13 "distrust an abstraction that adds indirection without removing branches or invalid states." | By plain meaning only; no word "seam" or "one implementation". Still open: D9 (README:123) gives pointer lines to four skills; model-the-domain is not one of them. |
| M26 | REPORT:138 | Thermo agent reads changed files in full (M-N7); forbids nesting, skill fans out swarm | WRONG | ref thermo-nuclear-review-subagent:9 "The parent agent already collected git output and changed-file contents"; :29 "Typical flow: run `git diff` ... and read the full contents of the changed files" (the caller's flow); :25 "Do **not** spawn nested subagents unless the user or parent explicitly asks."; ref thermo-nuclear-code-quality-review:176 "When the review fans out parallel reviewers via the **swarm** skill" (conditional, in the parent's skill). | The agent does not read the files; the caller does. The swarm line is conditional and runs in the parent, and the agent allows nesting when the parent asks. No clash as described. |
| M27 | REPORT:139 | prove-it-works:17 "commit proof only when needed" vs "small commits after each step" | WRONG | ref principle-prove-it-works:17 "Keep its output where the human can see it, and commit it only when the trail must be auditable later." (it = a check script); CLAUDE.md:50 "small commits pushed after each step". | Both quotes exist, but one is about committing a check script, the other about committing work steps. Not sure it is no clash at all; not a clash as described. |
| M28 | REPORT:140 | S25:20 links anchor b16-0011, but the words are b16-0012 | OK | ref combined-workflow/S25-wait-what.md:20 "**Clash:** [16-0011](S26-writing-for-agents.md#b16-0011) V3 says replies to me are beginner-friendly"; ref S26:1440-1446 b16-0011 = "**Writing for Claude** ... ASD-STE100", b16-0012 = "**Replies to me** are beginner-friendly." | 0011 carries the STE half; the "replies to me" words are 0012. Still open (link fix; no answer covers it). |
| M29 | REPORT:141 | /why:16 links a missing poteto-mode file | OK | ref why:16 "read the [platform mapping](../poteto-mode/references/opencode-tools.md)"; no poteto-mode folder under ref .claude/skills/. | Already a watch-out: ref LOCAL-CHANGES:34 "the links are dead here and harmless." Still open (Part 3). |
| M30 | REPORT:142 | sessions.md:7 doesn't say who writes STATE.md; METHOD:124 says Opus | OK | rules/sessions.md:7 "After every sub-step: update docs/STATE.md (the one live state file) and commit." (no subject); METHOD:124 "Opus ...: keeps STATE.md, DECISIONS.md". | A gap, not a contradiction. Still open (Part 3). |
| M31 | REPORT:143 | technical-writing:69 says tabs, but the repo formatter decides | OK | ref technical-writing:69 "Indent code snippets with tabs."; .prettierrc.json has no useTabs (Prettier default: spaces). | Not sure Prettier reformats every Markdown code block. Still open; D24 (README:158) is about rewording, not tabs. |
| M32 | REPORT:144 | "Six got a local line" (S45:74), but LOCAL-CHANGES lists eight | OK | ref S45:74 "six got a local line that defers to CLAUDE.md"; ref LOCAL-CHANGES:30 lists 8: test-behavior, correct, never-block, experience-first, subtract, redesign, create-verification-skill, maintain-verification-skill. | Still open (Part 3, wording). |
| M33 | REPORT:145 | V3 review report "15 lines" (01:213) vs "under 25" (04:47) | OK | ref V3/01:213 "a fresh helper chat that sends back a short report (15 lines at most)"; ref V3/04:47 "Helper reports are 15 lines at most, summaries under 20, reviews under 25." | Still open (Part 3). |
| M34 | REPORT:146 | METHOD:60 "two lanes at most", but phase-manager.md has no cap | OK | METHOD:60 "Two lanes at most on this PC"; phase-manager.md:17 "For every planned task that is free and touches files nobody else is in, start a `builder`" (only caps: waiting merges, "Only 1 builder runs ipad-webkit tests at a time"). | Settled by D11 (README:124: "starts at three and goes up by one ..."; changes METHOD-v2 line 60 at a phase end). |
| M35 | REPORT:147 | "Owner only types continue" (CLAUDE.md:50) vs "restart" (HOW:101) | OK | CLAUDE.md:50 "the owner only types "continue""; HOW:101 "the owner says "restart" and switches the main chat to Opus". | Still open (Part 3). |
| M36 | REPORT:148 | HOW:55 "Never delete folders" vs :91 "delete the empty folder" | OK | HOW:55 "Never delete folders."; HOW:91 "delete the link by itself (not recursively), then the empty folder." | :91 is a narrow exception after `git worktree remove`. Still open. The decision named, R2 rule 1, is about tests (README:111). |
| M37 | REPORT:149 | README:119 says rule 7 quote found; README:172 says unreadable | LINE MOVED | README:119 "Fact check (10 Dec, page read): the Anthropic line "don't bypass safety checks (e.g. --no-verify)" is on the prompting best-practices page"; README:184 (not :172) "could not be read word for word; treat it as likely, not proven." | README grew since; :172 is now the D12 table row. Still open (the :184 line is stale; no answer edits it). |
| M38 | REPORT:150 | writing-fragments:75 re-read before every write vs CLAUDE.md:49 no re-reading | OK | ref writing-fragments:75 "Before every write: re-read the file from disk."; CLAUDE.md:49 "no re-reading". | Low. Still open (Part 3). |
| M39 | REPORT:151 | LOCAL-CHANGES.md:35 blames our port for upstream's trimming | OK | ref LOCAL-CHANGES:35 "the port keeps the rule in the one-line description and trims the body (encode-lessons-in-structure, exhaust-the-design-space, guard-the-context-window, laziness-protocol)"; upstream encode-lessons, exhaust-the-design-space, guard-the-context-window SKILL.md are byte-identical to ours (diff -q, 10 Dec); laziness-protocol 10 lines both. | Still open. D21 (README:133) fixes only the reflect line of LOCAL-CHANGES. |
| SW1 | REPORT:153 | Four skills no finding names: grill-me, idempotent, sequence-verifiable-units, writing-fragments | OK | grep of 1- to 7-*.md: grill-me only in 4-matt-a:435 and 6-skill-vs-skill:437 "Checked:" lists and 6:9 table; make-operations-idempotent only 2:215 "Checked:"; sequence-verifiable-units only 3:226 "Checked:" and 6:13 table; writing-fragments only 5:429 "Checked:". | Named only in coverage lists and a table, never in a finding. |
| SW2 | REPORT:153 | Only writing-fragments of the four has a clash | NOT CHECKABLE | — | A judgment over four whole skills; I read only writing-fragments:75. |
| SW3 | REPORT:153 | D found 8 of 16 V3 files no finding names (06-12, 15) | OK | grep by V3 file name in 1- to 7-*.md: 13 named (2:..."13-design-6-how-we-work-on-design.md", 7:"V3/13"), 14 named (2:"14-design-7-history-and-sources.md"), 06 to 12 and 15 not named. | Only by file name. Combined-workflow block ids from 08, 09 and 15 do appear in status lines (4-matt-a:176 "08-0149 / 15-1375"; 4-matt-a:236 "09-0018"). |
| SW4 | REPORT:153 | Two of them hold #14 and #15 | OK | M14 = V3/07:14, M15 = V3/12:70 (both read above). | |
| SW5 | REPORT:153 | S counted V3 as one row | OK | audit/run-S/slice-9.md:116 "\| V3 \| 59: F1-08, F1-21, ..." (one row). | Read run-S only for this claim, which is about run-S. |

Verdict count: OK 38, WRONG 2, LINE MOVED 3, NOT CHECKABLE 1 (total 44).

## PROBLEMS

Rows that are not OK:
- M26 WRONG: the thermo agent does not read files itself, and the swarm line runs in the parent. D8, Part 3. Changes an answer: drop it from the MISSED list.
- M27 WRONG: prove-it-works is about committing a check script, not work commits. Part 3. Wording only: drop or rephrase.
- M03 LINE MOVED: research-b:40, not :42. D2, D3. Wording only.
- M13 LINE MOVED: STATE.md is :20 and :30 in the working copy (ref :19 and :29). R1, D4. Wording only.
- M37 LINE MOVED: README:184, not :172. R2 rule 7. Wording only.

Still-open clashes, worst first:
1. M01: /implement:17 calls mp-code-review, which R3/D8 make user-only. R3, D8, D11. Changes what gets built: the one-ticket flow loses its review step or breaks.
2. M10 + M11 + M12: test runs. ipad-webkit per task vs nightly, full set per push vs "once at the end", the dropped-but-unapplied "20 of 20", and 20 vs 60 minutes. D17, R1. Changes what gets built (CI and builder steps).
3. M06: our thermos sets no effort, so "Opus at medium" is not real. D23 (unanswered). Changes what gets built.
4. M07: CLAUDE.md:3 (rule change) and building.md:9 (said-no list, rule conflict, blocker, Sonnet stuck) are outside D19's five items. D19. Changes an answer: are these still "ask" items?
5. M13: which 26 Nov rules are in force. R1. Changes an answer.
6. M20: tdd points refactoring at mp-code-review, now user-only. D8, R3. Changes what gets built.
7. M22: "never main" local lines vs PR-only main. R2 rule 5. Changes what gets built (where verification PRs go).
8. M25: model-the-domain is missing from D9's pointer list. D9. Changes what gets built (one more pointer line).
9. M15 + M14: a later written rule beats an approved mock-up; V3 "the one source" for design. R2 rule 6, R1, D16. Changes an answer.
10. M09 (Frankencomp half): /prototype "steals bits" vs V3's warning. D12. Changes an answer.
11. M17: ~150K window vs 100K/120K. D18. Changes an answer.
12. M18: Notion copy of decisions vs one source. D14. Changes an answer.
13. M19: chief-of-staff subagent model not named. D21 label is wrong; really the model settings (CLAUDE.md:21). Changes what gets built.
14. M21: the constitution's rule-file list. D6. Wording only, unless specify reads it.
15. M16: reviewer.md:20 sepia for new screens. D16. Wording only until the rewrite.
16. Wording only, Part 3: M23, M24, M28, M29, M30, M31, M32, M33, M35, M36, M37, M38, M39.

Settled by a recorded answer (edit still pending): M02 (D2), M03 and M04 (D3), M05 (D8), M08 (D15), M34 (D11). Partly: M01 (D11), M07 (D19), M09 (D15), M13 (D4), M14 and M16 (D16).

## GAPS

- rules/sessions.md:9 "then Opus high, then Fable (owner, 21 Nov 2026 ...)" is one more ladder copy with Fable that M02/M03/M04 do not list (D2, D3).
- rules/sessions.md:7 "The full test set runs nightly in CI and before each release." is one more D17 place that M10 does not list.
- research-b:40's "best solution" keeps "→ Fable → owner", against the 9 Dec answer (9Dec row 1 "C, without Fable"), while README:151 lists D2 as answered without Fable.
- M11's point is already in the decision sheet: README:70 "D17 ... "20 of 20" still in CLAUDE.md though you dropped it on 26 Nov." So it is not fully "missed".
- docs/STATE.md in the working copy differs from the ref by one line (all STATE cites drift by one).
- M19 and M36 name decisions that do not match their subject: D21 (README:78) is about /chief-of-staff rule changes; R2 rule 1 (README:111) is about tests.
- V3's Frankencomp words are at V3/13:162 and repeated at V3/15:2387; item 9 gives no line.
- phase-manager.md:16 and :18 already carry "three times" and "Three FAILs", which fits D2, but phase-manager.md:8 says "Fable (the main chat) planned the phase".

## NOT DONE

- SW2: I did not read grill-me, make-operations-idempotent and sequence-verifiable-units in full, so "only writing-fragments has a clash" is not checked.
- M06: I could not test whether upstream's effort line actually works in Claude Code ("working" is the input's word).
- M31: I did not run Prettier on a Markdown file with tab-indented code to prove it rewrites it.
