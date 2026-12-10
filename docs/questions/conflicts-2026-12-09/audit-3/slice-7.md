# Slice 7: the handoff word by word (Part 1) and answer against answer (Part 2)

Part 1: claims listed: 101 / rows written: 101
Part 2: conflicts found: 17 / rows written: 17
Total: claims listed: 118 / rows written: 118

Input Part 1: `git show 96fd9df:docs/questions/HANDOFF-conflicts-audit.md` (33 lines; cited as H:line). README = docs/questions/conflicts-2026-12-09/README.md (working copy; between 96fd9df and now it is unchanged: `git diff --stat 96fd9df` lists only DECISIONS.md, +12 lines, the three "logged late" entries). SK = ref `refs/audit/claude/handoff-split-s05-s12-fquvve`. UP = pstack upstream (scratchpad copies, plus curl for three paths). Read independently; audit-2 and audit/ not opened.

## Part 1, claims in order

P01 updated at the fifth chat's end · P02 the fifth chat worked on claude/focused-franklin-kr3y50 · P03 that branch holds all of handoff-conflicts-audit-mce4o7 · P04 the README "Owner's answers" holds every answer · P05 ... each with its case against · P06 Matt's and pstack's skills are on handoff-split-s05-s12-fquvve · P07 ask-matt (Matt's map of his flow) is there · P08 pstack files carry our local lines · P09 raw.githubusercontent works, api.github.com 403 · P10 D23: the original picks an effort per job · P11 a new account needs GitHub linked · P12 R1 one merged book · P13 R2 all seven never-ever rules · P14 rule 1 later loosened by D10 · P15 R3 C · P16 ruleset 29131157 has deletion, non_fast_forward, pull_request, 0 approvals, no bypass · P17 set by the owner's clicks and checked · P18 proxy refuses ruleset writes (403) · P19 main only by a PR, via gh api pulls · P20 D5 follows D6 · P21 D6 C · P22 D7 C plus the three-level Plan line and big/small test · P23 D8 C, D9 C · P24 D10 pstack version, override logged · P25 D11 B widened, one build skill, limit starts at three · P26 D20 /to-spec A2, read-back replaces confirm sheet · P27 D20 /triage B, override logged · P28 plus pstack's six root-cause steps · P29 Tickets only, replacing part cards · P30 9 Dec answers D1-D4, D13, D14, D17, D22, D24 in part · P31 Pending: 15 items · P32 about 3 real decisions · P33 Order: owner chose C, 8 decisions first · P34 D12 Matt's way, override logged · P35 D15 A · P36 D16 C, scope line in two files · P37 D18 as summarised · P38 D19 as summarised · P39 D21 pstack version, override logged · P40 D23 is open · P41 owner asked for a pstack-like version, quote · P42 thermos: two inspectors at once · P43 full checklist · P44 only changed code · P45 every finding followed through · P46 merged report · P47 the agents carry a "default base main" note · P48 pstack-models.md is pstack's own model sheet · P49 the line `thermos reviewers: opus @medium` · P50 high for a big release · P51 lock = disallowedTools Edit, Write, NotebookEdit · P52 Bash stays, needed for the PR comments · P53 so the lock is partial · P54 Anthropic sub-agents page on background helpers · P55 once per release (D8) · P56 must-fix / can-wait · P57 each must-fix a bug ticket (D20) · P58 test first · P59 reviewer, owner's look if on screen · P60 inspectors re-check the fixes · P61 release when must-fix is empty · P62 repeats become checks on the yes (D21) · P63 correction told to the owner · P64 only our copy removed the effort pick · P65 then Part 3, then the D11 follow-up · P66 D11 design shown before any edit · P67 source: poteto-mode playbooks feature.md, multi-phase-plan.md, swarm · P68 D20 and tickets now answered · P69 about 70K to 90K tokens · P70 item 2 lists the 8 decisions · P71 six of them done in the fifth chat · P72 small yeses: 2 · P73 D4 hook needs a yes · P74 D22 three extra blocks · P75 raise once: D14 · P76 raise once: D17 · P77 /model Fable check (1) · P78 merge gaps: 6 · P79 bring clash answers and pstack onto the skills branch · P80 step 2b = docs/rules-2b · P81 test-writer.md and part-manager.md to create · P82 Matt's setup creates GitHub labels · P83 add a Spec Kit section · P84 the three branches exist · P85 the one book is a phase-end rule change · P86 list: rule 1 shell-delete hole · P87 deny rules and connector names (3, 4) · P88 approved folder and guard (6) · P89 lock on guard files (7) · P90 skillOverrides and menu (R3) · P91 three-level Plan line (D7) · P92 seam list and pointers (D9) · P93 removed-tests list (D10) · P94 build skill and builder limit (D11) · P95 read-back replaces confirm sheet (D20) · P96 bugs: no scenario-first, six steps, METHOD line 34, M-N3 · P97 costly test goes through the token gate · P98 tickets replace part cards and tasks, files named · P99 the list carries all the README's later items · P100 then rewrite the handoff in place · P101 must-not-change list.

