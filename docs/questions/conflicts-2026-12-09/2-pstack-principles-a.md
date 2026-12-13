# F2: conflict audit, pstack principle skills (batch 2)

Paths are relative to the repo copy `wt`. All 14 skills are one `SKILL.md` each (no reference, script or agent files in their folders).

### Several competing prototypes vs "artifact first, owner approves one, no new UI where one is approved"

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/principle-exhaust-the-design-space/SKILL.md:3` "Build 2-3 competing prototypes and compare side by side before committing." and `:9` "It also applies to product design decisions where user experience depends on feel, not logic."
- Our rule / other skill says: `rules/planning.md:4` "before any new screen or major piece, a clickable mock-up ... The real version is built only after the owner approved it."; `CLAUDE.md:39` "No new UI where an approved one exists."; `CLAUDE.md:44` the owner decides "a real product decision"; V3 `13-design-6-how-we-work-on-design.md:162` "Several fully finished mock-ups can hurt, because people mix pieces into a 'Frankencomp' and feel falsely finished." Side issue: `rules/planning.md:4` says "(e.g. a Claude artifact)" while `CLAUDE.md:63` says "No Claude artifacts for the owner's reading", so our own rules disagree on where the mock-up goes.
- Why it matters (plain words): the skill makes Claude compare 2-3 options and pick, where a feel decision belongs to the owner and an approved picture may already exist. It also costs tokens to build three.
- Options: A add a local line: "for a screen, options go to the owner as mock-ups; Claude never picks the look; skip when an approved picture exists" / B leave it out / C keep it as is, and let Claude use 2-3 throwaway options for code-only architecture choices, but treat UI options as input to the owner's pick (judgment).
- Pick: C with A's line, because comparing options really is better for architecture, and for UI it fits V3 "show clearly different options". Case against: three prototypes cost three times the tokens on every "novel" choice.

### Three skills do "build several designs and compare"

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-exhaust-the-design-space/SKILL.md:3` "Build 2-3 competing prototypes and compare side by side"
- Our rule / other skill says: Matt `.claude/skills/prototype/UI.md:3` "Generate **several radically different UI variations** on a single route, switchable from a floating bottom bar."; Matt `.claude/skills/codebase-design/DESIGN-IT-TWICE.md:23` "Prompt each sub-agent with a separate technical brief".
- Why it matters: three ways to do one job. The principle has no method; Matt's two have one.
- Options: A keep the principle as the trigger and point it to /prototype (UI) and DESIGN-IT-TWICE (code) / B drop the principle / C keep all, let Claude choose.
- Pick: A, because the principle loads by itself and Matt's skills hold the method. Case against: one more local edit to keep in step with upstream.

### experience-first: the local line does not reach the description, and two more lines clash

- Kind: local-edit
- Severity: medium
- Status: ALREADY-LISTED (S45, "shipping less") for the main clash; the gaps below are NEW
- Skill says: `.claude/skills/principle-experience-first/SKILL.md:3` (description) "ship fewer polished features over more rough ones"; `:13` "Every feature, control, and option must be justified"; `:17` "every feature should serve the central workflow or get out of the way"
- Our rule / other skill says: `CLAUDE.md:43` "Never drop a feature: a redesign keeps every feature (simple by default, advanced behind ▾)"; `rules/quality.md:15` "Flexible: everything a user may want to change is customisable; never drop a feature."
- Why it matters: Claude decides whether to load a skill from its description, and the description still says "ship fewer". "Get out of the way" can be read as "remove", when our rule is "hide behind ▾".
- Options: A put the local line into the description too, and add "'get out of the way' means behind ▾, never removed" / B leave it / C reword the whole skill.
- Pick: A, because it is a small edit that closes the gap where Claude actually reads first. Case against: changing upstream descriptions makes later updates harder to merge.

### laziness-protocol says "Bias toward deletion" with no local line

