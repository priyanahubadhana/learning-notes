# F7: conflicts inside OUR rules that the skills merge exposes

Read only. Sources: CLAUDE.md, rules/_.md, docs/METHOD-v2.md, AGENTS.md, docs/HOW-WE-BUILD.md, .claude/agents/{builder,phase-manager,reviewer}.md, V3 (`docs/tools/matt-pocock-skills/merge/v3-source/`, files 01 to 07, 13, 14, 16 in full, the rest grepped). Also checked every `- **Clash:**` line in docs/combined-workflow/S_.md (23 lines), the combined-workflow README and merge/notes/P1.md.

Paths are relative to the repo copy `wt`. "V3/04" means `docs/tools/matt-pocock-skills/merge/v3-source/04-principles-management.md`.

## Read this first: three layers of "our rules" disagree with each other

### F7-00 Our rules exist in three versions, and nothing says which one wins

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `docs/tools/matt-pocock-skills/merge/SPEC.md:18` "Our rule wins on a clash. When a V3 rule and a Matt skill disagree, the combined document follows V3". The combined workflow never says what happens when V3 and CLAUDE.md disagree. Most clash lines resolve to "follows V3"; S27 and S42 follow CLAUDE.md, and S38, S39, S40 and S45 settle another way.
- Our rule / other skill says: (1) CLAUDE.md and rules/ in force on main (22 Nov). (2) `docs/plans/rule-changes-2026-11-26.md:11-21`: owner answers of 26 Nov, "All the other items of sections 1 and 2: ok", but "The files of section 5 are still to change", and `docs/STATE.md:19` "Step 2b (rule files), part done, NOT in force ... Until the fresh check, work by the old rules." (3) V3, dated 8 and 9 Dec, which is the newest owner text. V3/13:44 also says "My own newer word always wins over an older document."
- Why it matters: most findings below are really this one finding. A merged skill will follow whichever text it quotes. Today that is V3 by default, and it silently overrides CLAUDE.md. Also, some V3 lines are older than the 26 Nov answers (for example "two fails" comes from `~/.claude/CLAUDE.md`, which the 26 Nov list proposes changing to 3).
- Options: A. Write one precedence line into the combined README: "owner's newest dated word wins; CLAUDE.md is updated to match before the skills go live". B. CLAUDE.md always wins, and V3 is a wish list until it is written into CLAUDE.md at a phase end. C. Finish step 2b first, then hold one owner sheet of the V3-vs-CLAUDE.md rows below. After that, the skills quote CLAUDE.md only, and Claude uses judgment where CLAUDE.md is silent.
- Pick: C, because it removes the drift at the source and respects "rules change only at a phase end". Case against: it delays the skills merge until 2b is finished and checked.

## Counts, models and efforts

### F7-01 How many failed tries before the next model takes over: 2, 3, or "3 then 5"

- Kind: rule-clash
- Severity: high
- Status: ALREADY-LISTED (S01, but framed as V3 vs /implement-spec; the real clash is internal)
- Skill says: V3/04:39 "Builder (Sonnet) → after two fails, the manager (Opus) takes over"; V3/01:216 "Three failed fixes before handing over | Two"; V3/04:33 "The advisor joins only after two failed fixes".
- Our rule / other skill says: `CLAUDE.md:24` "Sonnet fails the same thing three times → Opus at medium"; `CLAUDE.md:48` "the same thing three times for Sonnet, five for Opus" (stale: the ladder replaced "Opus five times"); `.claude/agents/builder.md:25` "a red test survives 2 tries (paste the log lines)"; `.claude/agents/phase-manager.md:16,18` "three times"/"Three FAILs"; `docs/METHOD-v2.md:37` "three fails"; rule-changes 2b 1.8 "Sonnet 3 tries → Opus at medium effort 2 → Opus at high effort 1 → Fable".
- Why it matters: five different counts. A skill that says "escalate after N" will match one file and break another.
- Options: A. 3/2/1 (the owner's 24 Nov ladder, already approved in 2b). B. 2 (V3, 9 Dec, newer). C. One number in one place (CLAUDE.md). Every other file and skill points to it and does not repeat the count. Claude may escalate earlier when a try fails with no new idea left.
- Pick: C, with the number the owner picks (A or B). Case against: a pointer is one more hop for a Sonnet builder.

### F7-02 Haiku readers vs "no Haiku in the build"

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S42), but the resolution is incomplete
- Skill says: V3/04:30 "Readers (currently Haiku): subagents for reading-heavy jobs."
- Our rule / other skill says: `CLAUDE.md:21` "no Haiku in the build"; `docs/HOW-WE-BUILD.md:194` "No Haiku in the build."; `docs/tools/pstack/LOCAL-CHANGES.md` ("interrogate ... picks Haiku ... our rules: no Haiku in the build").
- Why it matters: S42 says "follows CLAUDE.md for builds". But /how, /why, /research and Explore readers are not "builds", so the line does not say which model they use. Also, the newer owner text (V3, 9 Dec) explicitly wants Haiku readers.
- Options: A. No Haiku anywhere. B. Haiku only for read-only reports that never decide anything, and the manager checks one claim from each. C. Claude picks the reader model by risk: Haiku for search-and-list, Sonnet when the report drives a decision.
- Pick: B, because it saves tokens where errors are cheap and caught. Case against: Haiku summaries can drop the one line that matters, and the manager may not notice.

