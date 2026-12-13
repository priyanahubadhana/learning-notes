# F1: conflict audit, pstack batch 1

Paths are relative to the repo copy `wt`. None of the 14 skills in this batch has `disable-model-invocation: true` in its front matter. Three have `user-invocable: false` (the principles), so all 14 can load by themselves.

### deslop removes comments, but our code rule asks for commented code

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/deslop/SKILL.md:12` "Extra comments that are unnecessary or inconsistent with local style"
- Our rule says: `rules/architecture.md:30` "Clear, commented, production-quality code." Also `docs/tools/pstack/LOCAL-CHANGES.md` left out **no-comments** because it "delete[s] comments by themselves".
- Why it matters: the owner left one comment-deleting skill out for this reason, but deslop does part of the same job. A builder could strip the comments that explain code to a beginner owner and to the next agent.
- Options: A add a local line: "keep explaining comments (rules/architecture.md); remove only comments that repeat the code or are wrong" / B add `disable-model-invocation: true` and drop the comment bullet / C leave it, and let Claude judge "unnecessary" against the project rule.
- Pick: A, because it keeps deslop's real value (cutting noise comments) and the owner's rule. Case against: "repeats the code" is still a judgment call, so some comments a beginner would want may go.

### deslop removes "defensive checks", which can include our data-safety guards

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/deslop/SKILL.md:13` "Defensive checks or try/catch blocks that are abnormal for trusted code paths"
- Our rule says: `rules/security.md:3` "Validate inputs (including imported data and settings values)"; `rules/global.md:7` "never lose existing data"; `rules/architecture.md:24` "Blocks the editor can't show are hidden, never deleted."
- Why it matters: in this app, data read from IndexedDB (Dexie), imports and old schema versions _are_ boundaries. A guard there looks "abnormal" in one file but protects notes.
- Options: A local line: "data from Dexie, imports, settings, sync and the editor mapping are boundaries; never remove a guard there" / B leave it to Claude's judgment with principle-boundary-discipline / C do not use deslop on `core/`, `editor/mapping.ts` and the importers.
- Pick: A, because it names our boundaries once, and that helps deslop and boundary-discipline both. Case against: one more local line to maintain.

### deslop diffs against "the default branch", and our default branch is not the task's base

- Kind: missing-dependency
- Severity: medium
- Status: NEW (LOCAL-CHANGES has a related watch-out: "deslop edits the branch: only the files of the task in hand")
- Skill says: `.claude/skills/deslop/SKILL.md:8` "The base is the PR's base branch, else the branch this one was cut from, else the repository's default branch."
- Our rule says: `docs/HOW-WE-BUILD.md:52-53` work goes through `build/next` / task branches into `main`, and bookkeeping files are written on `main`; `CLAUDE.md` "Proof before done".
- Why it matters: `gh pr` is refused here, so "the PR's base" cannot be read. The fallback "branch cut from" is a guess. A wrong base pulls other tasks' files into deslop's edit set. The watch-out sits only in LOCAL-CHANGES.md and is not in the skill file.
- Options: A put the watch-out into the skill as a local line: "base = the branch the brief names; touch only the task's files" / B leave it as a watch-out / C let Claude find the base with `git merge-base` and show the file list before it edits.
- Pick: A, and keep C's "show the file list first" as Claude's own check. Case against: none of weight.

### deslop names a "driver skill" that does not exist yet

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/deslop/SKILL.md:22` "rerun the checks that verified the change (tests, type check, and the driver skill for UI work)"
- Our rule / other skill says: no `verify` or `verify-app` folder is in `.claude/skills/`. `create-verification-skill` has not been run. Our real checks are the push list in `docs/HOW-WE-BUILD.md:60`.
- Why it matters: for UI work the step points at nothing. Claude may skip it or invent a check.
- Options: A local line: "the checks = HOW-WE-BUILD 'Before a push' list, plus the task's e2e files" / B create `verify-app` first / C leave it.
- Pick: A until verify-app exists. Case against: it must be updated again once verify-app is made.

### deslop overlaps Claude Code's built-in /simplify and pstack's thermo quality review

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/deslop/SKILL.md:3` "Remove AI-generated code slop and clean up code style"
- Other skill says: the built-in `simplify` "Review the changed code for reuse, simplification, efficiency, and altitude cleanups, then apply the fixes"; `thermo-nuclear-code-quality-review` (S38).
- Why it matters: three cleanup passes on one diff cost tokens. deslop's description is also broad enough ("clean up code style") to auto-load on any tidy-up request.
- Options: A keep deslop as the one per-task cleanup, add `disable-model-invocation: true`, and use /simplify only when the owner asks / B use /simplify only / C let Claude pick one per task, never both.
- Pick: A, because deslop has the "revert any edit whose check fails" guardrail and a narrow AI-slop focus. Case against: /simplify is maintained by Anthropic and updates itself.