- Kind: rule-clash
- Severity: medium
- Status: NEW (S45 names other principles only)
- Skill says: `.claude/skills/principle-laziness-protocol/SKILL.md:3` "Bias toward deletion and the smallest change that solves the problem."
- Our rule / other skill says: `CLAUDE.md:42` "Never weaken, skip or delete a test."; `CLAUDE.md:43` "Never drop a feature"; `rules/architecture.md:13` "Never remove records"; `rules/architecture.md:22` "Blocks the editor can't show are hidden, never deleted."; V3 `14-design-7-history-and-sources.md:251` "Removed or replaced items go to History, never just deleted."
- Why it matters: it loads by itself whenever Claude refactors, and "bias toward deletion" points the wrong way for tests, features, records and history.
- Options: A add a local line: "deletion means dead code only; never tests, features, records or history" / B leave it out / C keep as is.
- Pick: A, because the core idea (small diffs, no needless layers) is good and the line removes the only risk. Case against: one more local edit.

### laziness-protocol "minimize the diff" vs redesign-from-first-principles "redesign, don't bolt on"

- Kind: skill-vs-skill
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/principle-laziness-protocol/SKILL.md:10` "Make the smallest change that solves the problem. Fewer lines beat 'elegant' boilerplate."
- Our rule / other skill says: `.claude/skills/principle-redesign-from-first-principles/SKILL.md:11` "don't bolt it onto the existing design. Redesign as if the requirement had been a foundational assumption from the start."; also our builder must do the full mechanical work (`.claude/agents/builder.md` "texts in every language ... docs lines"), which a "smallest diff" reading can skip.
- Why it matters: both load by themselves on the same kind of work (changing existing code). They pull in opposite directions, and nothing says which one wins.
- Options: A add one line to both: "inside a part, smallest diff; a redesign only when the spec or part card asks for it" / B drop redesign-from-first-principles / C keep both and let Claude weigh them per case, logging the pick in DECISIONS.
- Pick: A, because our scope freeze already says a part builds only what it lists, so the smallest diff is the default and a redesign is a planned task. Case against: small diffs over time can pile up the "bolted on" design that the other skill warns about.

### never-block-on-the-human: the local line misses several "ask the owner" cases

- Kind: local-edit
- Severity: medium
- Status: ALREADY-LISTED (S45, "asking less") for the clash; the gaps are NEW
- Skill says: `.claude/skills/principle-never-block-on-the-human/SKILL.md:7` (local line) lists only the CLAUDE.md "Do it yourself" list and force-push; `:16` "Reversible actions (write code, edit notes, split tasks) should proceed without blocking."
- Our rule / other skill says: `CLAUDE.md:3` "for money, data loss, secrets or a rule change, stop and ask"; `rules/building.md:9` "Stop and ask only for: ... anything on the 'said no to' list; a rule conflict; a blocker"; `docs/METHOD-v2.md:49` "M-N2 Code written for a part whose confirm sheet has a row that is not Yes."; `CLAUDE.md:27` replan trigger "asks the owner to open a Fable window".
- Why it matters: writing code is "reversible", so the skill would let Claude start a part before its confirm sheet is all Yes, or change a rule file, which our rules forbid.
- Options: A extend the local line: add secrets, rule changes, the said-no list, a rule conflict, M-N2 (no code before the confirm sheet is all Yes) and the replan ask / B point the line at CLAUDE.md line 3 plus rules/building.md line 9 instead of listing / C leave it.
- Pick: B, because a pointer does not go stale when the list changes. Case against: a pointer is easier to skip than a written list.

### never-block "proceed, don't ask" vs the owner's coaching rule

- Kind: over-constraint
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/principle-never-block-on-the-human/SKILL.md:13` "Proceed, then present. Do the work, show the result. Don't ask 'should I do X?' Do X, explain why."
- Our rule / other skill says: `CLAUDE.md:47` "Before each build, send a short plain-words 'we will prove' list (the owner replies yes or 'missing X') ... end each questionnaire and each report with a short 'How you can help' line ... and any questions"; `CLAUDE.md:40` "ask as often as needed and never stop asking".
- Why it matters: the owner wants questions that teach and improve the build. The skill could teach Claude to hold them back. Both are right in their own place: no "may I?" questions during a build, but yes to "how you can help" questions in reports.
- Options: A add a local line: "this is about permission questions during a build; questions that improve the build or teach the owner still go at the end of each report" / B leave it, since the description is narrow ("tempted to ask 'should I do X?'") / C let Claude judge.
- Pick: A, because one line keeps both behaviours and removes the mixed signal. Case against: the description is already narrow, so the risk may be small.

