# F3: conflict audit, pstack batch 3

All paths are relative to the repo copy `wt`.

### Thermo agents still default the diff base to `main`

- Kind: local-edit
- Severity: high
- Status: NEW
- Skill says: `.claude/agents/thermo-nuclear-review-subagent.md:29` "Typical flow: run `git diff <base>...HEAD` (default base `main`)". The same text is in `.claude/agents/thermo-nuclear-code-quality-review-subagent.md:24`.
- Our rule / other skill says: `.claude/skills/thermos/SKILL.md:26` "The base branch is the one the task names, never assumed to be `main`." and `rules/testing.md:14` "a push to `build/next` ... runs the checks ... a push to `main` runs ... the deploy"
- Why it matters (plain words, 1-2 lines): The local fix went into thermos but not into the two agents it calls. If a parent follows the agents' own "Parent orchestration" section, it diffs against `main`. That base is behind `build/next` and the skills branch, so the review covers the wrong changes and burns tokens on a huge diff.
- Options: A change both agents to "the base the task names (our code line is `build/next`)" / B delete the "Parent orchestration" section from both agents, so thermos is the one place that says how / C keep the text, and let Claude ask `git merge-base` for the right base each time
- Pick: A, because it is a two-line fix that matches the thermos edit. Case against: it hard-codes `build/next`, which changes when the code line changes.

### "Opus at medium effort" is claimed but not set on the thermo agents

- Kind: local-edit
- Severity: medium
- Status: ALREADY-LISTED (S38, first Clash: "pinned to Opus, no effort field")
- Skill says: `.claude/skills/thermos/SKILL.md:26` "Set `model: "opus"` on both and no effort field (our project: reviewers are Opus at medium effort ...)" and `:34` "reviewers are Opus at medium effort, as our CLAUDE.md sets". The agent front matter has `model: opus` and no `effort:` line (`.claude/agents/thermo-nuclear-review-subagent.md:1-5`).
- Our rule / other skill says: `CLAUDE.md:22` "Manager and reviewer: Opus at medium effort." Our own agents do set it: `.claude/agents/reviewer.md:5` "effort: medium"
- Why it matters (plain words, 1-2 lines): The text promises medium effort, but nothing sets it. The agents get whatever effort the session runs at, which may be high, and that costs more quota. The S38 Clash line reads "no effort field" as a fix. It is not one, because agent files accept `effort: medium`.
- Options: A add `effort: medium` to both thermo agents and drop "no effort field" from thermos / B keep no field and fix the text to say "effort follows the session" / C let Claude raise to high for a release review and log why in DECISIONS
- Pick: A, because it makes the file match the rule and our reviewer agent. Case against: a release-level deep audit may be the one place where high effort earns its cost. Option C covers that if the owner wants it.

