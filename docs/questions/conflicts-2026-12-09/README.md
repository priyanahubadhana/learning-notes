# Conflicts audit: your rules, Matt's skills, pstack, Spec Kit (9 Dec 2026)

**What this is:** every conflict found when your own method, Matt Pocock's 40 skills, the 42 pstack skills and the 9 Spec Kit skills sit together. Read only: nothing was changed. Source checked: branch `claude/handoff-split-s05-s12-fquvve` at 9520316; pstack compared with pstack-claude at 83e5ca3d.

**How it was done:** seven readers each read their share of the skills in full (every file in each skill folder) next to CLAUDE.md, rules/, METHOD-v2, AGENTS.md, HOW-WE-BUILD and V3. One reader looked only for skill-versus-skill clashes, and one only for clashes inside our own rules. **229 findings: 33 high, 113 medium, 83 low.** About 200 are new; the rest repeat a Clash line the combined workflow already has, often with something new added.

**How to answer:** reply with the decision number and a letter, like "R1 C, R2 yes, D4 A". Or reply "all picks" and list only the ones you want different. **C** is always the "let Claude judge" option, where that is safe.

---

## Part 1 · Three root decisions (these settle about half of everything below)

### R1 · Which rule wins when your own files disagree?
Your rules exist in three versions that disagree: CLAUDE.md and rules/ (22 Nov, in force); your 26 Nov answers (approved but not applied yet, `docs/plans/rule-changes-2026-11-26.md`); and V3 (8–9 Dec). The combined workflow always follows V3 against the skills but never says whether V3 beats CLAUDE.md, so V3 quietly overrides it. About half the findings below are really this one finding.
- **A.** Your newest dated word wins; CLAUDE.md is updated to match before the skills go live.
- **B.** CLAUDE.md always wins; V3 is a wish list until a phase end writes it into CLAUDE.md.
- **C.** Finish the 26 Nov changes (step 2b) first. Then answer one short sheet of the V3-versus-CLAUDE.md rows (D1 to D9 below). After that, every skill points to CLAUDE.md for counts and models and never repeats them, and Claude uses judgment where CLAUDE.md says nothing.
- **Pick: C.** It removes the drift at the root and keeps "rules change only at a phase end". Case against: the skills merge waits until 2b is done.

### R2 · Which rules never bend, even for Claude's judgment?
Proposed "hard rules" (no "let Claude judge" option ever): never delete or weaken a test; never drop a feature; never risk data loss; no money, logins or secrets without you; never push to main or force-push; never change an approved picture without you. Everything else is a default Claude may depart from with a reason, logged in DECISIONS.md.
- **Yes**, as written / **Yes, plus**: name any to add / **No**: tell me which to remove.
- **Pick: yes.** This is what lets the skills keep their freedom safely. Case against: "a reason, logged" relies on the log being read at each phase end.

### R3 · Which skills may load by themselves?
Today 81 of the 82 merged skills (and all 9 Spec Kit skills) can switch on by themselves when a request looks like theirs. So "review my branch" can wake seven different reviewers, a design chat can start /prototype writing code into the app, and the writing skills can reword your own text.
- **A.** Only small advice skills load by themselves (the principle-* cards, /bro, /how, /why, /typescript-best-practices). Every skill that does work (reviews, prototypes, handoffs, specs, Spec Kit, git setup, clean-ups, rewrites) runs only when called by name or by our workflow.
- **B.** Leave all on; trust CLAUDE.md to steer.
- **C.** A, and Claude may suggest a work skill in one line ("/thermos would help here") but runs it only when you or the workflow say so.
- **Pick: C.** It stops the wrong skill firing and keeps Claude's ideas visible. Case against: you will type a few more slash names.

---

## Part 2 · The big decisions (all 33 high findings, grouped)

Each has its full detail (quotes, file and line) in the files listed at the end.

**D1 · How many questions at once** (five different rules: CLAUDE.md 2 to 5; V3 one at a time in chat, many in a doc; /grilling the whole set; /speckit-clarify one at a time, 5 at most; /speckit-specify up to 3). A V3: one in chat, a full round in a doc. B CLAUDE.md: 2 to 5. **C** V3's rule, plus one shared question format (a full question, one "why it matters" line, my pick first, "yes" accepts it), and Claude may group 2 or 3 tightly linked questions when one alone makes no sense. **Pick C.** Against: changing CLAUDE.md waits for the phase end.