### F7-03 Who reviews code: Opus (us) vs Sonnet (V3), and how many times

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/04:29 "Builders and code reviewers (currently Sonnet)"; V3/04:33 "Reviews run side by side, each in a fresh helper chat"; V3/01:213 same.
- Our rule / other skill says: `CLAUDE.md:22` "Manager and reviewer: Opus at medium effort ... reviews each part once"; `.claude/agents/reviewer.md:4-5` "model: opus / effort: medium"; `CLAUDE.md:29` "a normal task passes four gate layers (scenario tests, the verify recipe, a fresh checker, three rounds then the ladder)", which allows up to three review rounds and so contradicts "reviews each part once" two lines earlier; `.claude/agents/reviewer.md:9` "One visit per task; a later fix commit is checked on its own diff only".
- Why it matters: /mp-code-review, /thermos and /code-review each need to know the model and the round limit. Today "once" and "three rounds" sit next to each other.
- Options: A. Opus reviews once, and fix commits are checked on their diff only (reviewer.md). B. Sonnet code review plus an Opus look review (V3). C. One full review, then diff-only re-checks, with no more than three rounds before the ladder. Claude may add a /thermos pass on risky parts (data, sync, hot files).
- Pick: C, because it is what reviewer.md and phase-manager.md already do in practice. Case against: "once" in CLAUDE.md then needs rewording, and that is a rule change.

### F7-04 Effort for the thermo reviewers is not actually pinned

- Kind: local-edit
- Severity: low
- Status: ALREADY-LISTED (S38), but the resolution is wrong
- Skill says: `.claude/skills/thermos/SKILL.md` "Set `model: "opus"` on both and no effort field (our project: reviewers are Opus at medium effort ...)"; `.claude/agents/thermo-*.md` front matter has `model: opus` and no `effort:`.
- Our rule / other skill says: `CLAUDE.md:22` "Opus at medium effort"; `.claude/agents/reviewer.md:5` "effort: medium".
- Why it matters: with no effort field, the agents inherit whatever effort the calling chat uses, which may be high. That is more cost and less predictability, while the text claims "medium".
- Options: A. Add `effort: medium` to both thermo agent files. B. Leave it and fix the wording. C. Leave the effort to the caller and say so honestly, so Claude raises it for risky releases.
- Pick: A, because it makes the file match the rule it quotes. Case against: a release audit is exactly where high effort may pay off.

### F7-05 When Fable is used: planning partner, automatic escalation, or "only when I say so"

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: V3/04:31 "Fable: only when you ask for it, because it is expensive"; V3/04:41 "Fable only when I say so. If the advisor also fails, Claude stops and asks me"; V3/04:27 "Planning: you and the manager model plan together (currently Opus, medium effort)".
- Our rule / other skill says: `CLAUDE.md:23` "Fable at medium effort: plans each stage and phase with the owner"; `CLAUDE.md:24` ladder "→ Fable → the owner last" (automatic); `docs/HOW-WE-BUILD.md:228` "If Opus is unsure, Fable decides" (automatic, for questions); `rules/planning.md:3` "artifact, plan with Fable, build"; rule-changes 2b 2.6 "reached by the ladder, or by Opus's own short questions, three a day at most"; 2b 1.4 "planning mode, where the owner and Fable write the specs together".
- Why it matters: escalation skills (/diagnosing-bugs, the ladder in S01) and planning skills (/to-spec, /grill-with-docs) will call Fable automatically or never, depending on which text they quote. This is also a money and quota question.
- Options: A. Fable only on the owner's word (V3). B. Fable on the ladder and for planning (CLAUDE.md + 2b). C. Fable automatic only as the last ladder step, at most three short questions a day. Planning with Fable only when the owner opens a Fable window.
- Pick: C, because it keeps hard bugs moving when the owner is away and caps the cost. Case against: V3 is the owner's newest word and says the opposite.

### F7-06 Who writes the tests: the Sonnet builder vs an Opus test-writer

- Kind: rule-clash
- Severity: high
- Status: ALREADY-LISTED (S11, 01-0055 and 05-0007), but the conflict with our own agent file is not named
- Skill says: V3/05:141 "Separate test writer. Opus writes the tests before the build. Sonnet builds and runs them".
- Our rule / other skill says: `.claude/agents/builder.md:17` "Tests first: unit and e2e tests for each spec line; run them and see them fail."; `docs/METHOD-v2.md:125` "Sonnet (builder, medium effort): one task; tests first"; `docs/HOW-WE-BUILD.md:208` "The builder writes the tests first". Owner answer Q5 of 26 Nov (rule-changes 2b:18) agrees with V3, but `.claude/agents/test-writer.md` does not exist yet and builder.md still says the builder writes them.
- Why it matters: /tdd, /implement and /implement-spec all have the implementer write tests. Our live builder file agrees with them, and V3 plus the owner's 26 Nov answer disagree. The S11 resolution "follow V3" points at an agent file that does not exist.
- Options: A. Create test-writer.md (Opus) and change builder.md (finish 2b). B. Keep builder-written tests. C. Opus writes the scenario (acceptance) tests from the spec, and the builder may add unit tests in /tdd vertical slices underneath but may not change Opus's tests.
- Pick: C, because it keeps "the builder never marks its own exam" for what the owner cares about, and still lets /tdd's red-green rhythm work inside. Case against: two test authors per part means more coordination.

### F7-07 Context window limits: 80K, 100K, 120K or 150K

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/04:7 "Past roughly 150,000 tokens ... Start a new chat ... The same 150,000 limit applies to the main chat and to helper chats".
- Our rule / other skill says: `CLAUDE.md:29` "one fresh builder window planned under 100K tokens, safety compaction at 120K"; `rules/sessions.md:5` "at 80K the builder commits, writes the dossier and stops with STOPPED-BUDGET"; `.claude/agents/phase-manager.md:25` "about 150,000 tokens ... RESTART phase-manager".
- Why it matters: /handoff, /chief-of-staff and principle-guard-the-context-window will pick one number. A builder told 150K by a skill blows through the 80K stop.
- Options: A. 80K builder stop, 150K manager (current files). B. 150K everywhere (V3). C. One table in CLAUDE.md (builder stop, manager limit, compaction), and skills point to it. Claude may hand off earlier when the work splits cleanly.
- Pick: C. Case against: it is one more table to keep current.