### never-block "log it and fix it in the next round" vs stop the line and "scenario before code"

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/principle-never-block-on-the-human/SKILL.md:14` "Make the system self-healing. When you notice a problem, log it and fix it in the next round."
- Our rule / other skill says: `CLAUDE.md:42` "a red test stops that task until the root cause is fixed"; `docs/METHOD-v2.md:49` "M-N3 A bug fixed in code while its scenario still says the old behaviour."; `CLAUDE.md:62` "a new wish goes to docs/IDEAS.md".
- Why it matters: a red test must stop the work now, not wait for a "next round". And a bug fix must go through issue, then scenario, then code.
- Options: A local line: "a red test stops now; a bug becomes a GitHub Issue and its scenario changes first; anything else goes to IDEAS.md or Decisions to review" / B leave it / C let Claude judge per problem.
- Pick: A, because these are hard rules (stop the line, M-N3). Case against: none worth naming.

### encode-lessons-in-structure: a new lint or check, and dropping instruction text, is a rule change

- Kind: rule-clash
- Severity: medium
- Status: NEW (the related /correct clash is ALREADY-LISTED in S39)
- Skill says: `.claude/skills/principle-encode-lessons-in-structure/SKILL.md:3` "Encode the rule as a lint, metadata flag, runtime check, or script instead of more text."; `:11` "If the fix is structural, only use the structural fix. The instruction is the symptom."
- Our rule / other skill says: `CLAUDE.md:51` "Rule changes wait for the owner's OK and never happen in the middle of a phase."; `docs/METHOD-v2.md:50` "M-N4 A rule changed in the middle of a phase."; `rules/phase-end.md:11` "the owner approves every change".
- Why it matters: the idea matches our method (statuses by program, analyze, the test guard hook). But a new check that blocks merges, or deleting a line from CLAUDE.md or rules/, is a rule change.
- Options: A local line: "build the check as a proposal on our branch, off or warn-only; it becomes blocking, and the text is removed, only at a phase end with the owner's OK" / B leave it out / C let Claude add checks freely.
- Pick: A, because it keeps the skill's good idea and the owner's control. Case against: lessons wait up to two weeks before they block anything.

### Four principle bodies are short in the port (corrected: they are the same as upstream, which shortened them itself, upstream CHANGES.md line 407); one is visibly broken

- Kind: local-edit
- Severity: low
- Status: NEW (noted in `docs/tools/pstack/LOCAL-CHANGES.md:35` as a watch-out, not as a clash)
- Skill says: `.claude/skills/principle-guard-the-context-window/SKILL.md:11-12` "**Pattern:**" followed by only one bullet; `principle-encode-lessons-in-structure/SKILL.md:9` starts "If the lesson needs judgment..." with no main statement; `principle-exhaust-the-design-space/SKILL.md:9` "It also applies..." refers to nothing above; `principle-laziness-protocol` has only 2 bullets.
- Our rule / other skill says: `docs/tools/pstack/LOCAL-CHANGES.md:35` "the port keeps the rule in the one-line description and trims the body".
- Why it matters: the main rule lives only in the description, and the bodies read as fragments, so Claude gets half the guidance. The source repo could not be reached from this session to see what was cut.
- Options: A fetch the full upstream bodies and restore them (then re-check them for clashes) / B accept the trimmed versions / C drop the four.
- Corrected after the check: upstream has the same short bodies (upstream CHANGES.md line 407), so there is nothing to restore; the rule lives in the one-line description by pstack's own choice. Original pick, kept for the record: A, because a skill that reads as a fragment invites guessing. Case against: the full text may carry more poteto-mode references and clashes.

### guard-the-context-window "route bulk to subagents": Haiku, M-N7 and fan-out cost

- Kind: rule-clash
- Severity: medium
- Status: NEW for this skill (the V3 "readers on Haiku" clash is ALREADY-LISTED in S42)
- Skill says: `.claude/skills/principle-guard-the-context-window/SKILL.md:3` "Route bulk to subagents; keep summaries in the main thread, not raw payloads."
- Our rule / other skill says: `CLAUDE.md:21` "no Haiku in the build"; V3 `04-principles-management.md:30` "Readers (currently Haiku): subagents for reading-heavy jobs"; `docs/METHOD-v2.md:53` "M-N7 A helper reading more than the files its brief names."; `CLAUDE.md:49` "Tokens: ...". Claude Code's built-in Explore subagent runs on Haiku by default, and the thermo agents also say "through the `Explore` agent when the set is large" (`.claude/agents/thermo-nuclear-review-subagent.md:29`).
- Why it matters: the easiest way to "route bulk to a subagent" uses Haiku, which our rules ban in the build. Each subagent also costs tokens against the weekly quota.
- Options: A local line: "a reading helper is Sonnet (or `model: sonnet` on the Agent call), never the built-in Explore on Haiku; the brief names its files" / B allow Haiku for read-only work outside the build, and log it as an owner decision / C let Claude judge the model per job.
- Pick: A, because the owner's rule is explicit and V3 already conflicts with it (S42). Case against: Haiku readers are cheaper; the owner may want B for pure reading.

### guard-the-context-window overlaps our "Windows" rule, and V3 gives a different limit

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-guard-the-context-window/SKILL.md:12` "Size phases and cap scope. Limit files per phase, set turn budgets"
- Our rule / other skill says: `CLAUDE.md:29` "one fresh builder window planned under 100K tokens, safety compaction at 120K never relied on"; `rules/sessions.md:5` "at 80K the builder commits, writes the dossier and stops"; V3 `04-principles-management.md:7` "Past roughly 150,000 tokens ... Start a new chat ... The same 150,000 limit applies to the main chat and to helper chats".
- Why it matters: our rule is more exact and should win. The skill's "phase" means a step of work, not our two-week phase. Separately, V3 says 150K while CLAUDE.md says 100K/80K.
- Options: A keep the skill as a general reminder; CLAUDE.md numbers win; ask the owner which number (100K or 150K) goes into the merged set / B drop the skill / C let Claude judge.
- Pick: A, because the skill still helps outside builds. Case against: two sources on one topic can drift.

