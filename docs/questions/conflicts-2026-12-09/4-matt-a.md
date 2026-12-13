# F4: conflict audit, Matt Pocock batch (read only)

Paths: skills are under `.claude/skills/`; "ours" paths are repo-relative in the read-only copy `wt/`.

---

## A. Tests, review, build mechanics

### DEEPENING deletes old unit tests; no local line added (pstack got one)

- Kind: rule-clash / local-edit
- Severity: high
- Status: NEW (in the combined workflow: S19 has no Clash line; it is only a "watch-out" in LOCAL-CHANGES.md:20)
- Skill says: `codebase-design/DEEPENING.md:34` "Old unit tests on shallow modules become waste once tests at the deepened module's interface exist; delete them."
- Our rule / other skill says: `CLAUDE.md:42` "Never weaken, skip or delete a test."; `docs/METHOD-v2.md` M-N5 "A test weakened, skipped or deleted to go green."; pstack's local line `principle-test-behavior-not-implementation/SKILL.md:7` "never delete or weaken a test (CLAUDE.md, Stop the line). Rewrite a test only into an equal or stronger check of the same behaviour."
- Why it matters: a helper that follows codebase-design (it auto-loads, and tdd / improve-codebase-architecture pull it in) deletes tests; the test guard hook then blocks it or, worse, a reason line gets written. The pstack copy carries an inline fix; the Matt copy does not, so the two libraries are patched inconsistently.
- Options: A add the same "local line" to DEEPENING.md:34 ("replace = move each old assertion to the new interface as an equal or stronger check; never delete") / B leave as watch-out only / C Claude judges: may retire an old test only when the reviewer confirms every assertion it held is covered at the new interface, logged with a `test-guard-reason:` the owner or Fable approved (the hook already supports this, HOW-WE-BUILD.md:87).
- Pick: A now, C as the written escape hatch, because the skill's idea (tests at the interface, not past it) is genuinely better and C keeps it without breaking M-N5. Case against: C adds a review step per retired test.

### Our absolute "never delete a test" over-constrains a real refactor

- Kind: over-constraint
- Severity: medium
- Status: NEW
- Skill says: `codebase-design/DEEPENING.md:37` "Tests should survive internal refactors ... If a test has to change when the implementation changes, it's testing past the interface."
- Our rule / other skill says: `CLAUDE.md:42` "Never weaken, skip or delete a test."
- Why it matters: the rule exists to stop "delete it to go green"; it also forbids the clean-up the skill (rightly) wants, so shallow-module tests pile up and every deepening doubles the suite. The hook already has an approved-reason path, but the CLAUDE.md wording does not admit it.
- Options: A keep as is / B reword at the next phase end: "Never weaken, skip or delete a test to go green; a test is replaced only by an equal or stronger one, checked by the reviewer" / C Claude judges case by case, logged in DECISIONS.md.
- Pick: B (rule change, so owner OK at a phase end). Case against: any softer wording is a door a builder under pressure may push.

### /implement and /implement-spec: a second review in place of (or on top of) "review once" by the Opus reviewer

- Kind: rule-clash / duplicate
- Severity: high
- Status: NEW
- Skill says: `implement/SKILL.md:17` "Then call the Skill tool with "mp-code-review" to review the work. Commit any fixes on top."; `implement-spec/SKILL.md:38` "Once all tickets are complete, call the Skill tool with `mp-code-review` on the integration branch. Fix all issues raised by the code review in a single fresh **implementer subagent**."
- Our rule / other skill says: `CLAUDE.md:22` "reviews each part once (code against the spec, look against the picture, the Design and quality check)"; `docs/HOW-WE-BUILD.md` §2 step 3 "The reviewer checks it once ... A fix list goes back to the **same** builder."; `.claude/agents/reviewer.md:9` "One visit per task".
- Why it matters: /implement makes the builder review itself and fix without the reviewer; /implement-spec reviews once per whole spec, not per task, and its fixer is a new agent, not the same builder. Neither checks the look against the approved picture. mp-code-review sub-agents inherit the caller's model, so from a Sonnet builder the "review" is Sonnet, not Opus.
- Options: A in our flow, replace the mp-code-review call with "hand to `reviewer`" / B keep mp-code-review as the builder's private self-check before the reviewer (two reviews, more tokens) / C Claude decides: the builder may run the cheap Standards axis on itself when the diff is large; the one counted review stays the Opus `reviewer`.
- Pick: C, because the two-axis split and the smell baseline catch things our reviewer brief does not, while "review once" stays true for the counted review. Case against: more tokens per task and two lists that can disagree.

### mp-code-review auto-loads and overlaps four other reviewers

- Kind: auto-load / duplicate
- Severity: medium
- Status: NEW
- Skill says: `mp-code-review/SKILL.md:3` "Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\"." (no `disable-model-invocation`)
- Our rule / other skill says: `.claude/agents/reviewer.md:3` "Opus reviewer for one finished task ... One read-only visit"; built-in `/code-review`; pstack `thermos/SKILL.md:3` "Launch both thermo-nuclear review subagents in parallel"; `speckit-analyze` (METHOD-v2 "analyze" gate).
- Why it matters: any "review this" in chat can fire mp-code-review (two Opus-or-inherited sub-agents) instead of the `reviewer` agent the method counts. Which is better: `reviewer` for the gate (spec lines + picture); mp-code-review's Spec/Standards split and Fowler smell list are better material for the reviewer's brief; thermos is better for security/bugs before a release.
- Options: A set `disable-model-invocation: true` on mp-code-review / B fold its smell baseline into reviewer.md and drop the skill / C keep both, auto-load off, and let Claude pick: `reviewer` for the gate, thermos at phase end (security review, rules/security.md:8), mp-code-review on request.
- Pick: C. Case against: three review tools still exist and need a one-line "which one when" in HOW-WE-BUILD.