### /how's subagent brief has no limit on what it reads (M-N7) and gives an invalid tool flag

- Kind: rule-clash + missing-dependency
- Severity: medium
- Status: NEW (S42 lists only the Haiku clash)
- Skill says: `.claude/skills/how/SKILL.md:22` "Spawn one `Agent` subagent with `subagent_type: \"general-purpose\"` and `readonly: true`"; `:24` "Explore the codebase and write an explanation"
- Our rule says: `docs/METHOD-v2.md:53` "**M-N7** A helper reading more than the files its brief names." `CLAUDE.md` "Never read docs/ARCHIVE.md or docs/archive/ during work."
- Why it matters: Claude Code's Agent tool has no `readonly` parameter, and `general-purpose` can edit files, so "read-only" is not enforced. "Explore the codebase" has no file list, which breaks M-N7, and nothing stops it reading the archive.
- Options: A local line: "use the read-only `Explore` subagent type; name the folders it may read; never docs/archive" / B answer small "how" questions in the main chat without a subagent / C let Claude choose between A and B by the size of the question.
- Pick: C, with A's rules whenever a subagent is used. Case against: a subagent per question still costs a full context window.

### /how's output is written for a "senior engineer" and must not be rewritten

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/how/SKILL.md:24` "You are writing an architectural explanation for a senior engineer"; `:28` "Do not substantially rewrite it."
- Our rule says: `CLAUDE.md` "Owner is a beginner: plain words; what it is, what it does, why it matters."
- Why it matters: when the owner asks "how does X work", they get a senior-engineer report that the skill forbids simplifying.
- Options: A local line: "for the owner, rewrite in plain words (or run /bro on it); the senior-engineer text is for agents" / B change the brief's reader to the actual asker / C leave it.
- Pick: B, because the right reader depends on who asked (owner or another agent), and Claude can tell. Case against: it edits pstack's text, not just adds a line.

### /how is the same job as V3's "readers" and Matt's /research

- Kind: duplicate
- Severity: low
- Status: ALREADY-LISTED (S42, Haiku angle only; the overlap itself is NEW)
- Skill says: `.claude/skills/how/SKILL.md:16` "Explore the codebase to answer \"how does X work?\" questions."
- Other source says: `docs/tools/matt-pocock-skills/merge/v3-source/04-principles-management.md:30` "**Readers** (currently Haiku): subagents for reading-heavy jobs. They send back a short report"; Matt's `research` (also writes a file in the repo).
- Why it matters: three ways to "send a reader". /how is the code-only one. /research writes a repo file, which goes against "no extras" for a quick question.
- Options: A /how for code questions, /research only for outside sources, readers on Sonnet (no Haiku) / B one reader rule in V3 and drop /how / C leave it.
- Pick: A. Case against: the owner's V3 picks Haiku for readers for cost. This keeps the CLAUDE.md "no Haiku in the build" line instead (owner decides).

### blast-radius needs `gh pr` and `arena`, which we do not have

- Kind: missing-dependency
- Severity: low
- Status: NEW in the combined workflow (both are listed in LOCAL-CHANGES watch-outs, not in the skill file)
- Skill says: `.claude/skills/blast-radius/SKILL.md:32` "Pull the PR and its commits."; `:37` "For a big or wide change, run it as an `arena`. Ask more than one model the same question"
- Our rule says: `docs/tools/pstack/LOCAL-CHANGES.md` "`gh pr` is refused in our cloud sessions"; "**arena**, **swarm**: many parallel agents per job (token cost, weekly quota)"; "skip that step".
- Why it matters: the watch-out sits in a file the agent never opens while it runs the skill. Step 6 also asks for other models, and our model rules allow none for this.
- Options: A local line in the skill: "read the diff with git or `gh api`; skip step 6" / B leave it in LOCAL-CHANGES / C let Claude choose a second Opus reader for very wide changes, with the owner's OK.
- Pick: A. Case against: for a truly wide change, a second reader would catch more.

### blast-radius and thermos add a second review, but our rule is "review once"

- Kind: rule-clash
- Severity: medium
- Status: NEW (S38 says they "add depth ... do not replace" the review, but no Clash line)
- Skill says: `.claude/skills/blast-radius/SKILL.md:8` "Use for ... reviewing a small diff you don't trust yet."
- Our rule says: `CLAUDE.md` "reviews each part once"; `docs/METHOD-v2.md:26` "... analyze, review once, your test ..."; a normal task already passes four gate layers.
- Why it matters: if the reviewer runs blast-radius on every part, each part is reviewed twice and costs twice. The skill's best use is earlier, at design time ("a brief that asserts something about existing code").
- Options: A use blast-radius at spec/analyze time on claims in the brief, and at review only for diffs that touch shared code (rules/architecture.md "A change to shared code runs the full tests") / B never at review / C let the reviewer decide per part, logged as part of its one visit.
- Pick: C with A as the guide, because it stays inside the reviewer's one visit and Claude has judgment. Case against: "per part" choices are hard to measure in the weekly card.

### blast-radius "prove it with a script" may leave scripts in the repo

- Kind: over-constraint (low risk)
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/blast-radius/SKILL.md:36` "Write a script or test that runs the real code, run it, and paste what happened."
- Our rule says: `rules/testing.md` "Never weaken, skip or delete a test"; `CLAUDE.md` "Build only what the stage plan and the confirmed specs list."
- Why it matters: a proof written as a repo test can never be deleted (our rule). A throwaway script in the repo is an extra.
- Options: A proof scripts go in the scratchpad; only a proof the spec needs becomes a named scenario test / B always add a test / C Claude decides.
- Pick: A. Case against: a good proof thrown away is lost. If it caught a real bug, quality.md section 7 says to keep it as a test, and A allows that.

