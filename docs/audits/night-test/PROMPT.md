# Audit prompt: night test of 10 Dec 2026 (word by word, nothing missed)

Status: Draft, waiting for the owner's "go". Nothing in this audit changes code, main, or the merged-skills branches.

## What it checks
1. **Every claim, fact-checked.** Each sentence that states a fact (a number, a file, a branch, a "done", a "fixed", a "passed", a "tried") in the documents below gets one row: claim → evidence → verdict.
2. **Nothing missed.** Everything the branch actually contains or changed must show up in the handoff or the pending list. Anything that does not is a "missing" row.
3. **Two ways, same job.** Arm A uses the skills we made; arm B is Claude's default with no skill. Same slices, same table, so the two results can be compared and the union becomes the final audit.

## Sources (read only; never edit)
- `S` = branch `sandbox/obsidian-hybrid-night-test` (commit 2d49b63)
- `B` = its base, `claude/handoff-split-s05-s12-fquvve`
- `D` = branch `claude/handoff-conflicts-audit-mce4o7`, file docs/questions/HANDOFF-conflicts-audit.md and docs/questions/conflicts-2026-12-09/README.md
- Chat text: the "what I heard" and "Question 1" message of the 10 Dec continue chat (pasted into slice 4's brief).

Read files with `git show <branch>:<path>`. A worktree is allowed only as read-only: `git worktree add --detach /tmp/claude-0/s/378329297871/scratchpad/nt origin/sandbox/obsidian-hybrid-night-test`.

## Why it stays inside the context limit
- The main chat reads **no** source file. It only starts helpers and reads their result tables.
- Each helper is a fresh window with **one slice** (under about 6,000 words of text to check) and reads only the evidence its rows need: grep, `git show` of one file, `git log`, `wc`, never a whole folder.
- Each helper writes its table to a file and returns only 5 lines (counts plus the worst finding). The merger reads the tables, not the sources.
- Big numbers are checked against the log line or a cheap re-run, never by re-running the full test suite (marked "not re-run" instead).

## The slices (4 per arm)
| Slice | Text to check, every sentence | Evidence to use |
|---|---|---|
| 1 | S: HANDOFF-night-test.md, HOW-TO-USE.md, .scratch/REAL-APP-RESULTS.md, .scratch/PERFORMANCE.md | git log/branches (do named commits and branches exist; are main, B and the Pocock branch really untouched since 9 Dec), the size budget file and build output if logged, file paths named |
| 2 | S: SKILL-TEST-LOG.md from "# Skill test log" to the end of "Round 1 totals" | the ticket files in .scratch/obsidian-hybrid/, the commits per ticket, test names, scripts/sandbox/attack-hooks.mjs (run it: it is cheap) |
| 3 | S: SKILL-TEST-LOG.md from "/mp-code-review on all of round 1" to the end, and .scratch/RETRO.md | review files in .scratch/obsidian-hybrid/, the commits of rounds 2 and 3, .claude/skills/verify and add-plugin, the privacy-leak fix and its test |
| 4 | S: .scratch/DECISION-PICKS.md; D: HANDOFF-conflicts-audit.md "Answered" and "Pending"; the chat text | `git diff B...S --stat` and the diffs of .claude/skills, .claude/agents, rules/, CLAUDE.md, settings and hooks (does every claimed fix exist; is every changed file named somewhere); D's README answers (do the picks contradict an answer already given) |

Slice 4 also does the **coverage check**: list every file changed in `B...S`, group it, and mark each group "named in the handoff" or "MISSING". It also checks the pending list of the handoff against D: anything already answered there, anything open there but absent here.

## Brief for every slice helper (copy exactly; fill the slice number)

> You are auditing slice N of the night-test audit (docs/audits/night-test/PROMPT.md, read only the sections "Sources" and "The slices" and your row).
> Rules: read only; never edit, commit, push or run anything that writes outside /tmp/claude-0/s/378329297871/scratchpad/. Never read docs/ARCHIVE.md or docs/archive/.
> Job: go through your text **sentence by sentence, in order**. For every sentence that states a fact, write one row. A sentence with two facts gets two rows. Opinions and plans get a row only if they claim something was done or tried.
> Row format (markdown table): `# | where (file:line) | claim, quoted word for word | evidence (command and the line it returned, or file:line) | verdict | note`.
> Verdicts: TRUE (evidence matches exactly), WRONG (evidence says otherwise; give the right value), PARTLY (some of it holds), NO EVIDENCE (nothing in the repo shows it; say where you looked), NOT RE-RUN (only a re-run could prove it and it is too costly; say which command would).
> Numbers: match the exact figure, and check that it measured what the sentence says it measured (which suite, which branch, which commit).
> At the end add "Missed": things your evidence shows happened in your slice that the text does not mention, and any contradiction with another file you saw.
> Count check: the number of rows plus the skipped sentences (opinions, headings) must equal the sentences in your slice; write the three numbers.
> Write the table to /tmp/claude-0/s/378329297871/scratchpad/audit/ARM-sliceN.md. Return only: rows, TRUE, WRONG, PARTLY, NO EVIDENCE, NOT RE-RUN counts, and the single worst finding.

**Arm A adds this line:** "Before you start, read and follow these skill files from branch S: .claude/skills/principle-prove-it-works/SKILL.md, .claude/skills/principle-explain-the-number/SKILL.md, .claude/skills/principle-guard-the-context-window/SKILL.md. Slice 3 also reads .claude/skills/verify/SKILL.md."
**Arm B adds this line:** "Do not read or load any skill, principle or agent file. Work the way you would by default."

Helpers run on Sonnet at medium effort (the owner's builder setting), one fresh window each, four at a time per arm.

## The merge (one Opus helper, fresh window)
Reads only the 8 table files. Writes docs/audits/night-test/AUDIT.md:
1. **Final table:** the union of both arms, one row per claim, worst verdict wins; when the arms disagree, the helper checks that one row again itself and says which arm was right.
2. **Missing list:** everything either arm marked missed or MISSING.
3. **Arm comparison:** for each arm, rows written, real problems found, problems only it found, false alarms, and tokens used. One line: which way found more, and the case against that result.
4. **What changes for the owner:** which pending decisions (handoff list 1 to 8) a finding changes, in plain words.

## Done means
- Every sentence of every slice is counted (rows + skipped = total, per slice).
- Every changed file in `B...S` sits in a named group.
- Every WRONG and NO EVIDENCE row is checked a second time by the merger.
- AUDIT.md is pushed to the working branch and can be read on the site.
