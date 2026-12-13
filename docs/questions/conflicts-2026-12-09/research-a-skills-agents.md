# RES-A · Best solution per decision (R2, R3, D8-D12, D20-D24, Part 3)

Researched 9 Dec 2026. Repo read only; skills read from `origin/claude/handoff-split-s05-s12-fquvve`. Anthropic pages fetched today (all quotes below were read on the page, not from memory):

- Skills: https://code.claude.com/docs/en/skills
- Subagents: https://code.claude.com/docs/en/sub-agents
- Best practices: https://code.claude.com/docs/en/best-practices
- Hooks guide: https://code.claude.com/docs/en/hooks-guide
- Permissions: https://code.claude.com/docs/en/permissions
- Permission modes: https://code.claude.com/docs/en/permission-modes
- Local code review: https://code.claude.com/docs/en/code-review-local
- Memory (CLAUDE.md): https://code.claude.com/docs/en/memory
- Skill authoring best practices: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- Prompting best practices: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- Engineering blog, Agent Skills: https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills
- Engineering blog, Building effective agents: https://www.anthropic.com/engineering/building-effective-agents

Note: the subagents page's WebFetch summarizer once declined to quote verbatim; a second, narrower fetch returned the field-table text quoted below.

Facts found in the repo that change the picture:

- `to-spec`, `triage`, `chief-of-staff`, `implement-spec` already carry `disable-model-invocation: true`. `mp-code-review`, `thermos`, both thermo skills, `deslop`, `prototype`, `unslop`, `technical-writing`, `git-guardrails-claude-code`, `setup-pre-commit` and `create-verification-skill` do not.
- Our agents: `reviewer` = opus, medium, `disallowedTools: Edit, Write, NotebookEdit`. Both thermo agents = `model: opus` only (no effort, no tool limit).
- Our guards already in `.claude/settings.json`: deny `git push --force/-f/+`, `--no-verify`, `git reset --hard`, `git clean`, `rm -rf`, `Read(.env)`; hooks `guard-tests.mjs` (blocks weakening or deleting tests, with the owner-approved `test-guard-reason:` channel), `secret-scan.mjs` and `push-guard-noverify.mjs`.
- Phase 1M (1M-05) already says the `/verify` project recipe "drives the app through the task's scenario ids before each commit". That is exactly what Claude Code now does by itself with a project skill named `verify` (see Part 3).

---

## R2 · Which rules never bend