### benchmark-checklist points at playbooks and tools we do not have

- Kind: missing-dependency
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/benchmark-checklist/SKILL.md:39-40` "Vet the **Perf issue** playbook's baseline ... Vet the **Hillclimb** playbook's harness"; `:22` "`pidstat`), a runtime profiler (`node --cpu-prof`, `py-spy`, `perf`) ... `strace -c`"; `:35` "Put the runs ... in a linked artifact or notes file."
- Our rule says: those playbooks live in poteto-mode, which was left out (`docs/tools/pstack/LOCAL-CHANGES.md`). `CLAUDE.md` "No Claude artifacts for the owner's reading". Our speed numbers come from a browser app (Playwright, the 320,000 B budget, the 10,000-card test), not server processes.
- Why it matters: dead references. The server-style tool list fits poorly with a browser IndexedDB app. "Artifact" could be read as a Claude artifact.
- Options: A local line: "no Perf issue/Hillclimb playbooks here; measure with Playwright traces and the browser profiler; notes go in docs/metrics/ or the scratchpad" / B leave it as is and let Claude adapt / C drop the skill and keep principle-explain-the-number.
- Pick: B plus the one fix that "artifact" means a notes file. The seven questions are general and Claude adapts tools well. Case against: a Sonnet builder may lose time trying `perf` and `strace` in the cloud box.

### benchmark-checklist duplicates principle-explain-the-number

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/benchmark-checklist/SKILL.md:3` "Vet a perf measurement (limiter, tuning, limits, errors, repeatability ...)"
- Other skill says: `.claude/skills/principle-explain-the-number/SKILL.md` "Ask \"why not double?\" ... For a performance number, run the benchmark-checklist skill."
- Why it matters: both auto-load on the same trigger, so Claude may load two skills for one number. They are designed as a pair: the principle is short and points to the checklist.
- Options: A keep both (the principle covers eval numbers too) / B drop the principle / C make the principle user-invocable only.
- Pick: A. They chain on purpose and the principle is about 10 lines. Case against: a little extra context on every perf talk.

### architect asks for `arena`, which is not installed

- Kind: missing-dependency
- Severity: low
- Status: NEW (in LOCAL-CHANGES watch-outs only)
- Skill says: `.claude/skills/architect/SKILL.md:18` "For a large or contested design, run the **arena** skill instead of sketching alone."
- Our rule says: `docs/tools/pstack/LOCAL-CHANGES.md` "arena ... (token cost, weekly quota)" was left out; our "contested design" path is Fable or the owner (`CLAUDE.md` escalation).
- Why it matters: dead step. The real fallback should be our ladder.
- Options: A local line: "contested design → Opus high, then Fable with the owner" / B delete the line / C leave it.
- Pick: A. Case against: none of weight.

### architect auto-loads for builders and lets them redesign a planned part