### The thermo agents can edit files, but our reviewers are read-only

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/agents/thermo-nuclear-code-quality-review-subagent.md:1-5` has no `disallowedTools` line. `.claude/skills/thermo-nuclear-code-quality-review/SKILL.md:19` "Be ambitious, if there is a clear path to improving the implementation that involves restructuring some of the codebase, go for it."
- Our rule / other skill says: `.claude/agents/reviewer.md:6` "disallowedTools: Edit, Write, NotebookEdit" and `rules/quality.md:145` "The reviewer (Opus) checks the task once"
- Why it matters (plain words, 1-2 lines): "go for it" in a review agent that has edit tools can turn into a rewrite of code outside the task. Our reviewer is blocked from editing for exactly this reason.
- Options: A add `disallowedTools: Edit, NotebookEdit` to both thermo agents, keep Write only for the report folder / B also add a local line: "propose restructures, never make them" / C trust the agents' "Apply the rubric only to what the diff shows" line
- Pick: A plus B, because they match `reviewer.md` and remove the risk without weakening the review. Case against: the code-quality report needs Write, and Write can still change repo files. The local line has to carry that limit.

### Code-quality review pushes restructuring past the task's scope

- Kind: rule-clash
- Severity: medium
- Status: NEW (LOCAL-CHANGES.md "Watch-outs" mentions it, but there is no Clash line and the skill file has no local line)
- Skill says: `.claude/skills/thermo-nuclear-code-quality-review/SKILL.md:31` "If you see a path to delete complexity rather than rearrange it, push hard for that path." and `:192-199` "Treat these as presumptive blockers ... the PR preserves a lot of incidental complexity when there is a plausible code-judo move that would delete it"
- Our rule / other skill says: `CLAUDE.md:62` "Build only what the stage plan and the confirmed specs list. No extras ... (scope freeze inside a phase)." and `rules/quality.md:117` "Reuse gate: no new file for a job a part card owns; old bar files are frozen with no new imports"
- Why it matters (plain words, 1-2 lines): At release, this review could block on "you could have restructured X", which no spec asked for. It also suggests "Split a large file into smaller focused modules" (`:119`). New files can trip the reuse gate.
- Options: A add a local line: findings outside the part's spec become IDEAS.md entries, not blockers. Only a regression the diff caused blocks / B drop the "presumptive blockers" list / C keep the ambition as written. Claude judges per finding and logs each "fix now or IDEAS" call in DECISIONS
- Pick: A, because it keeps the skill's sharp eye and routes its big ideas through the scope freeze. Case against: real structural debt that slows the next phase gets deferred. The phase-end retro must actually read those IDEAS entries.

### Code-quality report format clashes with our report limits and locations

- Kind: rule-clash
- Severity: medium
- Status: NEW (LOCAL-CHANGES.md watch-out covers `/tmp` only, and the file is unchanged)
- Skill says: `.claude/skills/thermo-nuclear-code-quality-review/SKILL.md:172-173` "Write the review to its own directory (for example `/tmp/<project>-thermo/`) ... Keep the summary readable in one sitting, around 200 lines"
- Our rule / other skill says: `rules/sessions.md:17` "helper reports under 15 lines" and `.claude/agents/builder.md:52` "Report in under 150 words". `CLAUDE.md:49` "Tokens: short replies"
- Why it matters (plain words, 1-2 lines): A 200-line summary plus one detail file per subsystem is far over our helper-report size. `/tmp` is not the session scratchpad and may be cleared. The subagent wrapper also says to return findings, so the two ask for different outputs.
- Options: A local line: write the detail files to the scratchpad, return a summary of at most 15 lines with a pointer / B keep the layered report for release reviews only, with the owner's OK / C Claude sizes the report to the number of real findings
- Pick: A, because it keeps the evidence on disk and the chat short. Case against: 15 lines can hide a serious structural finding. The pointer has to be read.

### Thermo skills need `gh pr` and `glab`, which are refused or missing here

- Kind: missing-dependency
- Severity: low
- Status: NEW (LOCAL-CHANGES.md "Watch-outs" mentions it, but there is no Clash line)
- Skill says: `.claude/skills/thermo-nuclear-review/SKILL.md:42` "check the PR/MR discussion using gh/glab cli" and `.claude/agents/thermo-nuclear-review-subagent.md:44` "use `gh` or `glab` to read PR/MR discussion"
- Our rule / other skill says: `docs/tools/pstack/LOCAL-CHANGES.md:36` "here only `gh api` (REST) works". `glab` is not installed (`which glab` finds nothing).
- Why it matters (plain words, 1-2 lines): The agent will try `gh pr view`, get refused, and may report "no PR discussion" as if it had checked.
- Options: A local line in both files: "read PR comments with `gh api repos/<owner>/<repo>/pulls/<n>/comments` and `.../issues/<n>/comments`" / B drop the PR-discussion step / C let Claude find a working route and say in the report which one it used
- Pick: A, because the step adds value, and our auditors' reports and issue comments live on GitHub. Case against: it adds repo-specific text to a third-party file, which makes the next upstream update harder.

### Thermo reviews auto-load on "deep review" and start two Opus agents

- Kind: auto-load
- Severity: medium
- Status: ALREADY-LISTED in part (S38 Clash "use it at release, not per task", but nothing enforces it)
- Skill says: `.claude/skills/thermos/SKILL.md:3` "Use for thermos, double thermo review, or combined bug/security and code-quality branch audits." `.claude/skills/thermo-nuclear-review/SKILL.md:3` "Use for ... deep review requests, or branch/PR diff audits". None of the three thermo skills has `disable-model-invocation: true`.
- Our rule / other skill says: `CLAUDE.md:22` "reviews each part once" and `rules/sessions.md:11` (helpers) with the weekly-quota line `CLAUDE.md:26`. Matt's user-only skills (`mp-code-review` is not one, but `implement`, `triage` and others are) carry `disable-model-invocation: true`.
- Why it matters (plain words, 1-2 lines): A request like "review this carefully" can start a second and third Opus review on a part that already had its one review. That breaks review-once and spends quota without anyone choosing to.
- Options: A add `disable-model-invocation: true` to `thermos`, `thermo-nuclear-review` and `thermo-nuclear-code-quality-review` / B keep auto-load but add "only at a release gate or on the owner's word" to the descriptions / C leave as is and trust Claude to see the stage
- Pick: A, because the release step can call `/thermos` by name. Case against: Claude loses the ability to reach for a deep audit by itself on a risky security change. B is the softer choice if the owner wants that judgment kept.

### Four overlapping code reviewers with no stated order

- Kind: duplicate
- Severity: medium
- Status: ALREADY-LISTED in part (S38 "Fit": "They add depth to the single review in S12; they do not replace it")
- Skill says: `.claude/skills/thermo-nuclear-review/SKILL.md:3` "security and correctness audit of a branch's changes" and `.claude/skills/thermo-nuclear-code-quality-review/SKILL.md:3` "strict maintainability review"
- Our rule / other skill says: `.claude/agents/reviewer.md:3` "One read-only visit - the code against the task's spec lines". `.claude/skills/mp-code-review` reviews "Standards ... and Spec". `.claude/skills/improve-codebase-architecture` scans for "deepening opportunities". The built-in `/code-review`, `/simplify` and `/security-review` also exist. `rules/security.md:8` "Security review at the end of every phase."
- Why it matters (plain words, 1-2 lines): Three tools can do the phase-end security review and two can do the code-quality review. Without one named tool per gate, different windows will pick different ones, and the weekly numbers stop being comparable.
- Options: A per task: `reviewer` only. Phase end: `thermo-nuclear-review` as the security review, `thermo-nuclear-code-quality-review` once for code health. Drop the built-ins from the method / B phase end: the built-in `/security-review` (smaller and cheaper) plus `reviewer` for the release bar. Keep thermos for the owner's request / C name the gate and let Claude pick the tool, logging which one in STATE
- Pick: A, because thermo-nuclear-review is the most rigorous and already pinned to Opus. Case against: it costs two Opus runs per phase, and the built-in `/security-review` may find the same holes for less.

### Unslop and technical-writing would rewrite the owner's own words

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `.claude/skills/technical-writing/SKILL.md:3` "Use ... when writing or reviewing docs" and `:66` "Apply the **unslop** skill to every doc this skill touches." `.claude/skills/unslop/SKILL.md:8` "Edit text to remove AI patterns." Its rule 33 (`:39`) is "Spell out arrows and abbreviations", and rule 13 (`:20`) bans dashes.
- Our rule / other skill says: `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase." `CLAUDE.md:35` "'what I heard', in the owner's words". The combined workflow keeps V3 "word for word" (for example `docs/combined-workflow/S38-thermos.md:24`).
- Why it matters (plain words, 1-2 lines): Both skills auto-load on any doc edit. A routine CHANGELOG edit that also touches CLAUDE.md, a rule file, a V3 quote or a "what I heard" block could reword the owner's text. CLAUDE.md alone has many arrows, and these skills would rewrite them. That is a silent rule change.
- Options: A local line in both skills: never rewrite CLAUDE.md, `rules/`, METHOD-v2, V3 quotes or the owner's quoted words; only flag them for the phase-end tidy-up / B set `disable-model-invocation: true` on unslop, so it runs only when asked / C let Claude judge which text is the owner's, logging each rewrite in DECISIONS
- Pick: A, because the skills stay useful for our own new prose and the owner's words stay safe. Case against: it adds a list of protected files that must be kept current.

