# F6: overlaps and opposite advice across Matt, pstack, speckit and our agents

Scope: same job done by two or more skills or agents, opposite advice, auto-trigger collisions, and the pstack skills left out. Paths are relative to the repo copy `wt/` unless they start with `up/` (the pstack upstream copy). "S" = `.claude/skills/`.

Skill families by job (from the front matter, then read in full where they overlap):

| Job                | Matt                                                             | pstack                                                                                                           | speckit                      | Ours                                                         |
| ------------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------ |
| Asking / grilling  | grilling, grill-me, grill-with-docs, loop-me, to-questionnaire   | (interrogate, left out)                                                                                          | clarify, specify (3 markers) | CLAUDE.md "When you must ask", METHOD-v2 questionnaire       |
| Restating          | wait-what                                                        | bro, in-your-own-words, reframe, sharpen                                                                         | -                            | "what I heard" (CLAUDE.md)                                   |
| Specs              | to-spec                                                          | architect                                                                                                        | specify, plan, checklist     | docs/features/_TEMPLATE.md (two layers)                      |
| Tickets / tasks    | to-tickets, wayfinder                                            | -                                                                                                                | tasks, (converge, disabled)  | phase page, part cards                                       |
| Tests              | tdd                                                              | principle-test-behavior, principle-sequence-verifiable-units, (tdd, left out)                                    | tasks ("tests optional")     | builder step 2, rules/testing.md                             |
| Implementation     | implement, implement-spec                                        | -                                                                                                                | (implement, disabled)        | builder, phase-manager                                       |
| Code review        | mp-code-review                                                   | thermos, thermo-nuclear-review, thermo-nuclear-code-quality-review, blast-radius, deslop                         | analyze                      | reviewer, outside auditors; built-in /code-review, /simplify |
| Architecture       | codebase-design, improve-codebase-architecture                   | architect, how, principle-foundational-thinking, -minimize-reader-load, -laziness-protocol, -redesign, -subtract | plan                         | rules/architecture.md                                        |
| Domain model       | domain-modeling                                                  | principle-model-the-domain, reframe                                                                              | clarify (terminology)        | docs/DECISIONS.md, owner-decisions.md                        |
| Debugging          | diagnosing-bugs                                                  | principle-fix-root-causes, principle-attack-the-premise, why                                                     | -                            | escalation ladder                                            |
| Writing            | wait-what, writing-for-agents, writing-beats/fragments/shape, pr | unslop, technical-writing, bro                                                                                   | -                            | CLAUDE.md plain words, Status line; plugin humanizer         |
| Handoff / catch-up | handoff, claude-handoff, chief-of-staff                          | ketchup, (recall, left out)                                                                                      | -                            | /next, STATE.md, HANDOFF-<task>.md dossier                   |
| Proof              | -                                                                | principle-prove-it-works, create/maintain-verification-skill, benchmark-checklist, principle-explain-the-number  | checklist                    | "Proof before done", builder checklist                       |
| Prototypes         | prototype                                                        | principle-exhaust-the-design-space, architect                                                                    | -                            | "Artifact first", approved pictures                          |
| Retro / lessons    | retro, chief-of-staff                                            | correct, principle-encode-lessons-in-structure, (reflect, left out)                                              | -                            | phase-end retrospective, weekly card                         |
| Context / tokens   | chief-of-staff, implement-spec                                   | principle-guard-the-context-window                                                                               | -                            | CLAUDE.md "Tokens", "Windows"                                |
| Triage             | triage                                                           | -                                                                                                                | -                            | GitHub Issues = bugs, IDEAS.md                               |

---

## A. Asking and restating

### Four different rules for how many questions to ask at once

- Kind: skill-vs-skill
- Severity: high
- Status: NEW (S03 lists only V3 vs /grilling; the CLAUDE.md, speckit-clarify and speckit-specify sides are not listed)
- Skill says: `S/grilling/SKILL.md:8` "Ask the whole frontier in one round"; `S/speckit-clarify/SKILL.md:144` "Present EXACTLY ONE question at a time." (and "Maximum of 5 total questions across the whole session"); `S/speckit-specify/SKILL.md:232` "Present all questions together before waiting for responses" (max 3); `S/loop-me/SKILL.md:8` "a round of questions at a time"
- Our rule / other skill says: `CLAUDE.md:45` "When you must ask: 2 to 5 questions at once"; V3 `docs/tools/matt-pocock-skills/merge/v3-source/16-principles-personal-preference.md:35` "in chat, ask one question at a time. In an artifact ... a doc ... ask several questions together."
- Why it matters (plain words, 1-2 lines): Claude gets five different answers to "how many questions now?", depending on which file loaded last. The owner's newest word (V3, 9 Dec) also contradicts CLAUDE.md (22 Nov).
- Options: A follow V3: one at a time in chat, a full round in a doc; update CLAUDE.md at the phase end / B keep CLAUDE.md's 2 to 5 / C V3 placement rule plus one shared format taken from speckit-clarify (full question ending in "?", one "why it matters" line, recommended option first, "yes" accepts it); the cap is per round, not per session, and Claude may bundle tightly linked questions when splitting them would force a guess.
- Pick: C, because V3 is the owner's latest word and speckit-clarify has the best single-question format for a beginner; grilling's "until the frontier is empty" beats clarify's hard cap of 5. Case against: changing CLAUDE.md is a rule change and waits for the phase end.

### Ask the owner, or never block on the owner: skills give opposite advice