- Kind: rule-clash / auto-load
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/architect/SKILL.md:3` "Use for ... non-trivial work where jumping to code would lock in the wrong shape."; `:16` "sketch two different shapes ... Redesign instead of patching if workarounds repeat."
- Our rule says: `rules/building.md` "build from that page" / "build only what the phase page lists"; `rules/planning.md` the phase page holds "files to touch, data shapes, rules and tests, written clearly enough for Sonnet"; `CLAUDE.md` "No new code for a job a part card owns".
- Why it matters: a Sonnet builder on a "non-trivial" part will load architect, sketch two shapes and may redesign what the part card already fixed. That breaks scope freeze and costs window tokens.
- Options: A local line: "in a build, the part card is the sketch; a builder records deviations only. Two-shape sketching is for spec time (Opus, the spec's how layer)" / B `disable-model-invocation: true` / C leave it; the reviewer catches drift.
- Pick: A, because architect's "keep the sketch current, record who accepted a deviation" fits our part cards well. Case against: a builder who finds the part card's shape wrong must still stop and escalate, not fix it.

### architect's "saved sketch" has no home here, and it overlaps Matt's design skills and speckit-plan

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/architect/SKILL.md:20` "compare accepted deviations with the saved sketch ... record who accepted it."
- Other skills say: Matt's `codebase-design` ("design or improve a module's interface ... where a seam goes"), `improve-codebase-architecture`, `setup-ts-deep-modules`; `speckit-plan` makes data-model and contract files; our spec template's two layers and part cards.
- Why it matters: four places could hold "the shape". The skill does not say where to save the sketch, so Claude may make a new file.
- Options: A the sketch lives in the spec's technical layer / part card; architect is the method, codebase-design the vocabulary; speckit-plan is not used for this / B pick one skill and remove the others / C leave it to Claude.
- Pick: A. Case against: it needs a line in two skills to point at the same place.

### correct: the local line is too broad and may block the bug test quality.md asks for

- Kind: local-edit / over-constraint
- Severity: medium
- Status: ALREADY-LISTED (S39, for test deletion and rule edits); this angle is NEW
- Skill says: `.claude/skills/correct/SKILL.md:6` "a new lint, check or CLAUDE.md/rules change is a rule change: it waits for the owner's OK and happens only at a phase end."
- Our rule says: `rules/quality.md:54` "Each bug gets a short \"why it happened\" note and a new test, so it never returns."; `rules/quality.md` "`check:ratchet` only goes down" (a lint-style check already exists); `CLAUDE.md` "Rules: routine file updates, just do them. Rule changes wait for the owner's OK".
- Why it matters: "a new ... check" can be read as "a new test". Then a builder may wait until the phase end to add the regression test our own rule requires now. A type or architecture fix (levels 1-2 of the skill) is ordinary code, not a rule. Treating it as a rule change takes away the skill's best tool.
- Options: A reword: "a new test, type or refactor inside the task's scope is normal work; a new lint/CI gate or a CLAUDE.md/rules line is a rule change (phase end, owner's OK); meanwhile write the proposal in docs/DECISIONS.md 'Decisions to review'" / B keep the line / C let Claude decide what counts as a rule change and log its call.
- Pick: A, because it keeps the owner's control over rules and lets /correct do its main job. Case against: the line between "lint" and "type" may blur, so some calls still need judgment.

### correct: "Fix or delete any test" vs never delete: our rule may be too strict for truly useless tests

- Kind: over-constraint
- Severity: low
- Status: ALREADY-LISTED (S39)
- Skill says: `.claude/skills/correct/SKILL.md:22` "Fix or delete any test that still passes when the behavior it checks breaks, or that fails when only the internals change."
- Our rule says: `CLAUDE.md` "Never weaken, skip or delete a test."
- Why it matters: a test that always passes guards nothing but looks like proof. Rewriting it is allowed ("fix"). Only deletion is blocked, so the rule costs little.
- Options: A keep the ban; "fix" means rewrite to test behaviour / B allow deletion with the owner's yes, logged / C leave it to Claude's judgment.
- Pick: A. Rewriting covers nearly every case. Case against: a duplicate test then stays forever.

### correct auto-loads on every owner correction, mid-phase