### Technical-writing targets engineers, but the owner is a beginner

- Kind: rule-clash
- Severity: medium
- Status: NEW (the related STE clash for `wait-what` is ALREADY-LISTED in S25. S44 has no Clash line.)
- Skill says: `.claude/skills/technical-writing/SKILL.md:8` "Write so a tired engineer understands on the first read." `:14` "Use the words a developer would say out loud." `:27` "How-to ... Assume competence."
- Our rule / other skill says: `CLAUDE.md:33` "Owner is a beginner: plain words; what it is, what it does, why it matters." V3 `docs/combined-workflow/S26-writing-for-agents.md:1446` "Replies to me are beginner-friendly ... sentences can run longer when that is clearer." `CLAUDE.md:63` "the site renders the repo" (the owner reads the docs).
- Why it matters (plain words, 1-2 lines): Specs, the phase page, LEARNING.md and STATE are owner reading. "Assume competence" and the hard 20/25-word splits are V3's rule for text meant for Claude, not for the owner.
- Options: A local line: technical-writing applies to text for Claude and developers (specs' detail layer, briefs, commits). Owner-facing text follows CLAUDE.md "Owner is a beginner" and V3 16-0012 / B use it only on commit and PR text / C Claude picks the reader first and applies the matching rule
- Pick: A, because it matches V3's own split (16-0011 for Claude, 16-0012 for the owner). Case against: some files have both readers, so the spec template's two layers must mark which is which.

### Technical-writing's "one document, one mode" vs our two-layer spec

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/technical-writing/SKILL.md:24` "One document, one mode. Don't mix modes. Split and link instead." and `:29` "Opinion is allowed here [explanation] and nowhere else."
- Our rule / other skill says: `CLAUDE.md:13` "spec page in two layers". `rules/planning.md:99` "template v2: two layers". `CLAUDE.md:34` "every pick carries the case against it" (opinion inside specs and plans).
- Why it matters (plain words, 1-2 lines): Applied literally, a reviewer could ask to split every spec into separate explanation and reference files, or to strip the "case against" lines out of reference-style pages.
- Options: A local line: our spec template's layers count as linked sections, and "case against" lines are allowed anywhere / B ignore Diátaxis for specs / C leave it to Claude's judgment
- Pick: A, because it keeps the useful mode discipline for real docs and protects the template. Case against: one more local line to maintain.

### Three writing skills could load at once for one doc edit

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/technical-writing/SKILL.md:3` "when writing or reviewing docs, RFCs, readmes, PR descriptions, or commit messages" and `.claude/skills/unslop/SKILL.md:3` "Cut AI tells from any writing."
- Our rule / other skill says: `.claude/skills/writing-for-agents/SKILL.md` description "Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md". The `humanizer:humanizer` plugin skill ("Remove signs of AI-generated writing") duplicates unslop.
- Why it matters (plain words, 1-2 lines): An edit to CLAUDE.md can pull in technical-writing, unslop, writing-for-agents and humanizer together. They have different audiences and rules, which costs tokens and gives mixed results.
- Options: A one owner per text type: writing-for-agents for skills and CLAUDE.md, technical-writing plus unslop for other docs and commits, humanizer unused / B merge into one house style file / C keep all and let Claude choose
- Pick: A, because it removes overlap without losing a skill. Case against: humanizer is a plugin outside the repo, so "unused" is advice, not a switch.

### "No speculative validators" vs our input-validation rule

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/principle-subtract-before-you-add/SKILL.md:3` "Remove dead code, redundant validators, and stub references first" and `:18` "No speculative validators, parsers, or guards beyond what the spec demands"
- Our rule / other skill says: `rules/security.md:3` "Validate inputs (including imported data and settings values)." `.claude/skills/principle-type-system-discipline/SKILL.md:12` "External data is untyped until parsed ... go through a parse function at the boundary"
- Why it matters (plain words, 1-2 lines): Specs rarely list every validator. A builder applying "subtract" could remove a check on imported notebooks, which Claude Code writes and the app imports, as "speculative" and open a data-loss or security hole.
- Options: A local line: boundary validation (imports, settings, stored data, network) is never speculative. Only inner re-checks count as redundant / B drop the validator bullet / C trust Claude to tell boundary from inner checks
- Pick: A, because it states the line between the two skills that agree once the boundary is named. Case against: none worth noting. The type-system skill already says "Don't re-validate deep in call chains" (`typescript-best-practices/references/patterns.md:280`).

### "Design for observed usage" vs planning ahead for sync and scale

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-subtract-before-you-add/SKILL.md:17` "Design for observed usage, not speculative edge cases"
- Our rule / other skill says: `rules/planning.md:97` "Think ahead through every step of the phase: data, screens, rules and edge cases". `rules/scalability.md:6` "Design so many users and multi-device sync can plug in later". `rules/architecture.md:13` keeps "an empty marker (id + times) for future sync".
- Why it matters (plain words, 1-2 lines): Our app has almost no observed usage yet (one owner). Taken literally, the principle would cut the sync-ready fields and soft-delete markers as speculative.
- Options: A local line: the architecture and scalability rules are the "spec" here. Their fields are required, not speculative / B leave it, since "beyond what the spec demands" already covers it / C Claude's judgment
- Pick: A, because one line prevents a costly mistake on data shape. Case against: B is arguably enough, and the extra line is a small cost.

### Subtract's local line protects only CLAUDE.md and rules/

- Kind: local-edit
- Severity: medium
- Status: ALREADY-LISTED in part (S45 Clash: "six got a local line that defers to CLAUDE.md")
- Skill says: `.claude/skills/principle-subtract-before-you-add/SKILL.md:7` "removing rules or prompt text from CLAUDE.md or rules/ is a rule change" with `:19` "Simplify prompts (remove redundant instructions, excessive templates)" and `:20` "When a reference has no novel content, delete it rather than leaving a stub"
- Our rule / other skill says: `CLAUDE.md:13` "The method is a spec: docs/METHOD-v2.md". `CLAUDE.md:51` "Rule changes wait for the owner's OK". `rules/phase-end.md:10` "move finished history to docs/ARCHIVE.md". Agent files `.claude/agents/*.md`, AGENTS.md, docs/HOW-WE-BUILD.md and `docs/features/_TEMPLATE.md` also hold rules.
- Why it matters (plain words, 1-2 lines): The principle can still trim METHOD-v2, the agent prompts, AGENTS.md, the spec template, or delete a "stub" doc that is really history, and none of that is covered by the local line.
- Options: A widen the local line to "CLAUDE.md, rules/, METHOD-v2, HOW-WE-BUILD, AGENTS.md, .claude/agents/, the templates. History is archived, never deleted" / B point to "any file CLAUDE.md lists as a rule source" / C trust Claude
- Pick: B, because it stays correct when the rule file list changes. Case against: it is less clear to a reader than an explicit list.

### Test-behavior body still says "delete", and the local line gives no test for "stronger"

- Kind: local-edit
- Severity: low
- Status: ALREADY-LISTED (S45 Clash: "some principles push deleting old tests ... six got a local line")
- Skill says: `.claude/skills/principle-test-behavior-not-implementation/SKILL.md:18` "Keep a test that catches the first edit and survives the second. Rewrite or delete the rest." Local line `:7` "Rewrite a test only into an equal or stronger check of the same behaviour."
- Our rule / other skill says: `CLAUDE.md:42` "Never weaken, skip or delete a test." `rules/testing.md:16` "red first, then green, then broken once on purpose"
- Why it matters (plain words, 1-2 lines): The local line is right, but "equal or stronger" has no check. A reviewer may block a good rewrite of an implementation-pinned test as "weakening". A builder may also loosen one and call it stronger. The skill's own "break the behavior" check is the missing proof. (This is also where the rule over-constrains Claude: a useful rewrite stalls for lack of a clear bar.)
- Options: A local line add: "a rewrite counts as equal or stronger when the new test goes red on the 'break the behavior' edit (our 'broken once on purpose') and the old behaviour is still named in the test" / B forbid any rewrite without the reviewer's OK / C leave it to the reviewer's judgment
- Pick: A, because it reuses a step we already run and gives Claude a clear way to improve brittle tests. Case against: implementation-pinned tests that guard a real internal invariant, such as fractional-index order keys, might get rewritten too loosely. The reviewer still checks.

### Shared CHANGELOG written by parallel helpers

- Kind: over-constraint
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-separate-before-serializing-shared-state/SKILL.md:9` "Default to giving each actor its own file, key, branch, or state directory, and merge only where the state is read."
- Our rule / other skill says: `rules/sessions.md:11` "Run several in parallel (separate git worktrees ...); pushes happen one at a time, each rebased" with `rules/sessions.md:7` "At the end of every step: update docs/CHANGELOG.md and docs/IDEAS.md". STATE.md is safe already (one writer: `docs/METHOD-v2.md:124` "keeps STATE.md, DECISIONS.md and CHANGELOG.md current").
- Why it matters (plain words, 1-2 lines): STATE and DECISIONS have one writer (the manager), which fits the principle. When builders in parallel worktrees each add CHANGELOG or IDEAS lines, every rebase conflicts on the same top lines, and the "one at a time" push queue is instruction-based locking that the principle warns about.
- Options: A builders write CHANGELOG and IDEAS notes into their task dossier only. The manager copies them over at merge (single writer) / B one small file per task under `docs/changelog.d/`, merged at phase end / C keep as is, since conflicts are text-only and the rebase fixes them
- Pick: A, because it uses files we already have (the HANDOFF dossier) and needs no new folder. Case against: it is a rule change (sessions.md) and waits for a phase end.

### Why skill reads PR threads and "other sources", but our record lives elsewhere

- Kind: rule-clash
- Severity: low
- Status: NEW (LOCAL-CHANGES.md watch-out names `gh pr` only)
- Skill says: `.claude/skills/why/SKILL.md:18` "read the commits and PR discussions that introduced the target and each later change, and other sources if the trail is thin"
- Our rule / other skill says: `CLAUDE.md:67` "Never read docs/ARCHIVE.md or docs/archive/ during work; search a heading only." Our "why" record is docs/DECISIONS.md, docs/CHANGELOG.md, GitHub Issues and the specs (`rules/building.md:5`, `rules/building.md:23`).
- Why it matters (plain words, 1-2 lines): `/why` will look in PR threads, which are almost empty here because we have one long PR, and may then read the archive as an "other source", which breaks the read limit and costs tokens.
- Options: A local line: read DECISIONS, CHANGELOG, the spec and its Issues first. Search the archive by heading only. Use `gh api` for PR comments / B leave it and rely on CLAUDE.md / C let Claude choose sources but name each one it read
- Pick: A, because it points the skill at where our reasons actually live. Case against: one more local line.

### Reframe rewrites the owner's description in expert words

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/reframe/SKILL.md:13` "Rewrite their description with the new words." and `:10` "Give 8 to 12 terms ... with a link"
- Our rule / other skill says: `CLAUDE.md:35` "five lines of 'what I heard', in the owner's words". `CLAUDE.md:33` "Owner is a beginner: plain words".
- Why it matters (plain words, 1-2 lines): Teaching the owner the real terms is good (V3 16-0012 asks to "name the proper term"). But replacing the owner's description with jargon breaks the "in the owner's words" check, and 8 to 12 web-checked links cost a lot of tokens.
- Options: A local line: keep the owner's description as is. Add the rewritten one beside it for Claude and the spec's detail layer. Keep to 5 terms unless the owner asks for more / B use only on the owner's request (it is already "Use for /reframe") / C let Claude size the term list to the problem
- Pick: A, because it keeps both the learning and the owner's words. Case against: two versions of the same description can drift. The spec must say which one wins (the owner's).