- Kind: skill-vs-skill
- Severity: medium
- Status: NEW
- Skill says: `S/principle-never-block-on-the-human/SKILL.md` "Don't ask 'should I do X?' Do X, explain why."; `S/diagnosing-bugs/SKILL.md:98` "Don't block on it; proceed with your ranking if the user is AFK."
- Our rule / other skill says: `S/grilling/SKILL.md:30` "Do not act on it until the user confirms"; `S/to-tickets/SKILL.md:56` "Iterate until the user approves the breakdown."; `S/tdd/SKILL.md:22` "confirm them with the user. No test is written at an unconfirmed seam."; `S/to-spec/SKILL.md:17` "Check with the user that these seams match their expectations."; `CLAUDE.md:44` "Do it yourself: ask the owner only for money, logins and Supabase ..."
- Why it matters: the owner is a beginner. Ticket size and test seams are technical calls the owner cannot judge, but three Matt skills stop and wait for them.
- Options: A planning talk = ask (grilling), build = never block (the principle); seams and ticket sizes are Opus's call, logged in DECISIONS.md / B follow each skill as written / C A, and Claude may still show a technical pick to the owner in one line when it changes what the owner will see
- Pick: C, because it keeps the CLAUDE.md "Do it yourself" list as the single referee and still lets Claude show its reasoning. Case against: the owner loses a chance to learn about seams; the "How you can help" line can offer that instead.

### "What I heard" in the owner's words vs /in-your-own-words in Claude's words

- Kind: rule-clash
- Severity: low
- Status: NEW (S37 lists only when it runs, not this)
- Skill says: `S/in-your-own-words/SKILL.md:6` "Restate in your own words what you think the user's goals are"
- Our rule / other skill says: `CLAUDE.md:35` "five lines of 'what I heard', in the owner's words"
- Why it matters: the owner's words stop drift; Claude's own words expose a misunderstanding. Both help, and each rule forbids the other.
- Options: A owner's words only / B Claude's words only / C four lines in the owner's words for _what_, one line in Claude's words for _what you are really after_; Claude may add the fifth line only when the goal is not obvious
- Pick: C, because it catches the misunderstanding the owner's words hide. Case against: one more line to read.

### /bro and /wait-what do the same job in opposite styles

- Kind: duplicate
- Severity: low
- Status: ALREADY-LISTED (S25, for V3 vs STE; the bro-vs-wait-what duplicate is new)
- Skill says: `S/bro/SKILL.md:6` "Stop using jargon ... like one human talking to another"; `S/wait-what/SKILL.md:7` "talk in ASD-STE100 Simplified Technical English, and use the ubiquitous language from `GLOSSARY.md`"
- Our rule / other skill says: `CLAUDE.md:34` "Owner is a beginner: plain words"; no `GLOSSARY.md` exists in the repo
- Why it matters: both re-say the last message; one is chatty plain English, the other is controlled STE with a glossary we do not have.
- Options: A keep /bro for the owner, drop /wait-what / B keep both / C keep /bro; turn /wait-what into "re-pitch with one line of context, then /bro's voice"
- Pick: C, because the "give context first" part of /wait-what is the useful bit. Case against: it edits a Matt file (log it in LOCAL-CHANGES).

---

## B. Specs, tasks and the Spec Kit pipeline

### Spec Kit plan/tasks/analyze/checklist assume a folder of files; our spec is one file