- Kind: auto-load
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/correct/SKILL.md:3` "Repeat this each time the operator corrects you."; `:31` "When the operator corrects you, fix the mistake and add the rule."
- Our rule says: `rules/phase-end.md` "Rules do not change in the middle of a phase."; `CLAUDE.md` "Tokens: short replies".
- Why it matters: the owner corrects Claude often. Each time, the skill can load and start a repo-wide mistake hunt (reading commits, reviews, instruction files), but by our rules it can only act at the phase end. That costs tokens for no result.
- Options: A `disable-model-invocation: true`; run /correct at the phase-end tidy-up and in /retro / B keep auto-load, but the local line says "mid-phase: log the correction in DECISIONS only" / C leave it.
- Pick: A, because the phase end is when rules change anyway (rules/phase-end.md "Rule and memory tidy-up"). Case against: a correction made mid-phase may be forgotten unless it is logged. B's log line covers that, so take both.

### correct duplicates principle-encode-lessons-in-structure and Matt's /retro

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/correct/SKILL.md:3` "Find the mistakes agents keep repeating ... Try architecture first, then types, then a lint"
- Other skill says: `principle-encode-lessons-in-structure` "Encode the rule as a lint, metadata flag, runtime check, or script instead of more text"; `retro` "Conduct a retrospective on a coding session" (S14; S39 already ties /correct to the retro).
- Why it matters: the principle auto-loads and nudges toward new lints mid-phase, which /correct's local line forbids. The principle has no matching local line.
- Options: A give the principle the same local line as /correct / B drop the principle; /correct plus /retro cover it / C leave it.
- Pick: A. Case against: one more local line.

### create-verification-skill: the local line says "verify-app", but the body still says "verify" four times

- Kind: local-edit
- Severity: medium
- Status: ALREADY-LISTED (S40, the name clash); the incomplete edit is NEW
- Skill says: `.claude/skills/create-verification-skill/SKILL.md:6` "name the generated skill `verify-app`, not `verify`"; but `:20` "(`.claude/skills/verify/`) ... Name it `verify`."; `:36` "Write `.claude/skills/verify/SKILL.md` with YAML frontmatter (`name: verify` ..."; `:47` "Create `.claude/skills/verify/features/README.md`"
- Other skill says: `maintain-verification-skill/SKILL.md:36` looks for "`.claude/skills/verify/`, or `.claude/skills/verify-*/`" (verify-app matches).
- Why it matters: an agent following the steps one by one will write `.claude/skills/verify/`, against the local line.
- Options: A replace the paths in the body with verify-app / B name it `verify` as V3 does (see next finding) and drop the local line / C leave it.
- Pick: depends on the next finding. If the name stays verify-app, then A. Case against A: it edits pstack's body text in more places.

### create-verification-skill: the reason for "verify-app" may be backwards

- Kind: over-constraint / local-edit
- Severity: low
- Status: ALREADY-LISTED (S40) with a new reason
- Skill says: `.claude/skills/create-verification-skill/SKILL.md:20` "a project skill by that name replaces Claude Code's bundled `/verify`, which only the user can invoke, so every playbook that names the driver skill can call the project one"
- Our rule / V3 says: `.claude/skills/create-verification-skill/SKILL.md:6` "so it does not replace Claude Code's built-in /verify"; V3 `docs/tools/matt-pocock-skills/merge/v3-source/01-workflow.md:88` "Skill: /verify, which makes the AI run the checks and show proof".
- Why it matters: the skill replaces the built-in on purpose, so Claude itself can call the project's own checker. With "verify-app", the owner's /verify (from V3) runs the generic built-in, not our app recipe.
- Options: A name it `verify` (matches V3 and the skill author) / B keep verify-app and teach V3 the new name / C keep verify-app and make /verify a one-line pointer to it.
- Pick: A, because it matches V3 and the skill's design. Case against: the built-in /verify's own behaviour is lost (owner decides; S40 already marks the final name as theirs).

### create/maintain-verification-skill: our app needs a sign-in the cloud box does not have

