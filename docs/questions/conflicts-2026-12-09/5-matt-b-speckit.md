# F5: conflict audit, batch 5 (Matt Pocock: research … writing-shape; Spec Kit)

Paths are relative to the repo copy `wt/`. Skill paths are `.claude/skills/<name>/...`. "V3" = `docs/tools/matt-pocock-skills/merge/v3-source/`.

---

## A. Spec and tickets: Matt, Spec Kit and our method

### to-spec publishes a spec as a ready-to-build GitHub issue, skipping the confirm sheet

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `to-spec/SKILL.md:19` "Write the spec using the template below, then publish it to the project issue tracker. Apply the `ready-for-agent` triage label - no need for additional triage." and `:7` "Do NOT interview the user; just synthesize what you already know."
- Our rule / other skill says: `docs/METHOD-v2.md:48` "**M-N2** Code written for a part whose confirm sheet has a row that is not Yes."; `docs/METHOD-v2.md:156` "**M-01** Spec file name: `docs/features/<name>.md`"; `CLAUDE.md:17` "Bugs: GitHub Issues (the issue number is the bug id)."
- Why it matters: a spec would live on GitHub (not in docs/features, not on the site), would be marked "ready for an agent" before the owner said Yes row by row, and would take a bug number.
- Options: A keep to-spec user-invoked but add a local line: write to `docs/features/<name>.md` from `_TEMPLATE.md`, status Draft, then the confirm sheet; never the tracker / B drop to-spec, use speckit-specify only / C keep to-spec's "synthesise, don't re-interview" idea as a step Claude may use when the talk already covered everything, output always a Draft in docs/features
- Pick: A (with C's judgment), because the "no re-interview" synthesis is useful after "what I heard" and the questionnaire. Case against: a local edit to a forked skill drifts from upstream.

### Two spec shapes: Matt's to-spec template vs template v2 (Spec Kit has no shape of its own here: SPEC-KIT.md line 6, it reads a copy of _TEMPLATE.md)

- Kind: duplicate
- Severity: medium
- Status: NEW
- Skill says: `to-spec/SKILL.md:33-41` "A LONG, numbered list of user stories … This list of user stories should be extremely extensive" and `:55` "Do NOT include specific file paths or code snippets."
- Our rule / other skill says: `docs/features/_TEMPLATE.md:44` "Three to five. S1 is the plain happy case; one of them goes wrong."; `_TEMPLATE.md:92` "Link to the plan file made with Spec Kit; which files, which data, which switch, what the first failing test is."; `_TEMPLATE.md:82-88` "Builds on" table; `_TEMPLATE.md:108` Design and quality check.
- Why it matters: three spec formats (to-spec, template v2, Spec Kit's default) for one job; to-spec lacks Builds on, the confirm sheet, the picture, the Design and quality check, which analyze and the reviewer check.
- Options: A template v2 is the only spec shape; to-spec (if kept) fills template v2 / B use to-spec's shape for "engineering-only" specs / C template v2, and borrow to-spec's "Testing Decisions: prior art for the tests" as one line in the bottom layer "Tests" section, Claude decides when it adds value
- Pick: C, because template v2 is owner-confirmed and program-checked, and "prior art" is a cheap, good addition. Case against: any template change is a rule change and waits for a phase end.

### to-tickets publishes tasks as GitHub issues or `.scratch/` files, not into the spec and part cards

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `to-tickets/SKILL.md:62-63` "Local files → write one file per ticket under `.scratch/<feature-slug>/issues/<NN>-<slug>.md` … A real issue tracker (GitHub, Linear, …) → publish one issue per ticket … Apply the `ready-for-agent` triage label"
- Our rule / other skill says: `docs/features/_TEMPLATE.md:94-98` "### Tasks | Task | Satisfies | Size | Done when |"; `rules/planning.md:13` "Each phase gets one page in docs/plans/phases/ … the tasks, each small enough for one builder in one day"; `docs/METHOD-v2.md:52` "**M-N6** A second copy of a list kept by hand (specs, bugs, state) that can drift from the repo."; `docs/METHOD-v2.md:139` issue labels `part:<id>`, `state:<open|in-spec|in-test|fixed|verified>`, `found-by:<…>`.
- Why it matters: tasks would sit in a third place, as "issues" that count as bugs on the weekly card, with labels our analyze program does not know.
- Options: A keep to-tickets' slicing rules (vertical tracer bullets, blocking edges, expand-contract) but output into the spec's Tasks table and the phase page / B do not use to-tickets; speckit-tasks only / C A, and let Claude add a "Blocked by" column only when a part has real dependencies
- Pick: C, because Matt's slicing advice is the best of the three task makers and blocking edges help the two-lane plan. Case against: needs a local edit to the skill (output target).

### "No file paths in briefs" (Matt) vs "the brief names the files it may touch" (ours)

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `to-tickets/SKILL.md:105` "In either form, avoid specific file paths or code snippets: they go stale fast."; `triage/AGENT-BRIEF.md:15` "**Don't** reference file paths: they go stale"
- Our rule / other skill says: `docs/METHOD-v2.md:159` "**M-04** A brief to a builder names the spec, the task ids, the part cards, the files it may touch, "done when", and "do not touch"."; `speckit-tasks/SKILL.md:168` "**Description**: Clear action with exact file path"
- Why it matters: Matt writes briefs for tickets that wait weeks; ours are written the same day for one builder window, where named files stop scope creep and save tokens.
- Options: A M-04 wins: briefs name files / B Matt wins: behaviour only / C name files when the brief is used within the same phase; describe interfaces (Matt's way) in anything that may wait longer (ideas, deferred issues); Claude judges
- Pick: C, because both reasons are true at different time scales. Case against: one more judgment call for Sonnet; keep it in the manager's hands, not the builder's.

### Skills ask the beginner owner engineering questions (seams, ticket granularity, blocking edges)

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `tdd/SKILL.md:22` "Before writing any test, write down the seams under test and confirm them with the user. No test is written at an unconfirmed seam."; `to-spec/SKILL.md:17` "Check with the user that these seams match their expectations."; `to-tickets/SKILL.md:52-56` "Does the granularity feel right? … Are the blocking edges correct … Iterate until the user approves the breakdown."
- Our rule / other skill says: `docs/METHOD-v2.md:122` "**Owner:** free talk, corrections, choices in the plan, questionnaire answers, confirm sheets, tests by scenario, bugs, the yes to go live, the weekly line. Never asked for anything else."; `CLAUDE.md:44` "**Do it yourself:** ask the owner only for money, logins and Supabase, …"
- Why it matters: the owner cannot judge seams or edges; a Sonnet builder running `tdd` as a subagent has no user to confirm with and would stall or invent the answer.
- Options: A local line: "the user" = the manager (Opus); the confirmed spec's scenarios are the pre-agreed seams / B ask the owner in plain words / C A, and Opus may still ask the owner when a seam choice changes what the owner will see
- Pick: C, because scenarios already are the agreed seams and the owner stays in product questions only. Case against: Opus confirming its own plan loses the "second pair of eyes" Matt intended.

### speckit-tasks makes tests optional

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `speckit-tasks/SKILL.md:147` "**Tests are OPTIONAL**: Only generate test tasks if explicitly requested in the feature specification or if user requests TDD approach."
- Our rule / other skill says: `docs/METHOD-v2.md:33` "**Tests from the spec.** One scenario, one test through the real screen, named after the id. Red first, then green, then broken once on purpose."; `CLAUDE.md:9` "build, tests first"; `rules/testing.md:6` "add one for every new UI feature."
- Why it matters: a tasks.md without test tasks would be a plan that the builder can follow and still skip the tests.
- Options: A local line in speckit-tasks: a test task per scenario is always generated, first in each story / B add "TDD approach" to every spec so the condition is always true / C stop using speckit-tasks; Opus writes the Tasks table
- Pick: A, because it fixes the gap where it lives. Case against: a local edit inside Spec Kit's generated skill is overwritten on upgrade (SPEC-KIT.md says re-run and review the diff; add it to that checklist).

### speckit-tasks writes a second task list with its own "Phase" meaning

- Kind: duplicate
- Severity: medium
- Status: NEW
- Skill says: `speckit-tasks/SKILL.md:83-87` "Phase 1: Setup tasks … Phase 2: Foundational tasks … Phase 3+: One phase per user story … Final Phase: Polish"; `:160` "Task ID: Sequential number (T001, T002, T003...)"; `:71` "extract user stories with their priorities (P1, P2, P3, etc.)"
- Our rule / other skill says: `docs/features/_TEMPLATE.md:94-98` (Tasks table inside the spec, `T1`, "Satisfies S1, XX-01", "Size < 1 day"); `CLAUDE.md:15` "A stage holds phases of at most two weeks"; `docs/METHOD-v2.md:52` M-N6 (no second hand-kept list).
- Why it matters: "Phase 3" would mean a user story in tasks.md and a two-week block everywhere else; two task lists (tasks.md and the spec table) can drift; template v2 has one Story and S1…S5, not P1…P3 stories, so speckit-tasks has nothing to group by.
- Options: A speckit-tasks output is the spec's Tasks table only (local line), "Phase" renamed "Step" / B keep tasks.md as the only list, the spec links it / C A, with Matt's vertical slicing rule from to-tickets
- Pick: C, because one list in the spec matches "two layers, one file" and vertical slices beat Spec Kit's Setup→Models→Services order (`:215`). Case against: Spec Kit's analyze then cannot find tasks.md (see the analyze finding).

### speckit-specify writes specs to `specs/NNN-name/`, the chain expects that folder

- Kind: local-edit
- Severity: medium
- Status: NEW
- Skill says: `speckit-specify/SKILL.md:85` "Specs live under the default `specs/` directory unless the user explicitly provides `SPECIFY_FEATURE_DIRECTORY`." and `:100` "Write `TEMPLATE_CONTENT` to `SPECIFY_FEATURE_DIRECTORY/spec.md`"; plan/tasks/analyze/clarify read `FEATURE_DIR/spec.md`, `plan.md`, `tasks.md`.
- Our rule / other skill says: `docs/SPEC-KIT.md:11` "Feature specs still live in `docs/features/`. Spec Kit's own `specs/` folder is not used."; `docs/METHOD-v2.md:156` "**M-01** Spec file name: `docs/features/<name>.md`"
- Why it matters: SPEC-KIT.md promises something the installed skill does not do: run as-is, it creates `specs/001-…/spec.md`; given `docs/features/x.md` instead, the plan/tasks/analyze scripts cannot find `spec.md` in a folder.
- Options: A local line in speckit-specify (and a fixed `SPECIFY_FEATURE_DIRECTORY` in `.specify/`): write `docs/features/<name>.md`; plan, tasks and other outputs go to `docs/features/<name>/` / B accept `specs/` and change M-01 / C use only specify/clarify from Spec Kit, Opus does plan and tasks by hand
- Pick: A, because M-01 and the site depend on docs/features. Case against: Spec Kit's scripts assume one folder per feature; a single-file spec needs a script or a symlink-free mapping, tested on upgrade.

### Spec Kit's scripts are PowerShell; cloud sessions have no `pwsh`

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `speckit-specify/SKILL.md:98` "Run `.specify/scripts/powershell/resolve-template.ps1 spec-template -Json` … If it fails, stop and report the resolution error"; same for clarify `:67`, plan `:61`, tasks `:61`, analyze `:73`, checklist `:91`.
- Our rule / other skill says: `.specify/init-options.json` `"script": "ps"`; `which pwsh` finds nothing in this cloud container. The owner's PC is Windows (`docs/HOW-WE-BUILD.md:90`).
- Why it matters: every Spec Kit command stops at step 1 in a cloud session; it works only on the owner's PC.
- Options: A also install Spec Kit's `sh` scripts (`--script sh`) so both run / B install pwsh in the cloud environment setup / C note "Spec Kit runs on the PC only" in SPEC-KIT.md
- Pick: A, because the scripts are free and both shells then work. Case against: two script sets to keep in step on upgrade.

### speckit-specify's quality loop would strip template v2's bottom layer

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `speckit-specify/SKILL.md:160-163` "No implementation details (languages, frameworks, APIs) … Written for non-technical stakeholders"; `:181` "No implementation details leak into specification"; `:196-199` "Update the spec to address each issue … Re-run validation until all items pass (max 3 iterations)"; `:295` "When a section doesn't apply, remove it entirely (don't leave as "N/A")"; `:288` "Written for business stakeholders, not developers."
- Our rule / other skill says: `docs/METHOD-v2.md:27` "**Two layers, one file.** … a bottom layer for builders (builds on, plan, tasks, detail lines, numbers, not in this part, security, tests, changes)"; `docs/features/_TEMPLATE.md:88` "No gap, radius, timing or placement rule is written here if a part card owns it; point to the card."; `CLAUDE.md:36` "a new spec names the specs and part cards it extends … analyze fails without it."
- Why it matters: the self-check would rewrite or delete Builds on, Plan (files, data, switch), Detail lines and numbers, and could drop "Not in this part" as "N/A", so analyze and the reviewer fail and the owner's confirmed detail is lost.
- Options: A local line: the checklist applies to the top layer only; never remove a template v2 section; replace the requirements.md checklist with template v2's own checks / B skip step 8 entirely / C A, and keep Spec Kit's good items ("requirements are testable and unambiguous", "edge cases identified") for the top layer
- Pick: C, because those items are real quality checks the template lacks. Case against: edits Spec Kit's generated file again (upgrade checklist).

### speckit-clarify and speckit-specify ask questions in a way that fits neither CLAUDE.md nor template v2

- Kind: rule-clash
- Severity: medium
- Status: NEW (the V3 "one at a time" vs CLAUDE.md "2 to 5 at once" split itself is ALREADY-LISTED for grilling, S03)
- Skill says: `speckit-clarify/SKILL.md:144` "Present EXACTLY ONE question at a time."; `:132` "maximum 5"; `:158` "Format as: `**Recommended:** Option [X] - <reasoning>`" (no case against); `:188` "Ensure a `## Clarifications` section exists"; `:192-196` answers go to "Functional Requirements", "User Stories", "Data Model", "Success Criteria > Measurable Outcomes", "Edge Cases"; `speckit-specify/SKILL.md:206-223` max 3 questions, "Present all questions together", table "Option | Answer | Implications".
- Our rule / other skill says: `CLAUDE.md:45` "2 to 5 questions at once, in very easy words, each with everything needed to decide inside it (what, why, options, pros and cons, your pick)"; `CLAUDE.md:34` "every pick carries the case against it"; V3 `16-principles-personal-preference.md:35` "in chat, ask one question at a time"; template v2 has no Functional Requirements / Success Criteria sections; `docs/METHOD-v2.md:158` "**M-03** The changes log at the end of every spec"; confirm sheet rows (`_TEMPLATE.md:68`).
- Why it matters: answers land in sections the template does not have (or create them), the confirm sheet and Changes log are not updated, and the pick comes without its case against.
- Options: A local lines: write answers into Rules / Scenarios / Detail lines / Open points, add a Changes line, reopen the matching confirm-sheet row; every recommendation gets "Case against:"; number of questions per turn follows whatever the owner settles in the CLAUDE.md vs V3 decision / B do not use clarify; the main questionnaire covers it / C A, and let Claude batch questions when the answers are independent, one at a time when one answer changes the next
- Pick: C, because Spec Kit's coverage taxonomy (`:78-126`) is a good gap finder and the mapping fix is small. Case against: the owner must first settle one-at-a-time vs 2-5 (it is a real conflict between V3 and CLAUDE.md).

### Two "analyze" steps: Spec Kit's LLM report vs our analyze program

- Kind: duplicate
- Severity: medium
- Status: NEW
- Skill says: `speckit-analyze/SKILL.md:61` "Identify inconsistencies … across the three core artifacts (`spec.md`, `plan.md`, `tasks.md`) before implementation … MUST run only after `/speckit-tasks`"; `:123` "For each Functional Requirement (FR-###) and Success Criterion (SC-###), record a stable key"; `:223` "Recommend resolving before `/speckit-implement`"
- Our rule / other skill says: `docs/METHOD-v2.md:141` "**Analyze:** rules ↔ scenarios ↔ tests ↔ tasks; "builds on" present; shared-part imports; the private-copy ratchet; sets the status badges." (program `npm run analyze`, `scripts/analyze.mjs`); `CLAUDE.md:9` loop "build, tests first → analyze → review once"; `CLAUDE.md:17` outside auditors "at the analyze gate".
- Why it matters: "analyze" names two different checks at two different times; Spec Kit's version looks for FR-/SC- ids, plan.md and tasks.md that template v2 does not produce, so it reports false gaps or aborts.
- Options: A rename Spec Kit's step in our docs ("spec check, before build") and keep the program as "the analyze gate" / B drop speckit-analyze; extend `scripts/analyze.mjs` / C A, and teach speckit-analyze (local line) template v2's ids (rule short names, S1…, XX-01…)
- Pick: C, because a pre-build LLM read catches wording gaps a program cannot. Case against: one more pass costs tokens for every spec; use it on risky specs only, Claude judges.

### The pointer constitution makes Spec Kit's "constitution gates" hollow

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `speckit-analyze/SKILL.md:67` "The project constitution … is **non-negotiable** … Constitution conflicts are automatically CRITICAL"; `speckit-plan/SKILL.md:67-68` "Fill Constitution Check section from constitution - Evaluate gates (ERROR if violations unjustified)"; `speckit-analyze:128` "Extract principle names and MUST/SHOULD normative statements"
- Our rule / other skill says: `.specify/memory/constitution.md:3` "This file holds no rules of its own."; `docs/SPEC-KIT.md:8` "No rule text is copied."; `CLAUDE.md:67` "M-N7: a helper reads no more than the files its brief names".
- Why it matters: with no MUST lines in the file, the gate passes on nothing, or the agent follows the pointers and reads CLAUDE.md, all of rules/ and the design docs every run (tokens, M-N7).
- Options: A accept: the gate is ours (reviewer + analyze program), Spec Kit's is advisory / B add a short list of pointers to the hard MUSTs by id (M-N1…M-N8, rules/quality.md §3) so the check knows what to read, still no copied text / C copy the rules in (rejected by SPEC-KIT.md)
- Pick: B, because it gives the gate something to check without a second copy. Case against: a changed rule id breaks the pointer silently; the link check should cover it.

### speckit-constitution would overwrite the pointer file with rule text

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `speckit-constitution/SKILL.md:86` "Run `…resolve-template.ps1 constitution-template -Json` … parse `TEMPLATE_CONTENT` as the active template"; `:110` "Replace every placeholder with concrete text"; `:130` "Write the completed constitution back to `.specify/memory/constitution.md` (overwrite)."
- Our rule / other skill says: `docs/SPEC-KIT.md:8` "only points at `CLAUDE.md`, `rules/` and the design docs. No rule text is copied."; `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase."
- Why it matters: model-invocation is already off (good), but one `/speckit-constitution` by hand rebuilds the file from the principles template and creates a second rule list.
- Options: A add a local note at the top (like implement/converge): "do not run; the constitution is a pointer file" / B make the template override itself the pointer text / C leave as is
- Pick: B, because the resolver then produces our pointer file even if someone runs it. Case against: one more override to keep in sync.

### speckit-plan creates four extra files and fans out research agents

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `speckit-plan/SKILL.md:69-70` "Phase 0: Generate research.md … Phase 1: Generate data-model.md, contracts/, quickstart.md"; `:121-127` "Generate and dispatch research agents: For each unknown … For each technology choice: Task: "Find best practices for {tech} in {domain}""; plan template "**Branch**: `[###-feature-name]`"
- Our rule / other skill says: `docs/features/_TEMPLATE.md:92` (one Plan link: files, data, switch, first failing test); `CLAUDE.md:49` "**Tokens:** short replies; briefs point to files"; `docs/HOW-WE-BUILD.md:54` "Branch names start with `slice/`"; `rules/architecture.md` (stack fixed: "No switching from BlockNote or the stack without asking", `CLAUDE.md:61`).
- Why it matters: for a fixed stack the "best practices per technology" agents are wasted tokens; four new files per feature add places for the plan to drift from the spec.
- Options: A local line: one plan.md; research only for real unknowns, run by the manager, no fan-out; data-model only when stored data changes / B skip speckit-plan; Opus writes the plan section / C A, and Claude decides per feature whether a contracts/quickstart file earns its place
- Pick: C. Case against: Claude's judgment on "earns its place" is not checkable by analyze.

### speckit-checklist duplicates the Design and quality check and forbids its kind of item

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `speckit-checklist/SKILL.md:249-253` "ABSOLUTELY PROHIBITED … Any item starting with "Verify", "Test", "Confirm", "Check" … "Click", "navigate", "render", "load""; `:147-154` files in `FEATURE_DIR/checklists/[domain].md`; plus `speckit-specify:149` `checklists/requirements.md`.
- Our rule / other skill says: `docs/features/_TEMPLATE.md:108-122` "Design and quality check … Each line: yes or no, and a pointer (picture, file or test)"; `docs/METHOD-v2.md:52` M-N6.
- Why it matters: up to three checklists per feature (requirements.md, domain lists, the DQ check) kept by hand; Spec Kit's cannot hold our DQ lines.
- Options: A use speckit-checklist only on request, for a pre-build "is the spec well written" pass on risky specs; never as the DQ check / B disable it / C A, and fold its best questions (empty, loading, error states; RTL; reduced motion) into the DQ check rows
- Pick: C. Case against: changing the template is a rule change, phase end only.

### Spec Kit commands auto-load; Matt's equivalents do not

- Kind: auto-load
- Severity: medium
- Status: NEW
- Skill says: `speckit-specify/SKILL.md:11` `disable-model-invocation: false` (same in clarify, plan, tasks, analyze, checklist); description "Create or update the feature specification from a natural language feature description."
- Our rule / other skill says: `CLAUDE.md:9` loop "your words → "what I heard" → plan → main questionnaire with options → spec page"; `to-spec/SKILL.md:4`, `to-tickets/SKILL.md:4` `disable-model-invocation: true`.
- Why it matters: when the owner describes a feature in free talk, Claude may fire speckit-specify and write files before "what I heard" and the questionnaire; plan and tasks may fire before the confirm sheet is all Yes.
- Options: A set `disable-model-invocation: true` on all six; Opus calls them by name at the right step / B keep specify model-invocable, disable the rest / C keep all, add to each description "only after the confirm step named in METHOD-v2"
- Pick: A, because the loop order is a hard rule and these write files. Case against: a model-disabled skill cannot be reached by another skill (writing-for-agents SKILL-MECHANICS.md:10), so any future orchestrating skill must name them for the human.

### Spec Kit's chain has no row-by-row confirm sheet

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.specify/workflows/speckit/workflow.yml` "id: review-spec … options: [approve, reject] … on_reject: abort"; `speckit-specify/SKILL.md:280` "Readiness for the next phase (`/speckit-clarify` or `/speckit-plan`)"
- Our rule / other skill says: `docs/METHOD-v2.md:65` "S2, the confirm sheet … the sheet comes back with only rows 4 and 7 open, and no task is created until all 9 rows are Yes."
- Why it matters: approve/reject of the whole spec is weaker than our row sheet; specify's report points straight to plan.
- Options: A treat the workflow.yml gate as unused; Opus runs the confirm sheet between specify/clarify and plan / B change the gate message to "all confirm-sheet rows Yes?" / C both
- Pick: C. Case against: editing workflow.yml again (upgrade checklist).

### Dead next steps and PR steps in Spec Kit and Matt

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `speckit-analyze/SKILL.md:223` "Recommend resolving before `/speckit-implement`"; `speckit-converge/SKILL.md:246` "recommend proceeding to review / opening a PR"; `setup-matt-pocock-skills/issue-tracker-github.md:27` "`gh pr view <number>`"; `triage/SKILL.md:74` "For a PR … check it out"
- Our rule / other skill says: `docs/SPEC-KIT.md:9` "Implement is not used."; `gh pr` is refused in cloud sessions (brief).
- Why it matters: Claude is told to run a disabled command or a refused tool.
- Options: A local line in analyze: "next: the confirm sheet / the build brief" / B leave; Claude knows implement is off / C A for analyze; leave PR lines (the PR flag defaults off)
- Pick: C. Case against: none worth noting.

### Matt's /implement adds a second review (mp-code-review) on top of review-once

- Kind: rule-clash
- Severity: medium
- Status: NEW (its "full test suite once at the end" is ALREADY-LISTED, S11)
- Skill says: `implement/SKILL.md:17` "Then call the Skill tool with "mp-code-review" to review the work. Commit any fixes on top."; `:15` "commit your work to the current branch" (no push)
- Our rule / other skill says: `CLAUDE.md:22` "reviews each part once (code against the spec, look against the picture, the Design and quality check)"; `.claude/agents/builder.md:18` "push after each"; `CLAUDE.md:50` "small commits pushed after each step"
- Why it matters: a builder self-review costs a big fan-out of reviewer agents (mp-code-review) before Opus's one review; the builder also does not push.
- Options: A builders do not run /implement; the builder agent file is the recipe / B keep /implement for small solo jobs outside phases, with mp-code-review / C A, and let Opus run mp-code-review as its one review when the diff is large
- Pick: C. Case against: mp-code-review does not check the picture or the DQ check, so Opus must add those.

### tdd's loop lacks "broken once on purpose"

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `tdd/SKILL.md:36` "**Red before green.** Write the failing test first, then only enough code to pass it."
- Our rule / other skill says: `docs/METHOD-v2.md:33` "Red first, then green, then broken once on purpose. 20 of 20 before a merge."
- Why it matters: a test that never fails after green may be asserting nothing; our step proves it bites (Matt's own setup-ts-deep-modules does the same "prove the rules bite", step 6).
- Options: A local line in tdd: after green, break the code once and see the test go red / B leave it to the builder agent file / C A
- Pick: A. Case against: one more step per cycle (small).

### tdd vs V3: tests written ahead by Opus

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S11)
- Skill says: `tdd/SKILL.md:32` "**Horizontal slicing**: writing all tests first, then all implementation."
- Our rule / other skill says: V3 `05-principles-spec.md:13` "Opus writes the tests before the build. Sonnet builds and runs them"; also `.claude/agents/builder.md:17` "Tests first: unit and e2e tests for each spec line" (the builder writes them, which contradicts V3 too).
- Why it matters: three sources give three owners of the tests (V3: Opus; builder.md: Sonnet; tdd: one test per slice).
- Options: A V3 / B builder.md as it stands / C scenario tests written ahead by Opus (they are the spec), inner unit tests by the builder slice by slice (tdd)
- Pick: C, because it keeps "builder never marks its own exam" for the scenarios and Matt's vertical loop for the logic. Case against: two test writers per part.

---

## B. Setup and infrastructure skills

### setup-pre-commit would switch off our push guard and break a linked working copy

- Kind: rule-clash
- Severity: high
- Status: NEW (LOCAL-CHANGES.md lists it only as "installs npm packages … commit by themselves")
- Skill says: `setup-pre-commit/SKILL.md:31-35` "`npx husky init` This creates `.husky/` dir and adds `prepare: "husky"`"; `:23-26` install husky lint-staged prettier; `:43-44` "npm run typecheck / npm run test" on every commit; `:83` "Stage all changed/created files and commit"
- Our rule / other skill says: `docs/HOW-WE-BUILD.md:88` "**Push guard** (`scripts/push-guard.mjs`, run by `.githooks/pre-push`)"; `.claude/agents/builder.md:27` "Never bypass it (no `--no-verify`, no hooks-path change"; `docs/HOW-WE-BUILD.md:91` "never run `npm ci` or `npm install` inside a linked working copy: both can go through the link and empty the main packages"
- Why it matters: Husky v9 sets git's hooks path to `.husky/`, so `.githooks/pre-push` stops running silently; the install step in a worktree can empty the main `node_modules`; "stage all" can sweep unrelated files into the commit. Also: no `typecheck` script exists, and the full unit suite on every commit fights "small commits".
- Options: A remove the skill / B keep, user-invoked only (`disable-model-invocation: true`), with a local note: "this repo has a push guard; do not install Husky" / C B, and if a pre-commit check is ever wanted, add it to `.githooks/` as a spec
- Pick: C. Case against: none strong; the skill adds nothing our push guard lacks.

### setup-ts-deep-modules: wrong folder shape for us, but the idea is better than our rule

- Kind: over-constraint
- Severity: medium
- Status: NEW
- Skill says: `setup-ts-deep-modules/SKILL.md:42` "if `src/` exists use `src/packages`"; `:69-73` "Create a committed `<packages-root>/example/`"; `:93` "add a context pointer … from the repo's agent-instructions file (`CLAUDE.md`…)"; `:49` install dependency-cruiser.
- Our rule / other skill says: `rules/architecture.md:29` "Folders grouped by feature (e.g. `core/`, `notebooks/`, …)"; `rules/architecture.md:23` "New code adds no new direct links between features; shared things go through shared code"; `CLAUDE.md:62` scope freeze; `CLAUDE.md:51` rule files change only at phase end; `docs/HOW-WE-BUILD.md:91` no installs in linked copies.
- Why it matters: run as written it creates `src/packages/example`, edits CLAUDE.md and installs a package mid-phase. But a dependency-cruiser rule is a deterministic check of our "no new direct links between features" rule, which today is only reviewed by eye.
- Options: A ignore / B run as written / C a spec at a phase start: dependency-cruiser with each `src/<feature>/` as a package, no example package, the CLAUDE.md line approved by the owner, existing deep test imports listed and moved, never weakened
- Pick: C, because a program beats a reviewer for a mechanical rule (retro/SKILL.md:19 says the same). Case against: many current files may break the rule on day one; needs a ratchet like `check:ratchet`.

### setup-matt-pocock-skills: edits CLAUDE.md and creates labels that clash with ours

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `setup-matt-pocock-skills/SKILL.md:78` "If `CLAUDE.md` exists, edit it." (adds `## Agent skills`); `:108` "create each configured label the tracker lacks (`gh label create`)"; labels `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix` (`triage-labels.md:7-11`); `domain.md:9` "`docs/adr/`"
- Our rule / other skill says: `CLAUDE.md:51` rule changes wait for the owner; `docs/METHOD-v2.md:139` labels `part:<id>`, `state:<open|in-spec|in-test|fixed|verified>`, `found-by:<owner|test|review>`; decisions live in `docs/DECISIONS.md` (`CLAUDE.md:34`).
- Why it matters: two label sets on the same issues; ADRs would be a second decision log beside DECISIONS.md.
- Options: A do not run it; write `docs/agents/issue-tracker.md` by hand mapping Matt's roles to our labels (needs-triage→state:open, ready-for-agent→state:in-spec, wontfix→closed with reason), domain docs → `docs/DECISIONS.md` / B run it and accept both label sets / C A, decided at a phase end
- Pick: C. Case against: Matt's skills then read a hand-written config that his upgrades will not know about.

### Matt's skills point at files and setup that do not exist here

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `to-spec/SKILL.md:9` "If not, tell the user to run `/setup-matt-pocock-skills`." (same `to-tickets:11`, `triage:43`, `wayfinder:25`); `tdd/SKILL.md:10` "read `GLOSSARY.md` (if it exists)"; `wait-what/SKILL.md:7` "use the ubiquitous language from `GLOSSARY.md`"; `domain.md:11` "If any of these files don't exist, **proceed silently**."
- Our rule / other skill says: no `docs/agents/`, `GLOSSARY.md`, `docs/adr/`, `.scratch/`, `CODING_STANDARDS.md` in the repo; our words live in docs (e.g. the bar names in METHOD-v2 open points).
- Why it matters: four skills bounce the owner to a setup step that clashes with our rules (finding above); wait-what's whole point (the glossary) is missing.
- Options: A write `docs/agents/*.md` by hand (see above) and a short `GLOSSARY.md` of the owner's product words / B leave missing; skills "proceed silently" / C A, glossary only when a word is first argued over (Matt's lazy creation)
- Pick: C. Case against: a glossary is one more file to keep current.

### scaffold-exercises auto-loads in a learning app

- Kind: auto-load
- Severity: medium
- Status: NEW (LOCAL-CHANGES.md notes only that it commits by itself)
- Skill says: `scaffold-exercises/SKILL.md:3` "Use when user wants to scaffold exercises, create exercise stubs, or set up a new course section." (no `disable-model-invocation`); `:8` "pass `pnpm ai-hero-cli internal lint`, then commit with `git commit`"
- Our rule / other skill says: the product is a learning app with notebooks and recall cards (`CLAUDE.md:7`); no pnpm, no ai-hero-cli; `CLAUDE.md:62` build only what the plan lists.
- Why it matters: owner words like "exercise" or "course section" for notebook content could fire it; it creates an `exercises/` tree, fails on a missing tool and commits.
- Options: A set `disable-model-invocation: true` / B remove the skill / C A
- Pick: A (S31 already says "no use"). Case against: none.

### wizard writes GitHub Actions secrets; our Action uses only GitHub's own token

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `wizard/SKILL.md:8` "writes them where they belong (`.env`, GitHub secrets)"; `wizard/template.sh:155-158` `gh secret set`; no `disable-model-invocation` (auto-loads); it is a bash script.
- Our rule / other skill says: `docs/METHOD-v2.md:169` "The Action uses only GitHub's own token."; `rules/security.md:4` "Secrets live in `.env` on the PC only"; `CLAUDE.md:44` logins and Supabase are the owner's; the owner's PC is Windows (`docs/HOW-WE-BUILD.md:90`).
- Why it matters: a wizard could put a key into GitHub secrets, against the security check; bash needs Git Bash or WSL on the owner's PC.
- Options: A local line: `.env` only; GitHub secrets only with the owner's yes and a DECISIONS line / B disable wizard / C A, and Claude checks the owner's shell before writing a bash wizard (PowerShell version if needed)
- Pick: C, because a guided script for logins fits "ask the owner only for logins". Case against: a PowerShell port is extra work Matt's template does not cover.

### software-factory assumes PRs, bots and paid runners

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `software-factory/SKILL.md:19` "A run never waits for a human"; `EXAMPLE-TASKS.md:16` "builds the ticket until the automated checks pass, and opens a draft PR"; `RUNNERS.md` paid runners.
- Our rule / other skill says: `CLAUDE.md:6` "No new spending without the owner's OK"; owner's yes before live (`rules/quality.md:46`); `gh pr` refused in cloud sessions.
- Why it matters: only a word list today (user-invoked), but using it as a plan would add spending and remove the owner's gates.
- Options: A keep as reference, user-invoked / B remove / C A, plus a note: any factory task is a spec with an owner yes and a cost line
- Pick: C. Case against: none.

---

## C. Issues, planning, research, teaching, writing

### triage's agent brief becomes the contract and skips the scenario change

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `triage/AGENT-BRIEF.md:3` "It is the authoritative specification that an AFK agent will work from. The original body and discussion are context: the agent brief is the contract."; `triage/SKILL.md:79` "`ready-for-agent`: post an agent brief comment"; `OUT-OF-SCOPE.md:103` "Delete the `.out-of-scope/` file"; `SKILL.md:85` "Rejected (enhancement): write to `.out-of-scope/` … then close"
- Our rule / other skill says: `docs/METHOD-v2.md:15` "**The spec is the only contract.** … A finding changes the spec first, then the test, then the code."; `docs/METHOD-v2.md:49` "**M-N3** A bug fixed in code while its scenario still says the old behaviour."; `CLAUDE.md:62` new wishes go to `docs/IDEAS.md`; `CLAUDE.md:43` "Never drop a feature"; V3 keeps history (S04 clash on deleting ADRs).
- Why it matters: a bug fixed from an issue comment leaves the spec saying the old thing; `.out-of-scope/` would be a third "said no" list beside IDEAS.md and CLAUDE.md's "Things we said no to", and its files get deleted.
- Options: A local lines: ready-for-agent = "the scenario of the spec is changed and marked with the issue number (M-03)"; the brief points at the scenario id; rejected ideas go to IDEAS.md as "later", never deleted / B do not use triage; bugs follow S3 of METHOD-v2 by hand / C A; triage's verify-and-reproduce step (step 3) kept as is, it is genuinely good
- Pick: C. Case against: "wontfix" still needs the owner's yes (a real product decision), which triage expects from a "maintainer" who reads code summaries; keep the summary in plain words.

### wayfinder puts decision tickets on the bug tracker and plans outside the planning talk

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `wayfinder/SKILL.md:21` "The map is a single issue on this repo's issue tracker, labelled `wayfinder:map`"; `:115` "capturing its findings on a throwaway `research/<name>` branch … Push the branch but open no PR: it is never merged."; `:105` "never resolve more than one ticket per session"
- Our rule / other skill says: `CLAUDE.md:17` "Bugs: GitHub Issues (the issue number is the bug id)"; `rules/planning.md:5` "Ask all of the phase's decisions in that talk … After that, the phase is built without stopping"; `CLAUDE.md:23` Fable "plans each stage and phase with the owner"; `docs/HOW-WE-BUILD.md:54` "Branch names start with `slice/`"; `rules/sessions.md:11` "pushes happen one at a time".
- Why it matters: decision tickets would count as bugs on the weekly card and in analyze; never-merged branches pile up; a big foggy effort is Fable's planning job, not Opus's.
- Options: A wayfinder only inside a Fable planning window, with the local tracker in `docs/plans/` (not GitHub Issues), research findings in `docs/research/` / B do not use it / C A, and research branches named `slice/research-…` and deleted after their pointer is recorded
- Pick: A. Case against: the local tracker loses GitHub's "frontier" view; the plan page has to show it.

### research auto-launches a background agent with no model or reading limit

- Kind: over-constraint
- Severity: medium
- Status: NEW (the Haiku-for-readers point is ALREADY-LISTED, S42)
- Skill says: `research/SKILL.md:6` "Spin up a **background agent** to do the research … Start it with a fresh context window."; `:10` "Follow every claim back to the source that owns it."; no `disable-model-invocation`.
- Our rule / other skill says: `CLAUDE.md:67` "M-N7: a helper reads no more than the files its brief names"; `CLAUDE.md:21` "no Haiku in the build"; `CLAUDE.md:49` tokens.
- Why it matters: M-N7 makes good research impossible (it must read sources nobody can name in advance); and an auto-fired background agent inherits the session's model (Opus) without a budget.
- Options: A keep auto-load; add a local line: Sonnet, a token budget, output to `docs/research/` / B M-N7 gets an exception: "a research helper reads the web and repo sources it cites" / C A + B
- Pick: C, because research is the one helper whose job is reading. Case against: an M-N7 exception is a rule change (phase end).

### retro's view of CLAUDE.md is better than ours, but acting on it is a rule change

- Kind: over-constraint
- Severity: low
- Status: NEW
- Skill says: `retro/SKILL.md:41` "`CLAUDE.md`/`AGENTS.md` … should be used incredibly sparingly, usually only for **navigation pointers** to other files."; `:19` "Default to building the check over writing the rule."; `:42` "`CODING_STANDARDS.md`: this file is read during review"
- Our rule / other skill says: `CLAUDE.md` holds ~45 dense rule lines loaded in every window; `rules/phase-end.md:8` our own retrospective (pace numbers, prompt improvements); `rules/phase-end.md:11` "the owner approves every change"; reviewer standards live in `.claude/agents/reviewer.md`, not `CODING_STANDARDS.md`.
- Why it matters: retro would propose moving many rules out of CLAUDE.md into checks and the reviewer file; that is genuinely cheaper per window, but only at a phase end with the owner's yes.
- Options: A run /retro at each phase end as part of the retrospective, its output goes into the owner's "proposed cuts" list / B never / C A, with `CODING_STANDARDS.md` read as `.claude/agents/reviewer.md`
- Pick: C. Case against: two retros (pace numbers and environment) in one phase end adds reading for the owner; keep it to the top 3.

### teach writes a lesson workspace into the app repo

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `teach/SKILL.md:12` "Treat the current directory as a teaching workspace"; files `MISSION.md`, `./lessons/*.html`, `./learning-records/`, `./reference/*.html`, `NOTES.md`; `:55` "open the lesson file for the user by running a CLI command"
- Our rule / other skill says: `rules/phase-end.md:7` "save it into docs/LEARNING.md … so the owner can reread it"; `CLAUDE.md:63` "No Claude artifacts for the owner's reading; the site renders the repo."; `CLAUDE.md:58` stage 1: "Claude Code writes notebooks the app imports".
- Why it matters: run from the repo root it scatters files beside `src/`; a second learning record beside docs/LEARNING.md.
- Options: A run /teach only in a separate folder or repo / B lessons as app notebooks (notes + summary + recall cards) that the owner's own app imports, which is exactly the product / C A now, B once the import works
- Pick: C, because the owner then learns inside the app they are building (spaced recall is what teach asks for, `:41-45`). Case against: notebooks cannot hold teach's interactive HTML quizzes.

### to-questionnaire: repo root and open questions without options

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `to-questionnaire/SKILL.md:16` "Write it to `to-questionnaire-<slug>.md` in the current directory"; `:40` "Every question is one idea … with an answer stub directly beneath"
- Our rule / other skill says: `docs/questions/` exists for question files; `docs/METHOD-v2.md:28` "**Options, not open questions.** Every question to the owner carries what it is, why it matters, option A (the pick) with the case against it, option B, Other."
- Why it matters: fine when the owner sends it to someone else; wrong if Claude uses it to question the owner.
- Options: A save to `docs/questions/`; use only for questions to people other than the owner / B also for the owner, with options added / C A
- Pick: C. Case against: none.

### writing-for-agents auto-loads on every CLAUDE.md edit and pushes pruning

- Kind: auto-load
- Severity: medium
- Status: NEW
- Skill says: `writing-for-agents/SKILL.md:3` "Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md."; `:74` "steering by prohibition drags the forbidden behaviour into context … Prompt the **positive**"; `:81` "When a sentence fails, delete the whole sentence"
- Our rule / other skill says: `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase."; `CLAUDE.md:69` "Keep README, CLAUDE.md, docs/ and `rules/` up to date." (routine edits); template "Must never happen" lines (`_TEMPLATE.md:34`).
- Why it matters: a routine CLAUDE.md update could turn into "pruning" the owner's rules. Its advice is good (pair each "never" with the positive target; delete no-ops), which our many "never" lines do not do.
- Options: A keep auto-load; local line: "in this repo, propose rule edits as a list for the phase end; never apply them mid-phase" / B make it user-invoked / C A, and at the next phase end use it to pair each must-never line with its positive target
- Pick: C. Case against: auto-load costs its description in every window (small).

### writing-beats and writing-shape do the same job two ways

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `writing-beats/SKILL.md:3` "assemble raw material into a journey of beats"; `writing-shape/SKILL.md:3` "shape raw material into an article, paragraph by paragraph"; both "If the user did not say where to save the article, ask once".
- Our rule / other skill says: S36 says no use yet; files go in docs (`CLAUDE.md:67`).
- Why it matters: two "exploit" skills with the same grounding rules; a beginner will not know which to pick.
- Options: A keep one (writing-shape: it argues format and cuts weak paragraphs) / B keep both, user-invoked / C B, with a one-line router in docs (beats = guided, pick-the-next-move; shape = argue structure)
- Pick: C. Case against: two skills to keep.

### wait-what talks in STE, not beginner words

- Kind: rule-clash
- Severity: low
- Status: ALREADY-LISTED (S25)
- Skill says: `wait-what/SKILL.md:7` "talk in ASD-STE100 Simplified Technical English"
- Our rule / other skill says: `CLAUDE.md:33` "plain words; what it is, what it does, why it matters."
- Why it matters: STE is short but not beginner-friendly; plus the glossary it relies on is missing (finding above).
- Options: A plain words / B STE / C plain words, short STE-style sentences, the owner's product words
- Pick: C. Case against: none.

### Skill reports ignore the status line and plain words

- Kind: rule-clash
- Severity: low
- Status: NEW (S06 lists this for pstack's ketchup only)
- Skill says: `speckit-specify/SKILL.md:276-280` "Report completion … `SPECIFY_FEATURE_DIRECTORY` … Checklist results summary"; `speckit-analyze:186-217` FR/SC tables, "Coverage %"; `speckit-clarify:286` "Coverage summary table listing each taxonomy category"
- Our rule / other skill says: `CLAUDE.md:41` "start every message to the owner with `Status:`, `Time left:` … and `Needs you:`"; `CLAUDE.md:33` plain words; `rules/sessions.md:17` "helper reports under 15 lines".
- Why it matters: technical tables reach the owner as-is.
- Options: A one global line (CLAUDE.md already says it): skill reports go to Opus; Opus writes the owner message / B edit each skill / C A
- Pick: A, because one rule covers every skill. Case against: none.

### V3 names the wrong Matt skill for ticket cutting

- Kind: skill-vs-skill
- Severity: low
- Status: NEW
- Skill says: `to-spec/SKILL.md:7` "This skill takes the current conversation context … and produces a spec."
- Our rule / other skill says: V3 `02-skills.md:10` "| /to-spec | Breaks specs into small tickets, each covering one behaviour …"; V3 `04-principles-management.md:11` "## /to-spec tickets"; V3 `01-workflow.md:78` "Fresh chats at about 150,000 tokens" vs `CLAUDE.md:29` "planned under 100K tokens".
- Why it matters: the merge will wire V3's "/to-spec tickets" step to a skill that writes a spec, not tickets; the window size also differs.
- Options: A read V3's "/to-spec tickets" as /to-tickets (into the spec's Tasks table) and 100K as the size / B ask the owner / C A, logged in DECISIONS.md "Decisions to review"
- Pick: C. Case against: none.

### speckit-converge's checks would help the reviewer (it is disabled)

- Kind: over-constraint
- Severity: low
- Status: NEW
- Skill says: `speckit-converge/SKILL.md:155` "completion claims are not evidence"; `:168` "**`unrequested`**: the code contains work not called for by the spec, plan, or tasks"
- Our rule / other skill says: `docs/SPEC-KIT.md:12` "Also disabled: `speckit-converge` (feeds implement…)"; `CLAUDE.md:62` scope freeze; `CLAUDE.md:46` proof before done.
- Why it matters: disabling it is right (it writes tasks for implement), but its "unrequested work" and "claims are not evidence" checks are exactly our scope freeze and proof rules, which the reviewer checks by eye.
- Options: A leave disabled / B add the two checks as lines in `.claude/agents/reviewer.md` at a phase end / C B
- Pick: C. Case against: reviewer file change is a rule change (phase end).

---

Checked: research, retro, scaffold-exercises, setup-matt-pocock-skills (SKILL.md, issue-tracker-github.md, issue-tracker-gitlab.md, issue-tracker-local.md, triage-labels.md, domain.md), setup-pre-commit, setup-ts-deep-modules (SKILL.md, dependency-cruiser.config.cjs), software-factory (SKILL.md, EXAMPLE-TASKS.md, GIT-HOSTS.md, RUNNERS.md, TICKET-TRACKERS.md, OBSERVABILITY-PLATFORMS.md), tdd (SKILL.md, tests.md, mocking.md), teach (SKILL.md, MISSION-FORMAT.md, RESOURCES-FORMAT.md, LEARNING-RECORD-FORMAT.md), to-questionnaire, to-spec, to-tickets, triage (SKILL.md, AGENT-BRIEF.md, OUT-OF-SCOPE.md), wait-what, wayfinder, wizard (SKILL.md, template.sh), writing-beats, writing-for-agents (SKILL.md, SKILL-MECHANICS.md), writing-fragments, writing-shape, implement (Matt), speckit-analyze, speckit-checklist, speckit-clarify, speckit-constitution, speckit-converge, speckit-implement, speckit-plan, speckit-specify, speckit-tasks.