### Reframe, sharpen, why and technical-writing have no `disable-model-invocation`

- Kind: auto-load
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/reframe/SKILL.md:3` "Use for /reframe." `.claude/skills/sharpen/SKILL.md:3` "Use for /sharpen." Neither has `disable-model-invocation: true`. `.claude/skills/why/SKILL.md:3` "Use for 'why does X work this way' ...", also with no flag.
- Our rule / other skill says: Matt's command-style skills (`to-spec`, `triage`, `teach` and others) carry `disable-model-invocation: true`. `CLAUDE.md:62` scope freeze, and `CLAUDE.md:49` tokens.
- Why it matters (plain words, 1-2 lines): reframe and sharpen are meant as commands, and both rewrite the task. If Claude loads them by itself mid-build, sharpen's "what a top professional would do that I'm not asking for" (`sharpen/SKILL.md:8`) grows the task inside a scope freeze. `/why` auto-loading is fine and useful.
- Options: A add `disable-model-invocation: true` to reframe and sharpen only, and leave why and technical-writing auto / B add a sharpen local line: extra asks go to IDEAS.md during a phase / C leave all on auto and trust Claude
- Pick: A plus B, because the descriptions already say they are commands, and B covers the owner calling sharpen mid-phase. Case against: Claude loses a self-start "deepen this" move during planning, which is where sharpen helps most.

### TypeScript skill points at skill names that do not exist, and at a schema library we do not have

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/typescript-best-practices/SKILL.md:17` "Apply the **type-system-discipline** principle skill first." `:32` "See the **boundary-discipline** principle skill." `references/patterns.md:139` `import { z } from "zod";`. `.claude/skills/thermo-nuclear-code-quality-review/SKILL.md:176` "via the **swarm** skill". Both thermo agents say "shipped in this plugin".
- Our rule / other skill says: The installed names are `principle-type-system-discipline` and `principle-boundary-discipline`. `swarm` was left out (`docs/tools/pstack/LOCAL-CHANGES.md:20`). `package.json` has no zod or other schema library. `CLAUDE.md:64` "No switching from BlockNote or the stack without asking."
- Why it matters (plain words, 1-2 lines): Claude may search for a skill by the wrong name and skip the principle. A builder copying the "Do" examples may `npm install zod`, a new dependency added without asking (the skill does say not to add one for a single guard, `patterns.md:153`).
- Options: A fix the two names. Add a local line to typescript-best-practices: "this repo has no schema library; hand-written guards that check every field are fine; adding one is the owner's call" / B leave the names, since Claude usually resolves them / C ask the owner whether to adopt zod at the next phase start
- Pick: A now, and C as an IDEAS entry, because guards for imported notebooks are exactly where a schema library pays off. Case against: zod adds about 12 KB to a bundle with a 320,000 B first-load budget.