**D2 · Failed tries before the next model takes over** (2 in V3; 3 in CLAUDE.md; "3, then 5 for Opus"; 2 in builder.md; 3/2/1 in your 26 Nov answers). A 3/2/1 (26 Nov). B 2 (V3). **C** One number in CLAUDE.md, which every other file points to; Claude may escalate sooner when it has no new idea left. **Pick C, with the number A.** Against: one more hop for a builder to read.

**D3 · When Fable is used** (only on your word in V3; automatic last step in CLAUDE.md; "if Opus is unsure" in HOW-WE-BUILD). A only on your word. B on the ladder and for planning. **C** Automatic only as the last ladder step, with a small daily cap; planning with Fable only when you open a Fable window. **Pick C.** Against: V3, your newest word, says A.

**D4 · Who writes the tests** (builder.md and /tdd, /implement, /implement-spec: the builder; V3 and 26 Nov: Opus, "the builder never marks its own exam"). A an Opus test-writer for all tests. B the builder. **C** Opus writes the scenario tests from the spec; the builder may add smaller tests underneath (in /tdd's small steps) but may not change Opus's tests. **Pick C.** Against: two test authors per part.

**D5 · Spec Kit tests "optional"** (/speckit-tasks and its template). A change the template to tests first. B stop using /speckit-tasks (see D6). **C** A, plus a note pointing at rules/testing.md. **Pick B if D6 is C, else C.**

**D6 · Spec Kit expects a folder of files; our spec is one two-layer file** (/speckit-analyze stops; plan and tasks write extra files; it also needs PowerShell, which the cloud does not have). A keep only specify and clarify. B write adapters. **C** A, and Claude uses /speckit-clarify's list of blind spots as a checklist on our own spec without running its scripts. **Pick C.** Against: METHOD-v2 lists plan, tasks, analyze and checklist as "used"; that line changes at a phase end.

**D7 · /speckit-specify's quality loop would strip the bottom (technical) layer of template v2.** A turn the loop off. B leave it. **C** keep its checks, aimed only at the top layer. **Pick C.**

**D8 · Seven reviewers for one job** (/mp-code-review, /thermos, the two thermo reviews, /deslop, built-in /code-review and /simplify; plus /implement's own reviews). A only our reviewer agent reviews each part. B keep them all. **C** A, plus /thermos at release (S38), and Matt's code-smell list added to our reviewer as non-failing notes (at most five). **Pick C.** Against: you type /thermos at release.

**D9 · Seams we keep on purpose** (four skills would delete "one-caller" adapters such as `editor/mapping.ts` and the service layer that rules/architecture.md keeps on purpose). A a note in the four skills: the seams named in architecture.md stay. B a note beside each seam. **C** A, and Claude applies the one-adapter rule freely everywhere else. **Pick C.** Against: four local notes to keep up.

**D10 · Matt's DEEPENING deletes old tests** (codebase-design; pstack got a fix, Matt's copy did not). A note: move each old check to the new interface, equal or stronger, never delete. B leave it as a watch-out. C Claude may retire an old test only when the reviewer confirms all its checks are covered, logged. **Pick A** (R2 makes this a hard rule). Against: keeps some tests that would be redundant.

**D11 · /implement-spec: unlimited parallel builders, an integration branch, recursive worktree delete** (breaks the two-lane limit, the one-iPad-run limit, and risks wiping packages on your PC). **A** don't use it; our manager flow already does this job. B patch it. C borrow only its "what is ready next" ordering. **Pick A + C.** Against: none strong.

**D12 · /prototype writes UI variants into the app's code (`src/`) and skips your picture approval.** A run only on request. B write prototypes only to docs/prototypes/. **C** logic prototypes allowed any time as one page in docs/prototypes/; UI prototypes only when you ask. **Pick C** (with R3). Against: in-app prototypes feel truer.

**D13 · Where handoffs live** (V3 Claude Docs; rules/sessions.md a file on the branch; Matt the temp folder, which is lost on reboot). A Claude Docs for all. B the repo for all. **C** builder-to-builder: a file on the branch; chat-to-chat for you: STATE.md plus Claude Docs; never the temp folder alone; keep Matt's "this may be out of date" stamp. **Pick C.** Against: two homes.

**D14 · Where decisions live** (DECISIONS.md, PENDING.md, Claude Docs and Notion, Matt's ADR files, /chief-of-staff's wiki: five homes). **A** app decisions in DECISIONS.md, workflow decisions in the workflow doc; no ADRs, wiki or PENDING. B adopt ADR files. C A, with the skills told that DECISIONS.md is their "ADR" and STATE.md their "wiki". **Pick C.** Against: one long file is harder to link than one file per decision.

**D15 · Pages for you: artifacts or not** (CLAUDE.md "no Claude artifacts"; V3 and planning.md want them for mock-ups). **A** artifacts for things you comment on (mock-ups, pickers, questionnaires); the repo site for specs, state and reports. B no artifacts. C artifacts for everything. **Pick A.** Against: a decision made in an artifact comment must still reach the repo.

**D16 · The old design system is still in rules/** (violet, glass, Sepia, Lucide; V3 replaced all four). A update rules/ at the next phase end. B old rules stay until the new-design migration phase. **C** B, plus one line now: new screens follow V3, old screens keep the old look until their migration part. **Pick C.** Against: two design systems live for a while.

**D17 · Full test runs: every save (V3) versus nightly (CLAUDE.md); "20 of 20" still in CLAUDE.md though you dropped it on 26 Nov.** A full set on every push in GitHub's cloud machines, targeted tests locally. B nightly. **C** A, and Claude picks the repeat count by risk (many repeats for Pencil, ink and bars). **Pick C.** Against: GitHub's free minutes must be checked first (money rule).

**D18 · V3's "ask before any job over 30,000 tokens"** would stop every planned build task (most are planned near 100K). A keep. B only in free-talk and planning chats. **C** ask only for unplanned large jobs or a set share of the week's quota. **Pick C.** Against: you wrote it because tokens ran out before.

**D19 · What still needs you** (V3 lists four; CLAUDE.md six; V3 drops data loss and product decisions). A V3's four. B CLAUDE.md's six. **C** one list in CLAUDE.md: money, logins and secrets, live switches, real-device tests, possible data loss, dropping a feature or changing an approved picture; everything else Claude decides and logs. **Pick C.** Against: more stops than V3.

**D20 · /to-spec posts a spec as a ready-to-build GitHub issue, skipping your confirm sheet; /triage's brief replaces the scenario change.** A note in both: they feed our spec and confirm sheet, never replace them. **Pick A, with Claude free to use their good parts** (to-spec's "no re-interview" summary, triage's plain summary). Against: local edits drift from Matt's upstream.

**D21 · /chief-of-staff "decides itself, then pursues" rule changes.** A offer only; apply at a phase end on your yes. **C** Claude may apply pure tooling fixes (a check that enforces a rule we already have) and files real rule changes for the phase end. **Pick C.**

**D22 · /git-guardrails blocks every `git push`** (our builders must push), duplicates our own guard, and needs bash and jq. **A** never install it; our guard covers it. C add its two extra blocks (`git branch -D`, `git checkout .`) to our own guard. **Pick A + C.** /setup-pre-commit has the same problem (it would switch off our push guard): **never run it.**

**D23 · The thermo reviewers still compare against `main`, and pinned "Opus at medium" is not actually set** (no effort line, so they run at whatever effort the calling chat uses). A fix both agents: the base the task names; add medium effort. **Pick A.** Against: needs one test run to confirm Claude Code reads the effort line.

**D24 · /unslop and /technical-writing would reword your own words** (CLAUDE.md, rules/, V3 quotes, "what I heard"). A note in both: never rewrite your text, only flag it. B run unslop only on request. **Pick A + B.** Also: they overlap with the installed /humanizer; keep one for "remove AI tells" (pick /unslop; it is shorter and numbered).

---

## Part 3 · Everything else (196 medium and low findings)

Most are one-line notes in a skill (for example /deslop must keep our "clear, commented" code and data-safety guards; /how breaks "a helper reads only the files its brief names"; /create-verification-skill still writes `verify/` in four places while its note says `verify-app`; /ketchup has no cap on items; /in-your-own-words should use your words, not Claude's). Smaller items include stale links in our own agents (reviewer.md points into docs/archive; phase-manager.md uses retired files and a Windows path) and wrong facts in the workflow notes ("six local lines" should be five; S06 misquotes V3 16-0007; S39 cites the wrong rule).

- **Answer:** "all picks" accepts every pick in the files below; or name the ones to change.
- **One open naming question:** your verification skill is called `verify` in phase 1M (1M-05) and in V3, but the pstack note renamed it `verify-app`. **Pick: `verify`**, which matches your plan; the rename's reason was not right.
- **Left-out pstack skills, compared honestly:** leaving out pstack's /tdd is right (it allows "skip adding a new test"). pstack's /teach does a different job from Matt's: it explains this code or this change now. **Pick: add it as `/explain`**, for the phase-end explanation and "Claude coaches". Two lines are worth borrowing: /recall's "find the owner's original words before stating a ruling", and /interrogate's "a finding counts only if a run proves it" (for the reviewer).

## Full detail

| File | What | Findings (high / medium / low) |
|---|---|---|
| [1-pstack-a.md](1-pstack-a.md) | pstack: architect to principle-build-the-lever | 36 (0 / 16 / 20) |
| [2-pstack-principles-a.md](2-pstack-principles-a.md) | pstack principles, part 1 | 21 (1 / 11 / 9) |
| [3-pstack-b.md](3-pstack-b.md) | pstack: the rest, plus the thermo agents | 22 (2 / 10 / 10) |
| [4-matt-a.md](4-matt-a.md) | Matt: ask-matt to prototype | 41 (7 / 21 / 13) |
| [5-matt-b-speckit.md](5-matt-b-speckit.md) | Matt: research to writing-shape, plus Spec Kit | 41 (5 / 23 / 13) |
| [6-skill-vs-skill.md](6-skill-vs-skill.md) | Skills that clash with or repeat each other; left-out pstack skills | 37 (6 / 20 / 11) |
| [7-our-own-rules.md](7-our-own-rules.md) | Clashes inside our own rules; checks of the 23 Clash lines | 31 (12 / 12 / 7) |

Each finding gives: the skill's words and ours (file and line), why it matters, options with one "let Claude judge" option, a pick and the case against.

## Owner's answers

- **R1 (9 Dec):** no book wins by default. Every conflicting point is settled one by one on its merits, and the result is merged into one single rule book with the best of all three (CLAUDE.md, the 26 Nov answers, V3) and the skills. After that, skills point to that one book instead of copying it.
- **R2 rule 1 (10 Dec):** A. Keep "never throw away or weaken a test" as a never-ever rule; close the shell-delete hole later with one settings line (Bash matcher to guard-tests.mjs), on the owner's yes in the small-yeses round. Case against: the written-reason exception is a door only the reviewer checks. **Loosened by D10 (10 Dec)** for inside-wiring tests after a deepening; see D10.
- **R2 rule 2 (10 Dec):** A. Keep "never take away a feature" as a never-ever rule; later add one test per feature in docs/FEATURES.md (planned with the owner's yes), so rule 1 protects them. Case against: until then only the reviewer checks it.
- **R2 rule 3 (10 Dec):** A. Keep "never lose notes or data" as a never-ever rule; later, on the owner's yes, widen the deny rules to other spellings (rm -r, rm -fr) and the cloud connector names. Case against: spelling-based guards can always miss a new spelling. Owner asked for simpler examples from here on.
- **R2 rule 4 (10 Dec):** A. Keep "never spend money or use logins or passwords without asking" as a never-ever rule; later, on the owner's yes, make the Supabase ask rule match the cloud connector names. Case against: money has no lock, only the written rule.
- **R2 rule 5 (10 Dec):** A, and the owner said "add it" (the lock on a plain push to main). Checked before acting: GitHub ruleset "Lock main" (id 29131157) has deletion and non_fast_forward only, no bypass. Recent main history has direct pushes (docs(state) commits such as 1436411 and c86f76e), so a "require a pull request" rule changes that flow. One confirm asked before changing the ruleset. **Confirm answered (10 Dec): A** (owner: "your pick"): add "require a pull request" to Lock main, 0 approvals, no bypass. Owner first asked whether Matt was against it: no, Matt's /implement-spec and software-factory end by opening a PR. Pull requests can be opened from the cloud through the REST API (`gh api .../pulls`). The ruleset API write was refused by the session proxy (HTTP 403), so the owner makes the change by hand (clicks given in chat). Done by the owner and checked the same morning: the ruleset has the pull_request rule, 0 approvals, no bypass. Case against: docs(state) commits and the owner's own pushes now need a PR too.
- **R2 rule 6 (10 Dec):** A (owner: "I like your opinion"). Keep "never change an approved picture without asking" as a never-ever rule; later, on the owner's yes, move the approved pictures into one "approved" folder and add a guard so nothing there changes without the owner. Case against: moving the pictures is extra work, and the guard protects only what is inside the folder.
- **R2 rule 7 (10 Dec):** A. Add "never sneak around a safety check" as the seventh never-ever rule (no --no-verify, no hooks-path change, no editing the guard files to pass); later, on the owner's yes, a lock so Claude cannot edit the guard files alone. Case against: until that lock, editing a guard file is stopped only by words. Fact check (10 Dec, page read): the Anthropic line "don't bypass safety checks (e.g. --no-verify)" is on the prompting best-practices page, inside a sample prompt under "Balancing autonomy and safety"; suggested wording, not a gate. **R2 is complete.**
- **R3 (10 Dec):** C. Advice skills load by themselves; work skills (review, write, rewrite, post, set up) run only when the owner or the workflow calls them by name; a short work-skills menu in the one book so Claude may suggest one in one line and waits for a yes. Owner checked first that the plan-together-then-build-alone flow still works: yes, the workflow calls the builders by name. Case against: the owner types a few more slash names, and the menu must stay in step with the skills folder. Mechanism (skillOverrides vs disable-model-invocation) is a settings change for the small-yeses round.
- **D6 (10 Dec):** C. Keep only /speckit-specify and /speckit-clarify, by name only; Claude uses /speckit-clarify's blind-spot list as a checklist on our own two-layer spec, without its scripts; the rest of Spec Kit off. Owner asked what Matt and pstack say: Matt has no Spec Kit; his /to-spec writes one spec and runs by name only, and his grill-me / grilling skills ask question after question (checked on branch claude/handoff-split-s05-s12-fquvve); pstack has no spec skill, and its subtract-before-you-add principle points the same way. Case against: METHOD-v2 lists plan, tasks, analyze and checklist as used; that line changes at the phase end.
- **D5 (10 Dec):** follows from D6 = C, per the sheet's own pick ("B if D6 is C"): /speckit-tasks is not used; tasks come from our plan step, tests first. Told to the owner with D7; reopen if the owner objects.
- **D7 (10 Dec):** C. /speckit-specify's quality checks run on the top (owner) layer only; they never delete or move the bottom layer; they list findings and do not rewrite. Case against: a local line in an upstream skill can be lost on update.
- **Rule-book item from D7 (10 Dec, owner's idea):** the bottom layer's empty "Plan" line (it pointed at Spec Kit's plan file, off since D6) becomes three stacked levels: (1) top, pstack's architect way for the whole thing: trace every system touched, sketch two shapes, pick by one owner per piece of data / one way per job / callers know least, keep the sketch and log every accepted change and who accepted it; (2) middle, Matt's /to-spec "Implementation decisions" list: parts built or changed, how they connect, data changes, architecture choices; (3) below, our own detail lines, tasks, Design and quality check, security check and tests, unchanged. Found by the owner: our plan line was vaguer than Matt's. Template change: phase end, owner's OK. Case against: a longer bottom layer costs builders more reading. **Size split (owner "okay", 10 Dec):** the pstack top level only for big work. Big if any one is yes: a new screen or feature; a change to how notes are stored; touches more than one part; hard to undo. Else small (Matt's list and our checks only). The size and its reason are written at the top of the plan; the owner can overrule; a small job that grows mid-way switches to big. To align in the one book with CLAUDE.md's existing "tiny task" (no screen change, under 3 files).
- **D8 (10 Dec):** C (owner: "use Matt's tips and the two-inspector check at the end"). Per part only our reviewer agent gates; Matt's smell list as at most five non-failing notes in reviewer.md; pstack's /thermos (two parallel deep reviewers: bugs and security, code quality) once at release; the rest user-only. Checked for the owner: fully following Matt means /mp-code-review (two reviewers) after every ticket (ask-matt main flow); fully following pstack means /thermos on every branch. Case against: findings come late at release, and even five notes are extra reading. Note: the ask-matt skill exists on branch claude/handoff-split-s05-s12-fquvve (not on this branch); an earlier message this chat wrongly said it did not exist, corrected the same chat.
- **D9 (10 Dec):** C. The list of deliberate seams lives once in the rule book's architecture section; codebase-design, improve-codebase-architecture, principle-minimize-reader-load and principle-laziness-protocol each get one pointer line ("listed seams stay; elsewhere apply the rule freely"); each listed seam gets a "kept on purpose" code comment. Fact check (10 Dec): rules/architecture.md:15,18,21 keep them on purpose; editor/mapping.ts says it is the only file that knows BlockNote's format; 27 non-test files import it; principle-minimize-reader-load says "adapters with no second implementation ... Inline them"; codebase-design says "One adapter means a hypothetical seam", but its own deletion test would keep mapping.ts; laziness-protocol is general only. Anthropic pages re-read: best practices ("Almost every guideline has exceptions"), memory ("if two instructions contradict each other, Claude may pick one arbitrarily"). Case against: the list and the comments can drift apart; analyze can compare them.
- **D10 (10 Dec):** owner chose the **pstack version** over Claude's pick A. Keep every test that catches a real break of what the user sees; a test pinned only to a part's inside wiring may be rewritten or removed after a deepening. Each removed test gets one line in a "removed tests" list (what it checked, why it went), the deletion still goes through the guard's `test-guard-reason:` channel, and the list is checked at every retro (Matt's /retro, run after each piece of work). Tests of what the user sees (search finds a note, Undo works) are never removed. Facts checked: Matt's DEEPENING.md:34 says "delete them"; pstack's principle-test-behavior-not-implementation says "Rewrite or delete the rest" (the never-delete line in it is our own local line); Anthropic's prompting page (guidance for long multi-window work): "It is unacceptable to remove or edit tests because this could lead to missing or buggy functionality." **This loosens R2 rule 1** (answered A this morning) to: "never lose a test of user-visible behaviour; an inside-wiring test is removed only with a written reason, logged, and checked at the retro." Owner chose pstack's version; the reason against was: a removed test no longer guards, so a break between removal and the retro is not caught, and Anthropic's guidance says not to remove tests. The rule change lands with the one book (phase end, owner's OK).
- **D11 (10 Dec, fourth chat):** owner chose **B, widened** (owner's idea: Matt's tickets are small, so more builders can run; mix in pstack and our own checks). One merged build skill: Matt's ticket graph and "next ready ticket" frontier (/implement-spec), our check and review on every ticket (not once at the end), and pstack's four questions before any split (what must finish first, what can run side by side, what is shared, the smallest safe split; a small part may answer "one builder, no split"). The builder limit moves by measurement: it starts at three and goes up by one each time a phase ends with tests green and no queue at the check. Matt's "clean up all worktrees" step is replaced by our safe clean-up. Claude's pick changed from A + C to B for a named reason: the owner's argument that small tickets make each builder cheaper and less likely to collide. Checked for the owner: Matt offers /implement (one ticket per chat) and /implement-spec (whole spec, maximum concurrency, one review at the end) (ask-matt); pstack has no such skill installed, its Feature playbook (poteto-mode, left out; read from github.com/michael-denyer/pstack-claude on 10 Dec) has one lead, the four questions, coupled work to a single owner and each unit verified before the next; swarm is for coverage and races, not feature builds. Case against: small tickets do not shorten the queue at the one check or lighten the PC (one app and test run per builder); more builders cost more tokens in total; we must maintain a merged copy of Matt's skill; it needs Matt's tickets (/to-tickets, D20, open). **Later, on the owner's yes:** this changes the owner setting "two lanes at most on this PC" (METHOD-v2 line 60, DECISIONS 24 Nov), so it is a rule change applied at a phase end; nothing is edited until the in-depth design is shown to the owner first (owner: "check completely ... and tell me first").
- **D20, /to-spec half (10 Dec, fourth chat):** owner chose **A2** (owner's idea: "while asking the question itself, it can do it", pointing at pstack's /in-your-own-words). Keep /to-spec. The read-back moves into the end of the questions: the last interview round ends with a read-back that carries what the confirm sheet carries (what will be built, what will not, what must never happen; the picture for a new screen); the owner's yes there is the confirmation; /to-spec then writes the spec with no separate sheet. Two owner stops per feature (questions with read-back, ticket list) instead of three. Claude's pick changed from A to A2 for a named reason: the owner's argument that the read-back catches the same mistake at the end of the questions. Fact check for the owner (Claude's first picture of Matt was unfair): Matt does not skip the owner's yes; /grill-with-docs interviews "relentlessly until you reach a shared understanding" before /to-spec, /to-spec checks the test seams with the user, and /to-tickets repeats the ticket list until approved; what his flow lacks is only the read-back of the write-up. Case against: the write-up is made after the yes, so a slip in the writing is seen by nobody until the ticket list. **Later, on the owner's yes:** this replaces the separate confirm sheet of METHOD-v2, a rule change for a phase end. The /triage half of D20 is still open.

## After the research (9 Dec): best answer for each decision

Research: [research-a-skills-agents.md](research-a-skills-agents.md) (R2, R3, D8 to D12, D20 to D24, Part 3) and [research-b-method.md](research-b-method.md) (R1, D1 to D7, D13 to D19), each with Anthropic quotes and links. Merge check: [merge-check.md](merge-check.md).

**Already answered by the owner on 9 Dec** (the 15 V3-vs-Matt clash answers on branch `claude/pocock-handoff-questions-s578bn`, `docs/questions/clash-answers-2026-12-09.md`). These are not asked again. Where the research disagrees, the new reason is given once and the owner's answer stands unless the owner changes it.

| Decision | Owner's 9 Dec answer | Research | Status |
|---|---|---|---|
| D1 questions | One at a time in chat (clash 3, 15) | Same; use the multiple-choice box with the pick first | Answered |
| D2 tries before escalating | C, ladder without Fable (clash 1) | One ladder in one place; a try needs new evidence | Answered; the number (3/2/1) still to be written in the one book |
| D3 Fable | No Fable on the ladder (clash 1) | Research found Fable may bill to usage credits on some plans: a further reason for the owner's answer | Answered |
| D4 test writer | C (clash 9, 10) | Same, plus a hook so the builder cannot edit Opus's tests | Answered; the hook is new, needs a yes |
| D13 handoff | One repo file, rewritten in place, pushed (clash 8) | Same | Answered |
| D14 decisions | Big decisions recorded, plus a history log; a lessons wiki (clash 4, 5, 14) | Research prefers one home (DECISIONS.md) to avoid drift | Answered; research disagrees on the wiki (reason: two places that can disagree) |
| D17 test runs | Full suite once at the end (clash 11) | Fast tests on each push, full set at merge and nightly in GitHub Actions (free for public repos, to confirm) | Answered; research adds CI as an option |
| D22 push guard | Lock main now; project hook plus a test at the phase end (clash 13) | Same, plus three more blocks (git restore ., git stash drop/clear) | Answered; the extra blocks need a yes |
| D24 words | STE everywhere plus a beginner reply to the owner (clash 12) | /unslop and /technical-writing only on request; never reword the owner's words | Partly answered |

**Still open, with the researched best answer:**

| Decision | Researched best answer |
|---|---|
| R2 hard rules | The six walls, plus a seventh: never get around a guard. Each wall is backed by a hook or a deny rule where possible. |
| R3 auto-loading | Advice skills load by themselves; work skills only by name; a short "work skills menu" in the one book so Claude can suggest them. |
| D5, D6, D7 Spec Kit | Keep only /speckit-specify and /speckit-clarify, by name only; stop /speckit-tasks; quality checks on the top layer only; its scripts need PowerShell, which the cloud lacks. |
| D8 reviewers | One reviewer agent per part; Matt's smell list as at most five optional notes; /thermos at release. |
| D9 seams | The seam list lives once in rules/architecture.md; the four skills point to it. |
| D10 old tests | Move each old check to the new interface; retire a test file only through the existing test-guard-reason channel. |
| D11 /implement-spec | Off; borrow only its "next ready task" ordering. |
| D12 /prototype | By name only; one page in docs/prototypes/, never src/; matches clash 6 (rough sketches). |
| D15 artifacts | Artifacts for mock-ups and questions; the site for reading; decisions copied to the repo the same day. |
| D16 design system | One line now (new screens follow V3); full rewrite of rules/ at the phase end. |
| D18 30K-token gate | No gate on planned tasks; ask for unplanned large jobs or past 80% of the week. |
| D19 needs the owner | One list of seven items in the one book, plus a list of routine steps that need no approval. |
| D20 /to-spec, /triage | A local line each: /to-spec writes a Draft spec in docs/features; /triage changes the scenario first. |
| D21 /chief-of-staff | Lessons wait for the phase end; Claude may fix only a broken existing check at once. |
| D23 thermo agents | Add effort medium (the docs confirm it works), read-only tools, and the right base branch. |
| Part 3 verify | Name it `verify` (Anthropic's docs: a project skill named verify replaces the built-in one, as plan 1M-05 wants). |
| Part 3 /explain | Add pstack's teach as /explain, by name only. |

## Fact check of R2 (10 Dec)

- Anthropic quotes: three found word for word on https://code.claude.com/docs/en/best-practices ("If something has to happen every time, make it a hook, a deny rule, or a managed setting"; "Most of the time, you want Claude to decide"; "keep the enforced set small"). The fourth (no bypassing safety checks such as --no-verify) is from a sample prompt on Anthropic's prompting page and could not be read word for word; treat it as likely, not proven.
- Guards that exist today: tests (guard-tests.mjs); force-push and --no-verify (deny rules, push-guard-noverify.mjs, .githooks/pre-push); secrets (secret-scan.mjs, Read(.env) deny); some data loss (deny rm -rf, git reset --hard, git clean); Supabase (ask rule).
- Correction (10 Dec, second chat): rule 1's guard is narrower than "gate: yes". `.claude/hooks/guard-tests.mjs` is wired only to Edit, Write and MultiEdit in `.claude/settings.json`. Its own header says its Bash branch "works once a Bash matcher points here", and none does. So deleting a test file with `rm` or `git rm` in a command is not blocked today. Weakening a test by editing it is blocked.
- Correction 2 (10 Dec, second chat, rule 3): the data-loss deny rules match exact spellings only (`rm -rf *`); `rm -r`, `rm -fr` and deleting one file are not denied. The Supabase ask rule names `mcp__claude_ai_Supabase`, but in this cloud session the connector's tools are named `mcp__Supabase__...`, so the rule may not match here (not tested). The same may apply to the Gmail, Notion and other deny rules. The app itself keeps notes safe by design (soft deletes, undo; rules/architecture.md).
- Correction 3 (10 Dec, second chat, rule 5): `.githooks/pre-push` runs quick checks; it does not block a push to main. It calls a Windows path (C:/Users/pc/...), and core.hooksPath is not set in the cloud copy, so it runs only on the owner's PC. In the cloud, the force-push and --no-verify deny rules still apply.
- Not guarded today: a plain push to main from Claude (GitHub "Lock main" stops force-push and deletion only; recorded on branch claude/pocock-handoff-questions-s578bn); dropping a feature (reviewer only); changing an approved picture (no guard, no "approved" folder); money outside Supabase (words only).