### F7-08 V3's "ask before any job over 30,000 tokens" blocks non-stop building

- Kind: over-constraint
- Severity: high
- Status: NEW
- Skill says: V3/16:250 "A job under about 30,000 tokens: Claude decides and does it. A job over that: Claude stops, gives a rough size ... and waits for my yes."
- Our rule / other skill says: `rules/building.md:4` "Don't stop."; `rules/sessions.md:5` "Never ask the owner about it" (the budget); `CLAUDE.md:45` "During a build do not stop"; V3/04:82 itself: "building runs without stopping to ask".
- Why it matters: almost every builder task is planned near 100K, so this rule would stop every task. It conflicts with V3's own "How Claude decides".
- Options: A. Keep it everywhere. B. Apply it only in free-talk and planning chats, never to planned build work. C. Ask only when a job is unplanned and large (over about 100K) or would use more than a set share of the weekly quota. Otherwise Claude decides.
- Pick: C, because the plan already approved the size of planned work. Case against: the owner wrote this rule because tokens ran out before.

## When and how to ask the owner

### F7-09 Questions: 2 to 5 at once, one at a time, the whole frontier, or at most 5 one by one

- Kind: rule-clash
- Severity: high
- Status: ALREADY-LISTED (S03, S33), but the CLAUDE.md side is missing
- Skill says: V3/16:218 "in chat, ask one question at a time. In an artifact ... a doc ... ask several questions together"; V3/16:222 "one question at a time, unless I say to ask more".
- Our rule / other skill says: `CLAUDE.md:45` "When you must ask: 2 to 5 questions at once"; `rules/planning.md:5` "Ask all of the phase's decisions in that talk"; `rules/planning.md:14` "End planning with ONE checklist of decisions for the owner to approve once"; Matt `/grilling` "Ask the whole frontier in one round"; `speckit-clarify/SKILL.md:133,144` "Maximum of 5 total questions" and "Present EXACTLY ONE question at a time".
- Why it matters: four skills and two of our files say four different things. The S03 resolution follows V3 but leaves CLAUDE.md:45 in force, so a Claude reading CLAUDE.md does the opposite.
- Options: A. One at a time in chat, many in a doc (V3), and update CLAUDE.md. B. 2 to 5 at once (CLAUDE.md). C. V3's channel rule, but Claude may group 2 or 3 small linked questions when answering one alone makes no sense.
- Pick: A, because it is the owner's newest and most specific word (9 Dec, with a reason). Case against: one at a time is slow when the owner is away for hours between answers.

### F7-10 What needs the owner: four things (V3) vs six (CLAUDE.md) vs other lists

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: V3/04:85 "Ask you only about four things: money, logins, live changes, and tests on your device."
- Our rule / other skill says: `CLAUDE.md:44` "money, logins and Supabase, switching a part ON in the live app, possible data loss, a test on a real device, or a real product decision"; `CLAUDE.md:3` "money, data loss, secrets or a rule change, stop and ask"; `rules/building.md:9` adds "anything on the 'said no to' list; a rule conflict; a blocker; or Sonnet stuck"; `docs/HOW-WE-BUILD.md:228` adds "one that changes an approved picture, changes or drops a feature, or changes a rule"; V3/13:18 "which one wins is decided case by case: ask me each time it comes up" (old app vs new design).
- Why it matters: V3's list drops data loss and product decisions, the two riskiest. The `principle-never-block-on-the-human` local line quotes the CLAUDE.md list, so it already disagrees with V3.
- Options: A. V3's four. B. CLAUDE.md's six. C. One list in CLAUDE.md (money, logins/secrets, live changes, real-device tests, possible data loss, dropping a feature or changing an approved picture). Everything else is Claude's call, logged.
- Pick: C, because data loss and feature drops cannot be undone, and V3's own hard rules and "Nothing lost" imply them. Case against: a longer list means more stops.

### F7-11 V3's builder "makes no real choices" vs "flexible on how"

- Kind: over-constraint
- Severity: medium
- Status: NEW
- Skill says: V3/04:84 "The builder (currently Sonnet) makes no real choices: if the plan seems wrong or unclear, it asks the manager".
- Our rule / other skill says: V3/05:135 "How to build it is left to the AI: if it finds a better approach ... it can switch"; V3/05:153 "Freedom matches risk"; `.claude/agents/builder.md:25` "Stop and report (do not guess) when ..." (a long list); `docs/METHOD-v2.md:45-54` "Must never happen" lines in every spec, while V3/01:39 says "Hard 'must not' rules in specs held the AI back in practice".
- Why it matters: /implement and /tdd assume the implementer chooses the how. Our builder file and V3's management tab forbid it, while V3's spec tab allows it.
- Options: A. The builder asks about everything unclear. B. The builder decides the how freely. C. "Freedom matches risk": the builder decides the how inside its files, says so in its report, and stops only for data, hot files, money, secrets and spec-vs-picture clashes.
- Pick: C, because builder.md's stop list already matches the risky cases. Case against: Sonnet slips more, and free choices can drift from the shared parts (the reuse gate catches some of that).

## Status, reports and messages

### F7-12 The status line: every message, morning and evening, every hour, or at the end of work

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S06, 16-0007), but the clash line misquotes V3 (see audit table)
- Skill says: V3/16:192-197 "Check-in: every hour, a one- or two-line update" and "Full status: when a piece of work ends ... three lines: Status, Time left, Needs you".
- Our rule / other skill says: `CLAUDE.md:41` "start every message to the owner with `Status:`, `Time left:` (this phase and the whole project, each marked measured, estimate or not known yet) and `Needs you:`"; `docs/METHOD-v2.md:133` "Morning and evening: the status line".
- Why it matters: /ketchup, /handoff and any reporting skill need one rule. "Every message" makes every one-line answer carry three lines. V3 deliberately reserves them for the end of work.
- Options: A. Every message (CLAUDE.md). B. V3: short check-ins, three lines at the end of a piece of work, and Needs you repeated until answered. C. B, plus the three lines at the start of every new chat.
- Pick: B, because it is newer and saves tokens. Case against: the owner set "every message" so they never miss a Needs you. V3 keeps that through "repeated in every message until I answer".