- Kind: missing-dependency
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/create-verification-skill/SKILL.md:38` "Launch must reach a usable state from an empty data dir, including any migrations and seed data."; `maintain-verification-skill/SKILL.md:44` "Exercise every feature at least once"
- Our rule says: `CLAUDE.md` "Accounts are required (Google, email code or email + password)"; `rules/security.md` "Secrets live in `.env` on the PC only"; "Do it yourself: ask the owner only for ... logins and Supabase"; the "Test" notebook holds test data.
- Why it matters: the generated recipe needs a test account and Supabase keys. Without them every feature is "verified-unreachable", or Claude is tempted to put secrets in the skill files.
- Options: A ask the owner once for a test login, stored as an environment secret, and the skill says "never write credentials into skill files" / B use a local sign-in bypass that exists only in test mode (if e2e/helpers.ts already has one, reuse it) / C run the skill only on the owner's PC.
- Pick: B if the e2e suite already signs in a test user (reuse beats new), else A. Case against B: create-verification-skill's own proof standard says "not internal setters or test-only endpoints".

### create-verification-skill overlaps our Playwright e2e suite and the built-in `run` skill

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/create-verification-skill/SKILL.md:28` "Existing harnesses first — Playwright/Cypress specs ..."
- Our rule says: `rules/testing.md` "Shared steps live in `e2e/helpers.ts`"; "Real use: ... use it on an iPad-sized Safari (ipad-webkit)"; `CLAUDE.md` gate layer "the verify recipe"; built-in skill `run` "Launch and drive this project's app".
- Why it matters: if the generated skill writes its own launch and drive code, it is a "private copy" (`CLAUDE.md` "the private-copy counter may only go down").
- Options: A the generated skill only wraps `e2e/helpers.ts` and `npm run` scripts, and maps features to existing scenario ids / B write a fresh harness / C skip the skill and use `run` plus e2e.
- Pick: A. It is what the skill already prefers, and it gives "the verify recipe" one home. Case against: e2e helpers are written for tests, not for interactive driving.

### maintain-verification-skill fans out one subagent per feature

- Kind: rule-clash (tokens/fan-out)
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/maintain-verification-skill/SKILL.md:40` "One read-only subagent per feature file, launched concurrently."
- Our rule says: `docs/tools/pstack/LOCAL-CHANGES.md` arena and swarm were left out for "many parallel agents per job (token cost, weekly quota)"; `CLAUDE.md` "Tokens"; M-N7.
- Why it matters: our feature register (docs/FEATURES.md) is large. One reader per feature at each release is a swarm by another name.
- Options: A local line: "readers only for features touched since the last pass (git diff), at most N at once, Sonnet" / B one reader for the whole map / C let Claude size the wave from the churn and report the count in the weekly card.
- Pick: C with A's "only touched features" default. It scales with real change, and Claude can judge. Case against: an untouched feature can still drift through shared code.

### maintain-verification-skill: "one PR" and "record it for the user" do not match our flow

- Kind: missing-dependency / rule-clash
- Severity: low
- Status: NEW (the local line covers only "not main")
- Skill says: `.claude/skills/maintain-verification-skill/SKILL.md:27` "one PR ships proven doc, harness, or map corrections."; `:46` "App behavior that's actually broken → product gap; record it for the user"
- Our rule says: `gh pr` is refused in cloud sessions (LOCAL-CHANGES); `CLAUDE.md` "Bugs: GitHub Issues (the issue number is the bug id)"; `rules/building.md` "the scenario changes before the code (M-N3)".
- Why it matters: a found product bug should become a GitHub Issue, not a line in a chat report. "One PR" should be "one commit set on our branch".
- Options: A local line: "corrections = commits on our branch; each product gap = a GitHub Issue" / B leave it / C Claude decides.
- Pick: A. Case against: none.

### ketchup lists every item and has no cap, but our rule is 2 to 5 questions

- Kind: rule-clash
- Severity: medium
- Status: NEW (S06 lists only the opening-sentence clash)
- Skill says: `.claude/skills/ketchup/SKILL.md:22` "Never cut items or shrink them to stay under a word count ... thirty need far more."
- Our rule says: `CLAUDE.md` "When you must ask: 2 to 5 questions at once, in very easy words"; "During a build do not stop: take the safest option and log it."
- Why it matters: a ketchup after a long build could hand a beginner owner 30 calls at once.
- Options: A ask the top 5 calls, put the rest in docs/DECISIONS.md "Decisions to review" with one line pointing there / B follow ketchup (nothing hidden) / C let Claude group items into at most 5 calls (ketchup already allows "One call can cover many items").
- Pick: C, then A for any rest. Grouping is ketchup's own tool and keeps our cap. Case against: a grouped call can hide one risky item. Ketchup's "riskiest first" bullet order reduces that.

### ketchup treats "merge" and "approve" as owner calls

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/ketchup/SKILL.md:16` "An action item is a call or step only the user can take, such as a product choice, an approval"; `:28` "Ask the call the user owns, such as merge, approve, or pick"
- Our rule says: `CLAUDE.md` "Do it yourself: ask the owner only for money, logins and Supabase, switching a part ON in the live app, possible data loss, a test on a real device, or a real product decision."
- Why it matters: here Claude merges task branches itself after tests and review. Ketchup would turn every merge into an owner chore.
- Options: A local line: "action items = only the 'Do it yourself' list" / B leave it / C leave it to Claude's judgment of "only the user can take".
- Pick: A. One line, and it matches the skill's own definition read with our list. Case against: none of weight.