### mp-code-review and implement-spec need an issue tracker setup that does not exist, and point the owner at a skill that edits CLAUDE.md

- Kind: missing-dependency / rule-clash
- Severity: medium
- Status: NEW
- Skill says: `mp-code-review/SKILL.md:13` and `implement-spec/SKILL.md:9` "If not, tell the user to run `/setup-matt-pocock-skills`."
- Our rule / other skill says: `docs/agents/` does not exist in the repo; `setup-matt-pocock-skills/SKILL.md:78` "If `CLAUDE.md` exists, edit it." (adds an "## Agent skills" block); `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase."; LOCAL-CHANGES.md:22 (it creates GitHub labels).
- Why it matters: the beginner owner is told to run a set-up that rewrites CLAUDE.md and adds labels, mid-phase. Our tracker is already known (GitHub Issues, labels in METHOD-v2 "Tools").
- Options: A write `docs/agents/issue-tracker.md` by hand once (GitHub Issues, our labels), at a phase end / B local edit both lines to "use GitHub Issues as in docs/METHOD-v2.md Tools" / C Claude infers the tracker from METHOD-v2 and never tells the owner to run set-up.
- Pick: B (smallest, no CLAUDE.md change). Case against: one more local edit to keep in LOCAL-CHANGES.md when updating from upstream.

### mp-code-review asks the owner for a "fixed point"

- Kind: over-constraint (skill over-asks)
- Severity: low
- Status: NEW
- Skill says: `mp-code-review/SKILL.md:19` "If they didn't specify one, ask for it."
- Our rule / other skill says: `CLAUDE.md:44` "Do it yourself: ask the owner only for money, logins ..."
- Why it matters: the owner cannot answer "which SHA"; the merge-base with `main` (or `build/next`) is almost always right.
- Options: A local edit: default to `git merge-base HEAD main` and state it / B keep asking / C Claude picks the base and says which in one line.
- Pick: C. Case against: on a stacked branch the guess can include someone else's commits.

### /implement-spec: integration branch, max concurrency, and worktree clean-up vs our code line

- Kind: rule-clash
- Severity: high
- Status: NEW (S01 lists only the "delegate all work" clash)
- Skill says: `implement-spec/SKILL.md:19` "**Implementer subagents** should be run in the background where possible for maximum concurrency."; `:29` "each in its own worktree on its own branch"; `:42` "Clean up all **implementer subagent** worktrees."; `:11` "the entire spec implemented on a single **integration branch**"
- Our rule / other skill says: `docs/METHOD-v2.md:60` "Two lanes at most on this PC; one iPad-size test run at a time."; `docs/HOW-WE-BUILD.md:55` "One working copy per task (...), reused. Never delete folders."; `:91` "never run `npm ci` or `npm install` inside a linked working copy: both can go through the link and empty the main packages"; `:53-54` small `slice/` branches merge into `main`; `:44` "Merge a task as soon as it is reviewed."
- Why it matters: unlimited parallel builders break the two-lane limit and the one-iPad-run limit (measured timeouts); deleting worktrees that hold a `node_modules` junction can wipe the main packages (data loss on the owner's PC); an integration branch delays every merge to the end, against "no queue".
- Options: A do not use /implement-spec; our manager flow already is its equivalent / B local edit: cap at 2 lanes, `slice/` branches into `main`, `git worktree remove` only (never recursive delete) / C Claude may use its task-graph frontier idea to order our tasks, but runs them through our lanes and merge rules.
- Pick: C (keep the good idea: ready frontier from blocking edges). Case against: two ways of reading the same task list can drift.

### /implement-spec opens a draft PR with `gh pr`, which cloud sessions refuse

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `implement-spec/SKILL.md:27` "open a draft PR after the first merge in step 5"; `:40` "If a draft PR exists, rewrite its body ..., comment the code review's reports on it and mark it ready for review."
- Our rule / other skill says: brief: `gh pr` is refused in cloud sessions; `docs/HOW-WE-BUILD.md:53` task branches merge straight into `main` (PRs are not our merge path; only PR #5 for `build/next`).
- Why it matters: the step fails in cloud sessions and adds a PR path we do not use.
- Options: A delete the PR steps locally / B leave; they are conditional ("If the issue tracker closes work through PRs") / C Claude skips PR steps unless the owner asks for a PR.
- Pick: C, it is already conditional. Case against: an agent may still decide "the tracker closes via PRs" because GitHub Issues can.

### /implement-spec and /implement do not name the builder model

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `implement-spec/SKILL.md:15` "Delegate all hands-on work, including debugging, to subagents, each started with a fresh context window." (no model, no agent type); same for the merger and exploration sub-agents.
- Our rule / other skill says: `CLAUDE.md:21` "Builders: Sonnet at medium effort (`builder`), one planned task each; no Haiku in the build."
- Why it matters: sub-agents inherit the main chat model (Opus, or Fable in a Fable window), so building costs several times more, and no builder.md checklist is applied.
- Options: A local edit: "start each implementer as the `builder` agent" / B rely on the brief / C Claude picks `builder` for build work and a read-only agent for exploration, stating it.
- Pick: A. Case against: hard-wires our agent name into a vendored skill (one more local edit to carry).

### /implement-spec "delegate all debugging" vs the ladder

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S01, 04-0022) with a NEW nuance
- Skill says: `implement-spec/SKILL.md:15` "Delegate all hands-on work, including debugging, to subagents"
- Our rule / other skill says: `CLAUDE.md:24` "Sonnet fails the same thing three times → Opus at medium → Opus at **high** effort → Fable → the owner last."; V3 `04-principles-management.md:39` "after two fails, the manager (Opus) takes over".
- Why it matters: nuance not in S01: our own sources disagree (three fails in CLAUDE.md, two in V3), so "follow V3" in S01 would change an owner setting.
- Options: A follow CLAUDE.md (three) / B follow V3 (two) / C Claude escalates earlier than the count when the evidence shows the builder is guessing (no new evidence between tries).
- Pick: A plus C (C is already in CLAUDE.md:24 "no new try ... without new evidence"). Case against: three tries cost more than two on hard faults.

### /implement: commits but never pushes; runs the full suite at the end

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED for "full suite once at the end" (S11, 01-0056); NEW for push and for the three-way test-set conflict
- Skill says: `implement/SKILL.md:13` "Run typechecking regularly, single test files regularly, and the full test suite once at the end."; `:15` "Once done, commit your work to the current branch."
- Our rule / other skill says: `CLAUDE.md:50` "small commits pushed after each step"; `rules/testing.md:11-12` fast set on every merge, full set (iPad WebKit) nightly and before release (the 33 to 43 minutes figure is in docs/HOW-WE-BUILD.md line 62); V3 per S11: "full checks on every save".
- Why it matters: a builder following /implement loses work if the session dies (no push), and running the full e2e set per task blocks the single iPad-WebKit lane for 40 minutes. S11 frames it as V3 vs Matt; our testing.md is a third, different answer.
- Options: A follow rules/testing.md (related tests before push, fast set on merge) / B follow V3 / C Claude adds the full unit tests when shared code, data or security changed (testing.md:9 already says this).
- Pick: A + C. Case against: a cross-feature break can wait until the nightly run.

### /implement fetches "tickets" from a tracker we do not use for tasks

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `implement/SKILL.md:9` "If the user passes a ticket reference, fetch it (and its spec, if any) from the issue tracker"
- Our rule / other skill says: tasks live in the phase page and part cards (`rules/planning.md:13`, `docs/features/parts/`); GitHub Issues are bugs only (`CLAUDE.md:17`).
- Why it matters: "implement F-012" would search Issues, find a bug, and build the wrong thing.
- Options: A local edit: "a task id means the phase page row; an issue number means a bug" / B leave / C Claude resolves the id against docs/FEATURES.md first.
- Pick: C. Case against: silent guessing; a one-line local edit is clearer.

### /diagnosing-bugs: "no correct seam, no regression test" vs "each bug gets a new test"

- Kind: over-constraint (our rule)
- Severity: medium
- Status: NEW
- Skill says: `diagnosing-bugs/SKILL.md:116-119` "Write the regression test **before the fix**, but only if there is a **correct seam** for it. ... If no correct seam exists, that itself is the finding."
- Our rule / other skill says: `rules/quality.md:54` "Each bug gets a short "why it happened" note and a new test, so it never returns."; `docs/METHOD-v2.md` M-N3 "A bug fixed in code while its scenario still says the old behaviour."
- Why it matters: the skill is right that a test at the wrong seam gives false confidence; our rule forces one anyway. Also the skill never updates the spec scenario first (M-N3) and puts the hypothesis "in the commit / PR message" (`:138`), not in the issue where our "why it happened" note lives.
- Options: A our rule wins: always a test / B skill wins: no test when no seam, finding logged / C Claude writes the e2e scenario test through the real screen (always a valid seam in our method) and adds a unit test only when a correct seam exists; scenario edited first; hypothesis written in the issue.
- Pick: C, because our scenario tests through the screen are the seam the skill is asking for. Case against: e2e tests are slow; some timing bugs only show on the real iPad.

### /diagnosing-bugs auto-loads; fine, but its user checkpoint goes to a beginner

- Kind: rule-clash (asking the owner)
- Severity: low
- Status: NEW
- Skill says: `diagnosing-bugs/SKILL.md:98` "**Show the ranked list to the user before testing.** ... Don't block on it"; `:55` "Ask the user for: (a) access ..., (b) a redacted captured artifact (HAR file, log dump, core dump ...)"
- Our rule / other skill says: `docs/HOW-WE-BUILD.md:47` "Questions go up a ladder, and the owner is last"; `CLAUDE.md:24` "For a fault that only the real iPad shows: no new try without a new trace from the owner."
- Why it matters: ranked hypotheses in code terms mean nothing to the owner; HAR/core dumps are beyond a beginner. The "new trace from the owner" rule is the right overlap, but needs plain steps (the HITL script is bash; the owner is on Windows and an iPad).
- Options: A show hypotheses to the manager (Opus), not the owner / B keep / C Claude asks the owner only for a trace, in plain steps (screen recording with times, what was tapped), never for a hypothesis ranking.
- Pick: A + C. Case against: the owner sometimes knows "I changed X yesterday", which re-ranks fast.

---

## B. Prototypes, design, docs

### /prototype auto-loads and would build UI variants in `src/` instead of our mock-up path

- Kind: auto-load / rule-clash
- Severity: high
- Status: NEW (S05 lists "skip the polish" and "throw the rest away", not auto-load or the code location)
- Skill says: `prototype/SKILL.md:3` "Use when the user wants to ... explore what a UI should look like." (no `disable-model-invocation`); `prototype/UI.md:20` "Variants are rendered **on the same route**, gated by a `?variant=` URL search param."; `UI.md:92` "Put the switcher in a single shared component ... wherever shared UI lives in the project."
- Our rule / other skill says: `docs/HOW-WE-BUILD.md:32` "No approved picture, no build"; `rules/planning.md:4` "Artifact first: ... a clickable mock-up ... The real version is built only after the owner approved it."; `rules/quality.md:14` "no new file for a job a part card owns ... `check:ratchet` only goes down"; `CLAUDE.md:62` scope freeze.
- Why it matters: a design chat ("what should the toolbar look like?") can trigger code in the live app tree, raising the private-copy ratchet (push guard fails) and skipping the owner's picture approval.
- Options: A set `disable-model-invocation: true` / B local edit: UI branch writes to docs/mockups/ or docs/prototypes/ as a stand-alone page, never `src/` / C Claude judges: LOGIC branch allowed anytime (one HTML file in docs/prototypes/, like the existing prototype-phase4/5.html), UI branch only on the owner's ask.
- Pick: A + C. Case against: the skill's "butting up against the real app" (UI.md:16) gives truer pictures than a stand-alone mock-up.

### /prototype "hide in production" uses `process.env.NODE_ENV`; our app has switches

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `prototype/UI.md:90` "gate on `process.env.NODE_ENV !== 'production'` or an equivalent check"; `UI.md:87` routes via `router.replace` / `navigate`.
- Our rule / other skill says: the app is Vite (`package.json:96`), no router library; parts hide behind switches in `src/app/flags.ts` (`rules/phase-end.md:12`, `rules/quality.md:50` "behind an on/off switch that is OFF in the live app").
- Why it matters: a builder copying the pseudo-code gets `process` undefined in the browser or invents a router.
- Options: A local note: "use a flag in src/app/flags.ts" / B leave ("or an equivalent check" covers it) / C Claude adapts.
- Pick: C. Case against: Sonnet builders copy pseudo-code literally more often than Opus.

### /prototype keeps prototypes on a throwaway branch out of main; ours live in the repo the site renders

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S05, 08-0149 / 15-1375) for losing variants; NEW for where the kept copy lives
- Skill says: `prototype/SKILL.md:26` "commit it to a throwaway branch, out of main, and leave a context pointer to that branch on the implementation issue."
- Our rule / other skill says: `CLAUDE.md:63` "the site renders the repo"; approved pictures and conditions live in docs/mockups/ and `docs/design/owner-decisions.md` (`rules/quality.md:9`); `METHOD-v2` "One source, two faces ... The repo is the only source."
- Why it matters: a prototype on a side branch is invisible on the site and on the iPad; an "implementation issue" is not where our features live (parts are not issues).
- Options: A keep prototypes in docs/prototypes/ on main / B side branch + link in the spec's "Builds on" / C Claude decides by audience: owner-facing pictures on main in docs/mockups or docs/prototypes; code-only experiments on a branch.
- Pick: C. Case against: main gains files that rot; the skill's warning (UI.md:105) is real.

### /prototype "no tests" and DESIGN-IT-TWICE / exhaust-the-design-space all do "build N variants"

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `prototype/UI.md:38` "Default to **3 variants**"; `codebase-design/DESIGN-IT-TWICE.md:21` "Spawn 3+ sub-agents in parallel"
- Our rule / other skill says: pstack `principle-exhaust-the-design-space/SKILL.md:3` "Build 2-3 competing prototypes and compare side by side before committing."
- Why it matters: three sources for one idea; only Matt's prototype has a concrete procedure. pstack's principle is the trigger ("when"), Matt's skills are the "how".
- Options: A keep all, add one cross-reference line / B drop the pstack principle / C Claude uses the principle to decide, prototype or DESIGN-IT-TWICE to do.
- Pick: C. Case against: none worth more than a line.

### /perfect-docs auto-loads on any docs work and would reshape our docs site

- Kind: auto-load / rule-clash
- Severity: medium
- Status: NEW (S34 says "no use yet" but not that it auto-loads)
- Skill says: `perfect-docs/SKILL.md:3` "Use when writing, restructuring or auditing a docs site, deciding where a piece of documentation belongs, or adding a check" (no `disable-model-invocation`); `:58` "Each runs in CI and fails the build on a violation."
- Our rule / other skill says: our docs are a GitHub Pages site of specs (`CLAUDE.md:17`), shaped by template v2 two layers (`docs/METHOD-v2.md:27`) and docs/INDEX.md; `CLAUDE.md:51` no rule changes mid-phase; pstack `technical-writing/SKILL.md:3` "Diátaxis structure" covers the same ground.
- Why it matters: "where should this doc go?" can pull in a library-docs target (Learn/Guides/Reference, export coverage) and new CI checks that fail the build. It is built for library docs, not for spec pages.
- Options: A set `disable-model-invocation: true` / B uninstall / C keep, auto-load off, borrow only "one home per fact" and the link check (we have `check:links`).
- Pick: A. Case against: none; it stays callable by name.

### /improve-codebase-architecture: report in the OS temp dir, opened with xdg-open, full of jargon

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `improve-codebase-architecture/SKILL.md:39` "Write a self-contained HTML file to the OS temp directory so nothing lands in the repo ... Open it for the user (`xdg-open <path>` ...)"; `HTML-REPORT.md:110-112` "**Use exactly:** module, interface, implementation, depth, deep, shallow, seam, adapter, leverage, locality. **Never substitute** ..."
- Our rule / other skill says: `CLAUDE.md:33` "Owner is a beginner: plain words; what it is, what it does, why it matters."; `CLAUDE.md:63` "the site renders the repo"; `rules/sessions.md:17` "the state in docs ..., never only in chat".
- Why it matters: in a cloud session the file cannot be opened and is lost when the container ends; on the owner's iPad a temp file on the PC is unreachable; the forced vocabulary is unreadable for a beginner.
- Options: A write the report under docs/research/ (rendered by the site) with a plain-words top layer / B keep temp, give the owner a 5-line plain summary in chat / C Claude chooses: temp file for its own use, a plain summary + docs file when the owner must decide.
- Pick: C. Case against: committing reports adds files to the repo the owner may never read.

### Architecture skills read ADRs in docs/adr/; our decisions live elsewhere, so they will re-litigate them

- Kind: rule-clash / missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `improve-codebase-architecture/SKILL.md:14` "ADRs in `docs/adr/` record decisions this command should not re-litigate."; `codebase-design/SKILL.md:65` "**One adapter means a hypothetical seam. Two adapters means a real one.** Don't introduce a seam unless something actually varies across it."
- Our rule / other skill says: `rules/architecture.md:15` "Block data lives in our database (Dexie), not inside the editor, so the editor can be swapped."; `:18` "Service layer as extension points for sync, AI and semantic search."; `:21` "BlockNote's data format is known only by `editor/mapping.ts`."; decisions in docs/DECISIONS.md (docs/adr/ does not exist).
- Why it matters: our deliberate one-adapter seams (editor mapping, services, future sync) fail the skill's deletion test and would be proposed for collapse; the skill never looks in rules/architecture.md or DECISIONS.md.
- Options: A local edit: "decisions live in rules/architecture.md and docs/DECISIONS.md" in both skills / B create docs/adr/ pointers (a second home, M-N6) / C Claude treats every rules/architecture.md line as an ADR and marks any candidate that contradicts one, as the skill already says for ADRs (`SKILL.md:56`).
- Pick: A + C. Case against: rules/architecture.md lines carry no "why", so Claude cannot judge if the friction is "real enough to reopen".

### /improve-codebase-architecture mid-phase vs scope freeze

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `improve-codebase-architecture/SKILL.md:64` "Once the user picks a candidate, call the Skill tool twice, for "grilling" and "domain-modeling"."; ask-matt `:60` "runs whenever you have a spare moment".
- Our rule / other skill says: `CLAUDE.md:62` "Build only what the stage plan and the confirmed specs list. No extras; a new wish goes to docs/IDEAS.md"; `docs/HOW-WE-BUILD.md:40` "Only planned work."
- Why it matters: "a spare moment" during a build turns into an unplanned refactor of shared code.
- Options: A run it only at a phase end / planning talk; candidates go to IDEAS.md / B allow anytime / C Claude may run the scan anytime but files results to IDEAS.md; grilling a candidate only in a planning talk.
- Pick: C. Case against: a refactor that would unblock the current part waits two weeks.

### /domain-modeling auto-loads and creates GLOSSARY.md and docs/adr/: second homes for words and decisions

- Kind: rule-clash / auto-load
- Severity: medium
- Status: partly ALREADY-LISTED (S04: ADR bar 09-0018, delete old ADR 14-0012); NEW for the new homes and auto-load
- Skill says: `domain-modeling/SKILL.md:40` "If no `GLOSSARY.md` exists, create one when the first term is resolved. If no `docs/adr/` exists, create it when the first ADR is needed."; `:3` "Use when discussing codebase terminology ..." (no `disable-model-invocation`)
- Our rule / other skill says: `docs/METHOD-v2.md:52` M-N6 "A second copy of a list kept by hand ... that can drift from the repo."; decisions: `CLAUDE.md:3` docs/DECISIONS.md; words: docs/qa/PROJECT-BRIEFING.md:21 "Words you will meet"; Matt's own glossary sits at docs/tools/matt-pocock-skills/GLOSSARY.md (not the project's).
- Why it matters: a root GLOSSARY.md and docs/adr/ appear beside DECISIONS.md and the briefing's word list; the ADR "delete when replaced" rule fights our "kept until the owner marks it closed" (DECISIONS.md:3).
- Options: A one project glossary at a fixed path (e.g. docs/GLOSSARY.md, linked from INDEX) and ADRs = DECISIONS.md rows; local edit both skills / B accept Matt's layout / C Claude keeps the skill's discipline (challenge fuzzy words, scenarios) but writes to our homes.
- Pick: A + C. Case against: several Matt skills hard-code `GLOSSARY.md` at the root (pr:37, diagnosing-bugs:10, improve-codebase-architecture:25); a non-root path needs edits in each, or a root stub that points onward.

### /domain-modeling asks the owner to settle code-vs-words contradictions

- Kind: rule-clash (asking the owner)
- Severity: low
- Status: NEW
- Skill says: `domain-modeling/SKILL.md:58` "If you find a contradiction, surface it: "Your code cancels entire Orders, but you just said partial cancellation is possible. Which is right?""
- Our rule / other skill says: `docs/METHOD-v2.md:19` the owner should "never have to read code"; `METHOD-v2` "A finding changes the spec first" (the spec, not the code, is the contract).
- Why it matters: for us the answer is already defined: the confirmed spec wins; a code/spec gap is a bug (Issue), not a question.
- Options: A ask only when the spec is silent, in product words / B keep / C Claude checks the spec first and files an Issue when code differs.
- Pick: A + C. Case against: none significant.

---

## C. Questions, grilling, handoffs, context

### /grilling round size: three answers in our own sources

- Kind: rule-clash
- Severity: medium
- Status: ALREADY-LISTED (S03 16-0019, S33) for V3 vs Matt; NEW: CLAUDE.md is a third answer
- Skill says: `grilling/SKILL.md:8` "Ask the whole frontier in one round"; `loop-me/SKILL.md:8` "a round of questions at a time"
- Our rule / other skill says: `CLAUDE.md:45` "2 to 5 questions at once"; V3 `16-principles-personal-preference.md:35` "in chat, ask one question at a time. In an artifact, ... a doc ..., ask several questions together."; `speckit-clarify` "up to 5 highly targeted clarification questions".
- Why it matters: S03 says "follow V3", which silently overrides an owner setting in CLAUDE.md. The owner must pick one rule for both files.
- Options: A one at a time in chat, a full round in a doc (V3) / B 2 to 5 per message (CLAUDE.md) / C Claude sizes the round: one heavy question alone, small linked ones together, never over 5, the whole frontier only in a doc.
- Pick: C (it is V3's own "heavy questions one at a time" plus CLAUDE.md's cap). Case against: "judgment" sizes drift toward more questions per message.

### /grilling "nothing left silently assumed" vs "safest option, logged"

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `grilling/SKILL.md:30` "The session is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed. Do not act on it until the user confirms"
- Our rule / other skill says: `CLAUDE.md:35` "Small questions only when the answer changes what is built; otherwise the safest option, logged."; `CLAUDE.md:45` "During a build do not stop: take the safest option and log it."
- Why it matters: "relentless" grilling of a beginner owner on every leaf costs owner time (a weekly-card number); our filter is better outside a planning talk. Inside a planning talk (rules/planning.md:5 "Ask all of the phase's decisions in that talk") the skill fits.
- Options: A use grilling only in the planning talk, with our filter on small leaves / B grill everything / C Claude prunes leaves it can decide safely and lists them as "decided, logged" in the round.
- Pick: A + C. Case against: a "safe" leaf can hide a product decision.

### /grilling has no "case against" and no "what I heard"

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `grilling/SKILL.md:15` "➡️ <your recommended answer>"; `:24` "Word each question so "yes" accepts your recommended answer."
- Our rule / other skill says: `CLAUDE.md:34` "every pick carries the case against it, in one line"; `CLAUDE.md:35` "five lines of "what I heard""; `METHOD-v2:28` "option A (the pick) with the case against it, option B, Other."
- Why it matters: a "yes"-shaped question with no case against invites agreement for comfort, which our honesty rule names as a tell.
- Options: A local edit to the round format: add "Case against:" / B leave; CLAUDE.md applies anyway / C Claude adds it.
- Pick: C (CLAUDE.md already binds). Case against: an unedited format is copied literally by other skills (triage, wayfinder, loop-me).

### /grilling and others fan out sub-agents freely

- Kind: rule-clash (tokens)
- Severity: low
- Status: NEW
- Skill says: `grilling/SKILL.md:28` "dispatch a sub-agent with a fresh context window to find it"; `codebase-design/DESIGN-IT-TWICE.md:21` "Spawn 3+ sub-agents"; `chief-of-staff/SKILL.md:11` "Hand each task's work to a background subagent"
- Our rule / other skill says: `CLAUDE.md:49` "Tokens: short replies; briefs point to files"; V3 `04-principles-management.md:30` "Readers (currently Haiku)" vs `CLAUDE.md:21` "no Haiku in the build".
- Why it matters: one sub-agent per fact can multiply cost; the cheap "reader" model the V3 text names is banned by CLAUDE.md (another V3-vs-CLAUDE.md gap for the owner).
- Options: A one reader sub-agent per round, not per fact / B leave / C Claude looks up small facts itself (Grep/Read) and sends only broad searches to a sub-agent.
- Pick: C. Case against: the main window fills faster.

### /handoff and /claude-handoff: three homes for one handoff, and temp files are lost

- Kind: rule-clash / duplicate
- Severity: high
- Status: ALREADY-LISTED (S06, 04-0040) for V3 Claude Docs vs temp; NEW: rules/sessions.md is a third home, and temp loss
- Skill says: `handoff/SKILL.md:8` "Save to the temporary directory of the user's OS ... - not the current workspace."; `claude-handoff/SKILL.md:8` same.
- Our rule / other skill says: `rules/sessions.md:4` "a dossier file `HANDOFF-<task>.md` in the branch is the handoff"; V3 `04-principles-management.md:73` "Handoffs live in Claude Docs, one doc each"; `CLAUDE.md:50` "docs/STATE.md always current"; our `/next` skill reads STATE.md.
- Why it matters: in a cloud container or after a reboot the temp file is gone, so the work it carried is lost; three homes mean the next chat may read the wrong one. S06 "follow V3" would override rules/sessions.md without saying so.
- Options: A builder relay = branch dossier; chat-to-chat = STATE.md + (V3) Claude Docs; Matt's handoffs never write to temp / B Matt's temp file / C Claude picks the durable home by who reads next (a builder: the branch; the owner or a new chat: STATE.md / Claude Docs), and keeps Matt's two good lines: date-stamp "may have moved on" (handoff:10) and "suggested skills" (:12).
- Pick: C. Case against: a branch dossier is public (repo is public: AGENTS.md:30), so redaction must be strict.

### /handoff "narrow" (ask-matt) vs "handoff at the end of every chat" (V3)

- Kind: skill-vs-rule
- Severity: low
- Status: NEW
- Skill says: `ask-matt/PHASE-BOUNDARIES.md:27` "`/handoff` is narrow. You need it only when you are: swapping to a **new harness** ..., moving to a **new directory** ..., sending the work to a **colleague**, or forking a side task"
- Our rule / other skill says: V3 `04-principles-management.md:73` "Handoff at the end of every chat: six short parts"
- Why it matters: opposite defaults; V3's is right for an owner who resumes with "continue" from any device.
- Options: A V3 / B Matt / C Claude writes the six-part handoff when the chat ends with work open; skips it when STATE.md already says everything.
- Pick: C. Case against: "already says everything" is a judgment that can be wrong once.

### /claude-handoff launches a background agent with no model, outside the manager

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `claude-handoff/SKILL.md:8` "launch a background agent seeded with it as its prompt: `claude --bg --name "<descriptive name>" -- "$(cat <summary file>)"`"
- Our rule / other skill says: `CLAUDE.md:21-23` model per role; `rules/sessions.md:18` "Never start a fresh helper over half-done work without checking git status first"; `docs/HOW-WE-BUILD.md` §1 the manager starts builders.
- Why it matters: the background session runs on the default model (possibly Opus or Fable), in the same working copy as the caller (two writers on one branch), and the manager does not track it in STATE.md.
- Options: A do not use; our `builder` agent covers it / B local edit: add `--model`, require a separate worktree, log in STATE.md / C Claude may use it only for side tasks the owner asked for, with a named model.
- Pick: A. Case against: `--bg` sessions survive the parent chat, which our sub-agents do not.

### /ask-matt makes /compact the default at a boundary; our rules say compaction never

- Kind: rule-clash
- Severity: medium
- Status: NEW (S01 records it only as a "Fit")
- Skill says: `ask-matt/SKILL.md:77` "**`/compact`** ... The **default**, at the bottom of the tree"; `ask-matt/SKILL.md:40` "`/compact` at the nearest phase boundary and carry on"
- Our rule / other skill says: `rules/sessions.md:4` "Split a task by scope first, by a relay of windows second ..., by compaction never."; `:6` "Don't ask the owner to type `/compact`."; `CLAUDE.md:29` "the manager chat is cleared at each part boundary".
- Why it matters: following ask-matt, Claude tells the owner to type /compact, which our owner settings forbid.
- Options: A ours wins / B Matt's tree wins / C Claude uses Matt's first questions (Continue if the next step needs this one verbatim; else /clear; else sub-agent) and replaces /compact with "relay via STATE.md / dossier".
- Pick: C: Matt's "rule out Continue first" is a real improvement over an automatic clear at every part boundary when two parts share reasoning. Case against: "Continue" lets the manager window grow past the 100K plan.

### "Phase" means two different things

- Kind: skill-vs-rule (vocabulary)
- Severity: medium
- Status: NEW
- Skill says: `ask-matt/PHASE-BOUNDARIES.md:3` "A **phase** is a chunk of work inside a session: the grilling, the implementation, the QA."
- Our rule / other skill says: `rules/planning.md:11` "a phase is at most two weeks and ends with a train release; it holds 10 to 20 parts"; `CLAUDE.md:51` "Rule changes ... never happen in the middle of a phase."
- Why it matters: "at a phase boundary, decide" or "rules change only at a phase end" can be read at the wrong scale by a helper; for the owner the word is fixed.
- Options: A local edit: rename Matt's term to "step" (and in ask-matt) / B add one line to the project glossary / C Claude always says "part" or "step" for in-session chunks.
- Pick: A. Case against: diverges from upstream wording in two files.

### /ask-matt's main flow is a second pipeline beside METHOD-v2 and Spec Kit

- Kind: duplicate / rule-clash
- Severity: medium
- Status: partly ALREADY-LISTED (S02 01-0033 grill order); NEW for confirm sheet and the three pipelines
- Skill says: `ask-matt/SKILL.md:25` "**Yes** → **`/to-spec`** ..., then **`/to-tickets`** ... Then work the tickets"; `chief-of-staff/SKILL.md:24` "write a spec with `../to-spec/SKILL.md`, break it into tickets ..., publish both to the issue tracker, then implement them with `../implement-spec/SKILL.md`."
- Our rule / other skill says: `CLAUDE.md:13` "... spec page in two layers → confirm sheet → plan and tasks → build"; `docs/METHOD-v2.md:48` M-N2 "Code written for a part whose confirm sheet has a row that is not Yes."; `METHOD-v2:138` Spec Kit "commands used: ... specify, clarify, plan, tasks, analyze ... Not used: implement."
- Why it matters: the Matt route has no confirm sheet, no Design and quality check and puts specs in Issues, so following it breaks M-N2. Three pipelines (ours, Spec Kit, Matt) for the same job.
- Options: A ours is the only pipeline; Matt skills are tools inside its steps (grilling in the questionnaire, tdd in build) / B adopt Matt's / C Claude may use to-spec/to-tickets as drafting aids whose output lands in our template v2 and waits for the confirm sheet.
- Pick: A + C. Case against: a lighter pipeline might suit tiny fixes; METHOD-v2 row 2 already said no to skipping steps.

### /chief-of-staff: "decide yourself ... then pursue them" vs its own "starts as an offer" and our rule-change rule

- Kind: rule-clash (and an internal contradiction)
- Severity: high
- Status: NEW (S32 lists only wiki vs workflow doc)
- Skill says: `chief-of-staff/SKILL.md:23` "In place of retro's last step, decide yourself which candidates are worth pursuing, then pursue them."; but `:51` "Every change to your own setup and tools starts as an offer."
- Our rule / other skill says: `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase."; `rules/phase-end.md:11` "the owner approves every change".
- Why it matters: retro candidates are coding standards, steering files, checks, i.e. rule changes; this line has Claude make them alone, any day.
- Options: A local edit line 23: "offer them; apply at a phase end on the owner's yes" / B leave / C Claude may apply pure tooling fixes (a lint that encodes an existing rule) and files rule changes for the phase end.
- Pick: A + C. Case against: lessons wait up to two weeks.