### F7-13 Report length caps disagree, and some cannot be met

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: V3/04:47 "Helper reports are 15 lines at most, summaries under 20, reviews under 25."
- Our rule / other skill says: `rules/sessions.md:17` "helper reports under 15 lines"; `.claude/agents/builder.md:52` "under 150 words + the ticked checklist" (18 items, so at least 18 lines); `.claude/agents/reviewer.md:26` "under 250 words ... one numbered fix list with everything in it"; `.claude/agents/phase-manager.md:25` "under 120 words"; `rules/testing.md:18` "End-of-work report: 3 to 5 lines"; `docs/METHOD-v2.md:132` the build report has "by scenario, with proof links, the exact steps to test ..., open issues, time against estimate, 'how you can help'", which does not fit 3 to 5 lines; V3/16:246 "Test steps ... at most three short lines".
- Why it matters: the reviewer cap can cut findings ("everything in it" vs 250 words). The builder cannot meet 15 lines with an 18-item checklist.
- Options: A. Keep all caps. B. One cap table per report kind. C. Caps are guides: Claude may run over when a finding or proof would otherwise be cut, and says why.
- Pick: C, because V3/01:219 already turned word limits into guides. Case against: helper reports inflate the manager's context.

### F7-14 "Short lines": twelve words vs twenty

- Kind: over-constraint
- Severity: low
- Status: NEW
- Skill says: V3/16:205 "Aim for 20 words or fewer per sentence. This is a guide, not a hard limit"; V3/01:219 "A strict 20-word limit for everything | Only for writing meant for Claude, and only as a guide".
- Our rule / other skill says: `rules/building.md:23` and `docs/METHOD-v2.md:40` "a rule or a must-never line is ... about twelve words".
- Why it matters: /technical-writing and /writing-for-agents will apply one number. Twelve words often forces the reason out of a rule, but V3/04:86 wants every hard rule to give its reason.
- Options: A. 12. B. 20 as a guide (V3). C. No number: one idea per line, with the reason kept.
- Pick: B. Case against: longer rule lines cost tokens in every session.

## Tests and release

### F7-15 Full test runs: every save vs nightly, and 20 of 20 vs dropped

- Kind: rule-clash
- Severity: high
- Status: ALREADY-LISTED (S11, 01-0056), but the clash line names the wrong opponent
- Skill says: V3/01:138 and V3/05:145 "Full checks every time work is saved ... in parallel".
- Our rule / other skill says: `CLAUDE.md:26` "chromium on each merge; ipad-webkit nightly and before each release; 20 of 20 before a merge"; `rules/testing.md:11-12` fast set on merge, full set nightly; `docs/HOW-WE-BUILD.md:242` "Only one ipad-webkit suite at a time on this PC (measured 14 Nov ... 9 of 20 failures)"; `docs/METHOD-v2.md:33,60` "20 of 20 before a merge", "one iPad-size test run at a time"; rule-changes 2b answer 1.5 "20 of 20 before a merge no longer holds: ok"; `.claude/agents/builder.md:19` runs spec files on ipad-webkit per task.
- Why it matters: the S11 clash sets V3 against /implement ("full suite once at the end"). The bigger clash is with our own owner setting and a measured hardware limit: parallel full runs on the PC failed. "20 of 20" is still in CLAUDE.md, but the owner dropped it on 26 Nov.
- Options: A. Full set on every push in CI (hosted machines, in parallel), with targeted tests locally. B. Keep nightly. C. A, plus Claude chooses the repeat count by risk (the 2b rule: many repeats for Pencil, boxes, bars and ink).
- Pick: C, because it meets V3's goal without the PC limit, and it is what the owner approved in 2b. Case against: CI minutes. Check whether the plan's free minutes cover a 33 to 43 minute full set on every push (money rule).

### F7-16 The owner's tests: once per phase vs after each small group of fixes vs per scenario

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/05:149 "One big-picture test on the real device per phase, not per task."
- Our rule / other skill says: `CLAUDE.md:47` "after each small group of fixes, ask for a 5-minute iPad check"; `docs/METHOD-v2.md:151` "Verified <date>: the owner's yes by scenario is in the issue thread of the part"; `CLAUDE.md:37` statuses include Verified per part.
- Why it matters: /pr, /triage and the verify step need to know when to ask the owner. Per-part Verified cannot happen if the owner tests once per phase.
- Options: A. Once per phase (V3). B. Per part, by scenario (METHOD). C. Once per phase for the full test, plus an optional 5-minute check that Claude offers only when a fix touches touch, Pencil or layout (things CI cannot see).
- Pick: C. Case against: the "Verified" status per part loses its meaning, so analyze must change.

### F7-17 Status labels: six program-set states vs two labels

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: V3/05:147 "Two labels. 'Built' is set by a program, once the work is merged and every check passes. 'Passes' is set only by you".
- Our rule / other skill says: `CLAUDE.md:37` "Draft, Confirmed, Building, Built, Verified, Live"; `docs/METHOD-v2.md:150` "Built: every scenario test green 20 of 20 and analyze clean" (not "merged"); 2b 2.8 "analyze clean only for the files a part changes".
- Why it matters: /to-tickets writes "Status: ready-for-agent" (Matt), and the analyze program sets our six states. A skill that writes "Passes" or "ready-for-agent" adds a seventh vocabulary.
- Options: A. Our six. B. V3's two. C. Our six, mapped in the glossary ("Passes" = Verified), and skills never write a status by hand.
- Pick: C. Case against: two names for one thing break "one word for one thing" (V3/16:205).