### ketchup hides the proof and has no "How you can help" line

- Kind: rule-clash
- Severity: low
- Status: NEW (S06 lists only the first-line clash)
- Skill says: `.claude/skills/ketchup/SKILL.md:10` "Say \"the tests pass\", not \"CI is green\". Leave out ... test counts unless the user needs one to act."
- Our rule says: `CLAUDE.md` "Proof before \"done\": the test run, the screenshot"; "Tells to avoid: ... \"works\" without proof"; "end each questionnaire and each report with a short \"How you can help\" line"; `rules/testing.md` end-of-work report gives "test results".
- Why it matters: "the tests pass" with no count is the "works without proof" tell. The ending the owner asked for is missing.
- Options: A local line: "give the result as '20 of 20 pass' (plain, one number); end with How you can help" / B leave it / C Claude decides.
- Pick: A. One plain number is not jargon, and the screenshots ketchup already asks for give the other proof. Case against: slightly longer replies.

### in-your-own-words says "your own words", but our rule says "the owner's words"

- Kind: rule-clash
- Severity: medium
- Status: NEW (S37 lists only the timing clash)
- Skill says: `.claude/skills/in-your-own-words/SKILL.md:6` "Restate in your own words what you think the user's goals are"
- Our rule says: `CLAUDE.md` "five lines of \"what I heard\", in the owner's words, corrected on the spot"; `docs/METHOD-v2.md:29` same.
- Why it matters: S37 says /in-your-own-words "is the 'what I heard' step", but the two point opposite ways. One paraphrases to test understanding; the other mirrors the owner's own phrasing. There is also no five-line limit.
- Options: A keep both, as two steps: "what I heard" (owner's words, 5 lines) for every round, and /in-your-own-words (Claude's paraphrase) only at Explore start and the feedback batch, as V3 says / B make the skill follow our rule / C leave it to Claude.
- Pick: A. A paraphrase finds misunderstandings that mirroring hides, so each has a real job. Case against: two restatements in one message is longer for the owner.

### in-your-own-words: the installed description differs from V3's, and it can auto-load

- Kind: auto-load / local-edit
- Severity: low
- Status: ALREADY-LISTED (S37, timing); the description mismatch is NEW
- Skill says: `.claude/skills/in-your-own-words/SKILL.md:3` "Use for /in-your-own-words."
- Our rule says: V3 `docs/tools/matt-pocock-skills/merge/v3-source/02-skills.md:21` "Use only when the user asks for it or types /in-your-own-words."; V3 `01-workflow.md:64` "No /in-your-own-words here".
- Why it matters: the owner's own copy of this skill restricts it to the user's request. The installed copy does not, so it can load at the plan step that V3 bans.
- Options: A use V3's description text / B add `disable-model-invocation: true` / C leave it.
- Pick: A, because it is the owner's own wording and lets Claude still offer it when asked. Case against: wording alone may not fully stop auto-loading; B is stricter.

### bro and Matt's /wait-what do the same job

- Kind: duplicate
- Severity: low
- Status: ALREADY-LISTED (S25 places them side by side; the STE clash is listed)
- Skill says: `.claude/skills/bro/SKILL.md:6` "Restate your last message. Stop using jargon ... like one human talking to another."
- Other skill says: `wait-what` "Stop. That last message did not land: re-pitch it." (with ASD-STE100 English).
- Why it matters: two commands for "say it again simply". bro already matches our plain-words rule. wait-what's STE clashes with V3 for owner replies.
- Options: A /bro for the owner; /wait-what for agent-facing text only / B keep only /bro / C keep both as now.
- Pick: A. Case against: the owner must remember which is which. A one-line note in S25 fixes that.

### Skill reply formats skip the Status / Time left / Needs you lines

- Kind: rule-clash
- Severity: low
- Status: ALREADY-LISTED for ketchup (S06); NEW for the others
- Skill says: `blast-radius/SKILL.md:49` "**Reply:** the writeup above"; `correct/SKILL.md:33` "**Reply:** each class with its evidence"; `deslop/SKILL.md:24` "Keep the final summary concise (1-3 sentences)."; `how/SKILL.md:28` "Present the subagent's output."; `bro/SKILL.md:6` "Restate your last message."
- Our rule says: `CLAUDE.md` "start every message to the owner with `Status:`, `Time left:` ... and `Needs you:`"; "end ... each report with a short \"How you can help\" line".
- Why it matters: each skill's reply shape can be read as replacing our header. One general line in CLAUDE.md fixes all of them at once.
- Options: A one CLAUDE.md line: "a skill's reply shape is the body; our Status lines come first and How you can help comes last" / B a local line in every skill / C leave it to Claude.
- Pick: A, because it is one line instead of fourteen and it covers future skills too. Case against: it is a rule change, so it waits for the owner and a phase end.