### /chief-of-staff "recurring job" vs our /loop limits

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `chief-of-staff/SKILL.md:17` "When a task plainly recurs, offer the user a recurring job for it, harness-permitting."
- Our rule / other skill says: `rules/sessions.md:17` "`/loop` only watches CI, a background builder or a limit reset."
- Why it matters: scheduled jobs cost quota and act without a manager.
- Options: A only the three /loop uses / B allow offers / C Claude may offer, the owner decides, logged.
- Pick: C (it is only an offer). Case against: offers add to the owner's question load.

### /loop-me writes workflows/ and NOTES.md at the repo root and deletes specs

- Kind: rule-clash
- Severity: low
- Status: NEW (S33 lists only the round size)
- Skill says: `loop-me/SKILL.md:8` "Create, edit, and delete specs as the grilling resolves things."; `:31-32` "`workflows/*.md` ... `NOTES.md`"
- Our rule / other skill says: `CLAUDE.md:67` "Read docs/INDEX.md first" (homes are listed there); V3 `04-principles-management.md:71` the workflow doc lives in Claude Docs; "nothing lost" / History kept (S04 14-0012).
- Why it matters: new root files outside INDEX, and deleted specs lose history the owner wants kept.
- Options: A point it at the V3 workflow doc / B a docs/workflows/ folder listed in INDEX, with replaced specs moved, not deleted / C Claude uses the lens only, saving where V3 says.
- Pick: C. Case against: the skill's file-per-workflow is easier for an implementer agent than one big doc.