### F7-18 Feedback in batches vs one issue at a time within a day

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/04:19 "Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time."
- Our rule / other skill says: `docs/METHOD-v2.md:66` S3 "within one working day an issue exists ... a red test exists, and only then is the code changed"; `rules/testing.md` "Small issues found during testing get fixed right away" (`rules/building.md:8`).
- Why it matters: /triage and /diagnosing-bugs act per issue. V3 waits for the whole batch.
- Options: A. Batch everything. B. Per issue. C. File each issue at once (nothing lost), fix in a batch after the owner's test round, but a red test or data-loss bug is fixed at once (stop the line).
- Pick: C. Case against: a batch delays small easy fixes.

## Where things live

### F7-19 Handoffs: in the branch, in Claude Docs, or in /tmp

- Kind: rule-clash
- Severity: high
- Status: ALREADY-LISTED (S06, 04-0040), but our own sessions.md rule is not named
- Skill says: V3/04:73 "Handoffs live in Claude Docs, one doc each, not in Notion."
- Our rule / other skill says: `rules/sessions.md:4` "a dossier file `HANDOFF-<task>.md` in the branch is the handoff"; `CLAUDE.md:50` "docs/STATE.md always current; the owner only types 'continue'" (docs/CONTINUITY.md); Matt `/handoff` "Save to the temporary directory"; `CLAUDE.md:63` "No Claude artifacts for the owner's reading; the site renders the repo".
- Why it matters: a builder helper (Sonnet, in a worktree) may not have the Claude Docs connector, and the next builder needs the dossier on the branch. "Follows V3" breaks the 80K builder relay.
- Options: A. Claude Docs for everything (V3). B. The repo for everything (CLAUDE.md). C. Builder-to-builder relays stay as `HANDOFF-<task>.md` on the branch. Chat-to-chat handoffs for the owner's planning and design work go to Claude Docs. /handoff never writes to /tmp alone.
- Pick: C, because each reader gets the handoff where it already works. Case against: two homes for handoffs.

### F7-20 Decisions and open points: DECISIONS.md, PENDING.md, Claude Docs + Notion, ADRs, or a wiki

- Kind: rule-clash
- Severity: high
- Status: ALREADY-LISTED in part (S32 vs /chief-of-staff; S04 vs ADRs), but the clash with DECISIONS.md and M-N6 is missing
- Skill says: V3/04:71 "decisions go straight into their real home: the workflow doc (Claude Docs) and its Notion copy"; V3/04:92 "One file of open points"; Matt /domain-modeling writes `docs/adr/` and `GLOSSARY.md`; pstack/Matt /chief-of-staff "a wiki the next session can read".
- Our rule / other skill says: `CLAUDE.md:3` "log it in docs/DECISIONS.md 'Decisions to review'"; `.claude/agents/phase-manager.md:27` "Write 'Needs you' in docs/PENDING.md"; `docs/METHOD-v2.md:52` M-N6 "A second copy of a list kept by hand (specs, bugs, state) that can drift from the repo"; `docs/METHOD-v2.md:165` "Notion (only on the owner's word, with a cost check)".
- Why it matters: up to five homes for one decision. That is the exact drift M-N6 forbids. The S04 and S32 lines say "follow V3" without saying where in the repo ADRs go relative to DECISIONS.md.
- Options: A. App decisions in DECISIONS.md, workflow decisions in the workflow doc. ADRs, wiki and PENDING are not used. B. Adopt ADRs and drop DECISIONS.md. C. A, with /domain-modeling and /chief-of-staff pointed at DECISIONS.md and docs/STATE.md as their "ADR" and "wiki", and the open-points file = DECISIONS.md "Decisions to review".
- Pick: C. Case against: Matt's ADR format (one file per decision) is easier to link than one long file.

### F7-21 Pages for the owner: Claude artifacts vs "no Claude artifacts"

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: V3/13:37 "Every page for me (a picture for a yes, a plan, a report) is a private Claude Artifact I can comment on."; V3/13:111 "Pages for me are Artifacts".
- Our rule / other skill says: `CLAUDE.md:63` "No Claude artifacts for the owner's reading; the site renders the repo."; but `rules/planning.md:4` "a clickable mock-up (e.g. a Claude artifact)" and `docs/HOW-WE-BUILD.md:213` "a small mock-up (an artifact or a picture)".
- Why it matters: /prototype, /to-questionnaire and /ketchup make pages. CLAUDE.md forbids artifacts, while planning.md and V3 require them.
- Options: A. Artifacts for mock-ups, pickers and questionnaires (things the owner comments on). The repo site for specs, state and reports. B. No artifacts. C. Artifacts everywhere (V3).
- Pick: A, because the two rules then cover different jobs. Case against: a decision made in an artifact comment must still reach the repo, or it is lost.