### principle-build-the-lever auto-loads on "any non-trivial work" and requires a new file every time

- Kind: rule-clash / auto-load
- Severity: medium
- Status: NEW (LOCAL-CHANGES watch-out covers only "commit the tool")
- Skill says: `.claude/skills/principle-build-the-lever/SKILL.md:3` "Apply to any non-trivial work, not just bulk work"; `:14` "Applying this produces a file. No script, codemod, generator, or delegate skill in the diff means you didn't apply it."; `:13` "write ... as one skill the delegates read"
- Our rule says: `CLAUDE.md` "Build only what the stage plan and the confirmed specs list. No extras"; "No new code for a job a part card owns"; `rules/quality.md` "Reuse gate: no new file for a job a part card owns"; windows "under 100K tokens".
- Why it matters: every Sonnet builder doing a normal part would feel bound to add a script to the diff. That bloats parts, trips the reuse gate, and creating new skills changes the skill set without the owner. The idea itself (prove with a rerunnable check) is good and matches our scenario tests.
- Options: A local line: "in a build, the lever is the scenario test or an existing npm script; a new tool goes in the scratchpad unless the part card lists it; no new skills without the owner" / B make it user-invocable only (Opus/Fable use it for migrations and audits) / C leave it.
- Pick: A, because it keeps the principle for the work it helps (migrations, audits, checks) and points everyday work at tests. Case against: "the scenario test is the lever" may excuse hand work on a real bulk edit. Claude should still build the codemod then.

### principle-boundary-discipline: our data at rest counts as a boundary; overlaps two other skills

- Kind: duplicate / rule-clash (mild)
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-boundary-discipline/SKILL.md:9` "Validate ... where data crosses a system boundary (CLI args, config files, external APIs, network). Inside, trust the types: no re-validation"
- Our rule / other skills say: `rules/global.md` "Safe data upgrades: every database change has an upgrade path"; `rules/security.md` "Validate inputs (including imported data and settings values)"; `principle-type-system-discipline` "parse external data at boundaries"; `typescript-best-practices` (S43, "checks at the edges").
- Why it matters: the boundary list leaves out IndexedDB (old schema rows), imported notebooks and sync. Claude may treat these as "inside" and drop checks. The same advice also lives in three skills.
- Options: A one shared local line, also used by deslop: "our boundaries are Dexie reads, imports, settings, Supabase/sync and the editor mapping" / B leave it to Claude / C merge the three into typescript-best-practices.
- Pick: A. Case against: three files carry the same line (or point to one note).

### principle-attack-the-premise and our escalation ladder: they fit, but count failures differently

- Kind: skill-vs-rule (overlap)
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-attack-the-premise/SKILL.md:3` "Apply when two or more fixes that share one premise have failed the same gate."; `:15` "Do not start the next fix before the premise is written down and tested."
- Our rule / other skill says: `CLAUDE.md` "Sonnet fails the same thing three times → Opus at medium ... no new try starts without new evidence"; "For a fault that only the real iPad shows: no new try without a new trace from the owner"; Matt's `diagnosing-bugs` (feedback loop first).
- Why it matters: this is the over-constraint case going the other way. The skill is a good tool for our "new evidence" rule, but nothing links them. At failure two, the builder should test the premise, so try three is not a repeat. For iPad-only faults, testing the premise needs the owner's trace.
- Options: A one line in the ladder text: "after two failures, write the shared premise and test it (attack-the-premise); that test is the new evidence" / B leave both as is / C let Claude apply it by judgment (it auto-loads already).
- Pick: C now, and A at the next phase end if the weekly numbers show repeated failed tries. Case against: without A, Sonnet may not connect the two on its own.

Checked: architect, benchmark-checklist, blast-radius, bro, correct, create-verification-skill (SKILL.md plus references/feature-map-example/README.md, create-note.md, search.md), deslop, how, in-your-own-words, ketchup, maintain-verification-skill, principle-attack-the-premise, principle-boundary-discipline, principle-build-the-lever
