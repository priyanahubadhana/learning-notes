# RES-B: best solution per decision (R1, D1-D7, D13-D19), Anthropic sources first

Researched 9 Dec 2026. All quotes below were fetched today from the pages named. One page could not be fetched: docs.github.com (blocked by this session's network), so the GitHub billing fact in D17 is marked "secondary, not fetched". Repo facts checked: the repo is **public** (`gh api` visibility = public); `rules/` sits at the repo root (not `.claude/rules/`), so it is never auto-loaded; CLAUDE.md is 69 lines / 11 KB; `.claude/settings.json` already has deny rules for force-push, `reset --hard`, `clean`, `rm -rf`, `.env`.

---

## R1 · How to build the one rule book (decided: one book, settled point by point; this is only the HOW)

- Best solution (plain words): One short CLAUDE.md is the book's front page and holds every rule that must apply in every session: the owner settings (models, effort, the ladder numbers, the "needs you" list, the hard rules). Each rule carries its one-line reason. The longer topic files stay in `rules/` and are read only when the work needs them (as now). Anything that must never bend is ALSO enforced by the harness (a deny rule or a hook), not only written. Skills and agents never repeat numbers; they say "see CLAUDE.md, <section>". Do not use `@imports` to pull `rules/` into CLAUDE.md: imports do not save any context.
- Concretely what changes:
  1. CLAUDE.md: target under 200 lines; bullets under headers, not dense paragraphs; one section "Owner settings" with every number (tries, effort, caps) in exactly one place; one section "Hard rules (enforced)" naming the hook or deny rule behind each; one section "Needs the owner" (D19); every other line is a default Claude may depart from with a logged reason (R2).
  2. Keep `rules/*.md` at the root, read on demand (CLAUDE.md's "read when the work needs them" list already does this). Optional later: move `rules/architecture.md` to `.claude/rules/architecture.md` with `paths: ["src/**"]` so it loads by itself when code is touched. Note: path-scoped rules are summarised away at compaction, so nothing critical goes there.
  3. AGENTS.md (for outside auditors): one line "The rules are in CLAUDE.md; read it first", not a second copy.
  4. Skill and agent files: delete repeated counts and model names; replace with a pointer. Skills with side effects get `disable-model-invocation: true` (ties to R3).
  5. At each phase end: run `/doctor prompt-audit` (needs Claude Code v2.1.283+) over CLAUDE.md, rules, skills and agents to catch contradictions and dead links.
  6. The 26 Nov answers and V3 rows, once settled, are written INTO the book; the old dated files become records only, with a head line "superseded by CLAUDE.md".
- Anthropic says:
  - "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence. ... Imports help you organize a long file but don't reduce its context cost, because imported files load together with the CLAUDE.md that imports them." (https://code.claude.com/docs/en/memory) — so no @imports of rules/; keep rules/ on demand.
  - "if two instructions contradict each other, Claude may pick one arbitrarily. Review your CLAUDE.md files ... periodically to remove outdated or conflicting instructions. To have Claude find them for you, run a prompt audit." (same page) — this is exactly the V3 vs CLAUDE.md drift; one book plus a phase-end audit.
  - "Keep it to facts Claude should hold in every session ... If an entry is a multi-step procedure or only matters for one part of the codebase, move it to a skill or a path-scoped rule instead." (same page)
  - "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration. To block an action regardless of what Claude decides, use a PreToolUse hook instead." (same page) and "If something has to happen every time, make it a hook, a deny rule, or a managed setting. CLAUDE.md is for guidelines, and Claude is allowed to decide a guideline doesn't apply." (https://code.claude.com/docs/en/best-practices)
  - "Only write down what Claude can't find by reading the repo" (best-practices) — describe the owner's decisions, not the file layout.
  - Subagents load "every level of the CLAUDE.md hierarchy the main conversation loads ... The built-in Explore, Plan, and web-fetch agents skip this." (https://code.claude.com/docs/en/sub-agents) — so builder and reviewer agents already see the book; they do not need copies.
  - "Project-root CLAUDE.md survives compaction: after /compact, Claude re-reads it from disk" (memory page) — the root book is the safest home for anything that must last a long session.
  - "Providing context or motivation behind your instructions ... Claude can generalize from the explanation." (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — one reason per rule.
- Why this is best for this owner and project: the drift came from the same number living in five files; one place for each number ends it. The owner reads one front page; Claude reads the same page in every session and every subagent. The hard rules stop depending on wording.
- Freedom for Claude: Claude decides which detail goes to `rules/` vs the front page and may shorten wording. Hard limit: a number or a hard rule lives in exactly one file, and changing a rule still needs the owner's yes at a phase end.
- Case against: moving everything into one front page is a big edit, and a short book loses some of the owner's own phrasing.
- Confidence: high; every step is a direct Anthropic recommendation.

## D1 · How many questions at once

- Best solution: Ask in Claude Code's multiple-choice question box (AskUserQuestion) wherever it is available, with Claude's pick as the first option marked "(recommended)", so the owner can answer with one click. In chat: one heavy question alone; small, linked questions may go together, at most 4 in one round (the box's own limit). A full round (the main questionnaire) goes in one page/doc where every question is answered at once. Every question uses one shared format: the question in plain words, one "why it matters" line, options with the pick first and its case against, "yes" accepts the pick.
- Concretely what changes: CLAUDE.md "When you must ask" line becomes: "Ask with the question box: one heavy question alone, at most 4 linked ones together; a full round goes in a doc. Format: question, why it matters, options (pick first, its case against). Small questions only when the answer changes what is built; otherwise take the safest option and log it." /grilling, /speckit-clarify, /speckit-specify point to this line instead of their own counts.
- Anthropic says: "Ask Claude to interview you instead ... Claude comes back with multiple-choice questions about the parts you haven't pinned down ... It keeps asking until the answers add up to a spec." (https://code.claude.com/docs/en/best-practices). "Claude uses AskUserQuestion to ask you multiple-choice questions when it needs a decision or a clarification. Answer by picking an option, or type your own text through the Other row" (https://code.claude.com/docs/en/tools-reference). Anthropic gives no fixed number per round in the docs fetched; the limit of 4 questions per call is the tool's own schema (from the tool definition, not quoted from a doc page).
- Why this is best: multiple choice with a marked pick is the easiest format for a beginner and matches Anthropic's own interview pattern; one-heavy-question-alone keeps V3's intent; the cap of 4 replaces two competing numbers with the tool's real limit.
- Freedom for Claude: Claude sizes each round and decides whether a question is worth asking at all. Hard limit: never more than 4 in one chat round; a question that only Claude's judgment can settle is not asked, it is decided and logged.
- Case against: the question box is not available in every surface (e.g. some remote or background sessions wait until answered), so the plain-text fallback must use the same format.
- Confidence: medium; the format is Anthropic-backed, the number is the tool's limit plus judgment.

## D2 · Failed tries before the next model takes over

- Best solution: One ladder, written once in CLAUDE.md: Sonnet 3 tries → Opus medium 2 → Opus high 1 → Fable → owner (the owner's 26 Nov answer). A try counts only if it is new: a fresh context (not a third correction in the same chat) and new evidence (a failing test, a trace, a measurement). Claude may move up sooner when it has no new idea left; it may never stay longer. Every other file points to the ladder.
- Concretely what changes: CLAUDE.md owner settings hold the ladder line; `.claude/agents/builder.md` "2 tries" → "see CLAUDE.md, ladder"; V3's "2" and CLAUDE.md's "five for Opus" (CLAUDE.md line 48, not HOW-WE-BUILD) are removed; the builder agent's `effort: medium` and a separate "opus-high" path use the `effort` front matter so the step "Opus at high" is real, not a wish.
- Anthropic says: "If you've corrected the same thing twice and it's still wrong, a third correction mostly adds to a conversation that already contains two failed attempts ... /clear plus one new prompt that folds in what you learned works better almost every time." (https://code.claude.com/docs/en/best-practices) — supports "a try counts only in fresh context with new evidence". On effort first: "Raise it with /effort high or /effort xhigh when getting it right depends on cases that are quick to overlook. Think of a bug in code you didn't write, a flaky test" (same page) — supports raising effort before changing model. Effort is set per agent: "effort: Effort level when this subagent is active. Overrides the session effort level" (https://code.claude.com/docs/en/sub-agents).
- Why this is best: the owner already chose 3/2/1; Anthropic's "two failed corrections then a clean restart" fits it if each try is a fresh window. One number in one place ends five conflicting numbers.
- Freedom for Claude: escalate early when out of ideas; choose what new evidence to gather. Hard limit: never more tries than the ladder allows, and never a new try without new evidence.
- Case against: a builder must read one more file (CLAUDE.md) to know its limit; mitigated because subagents load CLAUDE.md automatically.
- Confidence: high on structure; the exact counts are the owner's choice, not Anthropic's.

## D3 · When Fable is used

- Best solution: Fable is used (a) as the last ladder step, automatically, and (b) for planning only in a window the owner opens. Opus may also ask Fable short questions, at most 3 a day (the 26 Nov answer). Before any of this runs automatically, check once whether Fable on this plan bills to usage credits: if it does, every automatic Fable call is a money decision and needs the owner's standing yes (or stays manual).
- Concretely what changes: CLAUDE.md owner settings: "Fable: last ladder step and up to 3 short questions a day from Opus; planning with Fable only in a window the owner opens. If Fable bills to usage credits on our plan, automatic use needs the owner's yes (money rule)." Remove "If Opus is unsure, Fable decides" from HOW-WE-BUILD; V3's "only on my word" becomes the planning half of this line.
- Anthropic says: Fable models "are the most capable models in Claude Code, suited to tasks larger than a single sitting ... Hand it ambiguous problems: root-cause investigations, outage debugging, and architecture decisions" and "Depending on your plan and seat tier, Fable usage can bill to usage credits instead of drawing on your plan's included limits." (https://code.claude.com/docs/en/model-config). The advisor tool offers "Sonnet main + Fable advisor: Fable guidance at decision points without running Fable throughout" but "a Fable advisor bills to usage credits on plans where Fable usage does" (https://code.claude.com/docs/en/advisor).
- Why this is best: it gives Fable the work Anthropic says it is best at (hard, ambiguous, stuck problems) while the money rule protects the owner; planning stays with the owner as V3 wants.
- Freedom for Claude: Opus decides when a stuck problem has reached the Fable step and what to ask it. Hard limit: no Fable call that costs money without the owner's yes; no planning window opened by Claude.
- Case against: V3, the owner's newest word, says "only on my word"; this keeps one automatic use.
- Confidence: medium-high; the billing fact must be checked on the owner's plan (`/model` shows "Requires usage credits" on the Fable row if so).

## D4 · Who writes the tests

- Best solution: Opus (the test-writer) writes the scenario tests from the spec before the build; the builder (Sonnet) may add smaller unit tests underneath while it builds, but may not edit or delete Opus's tests. Enforce the "may not edit" part with the harness: a PreToolUse hook (or deny rule) that blocks the builder from writing to the scenario-test folder. The reviewer checks the tests against the spec lines.
- Concretely what changes: `.claude/agents/test-writer.md` (Opus, `effort: medium`); `builder.md`: "build against the scenario tests; you may add unit tests; you may not change files under tests/scenarios/ (blocked by a hook)"; /tdd, /implement, /implement-spec get a pointer: "scenario tests come from the test-writer". Hook: block Edit/Write to the scenario-test path when the agent is `builder` (hooks receive `agent_type`).
- Anthropic says: "It is unacceptable to remove or edit tests because this could lead to missing or buggy functionality." (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices and https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents). "Ask Claude to create tests before starting work" (prompting best practices). A fresh reviewer "hasn't seen how the code was written" (https://code.claude.com/docs/en/best-practices). Hooks receive the subagent `name` "as agent_type" (https://code.claude.com/docs/en/sub-agents), so a per-agent block is possible. Sonnet 5.5 "tends to add tests, documentation, and small supporting files ... even when you don't ask" (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5) — so builder tests will appear anyway; better to allow and channel them.
- Why this is best: the person who builds never marks its own exam (V3 01 line 89, 8 Dec), but the builder keeps the small red-green steps that make TDD work. The hook turns the key promise into a fact.
- Freedom for Claude: the builder chooses its own unit tests; the test-writer chooses scenario coverage from the spec. Hard limit: no change to scenario tests except by the test-writer, and any wrong scenario test is reported, not worked around.
- Case against: two test authors per part and one more agent run per part (tokens).
- Confidence: high.

## D5 · Spec Kit's "tests optional" (/speckit-tasks)

- Best solution: Stop using /speckit-tasks (see D6); our own plan step makes tasks, tests first. Make the skill manual-only so it cannot start by itself.
- Concretely what changes: `.claude/skills/speckit-tasks/SKILL.md` front matter: `disable-model-invocation: true`; one line at the top: "Not used in this project; tasks come from our plan step, tests first (rules/testing.md)". (Or remove the skill; removing is cleaner if nobody types it.)
- Anthropic says: "disable-model-invocation: true: Claude can't invoke the skill on its own. Use this for workflows with side effects or that you want to control timing" (https://code.claude.com/docs/en/skills). "we recommend finding the simplest solution possible, and only increasing complexity when needed." (https://www.anthropic.com/engineering/building-effective-agents)
- Why this is best: two task generators with different test rules is the conflict; using one removes it.
- Freedom for Claude: Claude may borrow ideas from the template when writing our task list. Hard limit: tests-first is not optional.
- Case against: METHOD-v2 lists /speckit-tasks as "used"; that line changes at the phase end.
- Confidence: high.

## D6 · Spec Kit's folder of files vs our one two-layer spec

- Best solution: Keep only /speckit-specify and /speckit-clarify as tools the owner or Opus calls by name; Claude uses /speckit-clarify's list of blind spots as a checklist against our own spec, without running its scripts. plan, tasks, analyze, checklist, implement, converge, constitution: manual-only or removed.
- Concretely what changes: `disable-model-invocation: true` on every speckit skill; a one-line note in specify and clarify: "write into our one spec file (template v2), never into a specs/ folder; do not run the PowerShell scripts". METHOD-v2's "used" line is corrected at the phase end.
- Anthropic says: "Interview me until you could write the spec, then write it to SPEC.md. ... Once SPEC.md exists, start a fresh session to build from it" (https://code.claude.com/docs/en/best-practices) — Anthropic's own flow is one spec file. On skill size: "Keep the body itself concise. Once a skill loads, its content stays in context across turns, so every line is a recurring token cost." (https://code.claude.com/docs/en/skills)
- Why this is best: the useful part of Spec Kit (the blind-spot list) survives; the parts that need files we do not keep, or PowerShell the cloud lacks, cannot misfire.
- Freedom for Claude: which checklist items apply to a given spec. Hard limit: no second spec format in the repo.
- Case against: loses Spec Kit's automatic cross-file analyze; our analyze step must cover it.
- Confidence: high.

## D7 · /speckit-specify's quality loop would strip the technical layer

- Best solution: Keep the loop's checks (no vague words, testable lines, no open markers), but aim them only at the owner layer (top layer). The bottom layer is checked by our analyze step and the reviewer. Tell the loop to report findings, not rewrite the spec on its own.
- Concretely what changes: one note in /speckit-specify: "Run the quality checks on the top layer only; never delete or move the bottom (technical) layer; list findings, do not rewrite."
- Anthropic says: "Don't drop the skip style part of that prompt. A reviewer that's asked to find problems will always find something. If you fix every finding, you end up with extra abstraction layers and tests for cases that can't happen." (https://code.claude.com/docs/en/best-practices) — a check loop needs a narrow target.
- Why this is best: the owner's readable layer gets cleaner without losing the builder layer that template v2 needs.
- Freedom for Claude: which findings are worth fixing. Hard limit: the bottom layer is never removed by this loop.
- Case against: a local edit to an upstream skill that may drift on update.
- Confidence: medium-high.

## D13 · Where handoffs live

- Best solution: The repo is the source of truth for every handoff, because it is the only place every helper can read and it survives restarts. Builder to builder: `HANDOFF-<task>.md` on the branch plus git commits. Chat to chat: docs/STATE.md (short, always current). The owner's planning and design handoffs may also get a Claude Docs copy for reading and comments, but the repo copy wins. Never the temp folder alone. Keep Matt's "this may be out of date; check git log" stamp at the top of every handoff.
- Concretely what changes: rules/sessions.md: the three homes above in three lines; V3's "Handoffs live in Claude Docs" becomes "a Claude Docs copy for the owner where useful"; /handoff gets a note "save to the branch or STATE.md, never /tmp alone".
- Anthropic says: "Structured note-taking, or agentic memory, is a technique where the agent regularly writes notes ... Like Claude Code creating a to-do list, or your custom agent maintaining a NOTES.md file" (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). "Use git for state tracking: Git provides a log of what's been done and checkpoints that can be restored." and "Claude's latest models are extremely effective at discovering state from the local filesystem ... Review progress.txt, tests.json, and the git logs." (prompting best practices). The harness post: a progress file "that keeps a log of what agents have done" so agents "quickly understand the state of work when starting with a fresh context window" (https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents).
- Why this is best: builders in worktrees may lack the Claude Docs connector; files on the branch always work, and STATE.md is already what "continue" reads. The owner still gets a commentable page where it helps.
- Freedom for Claude: what goes in a handoff and whether a Claude Docs copy helps the owner. Hard limit: a handoff that exists only outside the repo, or only in /tmp, does not count.
- Case against: V3, the owner's newest word, put handoffs in Claude Docs; this keeps the repo first.
- Confidence: high (Anthropic consistently recommends files plus git for session handoffs).

## D14 · Where decisions live

- Best solution: One home: docs/DECISIONS.md for every decision (app and workflow), newest first, each with the owner's words, the date and "the reason against". docs/STATE.md is the current state. Skills that want an "ADR" or a "wiki" are told: DECISIONS.md is your ADR log, STATE.md is your wiki. No PENDING.md, no ADR folder, no separate wiki. Decisions made in Claude Docs, Notion or an artifact comment are copied into DECISIONS.md the same day.
- Concretely what changes: notes in Matt's ADR-writing skills and /chief-of-staff; PENDING.md retired (its open items become a "Decisions to review" section in DECISIONS.md, which CLAUDE.md already names).
- Anthropic says: CLAUDE.md should hold "Decisions that aren't in the repo: which error helper the team settled on, how deploys work" and "What it can't find is the information that was never in the repo: A decision your team made in a meeting" (https://code.claude.com/docs/en/best-practices). "if two instructions contradict each other, Claude may pick one arbitrarily" (https://code.claude.com/docs/en/memory).
- Why this is best: one file Claude can grep and the owner can read; five homes is how decisions got lost and contradicted.
- Freedom for Claude: wording and grouping of entries. Hard limit: a decision that is not in DECISIONS.md does not bind anyone.
- Case against: one long file is harder to link to than one file per decision (headings with dates fix most of this).
- Confidence: medium-high (Anthropic says "in the repo", not which file shape).

## D15 · Pages for the owner: artifacts or not

- Best solution: Private Claude artifacts for things the owner looks at and comments on (mock-ups, pickers, questionnaires); the repo site for specs, state and reports. Rule: every decision reached in an artifact comment is written to DECISIONS.md (and the spec) the same day, with a link to the artifact; the artifact is never the only record.
- Concretely what changes: CLAUDE.md "No Claude artifacts for the owner's reading" becomes "Artifacts for pictures and questions the owner comments on; the site for reading specs, state and reports; every answer in an artifact is copied into the repo the same day."
- Anthropic says: Anthropic's Claude Code docs give no rule on artifacts. The closest principle: the information Claude needs that "was never in the repo: A decision your team made in a meeting" must be written down (https://code.claude.com/docs/en/best-practices). The artifacts server's own instructions say artifacts "start private" and support comments (tool instructions in this session, not a public doc page).
- Why this is best: a mock-up is judged by looking and clicking, which the repo site does badly; specs and reports are text the site renders well. The same-day copy keeps the repo as the single truth.
- Freedom for Claude: pick the medium per item. Hard limit: no decision lives only in an artifact.
- Case against: the copy step can be forgotten; a comment can be missed if nobody re-reads the artifact.
- Confidence: low-medium (judgment; Anthropic is silent on this exact choice).

## D16 · The old design system still in rules/

- Best solution: Keep both for now but remove the contradiction at once with one scoping line: "New screens follow V3's design system; an existing screen keeps the old look until its migration part." The full rewrite of rules/ happens at the next phase end.
- Concretely what changes: one line at the top of the design section in rules/architecture.md (and docs/design/quality-standard.md if it names violet, glass, Sepia or Lucide), logged in DECISIONS.md as a clarification, not a new rule.
- Anthropic says: "if two instructions contradict each other, Claude may pick one arbitrarily." (https://code.claude.com/docs/en/memory) — two live design systems without a scope line is exactly this case. If the line keeps being missed later, it can become a path-scoped rule (`paths:` on the new-design folders).
- Why this is best: one line ends the coin-flip today without breaking "rules change only at a phase end", because it only states which already-approved rule applies where.
- Freedom for Claude: decide whether a screen is "new" or "existing" in borderline cases, and log it. Hard limit: never mix the two looks on one screen.
- Case against: two design systems stay live for a while.
- Confidence: medium-high.

## D17 · Full test runs: every save vs nightly; "20 of 20"

- Best solution: Every pull request and push runs the checks and the fast test set on GitHub's machines; the full set runs on every merge to main and every night (CI already does both); targeted tests run locally while building. Claude picks the repeat count by risk (many repeats for Pencil, ink and bars, run on GitHub's machines). Delete "20 of 20" from CLAUDE.md (the owner dropped it on 26 Nov). "Done" is said by CI, not by a message.
- Concretely what changes: CLAUDE.md test line: "Fast set on every push and PR; full set on every merge to main and nightly, in GitHub Actions; repeats by risk (Pencil, ink, bars: many). A merge needs CI green." ci.yml already matches; only the words change. Optional, later: a Stop hook that runs the fast typecheck/unit tests before a builder may finish.
- Anthropic says: "Give Claude something it can run that comes back pass or fail." and the deterministic list "When it's done ... Tests, typecheck, a Stop hook, CI" (https://code.claude.com/docs/en/best-practices). "it's crucial for the agents to gain ground truth from the environment at each step ... Agents can iterate on solutions using test results as feedback" (https://www.anthropic.com/engineering/building-effective-agents). Money: GitHub-hosted runners "consume your GitHub Actions minutes" (https://code.claude.com/docs/en/github-actions). Secondary, not fetched (docs.github.com blocked here): GitHub Actions is free for public repositories on standard GitHub-hosted runners; this repo is public, so the money check should pass, but the owner confirms once.
- Why this is best: the full set takes about 40 minutes, so "every save" would block every small push; running it at merge and nightly keeps main always proven, and the risky parts get the repeats where the flakes actually show.
- Freedom for Claude: repeat counts and which targeted tests to run locally. Hard limit: no merge without green CI; never skip or weaken a test to get green.
- Case against: a bug can sit on a branch until the merge-time full run catches it.
- Confidence: high on structure; medium on the cost fact until the owner checks the Actions billing page.

## D18 · V3's "ask before any job over 30,000 tokens"

- Best solution: No per-job token gate on planned tasks. Claude asks before (a) an unplanned job it estimates as large (bigger than a normal part) and (b) any new work once the week's usage passes the 80% reference. Claude checks `/usage` at each part boundary and reports the share in the status line; costs are reduced by the habits Anthropic lists (clear between tasks, plan before big work, right model and effort, short summaries from subagents).
- Concretely what changes: V3/16:250 is replaced in the book by: "Planned tasks run without a token check. Ask first for an unplanned job larger than one part, or for any new job once the week is past 80% of the quota. Check /usage at each part boundary." rules/sessions.md gets the habits list (one line each).
- Anthropic says: on showing the model a budget: "The size of that budget changes how much Claude Fable 5.2 spends. In Anthropic's testing on coding tasks at high and xhigh effort, removing a large budget lowered cost, with equivalent performance." (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2). Cost habits: "/clear between unrelated tasks. It costs nothing" (https://code.claude.com/docs/en/best-practices); "Use plan mode for complex tasks ... preventing expensive re-work when the initial direction is wrong" and "Sonnet handles most coding tasks well and costs less than Opus" (https://code.claude.com/docs/en/costs). "/usage ... breaks your usage down by skill, subagent, plugin, and MCP server" (best-practices).
- Why this is best: a 30K gate stops nearly every planned build task (most are near 100K), which turns the owner into a button-presser; the real risk (running out of weekly quota) is watched directly with /usage instead.
- Freedom for Claude: estimate size and decide when a job is "unplanned and large". Hard limit: past 80% of the week, no new job starts without the owner's yes; never spend money (usage credits) without the owner.
- Case against: the owner wrote the 30K rule because tokens ran out before; this relies on Claude watching /usage honestly.
- Confidence: medium-high.

## D19 · What still needs the owner

- Best solution: One explicit list in CLAUDE.md, each item specific: (1) money or usage credits; (2) logins, secrets, Supabase settings; (3) switching a part ON in the live app; (4) a test on a real device; (5) anything that could lose data (deleting data or branches, migrations on real data, history rewrites); (6) dropping a feature or changing an approved picture; (7) a real product decision. Next to it, a list of routine steps that need NO approval (edit files, run tests, commit and push to a working branch, open a PR, merge to the code line when CI is green, write docs). Items 1, 2 and 5 are also enforced by deny rules or hooks where possible (several already are).
- Concretely what changes: CLAUDE.md "Do it yourself" and V3's four-item list are replaced by the two lists above; write "ask before deleting data" style wording instead of bare "never X" where the owner keeps responsibility.
- Anthropic says: "You are encouraged to take local, reversible actions like editing files or running tests, but for actions that are hard to reverse, affect shared systems, or could be destructive, ask the user before proceeding." (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). "If you also write approval rules into your system prompt, be specific about the actions you want double-checked." and "Name the steps that need no approval. Telling the model to act more freely is too vague, so list the routine steps that it can take on its own." and "The model treats an instruction that contains 'never' as absolute ... write 'ask for approval before deleting files' instead of 'never delete files'" (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2). "Before a run goes unattended ... have a person approve the result at the end" (https://code.claude.com/docs/en/best-practices). Auto mode already blocks "Irreversibly destroying files that existed before the session", "Force push", "Production deploys and migrations" (https://code.claude.com/docs/en/permission-modes).
- Why this is best: V3 dropped data loss and product decisions, which Anthropic's own sample keeps; naming the free steps stops caution piling up so Claude does not stop the build for routine work.
- Freedom for Claude: everything not on the list, decided and logged. Hard limit: the seven items; when unsure whether an action fits item 5, treat it as on the list.
- Case against: more stops than V3's four.
- Confidence: high.

---

## Anthropic principles that apply across all decisions

- Keep the always-loaded book short and specific; one place per fact; contradictions make Claude pick at random. "target under 200 lines ... if two instructions contradict each other, Claude may pick one arbitrarily" (https://code.claude.com/docs/en/memory)
- Guidelines in CLAUDE.md, guarantees in hooks and deny rules; keep the enforced set small. "If something has to happen every time, make it a hook, a deny rule, or a managed setting." / "If you ever find yourself at forty of them, most are probably preferences that Claude could have weighed on its own." (https://code.claude.com/docs/en/best-practices)
- Let Claude judge by default: "Most of the time, you want Claude to decide. Almost every guideline has exceptions" (https://code.claude.com/docs/en/best-practices). Name the exceptions precisely, and give each rule its reason (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).
- Skills that do work with side effects are started only by name: `disable-model-invocation: true` (https://code.claude.com/docs/en/skills).
- Give Claude a pass/fail check and ask for evidence, not "done". "Give Claude something it can run that comes back pass or fail" and "ask Claude for evidence: the command it ran and its output, or the screenshot" (https://code.claude.com/docs/en/best-practices)
- A fresh reviewer beats a smarter copy: "Handing the same task to a subagent doesn't make the answer any better. A fresh reviewer does help, because it hasn't seen your reasoning" (https://code.claude.com/docs/en/best-practices)
- Raise effort before changing model; Sonnet for routine coding, Opus for hard reasoning, Haiku for simple subagent jobs, Fable for large ambiguous problems (https://code.claude.com/docs/en/model-config, https://code.claude.com/docs/en/costs)
- Hand off through files and git, start fresh windows rather than piling up corrections: "Use git for state tracking" / "Choose between starting fresh and compacting" (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- Ask before hard-to-reverse, shared or destructive actions; act freely on local, reversible ones; list both (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2)
- Prune cautions that have built up: "delete cautions whose reason no longer holds, and rewrite absolute rules with their scope and reason" (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2)