### Owner-facing skill messages skip the Status line and plain words

- Kind: rule-clash
- Severity: low
- Status: NEW (S06 lists it only for pstack ketchup)
- Skill says: `grilling/SKILL.md:10-22` round format; `chief-of-staff/SKILL.md:15` "lead with the outcome and anything they must decide"; `improve-codebase-architecture/SKILL.md:60` "ask the user: "Which of these would you like to explore?""
- Our rule / other skill says: `CLAUDE.md:41` "start every message to the owner with `Status:`, `Time left:` ... and `Needs you:`"; `CLAUDE.md:47` end with a "How you can help" line.
- Why it matters: skills' fixed formats crowd out the owner's three lines unless Claude adds them.
- Options: A one line in CLAUDE.md: "a skill's format sits under the status line" / B edit each skill / C Claude adds them.
- Pick: C (CLAUDE.md already binds every message). Case against: none.

---

## D. Install-type skills

### /git-guardrails-claude-code blocks `git push`, duplicates our guards, and needs bash + jq

- Kind: rule-clash / duplicate / missing-dependency / auto-load
- Severity: high
- Status: ALREADY-LISTED (S27) for push; NEW for duplicate, dependency and auto-load
- Skill says: `git-guardrails-claude-code/scripts/block-dangerous-git.sh:7` `"git push"`; `SKILL.md:3` "Use when user wants to prevent destructive git operations ..." (no `disable-model-invocation`); `block-dangerous-git.sh:4` uses `jq`.
- Our rule / other skill says: `CLAUDE.md:50` "small commits pushed after each step"; `.claude/settings.json` already denies `git push --force*`, `git reset --hard*`, `git clean *`, `rm -rf *` and runs `push-guard-noverify.mjs`; our hooks are node, not bash (the owner's PC is Windows, `C:\Users\pc\...`).
- Why it matters: installed as is, every builder stops at its first push; it adds a second, bash-based guard set on top of the node one; on Windows without bash/jq the hook errors and does not block (exit code is not 2), giving false safety. It also edits `.claude/settings.json` (a config change that needs the owner).
- Options: A set `disable-model-invocation: true` and never install; our deny list covers it / B install without "git push", port to node / C Claude may add `git branch -D` and `git checkout .` to our existing deny list (with `git restore .`, the three it adds beyond ours) on the owner's yes.
- Pick: A + C. Case against: our deny list is prefix-matching and misses `git -C path reset --hard`, which the skill's grep catches.

### /migrate-to-shoehorn auto-loads and installs a package

- Kind: auto-load / rule-clash
- Severity: medium
- Status: NEW (LOCAL-CHANGES.md:22 watch-out; S30 says "use only if")
- Skill says: `migrate-to-shoehorn/SKILL.md:3` "Use when user mentions shoehorn, wants to replace `as` in tests, or needs partial test data." (no `disable-model-invocation`); `:113` "Install: `npm i @total-typescript/shoehorn`"
- Our rule / other skill says: `rules/security.md:5` "Other updates: at phase start only"; `CLAUDE.md:61` "No switching from BlockNote or the stack without asking."; `docs/HOW-WE-BUILD.md:91` never `npm install` in a linked working copy; `package.json` is a hot file (`HOW-WE-BUILD.md:56`).
- Why it matters: "needs partial test data" is a common phrase while writing tests; a builder could add a dependency mid-phase, in a linked working copy, which can empty the main packages.
- Options: A `disable-model-invocation: true` / B uninstall / C keep, auto-load off; use only at a phase start on the owner's OK.
- Pick: A + C. Case against: none.

---

## E. Cross-library notes (no action needed beyond a line)

### /pr overlaps pstack technical-writing and blast-radius; PRs are not our merge path

- Kind: duplicate / missing-dependency
- Severity: low
- Status: NEW
- Skill says: `pr/SKILL.md:3` "Use when writing a PR body." (auto-loads); `:30` "**Blast Radius:** <one-word description>"; `:37` "Use the user's domain language from `GLOSSARY.md`." (no GLOSSARY.md exists)
- Our rule / other skill says: pstack `technical-writing/SKILL.md:67` "A PR body is a briefing that a reviewer can read in under a minute."; pstack `blast-radius` proves impact by running code; `docs/HOW-WE-BUILD.md:53` branches merge into main without PRs; brief: `gh pr` refused in cloud sessions; the session's attribution line must end every PR body.
- Why it matters: two auto-loading skills shape the same PR body; /pr's one-word blast radius is a guess where pstack's is proved. Rarely used here.
- Options: A keep /pr as the template, technical-writing for the prose, blast-radius when Merge Danger is "one-way" / B drop /pr / C Claude chooses.
- Pick: A. Case against: three skills for a document we seldom write.

Checked: ask-matt, chief-of-staff, claude-handoff, codebase-design, diagnosing-bugs, domain-modeling, git-guardrails-claude-code, grill-me, grill-with-docs, grilling, handoff, implement, implement-spec, improve-codebase-architecture, loop-me, migrate-to-shoehorn, mp-code-review, perfect-docs, pr, prototype (every file in each folder; all internal links and referenced sibling skills exist; `claude --bg` exists in the installed CLI 2.1.341)