- Kind: missing-dependency
- Severity: high
- Status: NEW (Spec Kit is not in the combined workflow)
- Skill says: `S/speckit-specify/SKILL.md:85` "Specs live under the default `specs/` directory"; `S/speckit-plan/SKILL.md:70` "Phase 1: Generate data-model.md, contracts/, quickstart.md"; `S/speckit-analyze/SKILL.md:80` "Abort with an error message if any required file is missing" (spec.md, plan.md, tasks.md)
- Our rule / other skill says: `docs/SPEC-KIT.md:11` "Feature specs still live in `docs/features/`. Spec Kit's own `specs/` folder is not used."; `docs/METHOD-v2.md:27` "Two layers, one file ... bottom layer for builders (builds on, plan, tasks ...)"
- Why it matters: only the spec template was swapped. Run as written, specify makes `specs/NNN-x/spec.md`, plan and tasks write extra files there, and analyze aborts on our one-file specs. The bottom layer of our spec duplicates plan.md and tasks.md.
- Options: A keep only specify (with SPECIFY_FEATURE_DIRECTORY set to docs/features) and clarify; mark plan, tasks, analyze, checklist "not used" like implement / B write overrides for plan and tasks templates and a wrapper that maps our file to spec/plan/tasks / C A now, and let Claude use speckit-clarify's coverage taxonomy as a checklist on our file without running the scripts
- Pick: C, because it keeps the useful parts (clarify's ambiguity scan) at zero file churn. Case against: METHOD-v2 line 138 names plan, tasks, analyze and checklist as "used"; that line changes at the phase end.

### Spec Kit scripts are PowerShell only; cloud sessions have no pwsh

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `S/speckit-clarify/SKILL.md:67` "Run `.specify/scripts/powershell/check-prerequisites.ps1 -Json -PathsOnly`" (all speckit skills do the same); `.specify/init-options.json` `"script": "ps"`
- Our rule / other skill says: `which pwsh` finds nothing in this cloud container; only `.specify/scripts/powershell/` exists
- Why it matters: every speckit command fails in a cloud session and works only on the owner's Windows PC.
- Options: A re-init with `--script sh` (adds bash scripts beside ps) / B install pwsh in the cloud setup script / C note "PC only" in SPEC-KIT.md and let Claude do the clarify scan by hand in the cloud
- Pick: A, because it is the upstream-supported fix and free. Case against: it changes the pinned install; check the manifest diff.

### Spec Kit says tests are optional; our rules say tests first

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `S/speckit-tasks/SKILL.md:147` "Tests are OPTIONAL: Only generate test tasks if explicitly requested"; `.specify/templates/tasks-template.md:12` "Tests are OPTIONAL - only include them if explicitly requested"
- Our rule / other skill says: `CLAUDE.md:13` "build, tests first"; `rules/quality.md:19` "The spec lines become the acceptance tests."; `rules/testing.md:14` "one scenario, one test ... red first"
- Why it matters: a task list made by /speckit-tasks would leave tests out by default.
- Options: A override tasks-template.md: every story gets its scenario tests first / B stop using speckit-tasks (see the finding above) / C A, plus a local line in speckit-tasks pointing at rules/testing.md
- Pick: B if the pipeline finding goes with C; otherwise C. Case against: none strong; this is a stock default that never matched our method.

### Speckit skills auto-load on ordinary requests and skip "what I heard"

- Kind: auto-load
- Severity: medium
- Status: NEW
- Skill says: `S/speckit-specify/SKILL.md:3,11` "Create or update the feature specification from a natural language feature description." with `disable-model-invocation: false`; same for speckit-plan ("Execute the implementation planning workflow"), clarify, tasks, analyze, checklist
- Our rule / other skill says: `CLAUDE.md:13` "your words → 'what I heard' → plan → main questionnaire → spec page"; `CLAUDE.md` "Fable ... plans each stage and phase with the owner"
- Why it matters: when the owner describes a feature, Claude may jump straight into /speckit-specify; "plan this" may fire /speckit-plan instead of the Fable planning talk.
- Options: A `disable-model-invocation: true` on all speckit skills / B keep model-invocable, sharpen each description to "only at the METHOD-v2 step that names it" / C B for specify and clarify (Opus runs them in the loop), A for plan, tasks, analyze, checklist
- Pick: C, because Opus must still reach specify and clarify by itself inside the loop. Case against: a sharper description is a soft guard, not a hard one.

### Three ways to write a spec: to-spec, speckit-specify, our two-layer template

- Kind: duplicate
- Severity: medium
- Status: NEW
- Skill says: `S/to-spec/SKILL.md:55` "Do NOT include specific file paths or code snippets."; `S/to-spec/SKILL.md:19` "publish it to the project issue tracker. Apply the `ready-for-agent` triage label"; `S/speckit-specify/SKILL.md:287` "Avoid HOW to implement (no tech stack, APIs, code structure)."
- Our rule / other skill says: `rules/planning.md:13` "the tasks ... with files to touch, data shapes, rules and tests, written clearly enough for Sonnet"; `CLAUDE.md` "Bugs: GitHub Issues (the issue number is the bug id)"
- Why it matters: Matt and speckit keep paths out of specs (they go stale); our tasks need paths for Sonnet. to-spec would also put specs into GitHub Issues, where our issue numbers are bug ids.
- Options: A our template wins; to-spec and speckit-specify are not used for specs / B to-spec for big efforts / C our template wins; borrow to-spec's "Testing Decisions" (seams, prior art) and the "no paths in the top layer, paths only in the part card, checked at brief time" split
- Pick: C, because both sides are right for their layer. Case against: one more rule line for brief writers.

### Three ways to break work into tasks: to-tickets, speckit-tasks, our phase page and part cards

- Kind: duplicate
- Severity: medium
- Status: NEW
- Skill says: `S/to-tickets/SKILL.md:63` "publish one issue per ticket ... Apply the `ready-for-agent` triage label"; `S/wayfinder/SKILL.md:21` "The map is a single issue on this repo's issue tracker, labelled `wayfinder:map`"
- Our rule / other skill says: `rules/planning.md:13` "Each phase gets one page in docs/plans/phases/ ... the tasks"; `CLAUDE.md` "Every feature has one row and one id in docs/FEATURES.md"
- Why it matters: tickets, decision maps and bugs would share one GitHub Issues list; the "one id per feature" rule breaks.
- Options: A our phase page and part cards only / B GitHub Issues with labels for tickets / C A, and borrow to-tickets' "blocking edges" and the expand-contract recipe for wide refactors into the part-card template
- Pick: C, because "blocked by" and expand-contract are real gaps in our cards. Case against: a template change is a rule-level edit for the phase end.

### Matt's tracker-based skills need a setup that was never run

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `S/to-spec/SKILL.md:9` "If not, tell the user to run `/setup-matt-pocock-skills`." (same in to-tickets, implement-spec, mp-code-review, triage, wayfinder)
- Our rule / other skill says: `docs/agents/` does not exist; setup writes an "## Agent skills" block into CLAUDE.md (`S/setup-matt-pocock-skills/SKILL.md:69`), which is a rule change
- Why it matters: mp-code-review is model-invocable, so it can fire and then stop to tell the beginner owner to run a setup command.
- Options: A run setup on the skills branch with GitHub Issues and our labels, CLAUDE.md block only at the phase end / B never run it; mark the tracker skills not used / C write `docs/agents/issue-tracker.md` by hand pointing at our files (bugs = Issues, tasks = phase page) without touching CLAUDE.md
- Pick: C, because it unblocks the skills without a rule change. Case against: Matt's later updates may expect his generated layout.

---

## C. Tests and implementation

### Matt tdd vs pstack tdd vs our rules (left-out check)

- Kind: skill-vs-skill
- Severity: medium
- Status: NEW (LOCAL-CHANGES says only "Matt's skills of the same name are already installed")
- Skill says: `up/.../tdd/SKILL.md:25` "Prefer no new test over a bad test."; `up/.../tdd/SKILL.md:10` "skip adding a new test and use the closest useful verification instead"; Matt `S/tdd/SKILL.md:32` vertical slices, `:22` seams confirmed with the user
- Our rule / other skill says: `rules/quality.md:54` "Each bug gets a short 'why it happened' note and a new test"; `.claude/agents/builder.md:49` "Bug fixes: why-note + a new test"
- Why it matters (honest compare): Matt's tdd is the better general reference (good vs tautological tests, mocking at boundaries, vertical slices). pstack's tdd is a narrow bug-fix recipe with an escape hatch that breaks our "every bug gets a test" rule. Its one strong step ("quote the failure content, not the assertion line") already lives in the installed principle-prove-it-works ("Red is a colour, not a measurement").
- Options: A keep Matt's, leave pstack's out, fix the LOCAL-CHANGES reason / B swap to pstack's / C A, and add one local line to Matt's tdd: "seams come from the spec's test section, chosen by Opus; the owner is not asked"
- Pick: C, because the escape hatch is the real reason to leave pstack's out, and the seam line removes Matt's only owner-blocking step. Case against: pstack's "prefer no test over a bad test" is wise for flaky e2e; our "broken once on purpose" rule already guards test quality.

### Diagnosing-bugs allows a fix with no regression test

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `S/diagnosing-bugs/SKILL.md:120` "If no correct seam exists, that itself is the finding. Note it."
- Our rule / other skill says: `rules/quality.md:54` "Each bug gets ... a new test, so it never returns."
- Why it matters: Matt's worry (a shallow test gives false confidence) is real, but in this app a Playwright scenario through the real screen is always a seam.
- Options: A our rule: always a test / B Matt's: note the missing seam / C the test goes at the shallowest seam that shows the user's symptom, which may be an e2e scenario; if even that cannot reproduce it (real iPad only), log the gap in the issue and ask the owner for a trace
- Pick: C, because it keeps the rule and Matt's honesty about weak seams. Case against: e2e tests are slower than unit tests.

### Our builder writes its own tests; V3 says the builder never marks its own exam

- Kind: rule-clash
- Severity: high
- Status: NEW (S11 lists V3 vs Matt, not V3 vs our builder agent)
- Skill says: `.claude/agents/builder.md:17` "Tests first: unit and e2e tests for each spec line; run them and see them fail."
- Our rule / other skill says: V3 (S11, b01-0055) "Opus writes the tests before the build. Sonnet builds and runs them, so the builder never marks its own exam."; `docs/plans/phases/phase-1m-build-machine.md:14` "the judge lives where the builder cannot edit it"
- Why it matters: if Sonnet writes the tests, it can write tests that its code already passes.
- Options: A Opus writes scenario tests before the brief; builder adds unit tests only / B keep builder.md / C A for scenario (acceptance) tests; the builder may add more tests but may not edit the Opus-written ones (push guard checks)
- Pick: C, because it matches V3 and phase 1M and still lets the builder test its own internals. Case against: more Opus tokens per task.

### Our builder runs ipad-webkit per task; CLAUDE.md says nightly and before release

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/agents/builder.md:19` "your spec files on chromium and ipad-webkit"; `:20` "on an iPad-sized Safari (ipad-webkit)"
- Our rule / other skill says: `CLAUDE.md` "Tests: chromium on each merge; ipad-webkit nightly and before each release"
- Why it matters: per-task webkit runs are slow; phase-manager already limits them to one builder at a time.
- Options: A builder runs chromium only / B keep builder.md / C chromium for the done gate; one ipad-webkit "real use" pass only when the task changes layout or touch, by the builder's judgment, logged
- Pick: C. Case against: an iPad-only fault found nightly costs a day.

### Builder stops after 2 red tries; the ladder says 3

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `.claude/agents/builder.md:25` "a red test survives 2 tries (paste the log lines)"
- Our rule / other skill says: `CLAUDE.md` "Sonnet fails the same thing three times → Opus at medium"
- Why it matters: two numbers for one rule. builder.md also lacks the 80K budget stop of `rules/sessions.md:5`.
- Options: A 3 everywhere / B 2 for "stop and report", 3 for "escalate" (state both) / C B, and add the STOPPED-BUDGET line
- Pick: C. Case against: none.

### /implement-spec runs many implementers at full concurrency on the inherited model

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S01, "Delegate all hands-on work"; concurrency and model choice are new)
- Skill says: `S/implement-spec/SKILL.md:19` "Implementer subagents should be run in the background where possible for maximum concurrency."; no model named, so subagents inherit the main chat's Opus
- Our rule / other skill says: `docs/HOW-WE-BUILD.md` "Lean (default) ... one or two builders"; `CLAUDE.md` "Builders: Sonnet at medium effort (`builder`)"; hot files one builder at a time
- Why it matters: Opus builders and unlimited fan-out cost far more weekly quota.
- Options: A do not use implement-spec / B use it with `subagent_type: builder` and a cap of two / C B; Claude may go to three only for tasks that touch no hot file
- Pick: C. Case against: Matt's merger-subagent flow then duplicates our builder's own merge step.

---

## D. Review

### Seven reviewers for one job; which one fires on "review my branch"

- Kind: auto-load
- Severity: high
- Status: NEW (S38 places thermos at release, but auto-trigger overlap is not listed)
- Skill says: `S/mp-code-review/SKILL.md:3` "Use when the user wants to review a branch, a PR, work-in-progress changes"; `S/thermo-nuclear-review/SKILL.md:3` "branch/PR diff audits"; `S/thermos/SKILL.md:3`; `S/deslop/SKILL.md:3`; plus built-in /code-review and /simplify. All model-invocable.
- Our rule / other skill says: `rules/quality.md:42` "The reviewer (Opus) checks the task once"; `.claude/agents/reviewer.md:9` "One visit per task"
- Why it matters: "review this" may start mp-code-review (two subagents, asks for a fixed point, needs the unrun setup) instead of our reviewer. That breaks review-once and costs tokens.
- Options: A `disable-model-invocation: true` on mp-code-review, thermos, both thermo skills, deslop; reviewer agent is the only per-task review / B keep all, rely on CLAUDE.md / C A, plus: thermos at release (S38), mp-code-review's Fowler smell list pasted into reviewer.md under "Style notes" (non-failing, at most five)
- Pick: C, because our reviewer knows our bar (picture, reuse gate, checks) and Matt's smell list is the best part of his review. Case against: the owner must type /thermos at release.

### Ambition vs smallest diff: thermo, redesign and laziness give opposite advice

- Kind: skill-vs-skill
- Severity: medium
- Status: NEW
- Skill says: `S/thermo-nuclear-code-quality-review/SKILL.md:19` "Be ambitious, if there is a clear path to improving the implementation that involves restructuring some of the codebase, go for it."; `S/principle-redesign-from-first-principles/SKILL.md` "don't bolt it onto the existing design. Redesign"
- Our rule / other skill says: `S/principle-laziness-protocol/SKILL.md` "Make the smallest change that solves the problem."; `rules/building.md:4` "build only what the phase page lists"; `CLAUDE.md` scope freeze
- Why it matters: three auto-loaded skills tell a builder to go big and one tells it to go small, mid-task.
- Options: A inside a task: laziness wins; restructuring ideas go to IDEAS.md as a refactor part for the next phase / B let the reviewer ask for restructures / C A, but a restructure that shrinks the diff of the current task (deletes more than it adds, no new feature) is allowed by Claude's judgment and logged
- Pick: C, because "code judo" that makes the task smaller fits the scope freeze. Case against: "shrinks the diff" can be gamed; the reviewer checks it.

### Skills that delete one-adapter seams vs our deliberate extension points

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `S/codebase-design/DEEPENING.md:29` "One adapter means a hypothetical seam ... A single-adapter seam is just indirection."; `S/principle-minimize-reader-load/SKILL.md` "Collapse layers that only forward: ... adapters with no second implementation"; `S/mp-code-review/SKILL.md:53` "Speculative Generality ... → delete it"; `S/principle-subtract-before-you-add/SKILL.md` "Design for observed usage, not speculative edge cases"
- Our rule / other skill says: `rules/architecture.md:15` "Block data lives in our database (Dexie), not inside the editor, so the editor can be swapped."; `:18` "Service layer as extension points for sync, AI and semantic search."; `:21` "BlockNote's data format is known only by `editor/mapping.ts`."; `rules/scalability.md:6` "Design so ... sync can plug in later without a rebuild"
- Why it matters: `editor/mapping.ts` and the service layer each have one implementation today on purpose. Four skills would flag them for removal.
- Options: A add a local line to these four: "rules/architecture.md seams are intended; never collapse them" / B write ADR-style notes beside each seam / C A, and let Claude apply the one-adapter rule freely to every seam not named in rules/architecture.md
- Pick: C, because the rule is good everywhere else. Case against: four local edits to maintain.

### /how spawns a subagent for every "how does X work" question

- Kind: auto-load
- Severity: low
- Status: NEW
- Skill says: `S/how/SKILL.md:22` "Spawn one `Agent` subagent with `subagent_type: "general-purpose"` and `readonly: true`"
- Our rule / other skill says: `CLAUDE.md` "Tokens: short replies; briefs point to files"; the Agent tool has no `readonly` field (the read-only type is `Explore`)
- Why it matters: a one-line question costs a full subagent; "readonly" is silently ignored, so the helper can edit.
- Options: A use `subagent_type: Explore` / B answer small questions inline / C A, and Claude answers inline when the answer is in one or two files
- Pick: C. Case against: a local edit to a pstack file.

---

## E. Architecture, domain and design exploration

### Four ways to "try several designs"

- Kind: duplicate
- Severity: low
- Status: NEW (S05 lists only "Skip the polish")
- Skill says: `S/architect/SKILL.md:16` "sketch two different shapes"; `S/principle-exhaust-the-design-space/SKILL.md` "Build 2-3 competing prototypes"; `S/prototype/UI.md:38` "Default to 3 variants"; `S/codebase-design/DESIGN-IT-TWICE.md:21` "Spawn 3+ sub-agents in parallel"
- Our rule / other skill says: `docs/HOW-WE-BUILD.md` "No approved picture, no build"; `rules/planning.md:4` "Artifact first"; `CLAUDE.md` "No Claude artifacts for the owner's reading"
- Why it matters: 2, 2-3, 3 or 3+ with subagents; and rules/planning.md (Claude artifact) contradicts CLAUDE.md (no artifacts).
- Options: A UI looks: /prototype (owner sees variants); code shapes: /architect's two sketches inline; DESIGN-IT-TWICE only for a new core module / B one rule for all / C A, with Claude choosing 2 or 3 by how new the problem is
- Pick: C. Case against: the artifact-vs-no-artifact line still needs the owner's word.

### ADRs and GLOSSARY.md vs our DECISIONS.md and design docs

- Kind: missing-dependency
- Severity: medium
- Status: ALREADY-LISTED (S04, for "delete old ADR" and the ADR bar; the missing files and the second home are new)
- Skill says: `S/domain-modeling/ADR-FORMAT.md:3` "ADRs live in `docs/adr/`"; `S/wait-what/SKILL.md:7`, `S/tdd/SKILL.md:10`, `S/diagnosing-bugs/SKILL.md:10`, `S/triage/SKILL.md`, `S/pr/SKILL.md:37` all read `GLOSSARY.md`
- Our rule / other skill says: no `GLOSSARY.md`, no `docs/adr/`; decisions live in `docs/DECISIONS.md` and `docs/design/owner-decisions.md`
- Why it matters: domain-modeling would start a second decision home; the other skills read files that do not exist.
- Options: A create GLOSSARY.md (V3 bar names) and point ADRs at DECISIONS.md / B leave as is / C A, and Claude adds a glossary term only when a term was argued about
- Pick: C. Case against: one more file to keep current.

### principle-model-the-domain and domain-modeling share a word, not a job

- Kind: auto-load
- Severity: low
- Status: NEW
- Skill says: `S/principle-model-the-domain/SKILL.md` "Apply when writing stateful logic"; `S/domain-modeling/SKILL.md:3` "Use when discussing codebase terminology"
- Our rule / other skill says: -
- Why it matters: both are model-invocable; one is about state machines in code, the other about glossary and ADRs. Low risk of the wrong one, but readers confuse them.
- Options: A leave / B rename the principle in our list to "model state in data" / C A
- Pick: A. Case against: none.

---

## F. Writing

### Three always-on writing skills for one job: unslop, technical-writing, humanizer

- Kind: duplicate
- Severity: medium
- Status: NEW (S44 covers unslop and technical-writing as a pair; the humanizer plugin is not listed)
- Skill says: `S/unslop/SKILL.md:3` "Cut AI tells from any writing."; `S/technical-writing/SKILL.md:3` "when writing or reviewing docs ... PR descriptions, or commit messages"; plugin `humanizer:humanizer` "Remove signs of AI-generated writing"
- Our rule / other skill says: `CLAUDE.md` "Owner is a beginner: plain words"
- Why it matters: unslop's trigger ("any writing") matches almost every turn; humanizer does the same job with a different list; technical-writing fires on every commit message.
- Options: A unslop is the one AI-tells list; switch off humanizer for this project / B keep all / C A, and technical-writing only for docs/, specs and PR bodies, not each commit message
- Pick: C, because unslop has stable rule ids other skills cite (technical-writing, teach, blast-radius). Case against: humanizer's list is longer.

### Real names vs no paths: technical-writing and ketchup/bro disagree

- Kind: skill-vs-skill
- Severity: low
- Status: NEW
- Skill says: `S/technical-writing/SKILL.md:13` "Write the real symbol, file, flag, or command name"; `:8` "Write so a tired engineer understands"
- Our rule / other skill says: `S/ketchup/SKILL.md:10` "Leave out hashes, file paths, commands, build numbers"; `CLAUDE.md` "plain words; what it is, what it does, why it matters"
- Why it matters: our docs/ are read by the owner on the site, so "tired engineer" is the wrong reader for owner pages.
- Options: A owner pages and messages: ketchup/bro voice; builder briefs, specs' bottom layer, part cards: technical-writing / B one style / C A, with Claude naming a file only when the owner must open it
- Pick: C. Case against: some docs serve both readers; the two-layer spec already splits them.

### unslop bans words our project uses as names

- Kind: skill-vs-skill
- Severity: low
- Status: NEW
- Skill says: `S/unslop/SKILL.md:32` "No abstract metaphor nouns: ... harness, surface, scaffolding, paradigm, ratchet"
- Our rule / other skill says: `rules/quality.md:14` "`check:ratchet` only goes down"; `S/unslop/SKILL.md:18` "One name per thing. Repeat it."
- Why it matters: the private-copy "ratchet" is a named check, so rule 26 fights rule 11.
- Options: A names of real checks and files are exempt from rule 26 / B rename the check / C A
- Pick: A. Case against: none.

### writing-for-agents and /retro push CLAUDE.md to pointers only

- Kind: over-constraint
- Severity: medium
- Status: NEW
- Skill says: `S/retro/SKILL.md:41` "CLAUDE.md/AGENTS.md ... should be used incredibly sparingly, usually only for navigation pointers"; `S/writing-for-agents/SKILL.md:74` "Prompt the positive ... A prohibition earns its place only as a hard guardrail"; its description fires on "modifying AGENTS.md or CLAUDE.md"
- Our rule / other skill says: `CLAUDE.md` (69 dense lines, many "never" rules); `rules/phase-end.md:11` "Rules do not change in the middle of a phase."
- Why it matters: the skills' advice is genuinely better for tokens and reliability (CLAUDE.md loads on every turn of every helper), but acting on it mid-phase is a rule change.
- Options: A ignore the skills for CLAUDE.md / B apply now / C at the next phase-end tidy-up, run writing-for-agents over CLAUDE.md and propose cuts to the owner (pointers to rules/, positive phrasing), as rules/phase-end.md already asks
- Pick: C, because the phase-end tidy-up is the existing slot for this. Case against: some "never" lines are hard guardrails and must stay as prohibitions.

---

## G. Handoff, catch-up, retro

### Three homes for a handoff: OS temp, branch dossier, Claude Docs

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S06, V3 vs Matt; our rules/sessions.md dossier is the third home and is new)
- Skill says: `S/handoff/SKILL.md:8` "Save to the temporary directory of the user's OS ... not the current workspace."; `S/claude-handoff/SKILL.md:8` same, then `claude --bg`
- Our rule / other skill says: `rules/sessions.md:4` "a dossier file `HANDOFF-<task>.md` in the branch is the handoff"; V3 (S06, b04-0040) "Handoffs live in Claude Docs, one doc each"
- Why it matters: a cloud container's /tmp is lost on restart; the next helper cannot find the note.
- Options: A task relays: branch dossier; owner-workflow chats: Claude Docs; never OS temp / B Matt's temp dir / C A, with /handoff and /claude-handoff given a local line naming those two homes
- Pick: C. Case against: dossiers add files to the branch (they are deleted at merge if the owner agrees).

### /chief-of-staff runs retros and acts on them by itself

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S32, wiki location only; the self-applied retro is new)
- Skill says: `S/chief-of-staff/SKILL.md:23` "run a retro on about one in five of your subagents' sessions ... decide yourself which candidates are worth pursuing, then pursue them."
- Our rule / other skill says: `rules/phase-end.md:4` "Rules change only at a phase end, from the weekly numbers"; `CLAUDE.md` "Rule changes wait for the owner's OK"
- Why it matters: environment changes (lints, hooks, standards) mid-phase without the owner.
- Options: A retro findings go to IDEAS.md / DECISIONS "to review" for the phase end / B allow / C A, but Claude may fix a broken existing check (not add a rule) at once
- Pick: C. Case against: lessons wait up to two weeks.

### /correct auto-loads on every correction

- Kind: auto-load
- Severity: medium
- Status: ALREADY-LISTED (S39 for test deletion; the auto-trigger is new)
- Skill says: `S/correct/SKILL.md:3` "Repeat this each time the operator corrects you." (no `disable-model-invocation`)
- Our rule / other skill says: its own local line `S/correct/SKILL.md:6` "a new lint, check or CLAUDE.md/rules change ... waits for the owner's OK and happens only at a phase end"
- Why it matters: a beginner owner corrects often; each correction may start a repo-wide mistake hunt that must then stop at the local line.
- Options: A `disable-model-invocation: true` / B keep / C A, and the retro at the phase end calls /correct once
- Pick: C. Case against: the owner must remember it exists (ask-matt-style router helps).

### Retro vs correct vs reflect vs encode-lessons: one job, four tools

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `S/retro/SKILL.md:7` "suggesting improvements to the coding agent's environment"; `S/correct/SKILL.md:10` "Change the repo so the next agent can't make them"; `S/principle-encode-lessons-in-structure/SKILL.md`; `up/.../reflect/SKILL.md:44` "Present Accepted ... and wait for approval before editing any skill"
- Our rule / other skill says: `rules/phase-end.md:8` "Short retrospective, including suggested prompt improvements and the measured pace"
- Why it matters: four ways to learn from mistakes; no order.
- Options: A phase end: /retro (finds candidates) → /correct (fixes the top classes structurally) → owner approves / B pick one / C A; encode-lessons stays as the always-on principle
- Pick: C. Case against: two skills in one slot is more reading for the owner; the report stays one list.

---

## H. Our own agents

### reviewer and phase-manager point at retired or forbidden files

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/agents/reviewer.md:19` "docs/archive/plans/phase-plan.md section 4"; `.claude/agents/phase-manager.md:10` "Read ONLY: docs/BUILD-STATE.md"; `:27` "Write 'Needs you' in docs/PENDING.md"; `:8` "repo C:\Users\pc\Downloads\learning-notes"; "Fable (the main chat) planned the phase"
- Our rule / other skill says: `CLAUDE.md` "Never read docs/ARCHIVE.md or docs/archive/ during work"; `docs/BUILD-STATE.md` and `docs/PENDING.md` say "Moved to STATE.md on 22 Nov 2026"; `CLAUDE.md` "the main chat in lean mode" is Opus
- Why it matters: the reviewer is told to read a forbidden file; the manager reads a stub and writes to a retired file; the Windows path is wrong in cloud sessions.
- Options: A point both at STATE.md and rules/quality.md section 3, drop the archive link and the fixed path / B leave until the full team is used / C A
- Pick: A. Case against: none; these are stale pointers.

---

## I. Left-out pstack skills (checked against `up/plugins/pstack/skills/`)

### pstack teach vs Matt teach: different jobs, the owner would want both

- Kind: duplicate
- Severity: medium
- Status: NEW
- Skill says: `up/.../teach/SKILL.md:3` "Explain a body of work plainly so a person actually understands it. Runs the `how` and `why` skills"; `:23` "No quizzes. No pacing theater."
- Our rule / other skill says: Matt `S/teach/SKILL.md:8` "they intend to learn the topic over multiple sessions" (lessons, quizzes, MISSION.md in the current directory); `rules/phase-end.md:7` "Full plain-language explanation of what was built, with examples"; phase 1M-11 "three teaching lines"
- Why it matters (honest compare): Matt's teach builds a course on any topic (spaced practice, quizzes) and writes `lessons/` into whatever folder it runs in. pstack's teach explains _this code or this change_ now, diagram by diagram, using how and why, which are installed. Our phase-end explanation and the owner's "Claude coaches" rule fit pstack's version better. They give opposite advice on quizzes because they teach different things.
- Options: A add pstack's as `explain` (user-invoked), keep Matt's / B swap / C A; Matt's teach runs only in a folder outside the repo
- Pick: C, because the jobs do not overlap and the name clash was the only reason to leave it out. Case against: it calls an image tool we do not have (skip that step) and adds one more skill to remember.

### interrogate: right to leave out; keep its one rule

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `up/.../interrogate/SKILL.md:16` "A finding survives only when a run proves it."; `:44` "interrogate reviewers: `opus`, `fable`, `sonnet`, `haiku`"; needs `arena`
- Our rule / other skill says: `CLAUDE.md` "no Haiku in the build"; outside auditors do the attack read (AGENTS.md)
- Why it matters: the dependency and models are a real block, but "proven by a run" is stronger than our auditors' plain reports.
- Options: A leave out / B port with two Opus subagents / C A, and add "each FAIL item names the command or test that shows it" to reviewer.md and the auditor how-to
- Pick: C. Case against: some look findings cannot be "run"; a screenshot counts.

### reflect, recall, what-did-i-get-done, figure-it-out, no-prose, show-me-your-work, automate-me

- Kind: local-edit
- Severity: low
- Status: NEW
- Skill says: `docs/tools/pstack/LOCAL-CHANGES.md` "reflect: runs scripts over chat transcripts and edits skills by itself"; "what-did-i-get-done ... overlap our method ... or need poteto-mode"
- Our rule / other skill says: `up/.../reflect/SKILL.md:44` "wait for approval before editing any skill" (line 44) and "Never open a PR or push" (line 49); what-did-i-get-done has no poteto-mode link and only reads `git log`
- Why it matters: two reasons in LOCAL-CHANGES are wrong. The decisions themselves hold: recall fans out on "a fast, cheap model" (Haiku) and overlaps /next; figure-it-out and automate-me need poteto-mode; no-prose deletes CLAUDE.md prose and runs 3-replicate ablations judged by another vendor (rule change, tokens); show-me-your-work duplicates DECISIONS.md and wants a cross-family reviewer. Worth blending: recall's "find the owner's original words before stating a ruling" into the honesty rule; figure-it-out's VERIFIED / NOT VERIFIED / INCONCLUSIVE verdicts into reports.
- Options: A fix the two reasons, keep all seven out / B add reflect for the phase-end tidy-up and what-did-i-get-done for the weekly card / C A, plus the two blended lines
- Pick: C. Case against: reflect is the better tool for skill edits than /retro; revisit at the next phase end.

---

## J. Verification skill name

### Local edit renames the driver skill `verify-app`; our own plan says `verify`

- Kind: local-edit
- Severity: medium
- Status: ALREADY-LISTED (S40; the phase 1M conflict and the wrong premise are new)
- Skill says: `S/create-verification-skill/SKILL.md:6` "name the generated skill `verify-app`, not `verify`, so it does not replace Claude Code's built-in /verify"; upstream body `:20` "a project skill by that name replaces Claude Code's bundled `/verify`, which only the user can invoke, so every playbook that names the driver skill can call the project one"
- Our rule / other skill says: `docs/plans/phases/phase-1m-build-machine.md:83` "1M-05 `/verify` project recipe ... `.claude/skills/verify/SKILL.md`"
- Why it matters: replacing the bundled /verify is the point (Claude cannot call the bundled one). The local line contradicts a confirmed plan item and leaves the rest of the skill body saying `verify`.
- Options: A drop the local line, name it `verify` as 1M-05 says / B keep `verify-app` and change 1M-05 / C A
- Pick: A, because it matches both upstream intent and our plan. Case against: the owner loses the bundled /verify by that name.

Checked: grilling, grill-me, grill-with-docs, loop-me, to-questionnaire, bro, in-your-own-words, wait-what, reframe, sharpen, to-spec, to-tickets, implement, implement-spec, tdd, wayfinder, speckit-specify, speckit-clarify, speckit-plan (outline), speckit-tasks (outline and test rules), speckit-analyze, speckit-checklist (purpose and setup), speckit-implement (header), speckit-converge (header), mp-code-review, thermos, thermo-nuclear-review, thermo-nuclear-code-quality-review, deslop, blast-radius, architect, codebase-design, improve-codebase-architecture, how, why, domain-modeling, diagnosing-bugs, prototype, retro, correct, handoff, claude-handoff, ketchup, chief-of-staff, research, create-verification-skill, maintain-verification-skill, benchmark-checklist, unslop, technical-writing, writing-for-agents, teach, triage, typescript-best-practices, pr (template part), all 21 principle-* skills, agents builder, reviewer, phase-manager, thermo-nuclear-review-subagent and thermo-nuclear-code-quality-review-subagent (headers); upstream pstack tdd, teach, interrogate, no-prose, recall, what-did-i-get-done, figure-it-out, reflect, show-me-your-work, automate-me.