### TypeScript skill loads on every .ts file read

- Kind: auto-load
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/typescript-best-practices/SKILL.md:3-4` "Use when reading or editing any .ts or .tsx file." `paths: ["**/*.ts", "**/*.tsx"]`
- Our rule / other skill says: `CLAUDE.md:26` "one task, one fresh builder window planned under 100K tokens". `CLAUDE.md:49` "no re-reading".
- Why it matters (plain words, 1-2 lines): This is useful for builders. For read-only roles such as the reviewer, `/how` or `/why`, it adds the table (and maybe the 328-line patterns file) to every window. The cost is small but repeats.
- Options: A keep it (the table is 38 lines) and add "read references/patterns.md only when writing a new type" / B limit it to editing (drop "reading") / C keep as is
- Pick: A, because the table is cheap and the patterns file is the real cost. Case against: one more local edit to a file that will be updated upstream.
- Note on over-constraint: its rules agree with ours (`rules/architecture.md:27` "no `any` unless justified") and go further ("No `as` casts", branded ids). No clash, but these are new conventions for the existing code. Apply them to new code only, not as a sweep (scope freeze).

Checked: principle-separate-before-serializing-shared-state, principle-sequence-verifiable-units, principle-subtract-before-you-add, principle-test-behavior-not-implementation, principle-type-system-discipline, reframe, sharpen, technical-writing, thermo-nuclear-code-quality-review, thermo-nuclear-review, thermos, typescript-best-practices (SKILL.md and references/patterns.md), unslop, why, .claude/agents/thermo-nuclear-review-subagent.md, .claude/agents/thermo-nuclear-code-quality-review-subagent.md