### minimize-reader-load (and Matt's DEEPENING) say to inline one-caller adapters; our architecture keeps them on purpose

- Kind: rule-clash
- Severity: high
- Status: NEW
- Skill says: `.claude/skills/principle-minimize-reader-load/SKILL.md:11` "Collapse layers that only forward: wrappers with one caller, adapters with no second implementation, pass-through methods. Inline them."
- Our rule / other skill says: `rules/architecture.md:14` "All reads/writes go through services ... not direct DB calls from UI."; `:15` "Block data lives in our database (Dexie), not inside the editor, so the editor can be swapped."; `:18` "Service layer as extension points for sync, AI and semantic search."; `:21` "BlockNote's data format is known only by `editor/mapping.ts`." Matt agrees with the skill: `.claude/skills/codebase-design/DEEPENING.md:29` "A single-adapter seam is just indirection."
- Why it matters: `editor/mapping.ts` and the services have one implementation today on purpose (future sync, iOS, swapping the editor). A reviewer or refactor that follows the skill would break an owner-approved architecture rule.
- Options: A local line in both skills: "seams named in rules/architecture.md stay, even with one implementation" / B leave it / C let Claude judge each seam, logging any inline in Decisions to review.
- Pick: A, because these seams are a written architecture decision, not an accident. Case against: some service wrappers may truly be pure forwarding; A protects those too.

### fix-root-causes "find every place with the same fault" vs a builder's brief and scope