### F7-22 State file and paths: STATE.md vs BUILD-STATE.md; Windows paths in a cloud session

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: (skills use the cwd and POSIX `/tmp`.)
- Our rule / other skill says: `.claude/agents/phase-manager.md:3,10,20` "docs/BUILD-STATE.md" vs `CLAUDE.md` "docs/STATE.md (the one live state file)"; `.claude/agents/phase-manager.md:8` "Fable (the main chat) planned the phase" (lean mode is Opus); `docs/HOW-WE-BUILD.md:236,249` "C:\Users\pc\Downloads\ln-<name>"; `AGENTS.md:11` reports folder on `C:\`; `docs/HOW-WE-BUILD.md:233,243` "pull request #5" (STATE says #70 merged and no PR open).
- Why it matters: a merged skill run by phase-manager writes to a file nobody reads. Cloud sessions have no C: drive, and `gh pr` is refused here, but STATE.md:11's release flow says "merge the pull request".
- Options: A. Finish 2b section 5 (it already lists these fixes). B. Mark phase-manager "not used". C. A, plus one line in CLAUDE.md: "paths in examples are Windows; in a cloud session use the repo root".
- Pick: C. Case against: none worth naming, since this is cleanup.

### F7-23 Rules point into the archive that CLAUDE.md forbids reading

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: n/a.
- Our rule / other skill says: `CLAUDE.md:67` "Never read docs/ARCHIVE.md or docs/archive/ during work"; but `.claude/agents/reviewer.md:19` "First-look bar (the usual case; docs/archive/plans/phase-plan.md section 4)"; `rules/sessions.md:3` "(docs/archive/plans/phase-plan.md)"; `docs/HOW-WE-BUILD.md:184`.
- Why it matters: the reviewer is told to use a bar defined in a file it may not open. /mp-code-review inherits that gap.
- Options: A. Copy the first-look bar into rules/quality.md (it is mostly there, at line 32) and drop the archive links. B. Allow reading that one file.
- Pick: A. Case against: none really.

## Design rules

### F7-24 The design system in our rules is the one V3 replaced

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: V3/13:42 "The new design (Sketchbook system, its tokens and the approved pictures) wins on a clash"; clash log V3/13:48-60: blue accent replaces violet, "no glass", "I removed Sepia", Atkinson Hyperlegible, own drawings replace Lucide rail icons, "toasts ... only Undo and problems".
- Our rule / other skill says: `rules/architecture.md:38,40` glass frame and "Accent (violet)"; `rules/quality.md:24` DoD "light, dark and sepia"; `rules/testing.md:7` "all three themes (Day, Night, Sepia)"; `.claude/agents/builder.md:44` "(Sepia and PC at the release bar)"; `docs/HOW-WE-BUILD.md:261` "Lucide icons only"; `rules/quality.md:25` "visible feedback on every change".
- Why it matters: /design-check, /prototype and the reviewer will judge screens against opposite bars. A builder following quality.md would add the Sepia theme that the owner removed.
- Options: A. V3 wins: update architecture.md, quality.md, testing.md and builder.md at the next phase end. B. Old rules stay until the Sketchbook migration is planned as a phase. C. B, but add one line now: "for new screens, V3 Design wins; old screens keep the old system until their migration part".
- Pick: C, because it avoids a mid-phase rule change and stops new work on a dead design. Case against: two design systems live at once for a while.

### F7-25 Order of planning: picture first vs spec first

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/04:103 "Specs, then a picture, then build ... Once you approve them, it shows you a picture".
- Our rule / other skill says: `rules/planning.md:3-4` "The order inside a phase is fixed: artifact, plan with Fable, build ..." and "Artifact first: before any new screen ... a clickable mock-up"; `docs/HOW-WE-BUILD.md:213` "No approved picture, no build".
- Why it matters: /prototype (S05) and /to-spec (S07) are ordered differently depending on which text you follow.
- Options: A. Spec first (V3). B. Picture first (planning.md). C. Claude picks by the task: picture first when the look is the question, spec first when the behaviour is. Both are approved before the build.
- Pick: C, because V3/04:113 already says "The picture fits the case". Case against: a fixed order is easier to check.

### F7-26 Confirm sheet row by row vs one yes

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/01:212 "A confirm sheet answered row by row | One confirm sheet, one yes | Row by row was slow and tiring."
- Our rule / other skill says: `docs/METHOD-v2.md:65,100` "answers 'row 4: explain again' ... no task is created until all 9 rows are Yes"; `CLAUDE.md:12` "confirm sheet"; V3/04:112 itself: "you answer each point with 'Yes', 'Explain again' or 'Change to…'" (V3 contradicts itself); 2b 2.7 "The owner's yes to the big spec replaces the question sheet and the confirm sheet".
- Why it matters: /to-questionnaire and /to-spec will produce a row-by-row sheet or a single read-back.
- Options: A. One yes for the whole spec (V3 dropped table + 2b). B. Row by row. C. One read-back sheet. The owner says "yes" or names only the rows to change.
- Pick: C, because it is one yes in the normal case and still lets one row be fixed. Case against: analyze checks "no open row", so it needs a small change.

## Rules that block good judgment

### F7-27 "A helper reads no more than the files its brief names" (M-N7)

- Kind: over-constraint
- Severity: medium
- Status: NEW
- Skill says: V3/04:102 "Look first: at the start of planning, Claude decides for itself whether the existing app needs checking first, and how much"; V3/01:217 dropped "read the code first" because "Claude does it anyway".
- Our rule / other skill says: `CLAUDE.md:67` and `docs/METHOD-v2.md:53` "M-N7 A helper reading more than the files its brief names"; `.claude/agents/builder.md:10` "search first" (which already reads beyond the brief).
- Why it matters: /how, /why, /blast-radius, /diagnosing-bugs and the thermo reviewers must read beyond the diff to work, so M-N7 makes them break a must-never. Builders already "search first".
- Options: A. Keep M-N7 strict. B. Drop it. C. Reword: "a helper starts from the files its brief names. It may search and read more when needed, and it names the extra files in its report."
- Pick: C, because it keeps the token goal and allows investigation. Case against: briefs get lazier when helpers can find things themselves.

### F7-28 "Use plan mode (no file changes) while discussing"

- Kind: over-constraint
- Severity: low
- Status: NEW
- Skill says: Matt /grill-with-docs writes GLOSSARY and ADRs "the moment they crystallise"; V3/04:71 "Nothing lost: decisions go straight into their real home".
- Our rule / other skill says: `rules/planning.md:6` "Use plan mode (no file changes) while discussing"; `CLAUDE.md:50` "small commits pushed after each step; docs/STATE.md always current".
- Why it matters: in plan mode Claude cannot save decisions or STATE during a long planning talk, so a usage-limit cut loses them.
- Options: A. Keep plan mode. B. Allow writes to docs only (STATE, DECISIONS, the draft spec), with no code changes. C. B, and Claude decides when to save, at least at each confirmed group.
- Pick: C. Case against: plan mode is a hard guard against accidental code edits.

### F7-29 Rules change only at a phase end, but V3 adds rules daily and the skills merge is itself a rule change

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: V3/01:119 "Lessons. Add anything new to this workflow doc"; V3 entries "Added 8 Dec", "Added 9 Dec" throughout.
- Our rule / other skill says: `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase"; `docs/METHOD-v2.md:50` M-N4; `rules/phase-end.md:4`.
- Why it matters: installing these skills (which auto-load, for example the principle-* files) changes how Claude works, which is a rule change. If a phase is running, that is M-N4. `docs/tools/pstack/LOCAL-CHANGES.md` says "Installed on the skills branch only; not merged into main", which is right. Keep it that way until a phase end.
- Options: A. Merge skills to main only at a phase end with the owner's yes. B. Treat skills as tools, not rules. C. A, and let the owner try them on the skills branch meanwhile.
- Pick: C. Case against: the owner's daily V3 updates show the owner prefers changing as they learn.