## Part 1 table

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
|---|---|---|---|---|---|
| P01 | H:1 | Updated 10 Dec, fifth chat, end | OK | `git log`: edb55b7 "Handoff: fifth chat end, D23 open with the final proposal" | |
| P02 | H:3 | Fifth chat worked on branch claude/focused-franklin-kr3y50 | OK | `refs/remotes/origin/claude/focused-franklin-kr3y50` exists; 96fd9df is its ancestor (`merge-base --is-ancestor`) | |
| P03 | H:3 | That branch holds everything from handoff-conflicts-audit-mce4o7 | OK | `merge-base --is-ancestor refs/audit/claude/handoff-conflicts-audit-mce4o7 ...focused-franklin-kr3y50` true | |
| P04 | H:6 | README "Owner's answers" holds every answer | OK | README:110 "## Owner's answers", R1 to D21 at 112-140; 9 Dec table 148-158 | D23 not yet answered, as H says |
| P05 | H:6 | Each answer carries its case against | WRONG | README:112 R1 has no "Case against"; README:122 D5 has none ("Told to the owner with D7; reopen if the owner objects") | wording only |
| P06 | H:11 | Matt's and pstack's skills on handoff-split-s05-s12-fquvve | OK | SK: 132 files under .claude/skills/, incl. ask-matt, thermos; SK docs/tools/pstack/LOCAL-CHANGES.md:4 "Installed on the skills branch only" | |
| P07 | H:11 | ask-matt skill is there (Matt's map of his flow) | OK | `git ls-tree SK .claude/skills/ask-matt` exists; README:125 "(ask-matt main flow)" | |
| P08 | H:12 | pstack skill files carry our own local lines | OK | SK LOCAL-CHANGES.md:30 "An 'In this project (local line)' sentence added ..." | |
| P09 | H:14 | raw.githubusercontent works; api.github.com gives 403 | OK | curl raw: HTTP 200 for 3 paths; BRIEF "api.github.com is refused" | 403 itself not re-tested |
| P10 | H:14 | The original pstack picks an effort per job | OK | UP thermos SKILL.md:26 "Pick each subagent's reasoning level for the job, per the Subagents section of the **poteto-mode** skill." | that pick depends on poteto-mode, which we left out (SK LOCAL-CHANGES:15) |
| P11 | H:15 | A new account needs GitHub connected to the same user | NOT CHECKABLE | owner's chat | |
| P12 | H:18 | R1: one merged book | OK | README:112 "merged into one single rule book" | |
| P13 | H:18 | R2: all seven never-ever rules | OK | README:113-119 rules 1-7, :119 "**R2 is complete.**" | |
| P14 | H:18 | Rule 1 later loosened by D10 | OK | README:113 "**Loosened by D10 (10 Dec)**" | |
| P15 | H:18 | R3: C | OK | README:120 "**R3 (10 Dec):** C." | |
| P16 | H:19 | Lock main has deletion, non_fast_forward, pull_request, 0 approvals, no bypass | OK | gh api rulesets/29131157: `"type":"deletion"`, `"non_fast_forward"`, `"pull_request"`, `"required_approving_review_count":0`, `"bypass_actors":[]` | |
| P17 | H:19 | Set by the owner's clicks and checked | OK | README:117 "Done by the owner and checked the same morning" | |
| P18 | H:19 | Session proxy refuses ruleset writes (403) | OK | README:117 "The ruleset API write was refused by the session proxy (HTTP 403)" | not re-tested (read-only slice) |
| P19 | H:19 | Changes reach main only by PR; gh api pulls | OK | ruleset has pull_request on `~DEFAULT_BRANCH`; README:117 "Pull requests can be opened ... (`gh api .../pulls`)" | |
| P20 | H:20 | D5 follows D6 | OK | README:122 "follows from D6 = C" | |
| P21 | H:20 | D6: C | OK | README:121 "**D6 (10 Dec):** C." | |
| P22 | H:20 | D7 C plus three-level Plan line, big/small test | OK | README:123 "C"; :124 three levels, "pstack top level only for big work", "Big if any one is yes" | |
| P23 | H:20 | D8 C, D9 C | OK | README:125 "**D8 (10 Dec):** C"; :126 "**D9 (10 Dec):** C." | |
| P24 | H:20 | D10 pstack version, override logged in DECISIONS | OK | README:127; DECISIONS.md:1815 "### 10 Dec 2026 (conflicts audit, D10): owner override" (present at 96fd9df) | |
| P25 | H:20 | D11 B widened; one build skill; limit starts at three, moves by measurement | OK | README:128 "owner chose **B, widened** ... One merged build skill ... starts at three and goes up by one" | |
| P26 | H:20 | D20 /to-spec A2: read-back replaces confirm sheet | OK | README:129 "owner chose **A2** ... the owner's yes there is the confirmation; ... no separate sheet" | |
| P27 | H:20 | D20 /triage B, Matt's way, override logged | OK | README:130 "**B, Matt's way as it is**"; 96fd9df DECISIONS.md:7 "owner chose B (Matt's /triage as it is ...)" | |
| P28 | H:20 | Plus pstack's six root-cause steps | OK | README:131 steps (1) to (6) | |
| P29 | H:20 | Tickets only, Matt's /to-tickets with pstack extras, replacing part cards | OK | README:133 "**tickets only, Matt's way, with pstack's extras** ... tickets replace part cards and tasks" | see X01: "part card" means something else in our repo |
| P30 | H:21 | 9 Dec: D1-D4, D13, D14, D17, D22, D24 in part | OK | README:150-158 Status "Answered" for each; D24 "Partly answered" | |
| P31 | H:23 | Pending: 15 items | OK | count: D23, Part 3, D11 design (3) + small yeses 2 + raise once 2 + /model 1 + merge gaps 6 + book 1 = 15 | but small yeses undercounted, see P72 |
| P32 | H:23 | About 3 real decisions (D23, Part 3, D11 design) | NOT CHECKABLE | a judgment | consistent with H:24-25 |
| P33 | H:24 | Order: owner chose C, 8 open decisions first | OK | README:134 "owner chose **C**: answer the 8 open decisions ... first" | |
| P34 | H:24 | D12 Matt's way, override logged | OK | README:135; DECISIONS.md:1820 "(conflicts audit, D12): owner override" | |
| P35 | H:24 | D15 answered A | OK | README:136 "owner chose **A**" | |
| P36 | H:24 | D16 C, scope line in rules/architecture.md and quality-standard.md | OK | 96fd9df rules/architecture.md:36 "Which look applies (owner, 10 Dec 2026, D16 ..."; quality-standard.md:26 same | |
| P37 | H:24 | D18: approved parts run, unplanned large jobs ask, no 80%, owner watches | OK | README:138 "a part approved in the plan runs ... unplanned job larger than one normal part ... No 80% check ... the owner watches" | |
| P38 | H:24 | D19: five always-ask; no never-ask list; iPad, product decisions in planning | OK | README:139 "Always ask the owner for five things ... no written 'never ask' list ... settled in planning" | |
| P39 | H:24 | D21 pstack version, override logged | OK | README:140 "owner chose **D, the pstack version**"; DECISIONS.md:1832 | |
| P40 | H:24 | D23 is open | OK | README:110-141 holds no D23 answer; README:178 D23 still in the open table | |
| P41 | H:24 | Owner asked for pstack-like version, full depth; "will continue ..." | NOT CHECKABLE | owner's chat | |
| P42 | H:24 | pstack thermos: two inspectors at once | OK | UP thermos:22 "Launch both subagents in the same message with `run_in_background: true`" | |
| P43 | H:24 | Full checklist | OK | SK agent thermo-nuclear-review-subagent.md:13 "follow its `SKILL.md` exactly" | |
| P44 | H:24 | Only changed code | OK | SK agent :18 "Perform the full audit against **only** the changed code in the diff" | |
| P45 | H:24 | Every finding followed through | OK | SK agent :21 "**Never** present issues with unfinished research" | |
| P46 | H:24 | Merged report | OK | UP thermos:28 "synthesize the results with findings first, deduplicated across reviewers" | |
| P47 | H:24 | The agents carry a "default base main" note to remove | OK | SK thermo-nuclear-review-subagent.md:29 and ...code-quality...:24 "run `git diff <base>...HEAD` (default base `main`)" | also upstream (UP agent:28). Our thermos SKILL.md:26 already says "The base branch is the one the task names" |
| P48 | H:24 | pstack-models.md is pstack's own model sheet | OK | UP thermos:34 "A matching role line in the `pstack-models.md` override sheet overrides each at runtime; `/setup-pstack` writes it" | pstack does NOT ship the file: /setup-pstack writes it (UP setup-pstack:26, :62) or a user writes it by hand; we left setup-pstack and the sheet out (SK LOCAL-CHANGES:15) |
| P49 | H:24 | Sheet line `thermos reviewers: opus @medium` | OK | UP thermos:40 "A role value in the override sheet may name a reasoning effort after its model, as in `opus @xhigh`" | syntax valid; the line is ours to write. /setup-pstack's default line is `thermos reviewers: opus` (UP setup-pstack:79). The sheet loads only via an `@` line appended to CLAUDE.md (UP setup-pstack:88): a CLAUDE.md change |
| P50 | H:24 | High effort for a big or risky release, reason logged | NOT CHECKABLE | a pick | |
| P51 | H:24 | Read-only lock: disallowedTools Edit, Write, NotebookEdit | NOT CHECKABLE | a pick | clashes with the quality rubric, see GAP G1 |
| P52 | H:24 | Bash stays, needed for the PR comments | WRONG | only one agent reads PRs: SK thermo-nuclear-review-subagent.md:20 "use `gh` or `glab` to read PR/MR discussion"; the code-quality agent (SK :16-20) has no PR step | half true; the parent, not the agents, runs `git diff` (agents :29/:24); `gh pr` is refused here (SK LOCAL-CHANGES:36) |
| P53 | H:24 | So the lock is partial | NOT CHECKABLE | reasoning | true in substance: Bash can still write files |
| P54 | H:24 | Anthropic sub-agents page: background helpers keep Edit, Write, Bash | NOT CHECKABLE | Anthropic page "sub-agents" | |
| P55 | H:24 | Once per release (D8) | OK | README:125 "pstack's /thermos ... once at release" | |
| P56 | H:24 | Findings sorted into must-fix and can-wait | NOT CHECKABLE | proposal told in chat | |
| P57 | H:24 | Each must-fix a bug ticket (D20) | OK | README:130 "/triage sorts the report, writes the agent brief" | |
| P58 | H:24 | Test first | WRONG | README:131 step 6 "the failing test goes in before the fix when it is cheap"; README:138 "a costly test inside an approved part runs; an unplanned one larger than a part is asked" | wording only |
| P59 | H:24 | Reviewer, owner's look if on screen | OK | README:133 "A ticket that changes how something behaves on screen waits for the owner's look before merge" | |
| P60 | H:24 | Inspectors re-check the fixes | NOT CHECKABLE | proposal | a second thermos run, against D8 "once at release" (README:125): GAP G2 |
| P61 | H:24 | Release when must-fix is empty | NOT CHECKABLE | proposal | |
| P62 | H:24 | Repeats become checks on the owner's yes (D21) | OK | README:140 "a repeated correction becomes a check ... shown to the owner first" | |
| P63 | H:24 | Correction told to the owner | NOT CHECKABLE | owner's chat | |
| P64 | H:24 | Only our copy removed the effort pick | OK | SK LOCAL-CHANGES:28 "the 'Models' and 'Reasoning effort' sections that read the pstack sheet are replaced by one line"; SK thermos:34 | |
| P65 | H:24 | Then Part 3, then the D11 follow-up | OK | README:134 "(D12, ..., D23, Part 3) first, then the in-depth design" | |
| P66 | H:24 | D11 design shown to the owner before any edit | OK | README:128 "nothing is edited until the in-depth design is shown to the owner first" | |
| P67 | H:24 | Source: poteto-mode playbooks feature.md, multi-phase-plan.md, swarm | WRONG | UP `skills/poteto-mode/playbooks/feature.md` 200; `skills/poteto-mode/playbooks/swarm.md` 404; `skills/swarm/SKILL.md` 200; README:128 "swarm is for coverage and races, not feature builds" | swarm is a separate skill, and the README rules it out as a build source; wording only |
| P68 | H:24 | D20 and the tickets question are now answered | OK | README:129-133 | README:129 still says "The /triage half of D20 is still open" (X15) |
| P69 | H:24 | About 70,000 to 90,000 tokens | NOT CHECKABLE | estimate | |
| P70 | H:25 | The 8: D12, D15, D16, D18, D19, D21, D23, Part 3 | OK | README:134 same list | |
| P71 | H:25 | D12, D15, D16, D18, D19, D21 done in the fifth chat | OK | README:135-140 each "(10 Dec, fifth chat)" | |
| P72 | H:26 | Small yeses: 2 | WRONG | README:113 "close the shell-delete hole later with one settings line ... in the small-yeses round"; README:120 "Mechanism (skillOverrides vs disable-model-invocation) is a settings change for the small-yeses round" | 4, not 2; H:30 moves both to the book instead (see P86, P90) |
| P73 | H:26 | The hook so builders can't edit Opus's tests (D4) | OK | README:153 "plus a hook so the builder cannot edit Opus's tests ... needs a yes" | |
| P74 | H:26 | Three extra push-guard blocks (D22) | OK | README:157 "plus three more blocks ... the extra blocks need a yes" | |
| P75 | H:27 | D14 lessons wiki vs one home | OK | README:155 "research disagrees on the wiki" | |
| P76 | H:27 | D17 CI on a public repo vs once at the end | OK | README:156 "Full suite once at the end ... free for public repos, to confirm" | |
| P77 | H:28 | Ask whether Fable shows "Requires usage credits" | OK | README:152 "Fable may bill to usage credits on some plans" | the test itself is the owner's |
| P78 | H:29 | Merge gaps: 6 | OK | six items listed in H:29 | |
| P79 | H:29 | Bring the clash answers and pstack onto the skills branch | WRONG | SK LOCAL-CHANGES:4 "Installed on the skills branch only"; SK has docs/tools/pstack/SKILLS.txt | pstack is already there; clash-answers file is not on SK (true). Remote branch = SK (same sha 9520316) |
| P80 | H:29 | Step 2b is docs/rules-2b | OK | `refs/audit/docs/rules-2b` and `origin/docs/rules-2b` exist | content of step 2b not checked |
| P81 | H:29 | test-writer.md and part-manager.md do not exist yet | OK | .claude/agents/ holds builder.md, phase-manager.md, reviewer.md; SK adds only the two thermo agents | part-manager clashes with Tickets (GAP G4) |
| P82 | H:29 | Matt's setup creates GitHub labels | OK | SK setup-matt-pocock-skills SKILL.md:108 "create each configured label the tracker lacks (`gh label create` ...)" | it also edits CLAUDE.md (GAP G3) |
| P83 | H:29 | Add a Spec Kit section | NOT CHECKABLE | a to-do | |
| P84 | H:29 | fix/flaky-g1, slice/g1-c25, g1-c25b exist | OK | `refs/audit/fix/flaky-g1`, `refs/audit/slice/g1-c25`, `refs/audit/slice/g1-c25b` | |
| P85 | H:30 | One rule book is a rule change: phase end, owner's OK | OK | CLAUDE.md "Rule changes wait for the owner's OK and never happen in the middle of a phase" | |
| P86 | H:30 | Book carries the rule 1 shell-delete hole | OK | README:113 "close the shell-delete hole later" | README puts it in the small-yeses round, not the book |
| P87 | H:30 | Widened deny rules, cloud connector names (rules 3, 4) | OK | README:115 "widen the deny rules ... and the cloud connector names"; :116 "Supabase ask rule match the cloud connector names" | |
| P88 | H:30 | Approved-pictures folder and guard (6) | OK | README:118 "one 'approved' folder and add a guard" | |
| P89 | H:30 | Lock on guard files (7) | OK | README:119 "a lock so Claude cannot edit the guard files alone" | |
| P90 | H:30 | skillOverrides and the work-skills menu (R3) | OK | README:120 "a short work-skills menu in the one book"; "Mechanism (skillOverrides ...)" | mechanism belongs to the small-yeses round per README:120 |
| P91 | H:30 | Three-level Plan line and big/small test (D7) | OK | README:124 | |
| P92 | H:30 | Seam list and pointers (D9) | OK | README:126 "lives once in the rule book's architecture section ... one pointer line" | omits the "kept on purpose" code comments (README:126) |
| P93 | H:30 | Removed-tests list (D10) | OK | README:127 "one line in a 'removed tests' list" | |
| P94 | H:30 | Build skill and moving builder limit; changes "two lanes at most" (D11) | OK | README:128 "this changes the owner setting 'two lanes at most on this PC' (METHOD-v2 line 60 ...)" | |
| P95 | H:30 | Read-back in place of the confirm sheet (D20) | OK | README:129 "this replaces the separate confirm sheet of METHOD-v2" | |
| P96 | H:30 | No scenario-first, six steps; changes METHOD-v2 line 34 and M-N3 | OK | README:130 "METHOD-v2 (line 34, M-N3, scenario S3)"; METHOD-v2.md:34 "a bug changes the scenario before the code" | omits scenario S3 |
| P97 | H:30 | A costly test goes through the token gate | STALE | README:132 said so; README:138 D18 "No per-job token gate ... D20 step 6 uses the same test: a costly test inside an approved part runs" | changed by D18 in the fifth chat; the handoff kept the fourth-chat wording |
| P98 | H:30 | Tickets replace part cards and tasks; CLAUDE.md sizes, planning.md, METHOD-v2, FEATURES; place open | OK | README:133 "(CLAUDE.md ..., rules/planning.md, METHOD-v2, docs/features/parts/) ... where tickets are saved" | omits docs/features/parts/; see X01 |
| P99 | H:30 | The list carries the README's "later, on the owner's yes" items | WRONG | missing: README:114 (R2 rule 2), :121 (D6), :135 (D12), :136 (D15), :137 (D16), :138 (D18), :139 (D19), :140 (D21); see L-list below | changes what gets built (the book) |
| P100 | H:30 | Then rewrite this handoff in place | OK | README:154 D13 "One repo file, rewritten in place, pushed" | |
| P101 | H:33 | Must not change: CLAUDE.md, rules/, METHOD-v2, V3, settings.json, main | NOT CHECKABLE | owner's instruction | partly CLAUDE.md "Rule changes wait for the owner's OK" |

### The "later, on the owner's yes" items in README 110-140 against H:30

- L01 R2 rule 1 shell-delete settings line (README:113): named ("the rule 1 shell-delete hole"); README says small-yeses round.
- L02 R2 rule 2, one test per feature in docs/FEATURES.md (README:114): NOT named.
- L03 R2 rule 3, wider deny spellings and connector names (README:115): named.
- L04 R2 rule 4, Supabase rule on connector names (README:116): named.
- L05 R2 rule 6, approved folder and guard (README:118): named.
- L06 R2 rule 7, lock on guard files (README:119): named.
- L07 R3 work-skills menu and mechanism (README:120): named.
- L08 D6, METHOD-v2's Spec Kit line changes at the phase end (README:121): NOT named.
- L09 D7 three-level Plan line, size split, template change (README:124): named.
- L10 D9 seam list, pointers, code comments (README:126): named in part (comments missing).
- L11 D10 removed-tests list, loosened rule 1 (README:127): named.
- L12 D11 build skill, builder limit, "two lanes" (README:128): named.
- L13 D20 read-back replaces the confirm sheet (README:129): named.
- L14 D20 /triage, METHOD-v2 line 34, M-N3, S3 (README:130): named in part (S3 missing).
- L15 D20 six root-cause steps (README:131): named.
- L16 D20 step 6, costly test (README:132; reset by README:138): named, but in its stale token-gate form.
- L17 Tickets: CLAUDE.md, planning.md, METHOD-v2, docs/features/parts/, place, mapping (README:133): named (parts folder missing).
- L18 D12 try-out pick counts as the picture only after the Design and quality check (README:135): NOT named.
- L19 D15 CLAUDE.md artifacts line (README:136): NOT named.
- L20 D16 full rewrite of rules/ at the phase end (README:137): NOT named.
- L21 D18 V3's 30,000-token line replaced; CLAUDE.md weekly-quota setting removed (README:138): NOT named.
- L22 D19 "Do it yourself" and V3's four items become one list (README:139): NOT named.
- L23 D21 mid-phase lesson exception; /chief-of-staff line replaced; LOCAL-CHANGES reflect line fixed (README:140): NOT named.

Named 15 of 23 (3 in part, 1 stale); 8 not named. The missing ones are mostly the fifth chat's answers: the list was not updated after them.

## Part 2: answer against answer

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |
|---|---|---|---|---|---|
| X01 | README:133 vs part-card template | Tickets "replace part cards"; our part cards are shared-component cards, not work units | WRONG | README:133 "tickets replace part cards and tasks"; docs/features/parts/_TEMPLATE-part.md:7 "A part card owns one job for the whole app"; METHOD-v2.md:54 "M-N8 A new file for a job a part card already owns"; CLAUDE.md "No new code for a job a part card owns" | "part" (work unit, phase-1m:70 "Part: 3 to 8 tasks") and "part card" (11 component cards: hold-menu, colour-picker ...) are different things. Removing part cards removes the reuse gate, which is not named: .claude/agents/reviewer.md:13, builder.md:33, rules/quality.md:14, rules/building.md:19-20, METHOD-v2.md:31-32, 156, 159, scripts/analyze.mjs:3, 242, scripts/docs-site.mjs:475. Must settle before the build-skill design |
| X02 | README:133 vs :138, :125, :139 | Tickets remove "parts"; D18, D8 and D19 are written in parts | WRONG | README:133 "tickets replace part cards and tasks"; :138 "a part approved in the plan runs ... larger than one normal part"; :125 "Per part only our reviewer agent gates"; :139 "(3) switching a part ON in the live app" | the D18 size test and the D8 gate lose their unit. Must settle before the build-skill design |
| X03 | README:133 vs scripts | Tickets replace "tasks"; scripts and setting count tasks | WRONG | README:133 "tickets replace part cards and tasks"; phase-1m-build-machine.md:72 "lets the program add the tasks.csv rows"; METHOD-v2.md:159 "names the spec, the task ids"; CLAUDE.md "Builders: Sonnet ... one planned task each" | not named in the answer: scripts/weekly-card.mjs, scripts/dashboard.mjs (tasks.csv), builder.md:3 "owns one planned task". Before the design |
| X04 | README:132 vs :138 | Step 6 token gate overtaken by D18, not marked at :132 | STALE | :132 "under the gate (about 30,000 tokens today; D18 sets its final form)"; :138 "No per-job token gate ... D20 step 6 uses the same test" | D18 marks it; :132 is not marked. Wording only (but the handoff copied the old form, P97) |
| X05 | README:129 vs :121, :123 | Two skills write the spec: /to-spec and /speckit-specify | WRONG | :129 "/to-spec then writes the spec with no separate sheet"; :121 "Keep only /speckit-specify and /speckit-clarify"; :123 "/speckit-specify's quality checks run on the top (owner) layer" | and three places to save it: SK to-spec SKILL.md:19 "publish it to the project issue tracker", :55 "Do NOT include specific file paths"; .claude/skills/speckit-specify/SKILL.md:85 "Specs live under the default `specs/` directory"; METHOD-v2.md:156 "docs/features/<name>.md". CLAUDE.md: Opus "drafts ordinary specs". Must settle before the build-skill design |
| X06 | README:129 vs scripts | Confirm sheet removed; analyze finds v2 specs by that heading | WRONG | :129 "this replaces the separate confirm sheet of METHOD-v2"; scripts/analyze.mjs:89 `heads.some((h) => /^Confirm sheet/i.test(h))` | a spec without the heading is treated as old template and skipped, so statuses stop being computed. Not named: analyze.mjs, docs-site.mjs:245, rules/planning.md:10, rules/quality.md:13, docs/features/_TEMPLATE.md, METHOD-v2.md:48 (M-N2), :65 (S2), :41. Before the design |
| X07 | README:153 vs :130, :132 | Who writes tests: Opus (D4) or the builder (D20) | WRONG | :153 "a hook so the builder cannot edit Opus's tests"; :130 "Matt's flow still writes a test for the fix, by the builder"; :132 "the builder writes the test by itself" | builder.md:3 "from the first test to merged - code, tests"; D10 (:127) lets inside-wiring tests be rewritten after a deepening, by whom is not said; the existing hook is .claude/hooks/guard-tests.mjs (and a copy in .codex/hooks/). Before the design |
| X08 | README:129 vs :133, :135 | "Two owner stops per feature"; tickets and try-outs add more | WRONG | :129 "Two owner stops per feature (questions with read-back, ticket list)"; :133 "waits for the owner's look before merge"; :135 "the owner flips between them and picks" | CLAUDE.md loop also has "the owner's test by scenario" and "switch ON"; :139 lists "switching a part ON". Changes an answer (the count) |
| X09 | README:139 vs CLAUDE.md | iPad tests "settled in planning"; escalation still needs the owner's iPad trace | WRONG | :139 "a test on the real iPad and product decisions are settled in planning"; CLAUDE.md "For a fault that only the real iPad shows: no new try without a new trace from the owner"; "after each small group of fixes, ask for a 5-minute iPad check" | D19's later line names only "Do it yourself" and V3's list. Changes what gets built |
| X10 | README:125 vs :128, CLAUDE.md | How many reviews: per part, per ticket, plus fresh checker? | WRONG | :125 "Per part only our reviewer agent gates"; :128 "our check and review on every ticket (not once at the end)"; CLAUDE.md "four gate layers (scenario tests, the verify recipe, a fresh checker, three rounds then the ladder)" and auditors "at the analyze gate and the fresh-checker layer" | "only our reviewer gates" drops the fresh checker and auditor layer without saying so. Must settle before the build-skill design |
| X11 | README:120 vs :135 | R3 "by name only"; D12 lets Claude start /prototype itself | STALE | :120 "work skills ... run only when the owner or the workflow calls them by name"; :135 "it also makes /prototype an exception to R3" | R3 line not marked. SK prototype has no `disable-model-invocation`. Wording only |
| X12 | README:120 vs SK skills | "The workflow calls them by name"; key Matt skills are user-only | WRONG | :120 "the workflow calls the builders by name"; SK front matter `disable-model-invocation: true` on to-spec, to-tickets, implement, implement-spec, triage, retro, chief-of-staff, grill-with-docs | D10 (:127) "/retro, run after each piece of work", D11 (:128) builds on /implement-spec, D20 (:130) /triage: a skill or chat cannot call these unless the flag changes (flag meaning per Claude Code docs, NOT CHECKABLE here). Must settle before the build-skill design |
| X13 | README:128 vs phase-1m | D11 builder limit; phase-1m lanes line not named | WRONG | :128 "METHOD-v2 line 60, DECISIONS 24 Nov"; phase-1m-build-machine.md:71 "Lanes: 2 to 3 worktrees"; METHOD-v2.md:60 "one iPad-size test run at a time" | starting at three already exceeds METHOD-v2:60's "Two lanes at most". Wording only |
| X14 | README:136 vs :150 | Artifacts for questionnaires vs one question at a time in chat | WRONG | :136 "Artifacts only for things the owner looks at and answers (... questionnaires ...)"; :150 D1 "One at a time in chat"; CLAUDE.md "2 to 5 questions at once" | three different ask formats. Changes an answer (small) |
| X15 | README:129 vs :130 | "/triage half still open" after it was answered | STALE | :129 "The /triage half of D20 is still open."; :130 "owner chose **B**" | wording only |
| X16 | README:130 vs :133 | Scenarios may go stale; ticket proof needs a named scenario | WRONG | :130 "under B the scenario the owner tests by can go stale"; :133 "live on the real app with a named scenario and a pass line" | the ticket's proof box depends on the scenario D20-B stops updating. Before the design |
| X17 | README:124 vs :133, CLAUDE.md | Three size scales: big/small, tiny, "one or two files" | WRONG | :124 "Big if any one is yes ... To align ... with CLAUDE.md's existing 'tiny task'"; :133 "a change of one or two files gets no ticket plan"; CLAUDE.md "a tiny task (no screen change, under 3 files)"; :138 "larger than one normal part" | four size words, two of them by file count with different cut-offs. Before the design |

## PROBLEMS

- P05 WRONG: R1 and D5 have no case against (R1, D5). Wording only.
- P52 WRONG: Bash for PR comments fits one reviewer only (D23). Changes what gets built (the lock design).
- P58 WRONG: "test first" ignores step 6 and D18 (D20, D23). Wording only.
- P67 WRONG: swarm is not a poteto-mode playbook and was ruled out as a build source (D11). Wording only.
- P72 WRONG: small yeses are 4, not 2; R2 rule 1 line and R3 mechanism left out (R2, R3). Changes what gets built (when they land).
- P79 WRONG: pstack is already on the skills branch (merge gaps). Wording only.
- P97 STALE: token gate replaced by D18 (D20, D18). Changes an answer as written in the book list.
- P99 WRONG: book list misses 8 later items: R2 rule 2, D6, D12, D15, D16, D18, D19, D21 (all). Changes what gets built.
- X01, X02, X03 WRONG: "tickets replace part cards and tasks" removes the reuse gate and the unit D8, D18, D19 use (Tickets, D8, D18, D19, D11). Must settle before the build-skill design.
- X05, X06 WRONG: two spec writers, three save places; analyze depends on the confirm sheet (D6, D7, D20). Before the design.
- X07 WRONG: test writer is Opus (D4) or builder (D20) (D4, D20, D10). Before the design.
- X08, X09 WRONG: owner stops miscounted; iPad trace rule (D20, Tickets, D12, D19). Changes an answer.
- X10, X12 WRONG: review count and layers; user-only skills the workflow must call (D8, D11, R3, D10, D20). Before the design.
- X04, X11, X15 STALE: unmarked overtaken lines (D20, R3). Wording only.
- X13, X14, X16, X17 WRONG: lanes line, ask format, stale scenarios vs ticket proof, size scales (D11, D15, D1, D20, Tickets, D7). X16, X17 before the design; X13, X14 small.

## GAPS

- G1 Read-only lock vs the quality rubric: H:24 "disallowedTools: Edit, Write, NotebookEdit"; SK thermo-nuclear-code-quality-review SKILL.md:172 "Write the review to its own directory (for example `/tmp/<project>-thermo/`)". With Write removed, that reviewer can only write by Bash or not at all.
- G2 Re-check vs once: H:24 "inspectors re-check the fixes"; README:125 "/thermos ... once at release".
- G3 Matt's setup edits CLAUDE.md: SK setup-matt-pocock-skills SKILL.md:76 "If `CLAUDE.md` exists, edit it." (an `## Agent skills` block); H:33 puts CLAUDE.md under "must not change without the owner's yes". H:29 says only "it creates GitHub labels". Setup also picks the issue tracker, which is the open "where tickets are saved" (README:133).
- G4 part-manager.md vs Tickets: H:29 "create `test-writer.md` and `part-manager.md`"; README:133 "tickets replace part cards and tasks".
- G5 The sheet needs a CLAUDE.md line: UP setup-pstack:88 "append `@.claude/pstack-models.md` to the `CLAUDE.md` at the repository root"; SK LOCAL-CHANGES:15 left the sheet out because "Taking it would replace METHOD-v2". Not said in H:24. The upstream per-job effort pick (UP thermos:26) points at poteto-mode, which is not installed.
- G6 Our thermos already names the base: SK thermos SKILL.md:26 "The base branch is the one the task names, never assumed to be `main`"; README:82 says "The thermo reviewers still compare against `main`". Only the agents' orchestration note says `main`.
- G7 R2 rule 5 lock vs STATE flow: DECISIONS.md:1838 "docs/STATE.md 'Bookkeeping files are written on main' no longer works as a plain push"; H:19 does not say so.
- G8 D2's number: README:151 "the number (3/2/1) still to be written in the one book" is a later item past line 140, also not in H:30.

## NOT DONE

- Step 2b's content (docs/rules-2b) and the three g1 branches were checked only for existence, not compared with main.
- The 403 for ruleset writes and for api.github.com were not re-tested (both would be writes or would need that host).
- Anthropic pages (sub-agents, skills flags) could not be read, so the meaning of `disable-model-invocation` in X12 rests on the front matter alone.
