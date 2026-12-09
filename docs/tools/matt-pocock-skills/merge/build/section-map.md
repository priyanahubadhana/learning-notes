# Section map (generated from tools/sections.tsv and each skill's own description)

## S01 · The map: flows, the main flow, on-ramps, phase boundaries
- **/ask-matt**: Ask which skill or flow fits your situation. A router over the skills in this repo.

## S02 · Grilling with a paper trail (glossary, decision records)
- **/grill-with-docs**: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.

## S03 · The interview itself: one question at a time until settled
- **/grilling**: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
- **/grill-me**: A relentless interview to sharpen a plan or design.

## S04 · Shared words (glossary) and decision records (ADRs)
- **/domain-modeling**: Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR.

## S05 · Throwaway prototypes: logic, and UI variations to look at
- **/prototype**: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.

## S06 · Handoffs between chats, folders and people
- **/handoff**: Compact the current conversation into a handoff document for another agent to pick up.
- **/claude-handoff**: Hand the current conversation off to a fresh background agent that picks up the work immediately.

## S07 · Turning decisions into a spec
- **/to-spec**: Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.

## S08 · Cutting a spec into tracer-bullet tickets with blocking edges
- **/to-tickets**: Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).

## S09 · Building one ticket
- **/implement**: Implement a piece of work based on a spec or set of tickets.

## S10 · Building a whole spec with parallel helpers on one branch
- **/implement-spec**: Implement the result of /to-spec and /to-tickets in code.

## S11 · Tests first, red then green, at agreed seams
- **/tdd**: Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.

## S12 · Two-axis review: standards and spec
- **/mp-code-review**: Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them side by side. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\".

## S13 · The shape of a pull request: evidence, one-way or two-way door
- **/pr**: Use when writing a PR body.

## S14 · Improving the environment after a session
- **/retro**: Conduct a retrospective on a coding session.

## S15 · Incoming bugs and requests
- **/triage**: Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs.

## S16 · Hard bugs: a feedback loop that goes red first
- **/diagnosing-bugs**: Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwing/failing/slow.

## S17 · Huge foggy efforts: a map of decision tickets
- **/wayfinder**: Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a time until the way to the destination is clear.

## S18 · Survey for deepening opportunities
- **/improve-codebase-architecture**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.

## S19 · Deep modules, seams, interfaces
- **/codebase-design**: Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunities, decide where a seam goes, make code more testable or AI-navigable, or when another skill needs the deep-module vocabulary.

## S20 · Research from high-trust primary sources, cited
- **/research**: Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.

## S21 · Step-by-step wizards for things only a human can do
- **/wizard**: Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can perform itself.

## S22 · One-time setup per repo
- **/setup-matt-pocock-skills**: Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before first use of the other engineering skills.

## S23 · Teaching over several sessions
- **/teach**: Teach the user a new skill or concept, within this workspace.

## S24 · A questionnaire for the one person who can decide
- **/to-questionnaire**: Turn a decision you can't fully answer into a questionnaire for someone else to fill in.

## S25 · Re-explaining a message that did not land
- **/wait-what**: Stop. That last message did not land: re-pitch it.

## S26 · Writing skills, CLAUDE.md and docs for agents
- **/writing-for-agents**: Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.

## S27 · Hooks that block dangerous git commands
- **/git-guardrails-claude-code**: Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Claude Code.

## S28 · Pre-commit checks
- **/setup-pre-commit**: Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. Use when user wants to add pre-commit hooks, set up Husky, configure lint-staged, or add commit-time formatting/typechecking/testing.

## S29 · Enforcing module boundaries
- **/setup-ts-deep-modules**: Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only through its entry-point files. User-invoked.

## S30 · Test data without type casts
- **/migrate-to-shoehorn**: Migrate test files from `as` type assertions to @total-typescript/shoehorn. Use when user mentions shoehorn, wants to replace `as` in tests, or needs partial test data.

## S31 · Exercise scaffolds
- **/scaffold-exercises**: Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. Use when user wants to scaffold exercises, create exercise stubs, or set up a new course section.

## S32 · Delegating and remembering across work
- **/chief-of-staff**: Delegate the work to fresh subagents and remember what it taught you in a dated wiki, so the next session picks up the thread.

## S33 · Recurring loops
- **/loop-me**: Grill me about specs for the workflows I want to build, within this workspace.

## S34 · The target shape of a documentation site
- **/perfect-docs**: The target state for a library's documentation site: quick starts, Learn, Guides and Reference, one home per fact, concepts taught in learning-graph order, every code example checked against the source, every export covered, rigorous cross-links, redirects for every moved URL. Use when writing, restructuring or auditing a docs site, deciding where a piece of documentation belongs, or adding a check that keeps docs true to the code.

## S35 · Running agents as a software factory
- **/software-factory**: Shared language for designing a software factory: the tasks it runs and the services it plugs into.

## S36 · Writing prose: beats, fragments, shape
- **/writing-beats**: Writing, exploit; assemble raw material into a journey of beats, grounding each term before a beat leans on it.
- **/writing-fragments**: Writing, explore: mine raw fragments, no structure yet.
- **/writing-shape**: Writing, exploit: shape raw material into an article, paragraph by paragraph.

## S99 · Our own: V3 material no Matt skill covers (reason required per block group)
- no Matt skill

