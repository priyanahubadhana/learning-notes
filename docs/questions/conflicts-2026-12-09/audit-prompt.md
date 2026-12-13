# Prompt: word-by-word audit of the conflicts audit (draft, 10 Dec 2026)

Owner's ask (10 Dec): "do one audit word to word, check nothing is missed, fact check each; without hitting the context limit; once with our skills and once as Claude does by default; make a prompt so nothing is missed."

## How it avoids the context limit

- The work is cut into 9 slices (table below). Each slice goes to one fresh helper with its own window (planned under 100K tokens). No helper reads another slice.
- Each helper writes its result to a file and returns only a 5-line summary. The final merger reads only the result files, never the sources.
- "Nothing missed" is checked by a script, not by trust: every finding id in the slice and every source file in the sweep must appear in the result file with a verdict. The script counts them, and if one is missing the slice is run again.

## The two runs

- **Run S (with our skills):** each helper first reads and applies `principle-prove-it-works`, `principle-explain-the-number`, `principle-guard-the-context-window` and `grill-with-docs` from branch `claude/handoff-split-s05-s12-fquvve` (`git show FETCH_HEAD:.claude/skills/<name>/SKILL.md`). It treats their lines as working rules.
- **Run D (Claude default):** the same prompt with the line above removed. No skill files are read.
- The two runs write to `docs/questions/conflicts-2026-12-09/audit/run-S/` and `.../audit/run-D/`. A last step compares them: what each found that the other missed, and where they disagree.

## Slices

| Slice | Reads                                          | Checks                                                                                  |
| ----- | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1     | 1-pstack-a.md                                  | every finding                                                                           |
| 2     | 2-pstack-principles-a.md                       | every finding                                                                           |
| 3     | 3-pstack-b.md                                  | every finding                                                                           |
| 4     | 4-matt-a.md                                    | every finding                                                                           |
| 5     | 5-matt-b-speckit.md                            | every finding                                                                           |
| 6     | 6-skill-vs-skill.md                            | every finding                                                                           |
| 7     | 7-our-own-rules.md                             | every finding                                                                           |
| 8     | README.md, research-a, research-b, merge-check | every factual claim and every owner answer                                              |
| 9     | the sweep                                      | every skill folder and every rule file has at least one finding, or "no clash, checked" |

## The prompt each helper gets (fill in SLICE, FILES, OUT)

```
You audit one slice of the conflicts audit in the learning-notes repo. Read-only: change no file except OUT.

Slice: SLICE. Your input files: FILES (in docs/questions/conflicts-2026-12-09/).
Sources you may open to check a claim: CLAUDE.md, rules/, docs/METHOD-v2.md, the V3 files, .claude/,
and skills on branch claude/handoff-split-s05-s12-fquvve (git fetch --depth=1 origin <branch>;
git show FETCH_HEAD:<path>). pstack upstream: /home/user/michael-denyer/pstack-claude.
Read no other file. Open each source at the cited line only, not whole folders.

For EVERY finding (or, in slice 8, every sentence that states a fact or an owner answer), write one row:
| id | claim in 15 words or fewer | cited source (file:line) | verdict | evidence | note |
Verdicts, exactly one:
- OK: the source says this, word for word or in plain meaning. Evidence = the exact quote and file:line.
- WRONG: the source says something else. Evidence = what it really says, quoted, file:line.
- LINE MOVED: the words exist but at another line. Evidence = the right file:line.
- NOT FOUND: you opened the cited place and the words are not there, nor anywhere you searched (say where).
- LOCAL LINE: the quote is from a line our project added to a skill, not the skill's author
  (check docs/tools/pstack/LOCAL-CHANGES.md on the skills branch and pstack upstream).
- NOT CHECKABLE: the claim has no source (an opinion or a pick). Say so; do not judge the pick.
Also check, for each finding: are the options real and different, is there a pick, is there a case against.
Never write OK without a quote you read in this window. Never guess a line number.

After the table, list MISSED: clashes you saw in the sources you opened that no finding covers
(source file:line, both sides quoted). Do not go looking beyond the files you opened.

Write all of it to OUT. Then check: the number of rows equals the number of finding ids in your
input files (count them with grep and write both numbers at the top). If they differ, fix it.
Return only: rows, counts of each verdict, number of MISSED, and the path of OUT.
```

## Slice 9 (the sweep) gets instead

```
List every folder under .claude/skills/ on the skills branch, every Spec Kit skill, and every file in rules/,
plus CLAUDE.md, METHOD-v2 and V3. For each, grep the seven detail files for its name.
Write one row per source: | source | finding ids that name it | verdict: COVERED / NOT COVERED |.
For each NOT COVERED source, open it and list any line that clashes with CLAUDE.md or rules/
(both sides quoted, file:line), or write "no clash, checked".
```

## Merge step (one helper, reads only the result files)

- Totals per verdict, per run.
- Every WRONG, LINE MOVED, NOT FOUND, LOCAL LINE and MISSED row, in one list, and for each one the decisions it touches (R1-R3, D1-D24, Part 3).
- Run S against run D: rows where the verdicts differ, and MISSED items only one run found.
- Out: `docs/questions/conflicts-2026-12-09/audit/REPORT.md`. Nothing in the decision sheet is changed; corrections go to the owner first.