### F7-30 V3's "every new skill via /skill-creator with evals first" vs the local edits

- Kind: local-edit
- Severity: low
- Status: NEW
- Skill says: V3/01:170,202 "A skill is treated like a spec: it is done when its tests prove it works"; "Update, tests first ... write 3 tests for those gaps, and only then draft SKILL.md".
- Our rule / other skill says: `docs/tools/pstack/LOCAL-CHANGES.md` section "Changes to their files" (8 local lines, no evals named).
- Why it matters: the local lines (for example "never delete a test" inside /correct) have never been tested to see whether Claude follows them.
- Options: A. Run 2 or 3 evals per edited skill before merge. B. Accept as is. C. Evals only for the skills whose local line guards a hard rule (correct, principle-test-behavior, thermo-nuclear-review).
- Pick: C. Case against: eval runs cost tokens.

## Audit of every `- **Clash:**` line (23)

| #   | Where                      | Stated resolution                    | Correct?           | Cite right?                                                                                                                                                                            | Note                                                                                                                                                                                                                                                                                     |
| --- | -------------------------- | ------------------------------------ | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | S01 04-0022                | follow V3 (two fails)                | Misframed          | Quote exists (implement-spec/SKILL.md:15)                                                                                                                                              | /implement-spec delegating debugging does not contradict "manager takes over": the manager can take over through an Opus subagent, as phase-manager.md:16 does. The real clash is 2 vs 3 fails with CLAUDE.md:24 (F7-01), and that is not named.                                         |
| 2   | S02 01-0033                | follow V3                            | OK                 | OK (ask-matt/SKILL.md:19)                                                                                                                                                              |                                                                                                                                                                                                                                                                                          |
| 3   | S03 16-0019                | V3 in chat                           | OK for V3 vs Matt  | OK                                                                                                                                                                                     | Leaves CLAUDE.md:45 "2 to 5 questions at once" and speckit-clarify unnamed (F7-09).                                                                                                                                                                                                      |
| 4   | S04 09-0018..0029          | follow V3                            | Partly             | Range is colour notes, which is fine                                                                                                                                                   | Does not say where the decisions go (ADR vs DECISIONS.md, M-N6) (F7-20).                                                                                                                                                                                                                 |
| 5   | S04 14-0012                | follow V3                            | OK                 | Weak: 14-0012 is only the heading "#### History". The text is 14-0013 "Looks and rules tried, then removed or replaced."                                                               | Cite 14-0013 (and 08-0149 "Never delete a look").                                                                                                                                                                                                                                        |
| 6   | S05 13-0074                | V3 for owner pictures                | OK                 | OK                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                          |
| 7   | S05 08-0149..0154, 15-1375 | follow V3                            | OK                 | OK                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                          |
| 8   | S06 16-0007                | three lines first, then ketchup      | Resolution OK      | **Wrong**: says "V3 says every report starts with Status, Time left and Needs you". V3 16-0007 says the three lines come "when a piece of work ends". "Every message" is CLAUDE.md:41. | Same error in notes/P1.md:6 (F7-12).                                                                                                                                                                                                                                                     |
| 9   | S06 04-0040                | follow V3 (Claude Docs)              | Incomplete         | OK                                                                                                                                                                                     | Contradicts rules/sessions.md:4 `HANDOFF-<task>.md` in the branch (F7-19).                                                                                                                                                                                                               |
| 10  | S11 01-0055                | follow V3                            | Partly             | OK (tdd/SKILL.md:32)                                                                                                                                                                   | Writing tests per ticket by Opus need not be "horizontal" across the whole spec. Builder.md:17 still says the builder writes tests (F7-06). Should cite the owner's Q5 of 26 Nov.                                                                                                        |
| 11  | S11 05-0007                | follow V3                            | Same as #10        | OK (implement-spec/SKILL.md:31)                                                                                                                                                        |                                                                                                                                                                                                                                                                                          |
| 12  | S11 01-0056                | follow V3                            | Misframed          | Quote OK (implement/SKILL.md:13)                                                                                                                                                       | /implement's local "full suite at the end" and V3's "full checks on every save" (CI) can coexist. The real clash is CLAUDE.md:26 nightly and the measured one-ipad-webkit limit (F7-15).                                                                                                 |
| 13  | S25 16-0011                | follow V3                            | OK                 | OK                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                          |
| 14  | S27 CLAUDE.md              | follow ours                          | OK                 | OK (CLAUDE.md:50)                                                                                                                                                                      |                                                                                                                                                                                                                                                                                          |
| 15  | S32 04-0038                | follow V3                            | Incomplete         | OK                                                                                                                                                                                     | V3's home is Claude Docs + Notion. Ours is docs/DECISIONS.md, and METHOD-v2:165 says Notion only with a cost check (F7-20).                                                                                                                                                              |
| 16  | S33 16-0019                | follow V3                            | OK                 | OK (loop-me/SKILL.md:8)                                                                                                                                                                | Same gap as #3.                                                                                                                                                                                                                                                                          |
| 17  | S37 01-0037                | follow V3                            | OK                 | OK                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                          |
| 18  | S38 04-0015                | Opus, no effort field                | Incomplete         | OK                                                                                                                                                                                     | No effort field does not mean medium. Add `effort: medium` to the thermo agents (F7-04).                                                                                                                                                                                                 |
| 19  | S38 04-0048                | removed test always reported         | OK                 | OK (item 4 of 04-0048)                                                                                                                                                                 |                                                                                                                                                                                                                                                                                          |
| 20  | S39 04-0048                | local line                           | OK                 | **Partly wrong**: "rules change only with the owner's OK" is not in V3 04-0048 (its four hard rules are money, secrets, live changes, tests). It is CLAUDE.md:51 / METHOD M-N4.        | Cite CLAUDE.md:51 for that half.                                                                                                                                                                                                                                                         |
| 21  | S40 01-0054                | name it verify-app                   | OK as a precaution | Unverified claim: "Claude Code has its own /verify". No /verify is in this session's skill list (there is a built-in /run).                                                            | Check before relying on it. The rename is harmless either way.                                                                                                                                                                                                                           |
| 22  | S42 04-0017                | CLAUDE.md for builds                 | Incomplete         | OK                                                                                                                                                                                     | Readers are not "builds", so the gap stays open (F7-02).                                                                                                                                                                                                                                 |
| 23  | S45 04-0048                | two left out, "six got a local line" | Count **wrong**    | OK                                                                                                                                                                                     | Only **five** principle-* skills carry a local line (experience-first, never-block-on-the-human, redesign-from-first-principles, subtract-before-you-add, test-behavior-not-implementation). LOCAL-CHANGES.md lists 8 files in total, including correct and the two verification skills. |