- **Best solution:** Yes, plus. Keep the six hard rules and add a seventh, "never get around a guard" (no `--no-verify`, no hooks-path change, no editing the guard files). Then sort the hard rules into two kinds. Some are **enforced by the harness**: a hook or a deny rule stops them whatever Claude decides. Others are **checked by a person or a program**: the reviewer, analyze, or the owner's yes. Everything outside the list is a default. Claude may depart from a default with a one-line reason logged in DECISIONS.md "Decisions to review", and the weekly card counts those entries so the log really gets read.
- **Concretely what changes:**
  - In the one rule book, a short "Hard rules" box with seven lines. Each line names its guard: tests → `guard-tests.mjs`; push to main → the GitHub ruleset "Lock main" (pull request required since 10 Dec; no deny rule names main); force push / skip hooks → deny rules + `push-guard-noverify.mjs` + `.githooks/pre-push` (the pre-push hook calls a Windows path and hooksPath is not set in the cloud copy, so it runs only on the owner's PC); secrets → `secret-scan.mjs` + `Read(.env)` deny; data loss → deny `rm -rf`, `reset --hard`, `clean`, plus the D22 additions; money/logins/Supabase → `ask` rule on `mcp__claude_ai_Supabase` (exists) and a stop-and-ask line; dropped feature → analyze inventory check + reviewer; approved picture → new `ask` rule `Edit(docs/design/approved/**)` (or whatever folder holds approved pictures) + reviewer.
  - Weekly card: one new computed number, "defaults departed from this week (DECISIONS to-review entries)".
- **Anthropic says:** "If something has to happen every time, make it a hook, a deny rule, or a managed setting. `CLAUDE.md` is for guidelines, and Claude is allowed to decide a guideline doesn't apply." (https://code.claude.com/docs/en/best-practices) — the hard rules are exactly the "every time" set, so each needs a harness guard where one is possible. Also: "Most of the time, you want Claude to decide. Almost every guideline has exceptions" (same page), which backs "everything else is a default". And from the prompting guide: "When encountering obstacles, do not use destructive actions as a shortcut. For example, don't bypass safety checks (e.g. --no-verify)" (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), the source for rule seven.
- **Why best here:** the owner is a beginner and cannot police Claude by reading every diff. A short list backed by real guards is safe without supervision, and every other rule stays free for judgment, which is what makes the skills useful.
- **Freedom for Claude:** everything not on the list, with a logged reason. **Hard limit:** the seven lines; a guard that fires is a stop, never a puzzle to get around.
- **Case against:** Anthropic also warns "keep the enforced set small. Every hook and deny rule will occasionally fire when it shouldn't", so each new guard costs some false stops.
- **Confidence:** high. This is Anthropic's own split between guideline and guard, and most guards already exist.

## R3 · Which skills may load by themselves

- **Best solution:** C, with one fix that makes C actually work. Work skills become user-only (Claude cannot start them by itself). Advice and knowledge skills stay automatic. **The fix:** a user-only skill's description is removed from Claude's context, so Claude cannot know when to suggest it. Add a short "work skills menu" (about 15 lines: name, and when to suggest it) to the one rule book. Claude may then suggest one in one line and runs it only on the owner's or the workflow's word.
- **Concretely what changes:**
  - Automatic (leave as is): all `principle-*`, `bro`, `how`, `why`, `typescript-best-practices`, `codebase-design` (vocabulary only), `domain-modeling`, and `verify` once it exists (it must stay automatic, see Part 3).
  - User-only: every skill that writes, reviews, rewrites, posts or sets up. That includes `mp-code-review`, `thermos`, `thermo-nuclear-review`, `thermo-nuclear-code-quality-review`, `deslop`, `blast-radius`, `prototype`, `unslop`, `technical-writing`, `perfect-docs`, `correct`, `reframe`, `sharpen`, `research`, `scaffold-exercises`, all `speckit-*`, `wizard`, `software-factory`, `create-verification-skill`, `maintain-verification-skill`, `pr`, `handoff`, `claude-handoff`, `teach`, `to-questionnaire`, `to-tickets`, `wayfinder`, `retro`, `writing-*`.
  - Off entirely (hidden from the menu too): `git-guardrails-claude-code`, `setup-pre-commit`, `setup-matt-pocock-skills`, `setup-ts-deep-modules`, `implement-spec`.
  - **Mechanism:** one `skillOverrides` block in `.claude/settings.json` (`"user-invocable-only"` or `"off"` per skill) rather than editing 40+ upstream front matters. One list, easy to audit, and no drift from upstream text. Fallback if a check shows project settings are not read for this key: `disable-model-invocation: true` in each SKILL.md.
- **Anthropic says:** "`disable-model-invocation: true`: Claude can't invoke the skill on its own. Use this for workflows with side effects or that you want to control timing, like `/commit`, `/deploy` ... You don't want Claude deciding to deploy because your code looks ready." The table says that with it the "Description [is] not in context". Also: "The `skillOverrides` setting controls skill visibility from your settings instead of the skill's own frontmatter. Use it for skills whose SKILL.md you don't want to edit, such as ones checked into a shared project repo." States: `"user-invocable-only"` = hidden from Claude, shown in `/`; `"off"` = hidden everywhere. (https://code.claude.com/docs/en/skills) From the best-practices page: "For a workflow with side effects, like actually cutting that release, add `disable-model-invocation: true`." (https://code.claude.com/docs/en/best-practices) From the prompting guide: models "might now overtrigger. The fix is to soften any aggressive language" (prompting best practices), and 58 of the 82 skill descriptions can start by themselves (24 are already user-only), still a lot of trigger surface.
- **Why best here:** it stops "review my branch" waking seven reviewers, and it stops a design chat writing code. It also removes about 50 descriptions from every session's context, which saves tokens on every turn. The menu keeps Claude's ideas visible.
- **Freedom for Claude:** it may use any automatic skill freely, and may suggest any work skill (one line, with the reason). **Hard limit:** it never starts a work skill by itself, and never "re-enables" one.
- **Case against:** the owner types more slash names, and the menu is one more list to keep in step with the skills folder (analyze can check that).
- **Confidence:** high on the split (it is Anthropic's own rule). Medium on `skillOverrides` living in the committed `.claude/settings.json`: the docs show the `/skills` menu writing it to `settings.local.json`, so test it once.

## D8 · Seven reviewers for one job

- **Best solution:** C, tuned to Anthropic's reviewer pattern. Per part, **only our `reviewer` agent**: fresh context, read-only, Opus medium, checking the code against the spec lines and the look against the picture. It reports only what breaks the spec, correctness, the picture or the quality bar. Matt's smell list goes into reviewer.md as **optional notes**: at most five, never failing, never fixed automatically; they go to IDEAS.md or the phase-end tidy-up. At release, `/thermos` (S38) runs once. Built-in `/code-review` and `/simplify` are not part of the gate; the owner or Claude may use `/code-review` when the release quota is tight (a cheaper stand-in for thermos, chosen and logged).
- **Concretely what changes:** R3 makes `mp-code-review`, `thermos`, both thermo skills, `deslop` and `blast-radius` user-only. Add "Style notes (optional, max 5, non-failing)" to `.claude/agents/reviewer.md`, with the Fowler list linked from mp-code-review (not copied). Add the interrogate line to reviewer.md (see Part 3). The one rule book says per part: reviewer; per release: thermos; deslop: only on request.
- **Anthropic says:** "Give a custom subagent in `.claude/agents/` only `tools: Read, Grep, Glob`. Now it's a reviewer that can't edit anything, and that limit is enforced by Claude Code rather than requested in a prompt." Its sample reviewer: "report only the gaps that affect correctness. Skip style." And: "Don't drop the `skip style` part of that prompt. A reviewer that's asked to find problems will always find _something_. If you fix every finding, you end up with extra abstraction layers and tests for cases that can't happen." (https://code.claude.com/docs/en/best-practices) Our reviewer already matches this pattern, and the quote is why the smell notes must stay non-failing and capped.
- **Why best here:** one gate, one review per part (CLAUDE.md "review once"), and the strongest review saved for the release, where it pays off. The cap stops a flood of style findings from turning into rework.
- **Freedom for Claude:** it may decide which smell notes are worth naming (up to five), and may choose `/code-review` instead of thermos at release on a quota reason, logged. **Hard limit:** one gating review per part; notes never block or auto-fix.
- **Case against:** Anthropic's quote argues for dropping style notes entirely; even five optional notes cost some reading.
- **Confidence:** high.

## D9 · Seams we keep on purpose

- **Best solution:** C in a one-book form. The list of deliberate seams lives once, in the architecture section of the rule book (`editor/mapping.ts`, the service layer, the Dexie-owned block data and the rest already in rules/architecture.md). The four skills (codebase-design/DEEPENING, improve-codebase-architecture, principle-minimize-reader-load, principle-laziness-protocol) get one pointer line: "seams listed in <book §> stay; elsewhere apply the rule freely". Each named seam also gets a one-line code comment, `// Seam kept on purpose: see rules/architecture.md`, so any tool or auditor reading the code sees it at the spot.
- **Concretely what changes:** 4 pointer lines (not 4 copies of the list), N one-line comments at the seams, and the list kept in one place.
- **Anthropic says:** "Most of the time, you want Claude to decide. Almost every guideline has exceptions, and current models are good at reading the code in front of them and judging whether a guideline fits the situation." (https://code.claude.com/docs/en/best-practices) From the memory page: "if two instructions contradict each other, Claude may pick one arbitrarily." (https://code.claude.com/docs/en/memory) So name the exceptions once and clearly, and leave judgment everywhere else.
- **Why best here:** the seams protect the "swap the editor" promise, and the stage-2/3 plans rely on it. A comment at the spot is cheaper and harder to miss than notes in four skills.
- **Freedom for Claude:** inline any other one-caller adapter. **Hard limit:** a listed seam changes only through a spec.
- **Case against:** the comments can drift from the list; analyze can grep that both match.
- **Confidence:** high.

## D10 · DEEPENING deletes old tests

- **Best solution:** A, with the owner-approved exception channel made precise. The rule in DEEPENING.md:34 becomes: "move each old check to the new interface as an equal or stronger check; never lose a check." A shallow test **file** may be retired only after every assertion in it has a mapped equal-or-stronger assertion at the new interface. The reviewer lists that mapping, and the deletion goes through the existing `test-guard-reason:` comment and commit line. Losing a check stays a hard rule (R2). Retiring a duplicated check through the guard's channel does not break it.
- **Concretely what changes:** a local line in `codebase-design/DEEPENING.md:34` (same wording as pstack's fix); one line in reviewer.md ("for a test deletion, list each old assertion → its new home"); nothing new in the hook.
- **Anthropic says:** "Tests are there to verify correctness, not to define the solution ... If the task is unreasonable or infeasible, or if any of the tests are incorrect, please inform me rather than working around them." (prompting best practices) The long-task example in the same guide says: "Do not remove tests as this could lead to missing functionality." The hooks guide's "Block edits to protected files" pattern is the model for our test guard (https://code.claude.com/docs/en/hooks-guide).
- **Why best here:** it keeps the anti-"delete it to go green" protection, which is a zero-exception rule, while still letting the suite shrink when deepening really makes tests redundant. Without that, every deepening doubles the suite.
- **Freedom for Claude:** it chooses the new interface tests and proposes retirements. **Hard limit:** no check disappears; no deletion without the mapping and the reason comment.
- **Case against:** the mapping step costs reviewer time on each deepening.
- **Confidence:** high.

## D11 · /implement-spec

- **Best solution:** A + C. Turn `implement-spec` **off** (`skillOverrides: "off"`), so it cannot be started even by name by mistake; its upstream copy stays under docs/tools for reference. Borrow one idea into the manager flow: "the next task is the first whose dependencies are all merged (the ready frontier)", inside the two-lane cap.
- **Concretely what changes:** a settings entry; one line in the phase-manager / lean-manager instructions; nothing else.
- **Anthropic says:** "we recommend finding the simplest solution possible, and only increasing complexity when needed" (https://www.anthropic.com/engineering/building-effective-agents). On subagents: "What they cost you is mostly tokens, since every subagent sends its own requests and they count against the same usage as your main conversation." (https://code.claude.com/docs/en/best-practices) Unlimited parallel builders on the inherited model conflicts with both the quota and the two-lane limit.
- **Why best here:** our manager flow already does this job with the right model, effort, lanes and review. Its clean-up step removes the implementer worktrees ("Clean up all implementer subagent worktrees"); it names no forced or recursive delete, but any worktree clean-up on the owner's PC must keep the never-lose-data rule.
- **Freedom for Claude:** it orders tasks by the frontier. **Hard limit:** two lanes; builders are `builder` (Sonnet medium); never a recursive delete of a worktree folder.
- **Case against:** none strong. If the team grows past two lanes, the skill's parallel pattern may be worth revisiting.
- **Confidence:** high.

## D12 · /prototype

- **Best solution:** C, tightened. `prototype` becomes user-only (R3). **Logic prototypes** may be proposed by Claude and run when the owner or the workflow says so, written as one stand-alone page in `docs/prototypes/`. **UI prototypes** run only when the owner asks. Their variants go to `docs/prototypes/` (or a comment artifact, if D15 is A), **never into `src/`**, and nothing reaches `src/` until a picture is approved. The `?variant=` / NODE_ENV-gated in-app route pattern is replaced by "a stand-alone page", via one local line at the top of `prototype/UI.md`.
- **Concretely what changes:** a skillOverrides entry; one local line in `prototype/SKILL.md` ("output: one page in docs/prototypes/, never src/; UI only on the owner's request") and one in `UI.md`; the throwaway-branch step is replaced by "on the working branch, in docs/prototypes/".
- **Anthropic says:** "Use this for workflows with side effects or that you want to control timing" (https://code.claude.com/docs/en/skills). Writing variant code into the app is a side effect on the shipped product. From the skill authoring guide, low freedom fits where "Operations are fragile and error-prone" (https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices), and the approved-picture rule is exactly that kind of narrow bridge.
- **Why best here:** the owner approves pictures before code (CLAUDE.md "No new UI where an approved one exists"). Prototypes in docs/ show on the site and on the iPad, where the owner actually reviews.
- **Freedom for Claude:** it chooses the question, the number of variants (default 2-3) and the form. **Hard limit:** no prototype code in `src/`; no UI prototype without the owner asking.
- **Case against:** an in-app prototype with real data feels truer than a stand-alone page.
- **Confidence:** high.

## D20 · /to-spec and /triage

- **Best solution:** A, with the good parts kept. Both are already user-only. Add one local line to each. **to-spec:** "output is a Draft at `docs/features/<name>.md` from `_TEMPLATE.md`, then the confirm sheet; never the issue tracker, never a `ready-for-agent` label". Its no-re-interview synthesis is allowed only after "what I heard" and the questionnaire. **triage:** "ready-for-agent means the spec's scenario has been changed and marked with the issue number (M-03); the brief points at that scenario id; rejected ideas go to IDEAS.md as 'later', never to `.out-of-scope/`, never deleted; 'wontfix' needs the owner's yes". Keep triage's reproduce-first step and its plain summary.
- **Concretely what changes:** two local lines at the top of the two SKILL.md files (the pstack "local line" pattern); triage's AGENT-BRIEF.md line 3 ("the agent brief is the contract") gets the same pointer.
- **Anthropic says:** from the best-practices page, a written spec is the reviewer's reference: "Once `SPEC.md` exists, start a fresh session to build from it, so the build begins with a clean context and a written definition of done. It's also the file you'll point the reviewer at later." (https://code.claude.com/docs/en/best-practices) One contract, in one place. From the memory page: contradicting instructions get picked "arbitrarily".
- **Why best here:** METHOD-v2's "the spec is the only contract" and the row-by-row confirm sheet are the owner's main control; a ticket marked ready for an agent would bypass both.
- **Freedom for Claude:** use to-spec's synthesis and triage's reproduction and summary as it sees fit. **Hard limit:** no code from a spec whose confirm sheet is not all Yes; no fix without the scenario changed first.
- **Case against:** local lines drift from Matt's upstream on the next sync.
- **Confidence:** high.

## D21 · /chief-of-staff acts on retros by itself

- **Best solution:** C. It is already user-only. Add a local line: "retro findings → DECISIONS 'to review' / IDEAS for the phase end. Claude may fix at once only a **broken existing check** (a hook, lint or test that fails to enforce a rule we already have). New rules, new hooks and new lints wait for the phase end and the owner's yes." Its wiki = STATE.md plus DECISIONS.md (D14), not a new folder.
- **Concretely what changes:** one local line in `chief-of-staff/SKILL.md`.
- **Anthropic says:** "Keep the enforced set small. Every hook and deny rule will occasionally fire when it shouldn't, and someone has to maintain each one. If you ever find yourself at forty of them, most are probably preferences that Claude could have weighed on its own." (https://code.claude.com/docs/en/best-practices) A self-adding agent grows exactly that set. Also: "Monitor how Claude uses your skill in real scenarios and iterate based on observations" (https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills); iterate, yes, but through the owner's phase-end gate.
- **Why best here:** it keeps "rules change only at a phase end" and still fixes a broken guard the same day. A broken guard is a safety bug, not a rule change.
- **Freedom for Claude:** it decides what counts as broken, logged. **Hard limit:** no new rule mid-phase.
- **Case against:** a good lesson waits up to two weeks.
- **Confidence:** high.

## D22 · /git-guardrails and /setup-pre-commit

- **Best solution:** A + C, done the Anthropic way. Turn both skills **off** (they would block every `git push`, which our builders need, and Husky would silently replace `.githooks/pre-push`). Add the useful extra blocks as **deny rules** in `.claude/settings.json`, which is simpler and harder to bypass than a bash+jq hook: `Bash(git branch -D *)`, `Bash(git checkout -- .)`, `Bash(git checkout .)`, `Bash(git restore .)`, `Bash(git stash drop*)`, `Bash(git stash clear*)`. If a pre-commit check is ever wanted, it is added to `.githooks/` through a spec.
- **Concretely what changes:** skillOverrides `"off"` for both; six deny lines; one line in the rule book ("never install Husky or change core.hooksPath").
- **Anthropic says:** "`deny` rules hold in every permission mode, including auto and `bypassPermissions`" (https://code.claude.com/docs/en/best-practices). Auto mode already blocks by default "`git reset --hard`, `git checkout -- .`, `git restore .`, `git clean -fd`, `git stash drop`, or `git stash clear`" (https://code.claude.com/docs/en/permission-modes), but a deny rule makes it hold in every mode. Caveat from the permissions page: "Bash permission patterns that try to constrain command arguments are fragile" (https://code.claude.com/docs/en/permissions), so variants like `git -C dir branch -D` slip through. That is acceptable for an accident guard; the push guard hook stays the real protection.
- **Why best here:** no new dependency (jq, bash on Windows), no clash with builders pushing, and it closes the only gaps the skill had over our guard.
- **Freedom for Claude:** normal git use. **Hard limit:** the deny list and the push guard.
- **Case against:** deny rules miss rephrased commands; a hook would be stricter but is more code to maintain.
- **Confidence:** high.

## D23 · Thermo agents: base `main` and no effort line

- **Best solution:** A, plus read-only. In both thermo agent files: (1) base = "the base the task names; if none, `git merge-base HEAD <code line from docs/STATE.md>`", never an assumed `main`; (2) add `effort: medium`; (3) add `disallowedTools: Edit, Write, NotebookEdit`, so the agents return their report text and the parent writes it to the report folder. Drop "no effort field" from thermos/SKILL.md.
- **Concretely what changes:** 3 front-matter/body lines in each of the two agent files; one phrase in thermos/SKILL.md.
- **Anthropic says:** the subagents field table gives `effort`: "Effort level when this subagent is active. Overrides the session effort level". When it is not set, a subagent "on the main conversation's model runs at the session's effort level ... On a different model, that level doesn't apply, so you should set the `effort` field." And `disallowedTools`: "Tools to deny, removed from inherited or specified list." (https://code.claude.com/docs/en/sub-agents) So the docs already confirm that Claude Code reads the effort line, and the "one test run" in the case against is a quick check, not a doubt. Read-only reviewer: "that limit is enforced by Claude Code rather than requested in a prompt" (https://code.claude.com/docs/en/best-practices).
- **Why best here:** it matches the rule (Opus medium for reviewers) and our own reviewer.md, and stops a release audit from editing code. The STATE.md lookup avoids hard-coding `build/next`.
- **Freedom for Claude:** it may raise effort to high for a release audit with a logged reason (the ladder already allows this). **Hard limit:** reviewers never edit.
- **Case against:** no Write means the parent must save the report, one extra step.
- **Confidence:** high (the documented behaviour).

## D24 · /unslop and /technical-writing reword the owner's words

- **Best solution:** A + B. `unslop` and `technical-writing` become user-only (R3). Each gets a local line: "never rewrite the owner's words: CLAUDE.md, rules/, METHOD-v2, V3 quotes, owner-decisions.md, quoted owner lines, 'what I heard'. Only flag them, for the phase-end tidy-up." technical-writing also gets: "for owner-facing text, the reader is a beginner (CLAUDE.md plain words); the engineer style is for briefs, commits and the spec's detail layer." Keep one "remove AI tells" tool: `unslop`. The installed `humanizer` plugin is left unused; turn it off through `/plugin`, since plugin skills are not affected by skillOverrides.
- **Concretely what changes:** two skillOverrides entries; two local lines; one plugin disabled; one line in the rule book ("one writing-clean-up tool: /unslop, on request").
- **Anthropic says:** "For a workflow with side effects ... add `disable-model-invocation: true`" (https://code.claude.com/docs/en/best-practices), and rewriting a rule file is a side effect. "Plugin skills are not affected by `skillOverrides`. Manage those through `/plugin` instead." (https://code.claude.com/docs/en/skills)
- **Why best here:** the owner's words are the source of truth for "what I heard" and the honesty rule. Rewording them silently is a rule change.
- **Freedom for Claude:** it may polish its own drafts, briefs, commits and specs' detail layer when asked, and may flag tells in owner text. **Hard limit:** no edit to the owner's words without the owner.
- **Case against:** Claude's own drafts will carry more AI tells unless someone types /unslop.
- **Confidence:** high.

---

## Part 3 items

## P3-a · Verification skill name: `verify` vs `verify-app`

- **Best solution:** `verify`. Drop the local line in create-verification-skill and keep the skill **automatic** (do not set disable-model-invocation). Make the recipe two-speed. The fast path runs the task's scenario ids against the running app, targeted and a few minutes at most. It runs before each commit. The full path (ipad-webkit, all scenarios) stays in CI, nightly and before release. Prefer Anthropic's own bundled tools to create it: run `/verify` or `/run-skill-generator` first, which record the recipe at `.claude/skills/verify/SKILL.md` and `.claude/skills/run-<name>/`. Then tune that file; pstack's create-verification-skill is only a fallback.
- **Concretely what changes:** delete the line "name the generated skill `verify-app`" from `create-verification-skill/SKILL.md:6`; 1M-05 stays as written; the rule book notes "Claude runs /verify before each code commit (Claude Code does this by itself when a project `verify` skill exists)".
- **Anthropic says:** "`/verify` can also record its own recipe ... it writes what worked to `.claude/skills/verify/SKILL.md` at the repo root ... At the repo root, the recorded skill replaces the bundled `/verify`." And: "When a session starts with a skill named `verify` or `simplify` in place, Claude Code's commit instructions tell Claude to run it right before each commit, except for changes to docs or tests. This requires Claude Code v2.1.286 or later." This holds only if "Claude can invoke the skill. If you've stopped Claude from invoking it ... with `disable-model-invocation: true`, Claude doesn't get the instruction." (https://code.claude.com/docs/en/skills)
- **Why best here:** the stated reason for `verify-app` ("so it does not replace the built-in") is backwards. Anthropic designed the project `verify` to replace the built-in, and gives it the before-each-commit hook that 1M-05 asks for, for free.
- **Freedom for Claude:** how to drive the app and which scenarios fit the change. **Hard limit:** a red verify blocks "done" (Stop the line).
- **Case against:** before every code commit adds time to the "small commits" rhythm, so the fast path must really be fast. Needs Claude Code v2.1.286 or later.
- **Confidence:** high (documented behaviour; the version must be checked on the owner's PC).

## P3-b · Add pstack /teach as `/explain`

- **Best solution:** yes. Add it as `explain`, user-only. Use it for the phase-end plain explanation (rules/phase-end.md) and "Claude coaches", and drop its image-generation step (we have no such tool). Matt's `teach` stays user-only and runs only in a folder outside the repo, because it writes `lessons/` and `MISSION.md` where it runs. `/explain` reads only the files its brief or the owner names (M-N7).
- **Concretely what changes:** `.claude/skills/explain/SKILL.md` from pstack teach with a local line ("no image step; plain words for a beginner; reads only named files"); `explain` added to the work-skills menu; a pointer from rules/phase-end.md. `explain` does not clash with any built-in command (checked against https://code.claude.com/docs/en/commands).
- **Anthropic says:** "`user-invocable: false` ... Use for background knowledge" versus default or user-only for actions (https://code.claude.com/docs/en/skills). An explanation on demand is an action the owner starts. From the Agent Skills blog: "We recommend installing skills only from trusted sources ... thoroughly audit it before use", so read it in full before adding it, as the audit did.
- **Why best here:** the owner wants to learn what was built; pstack's version explains _this_ code now, which matches the phase-end duty better than a course with quizzes.
- **Freedom for Claude:** depth, examples, diagrams in text. **Hard limit:** reads only named files; no writing into the app repo beyond the explanation page.
- **Case against:** one more skill to remember; the owner may still prefer reading the phase report.
- **Confidence:** medium-high (the value depends on how often the owner uses it).

## P3-c · Borrow recall's and interrogate's lines

- **Best solution:** borrow both, each in one home. (1) recall → the honesty rule in the one book: "before stating what the owner decided, find and quote the owner's own words (file and date, or the message); if none can be found, say so." (2) interrogate → `reviewer.md` and the auditors' how-to (docs/qa/README.md): "each FAIL names the command, test or screenshot that shows it; a finding with no proof is a note, not a FAIL." Also take figure-it-out's three verdicts (VERIFIED / NOT VERIFIED / INCONCLUSIVE) for "Proof before done" reports.
- **Concretely what changes:** one line in the honesty rule; one line each in reviewer.md and docs/qa/README.md; the three verdict words in the report template.
- **Anthropic says:** "Never speculate about code you have not opened. If the user references a specific file ... you MUST read the file before answering" (the "Minimizing hallucinations in agentic coding" sample in https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). The same grounding applies to the owner's words. On review: "Claude said it was done and it wasn't quite, usually because it had no way to check its own work. See Give Claude a check to run" (https://code.claude.com/docs/en/best-practices), so proof by a run is the documented remedy.
- **Why best here:** both lines directly support the owner's honesty rule and "Proof before done", at a cost of three lines.
- **Freedom for Claude:** what counts as proof (a run, a test, a screenshot for a look finding). **Hard limit:** no FAIL without proof; no "the owner decided X" without the owner's words.
- **Case against:** look-only findings cannot always be "run"; a screenshot must count.
- **Confidence:** high.

---

## Anthropic principles that apply across all decisions

- **Guidelines vs guards.** "If something has to happen every time, make it a hook, a deny rule, or a managed setting. `CLAUDE.md` is for guidelines, and Claude is allowed to decide a guideline doesn't apply." So the hard rules get guards and everything else stays judgment. (https://code.claude.com/docs/en/best-practices)
- **Let Claude decide by default.** "Most of the time, you want Claude to decide. Almost every guideline has exceptions." and "if you have hooks for things that are only preferences, delete them and let Claude decide." (https://code.claude.com/docs/en/best-practices)
- **Side-effect skills are user-only.** "Use this for workflows with side effects or that you want to control timing ... You don't want Claude deciding to deploy because your code looks ready." `skillOverrides` sets this in one place without editing upstream skills. (https://code.claude.com/docs/en/skills)
- **Progressive disclosure keeps context cheap.** "At startup, the agent pre-loads the `name` and `description` of every installed skill into its system prompt", with the body loaded only when used (https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills). Keep SKILL.md "under 500 lines" and references "one level deep" (https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices). Skills should point at the one rule book, not copy it.
- **Descriptions decide triggering.** Write them in the third person, saying what the skill does and when: "Claude uses it to choose the right Skill from potentially 100+ available Skills." (https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) Soften aggressive trigger words; current models "might now overtrigger" (prompting best practices).
- **Reviewers: fresh, read-only, correctness-first.** The tool limit is "enforced by Claude Code rather than requested in a prompt", and "A reviewer that's asked to find problems will always find _something_." (https://code.claude.com/docs/en/best-practices)
- **Pin model and effort on subagents.** When the model differs from the session, "you should set the `effort` field." (https://code.claude.com/docs/en/sub-agents)
- **Ask before hard-to-reverse actions.** "for actions that are hard to reverse, affect shared systems, or could be destructive, ask the user before proceeding ... don't bypass safety checks (e.g. --no-verify)." (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) Boundaries stated in chat "can be lost if context compaction removes the message", so durable ones belong in deny rules. (https://code.claude.com/docs/en/permission-modes)
- **One consistent source.** "If two instructions contradict each other, Claude may pick one arbitrarily", and target CLAUDE.md "under 200 lines" (https://code.claude.com/docs/en/memory). This is the root case for R1's single rule book.
- **Simplest thing first; give reasons.** "Find the simplest solution possible, and only increasing complexity when needed" (https://www.anthropic.com/engineering/building-effective-agents). "Providing context or motivation behind your instructions ... can give Claude more information about your goals" (prompting best practices), so each hard rule in the book carries its one-line why.