- Kind: rule-clash
- Severity: medium
- Status: NEW
- Skill says: `.claude/skills/principle-fix-root-causes/SKILL.md:13` "Fix the pattern, not the instance. Find every place with the same fault."
- Our rule / other skill says: `docs/METHOD-v2.md:53` "M-N7 A helper reading more than the files its brief names."; `docs/METHOD-v2.md:159` "M-04 A brief to a builder names ... the files it may touch ... and 'do not touch'."; `CLAUDE.md:62` "Build only what the stage plan and the confirmed specs list."
- Why it matters: the skill is right that the same bug lives in other places. But a builder that fixes them all breaks its brief and touches files other builders may be in.
- Options: A local line: "a builder fixes its own files and lists the other places in its report; the manager turns them into issues or tasks" / B leave it / C let the builder fix the others when they are small and inside its files.
- Pick: A plus C, because it keeps the root-cause habit without breaking briefs. Case against: a slower fix for a known bug.

### fix-root-causes overlaps Matt's diagnosing-bugs and V3 "5 whys"

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-fix-root-causes/SKILL.md:11` "Reproduce first. Ask 'why' until the answer is a wrong decision in the code."
- Our rule / other skill says: `.claude/skills/diagnosing-bugs/SKILL.md:20` "If you have a **tight** pass/fail signal for the bug ... you will find the cause"; V3 `03-principles.md:10` "Find the root cause (5 whys)."
- Why it matters: no conflict, but three sources say one thing. The principle is the short rule that loads by itself; diagnosing-bugs is the full procedure. The principle adds the "is this state legitimate?" test for guards, which the others lack.
- Options: A keep both; the principle points to /diagnosing-bugs for hard bugs / B drop the principle / C leave as is.
- Pick: A, because each adds something. Case against: one more cross-link to keep up.

### foundational-thinking "scaffold first, after removing dead code" vs the phase page and frozen files

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-foundational-thinking/SKILL.md:13` "Scaffold first. Whatever helps every later phase (CI, tests, shared types) goes first, after removing dead code."
- Our rule / other skill says: `rules/building.md:4` "build only what the phase page lists"; `rules/quality.md:14` "old bar files are frozen with no new imports"; `CLAUDE.md:43` "Never drop a feature". It also overlaps `principle-subtract-before-you-add` (not in this batch).
- Why it matters: Claude could add scaffold work that no phase page lists, or delete "dead-looking" code that is frozen on purpose or hides a parked feature (Pencil work behind switches).
- Options: A local line: "scaffold and dead-code removal are planned tasks; code behind a switch or frozen is not dead" / B leave it / C let Claude judge and log.
- Pick: A, because Pencil code behind its switches looks dead and is not. Case against: one more local edit.

### redesign-from-first-principles: "read all affected files" and "propagate through rationale sections"

- Kind: rule-clash
- Severity: medium
- Status: NEW (its local line covers features, scope and replan only)
- Skill says: `.claude/skills/principle-redesign-from-first-principles/SKILL.md:13` "Read all affected files and understand the current design"; `:15` "Propagate the change through every reference: types, docs, examples, rationale sections"; `:3` "Apply when integrating a new requirement into an existing design."
- Our rule / other skill says: `docs/METHOD-v2.md:53` "M-N7 A helper reading more than the files its brief names."; `docs/METHOD-v2.md:15` "A finding changes the spec first, then the test, then the code."; `docs/METHOD-v2.md:158` "M-03 The changes log at the end of every spec"; V3 `14-design-7-history-and-sources.md:251` "Removed or replaced items go to History, never just deleted."; Matt clash ALREADY-LISTED in S04 ("delete the old ADR").
- Why it matters: rewriting rationale sections can erase why an old decision was made; a "new requirement" must go through the spec (or IDEAS.md) before code.
- Options: A extend the local line: "a new requirement goes to the spec or IDEAS.md first; old rationale moves to History or the Changes log, never overwritten; a builder reads only its brief's files" / B leave it / C let Claude judge.
- Pick: A, because history and spec-first are hard rules. Case against: longer local lines dilute the upstream text.

### model-the-domain duplicates two other principles and shares a name with Matt's domain-modeling