Missing clash lines (no `Clash:` line exists, but a real clash does): F7-05 Fable, F7-08 30K tokens, F7-10 the ask list, F7-21 artifacts, F7-24 design system, F7-26 confirm sheet, F7-27 M-N7. None of the combined workflow's clash lines compares V3 with CLAUDE.md, except S27 and S42.

## README and notes/P1.md facts

- README "Every one of Matt's 40 skills has a section": 40 names in S01 to S36. This matches `docs/tools/matt-pocock-skills/LOCAL-CHANGES.md:8` "40 skills". **Correct.**
- README "every pstack skill we kept (42; sections S37 to S45, plus /ketchup in S06 and /bro in S25)": 3+4+2+2+1+2+2+2+22 = 40, plus ketchup and bro = 42. This matches SKILLS.txt (42 lines). **Correct.**
- README V3 block counts per section: sum 3445, which equals the unique anchors in docs/combined-workflow (3445). The per-section counts I checked (S01 45, S04 343, S05 1172, S06 72, S07 490, S12 737, S26 330, S99 26 and the rest) all match. **Correct.**
- README "Every word of V3 is here, word for word": not checked word by word (out of scope). The anchor total matches the README.
- P1.md:6 (S06): same misquote as clash #8. "V3 says every report starts with Status, Time left and Needs you" is wrong. That is CLAUDE.md. **Wrong fact.**
- P1.md:19 (S38): "/thermos runs two Opus reviewers side by side". This matches thermos/SKILL.md (parallel, `model: "opus"`). Correct, but "Opus at medium" is not enforced (F7-04).
- P1.md:33 (S40): "Claude Code has its own /verify". **Unverified** (see #21).
- P1.md:56 (S45): "six got a local line". **Wrong: five** principle skills (see #23).
- P1.md:28 (S39): cites 04-0048 for "rules change only with the owner's OK". **Wrong cite** (CLAUDE.md:51).

## Severity count

High 12 (F7-00, 01, 05, 06, 08, 09, 10, 15, 19, 20, 21, 24). Medium 12 (F7-02, 03, 07, 11, 12, 16, 18, 22, 25, 26, 27, 29). Low 7 (F7-04, 13, 14, 17, 23, 28, 30). Total 31 findings. Clash-line audit: 23 lines; 2 wrong quotes or cites (#8, #20), 1 wrong count (#23), 1 weak cite (#5), 1 unverified claim (#21), 7 misframed or incomplete (#1, 4, 9, 12, 15, 18, 22). P1.md: 3 wrong facts and 1 unverified; README counts correct.

Checked: CLAUDE.md, rules/architecture.md, building.md, global.md, phase-end.md, planning.md, quality.md, scalability.md, security.md, sessions.md, testing.md, docs/METHOD-v2.md, AGENTS.md, docs/HOW-WE-BUILD.md, .claude/agents/builder.md, phase-manager.md, reviewer.md, thermo-_.md (front matter), V3 01, 02, 03, 04, 05, 06, 07, 16 (full), 13 (lines 1 to 60 and 100 to 125), 08/12/14 (grepped), docs/plans/rule-changes-2026-11-26.md, docs/combined-workflow/README.md, all 23 Clash lines, notes/P1.md, docs/tools/pstack/LOCAL-CHANGES.md; skill files spot-checked for quotes: implement-spec, ask-matt, grilling, domain-modeling (+ADR-FORMAT), prototype (+UI.md), handoff, claude-handoff, tdd, implement, wait-what, git-guardrails-claude-code, chief-of-staff, loop-me, correct, ketchup, thermos, speckit-clarify, speckit-implement, the five principle-_ local lines, create/maintain-verification-skill.