- Kind: duplicate
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-model-the-domain/SKILL.md:9` "The right structure makes invalid states unrepresentable and deletes branches."
- Our rule / other skill says: `principle-type-system-discipline` description "Make illegal states unrepresentable"; `principle-foundational-thinking/SKILL.md:9` "Get the data shape right before writing logic"; Matt's `domain-modeling` is about words and ADRs (glossary, CONTEXT.md), not data structures.
- Why it matters: three auto-loading skills give the same advice; "model the domain" and "domain-modeling" sound alike but do different jobs, which will confuse the owner when picking.
- Options: A keep all; in the combined workflow, name the difference in one line / B merge the three principles into one / C drop model-the-domain.
- Pick: A, because each has a different trigger and they are short. Case against: more skill descriptions in every session's context.

### explain-the-number "across trials and models" can mean running Haiku or Fable

- Kind: rule-clash
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-explain-the-number/SKILL.md:14` "For an eval result, ask whether every run did the task, whether the gap holds across trials and models"
- Our rule / other skill says: `CLAUDE.md:21` "no Haiku in the build"; `CLAUDE.md:25` Fable "Used as little as possible"; `CLAUDE.md:31` "No new spending without the owner's OK".
- Why it matters: checking a skill change "across models" means extra runs on other models. The rest of the skill is very good for our weekly card and speed budgets. Its link to `benchmark-checklist` works (the skill is installed).
- Options: A local line: "across models = Sonnet and Opus only; Fable only with the owner" / B leave it / C let Claude judge.
- Pick: C, because the case is rare and the owner rules already cover it. Case against: an eval run could slip into Haiku without anyone noticing.

### prove-it-works is stricter than our "red first", and that is better

- Kind: over-constraint
- Severity: low
- Status: NEW
- Skill says: `.claude/skills/principle-prove-it-works/SKILL.md:15` "A failing check proves the instrument only when the failure content is the disagreement you predicted. Quote the assertion's diff ..., never the assertion"; `:17` "Keep its output where the human can see it".
- Our rule / other skill says: `rules/testing.md:14` "red first, then green, then broken once on purpose"; `CLAUDE.md:63` "No Claude artifacts for the owner's reading; the site renders the repo."
- Why it matters: our rule counts any red as "red first"; a test that fails for the wrong reason (a typo, a missing import) passes our rule but proves nothing. "Where the human can see it" should mean the repo or site, not an artifact.
- Options: A at the next phase end, add "the red must show the predicted difference" to rules/testing.md / B leave our rule; the skill covers it / C both.
- Pick: B now, A at the phase end (rules change only then). Case against: until then two texts say slightly different things.

### The principle skills are hidden from the slash menu, but the combined workflow lists them as slash commands

- Kind: auto-load
- Severity: low
- Status: NEW
- Skill says: every skill in this batch, e.g. `.claude/skills/principle-prove-it-works/SKILL.md:4` "user-invocable: false"
- Our rule / other skill says: `docs/combined-workflow/README.md:55` and `docs/combined-workflow/S45-principle-attack-the-premise.md:72` list them as "/principle-encode-lessons-in-structure, ..." commands.
- Why it matters: the owner may try to type `/principle-...` and nothing will happen; only Claude loads them, by itself. Auto-loading is right for these short principles.
- Options: A keep `user-invocable: false` and write them without the slash in the combined workflow ("loads by itself") / B make them user-invocable / C both.
- Pick: A, because they are rules Claude applies, not steps the owner starts. Case against: the owner loses a way to force one on.

Checked: principle-encode-lessons-in-structure, principle-exhaust-the-design-space, principle-experience-first, principle-explain-the-number, principle-fix-root-causes, principle-foundational-thinking, principle-guard-the-context-window, principle-laziness-protocol, principle-make-operations-idempotent (no conflict found: it fits soft deletes, the notebook import and the usage-limit resume), principle-minimize-reader-load, principle-model-the-domain, principle-never-block-on-the-human, principle-prove-it-works, principle-redesign-from-first-principles
