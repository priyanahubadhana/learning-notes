# Brief for one slice of the piece-by-piece check (10 Dec 2026, sixth chat)

Owner's ask: "check piece by piece", each piece in a fresh window so nothing is skimmed. You check ONE slice. Your prompt names the slice, its input and your OUT file.

## Hard limits

- Read-only. Write exactly one file: your OUT. Change no other file.
- No git command that changes anything (no checkout, commit, stash, fetch, add, reset). `git show <ref>:<path>`, `git log`, `git grep`, `git ls-tree` are fine.
- Other helpers work in this same folder at the same time. Touch nothing but OUT.
- Plan to stay under 100,000 tokens. Open a source at the cited lines (`sed -n 'A,Bp'`, `grep -n`), not whole folders. Do not read files your slice does not need. Never read docs/ARCHIVE.md or docs/archive/.
- Do not spawn helpers.

## Where the sources are

- Our rules, as in force: `CLAUDE.md`, `rules/`, `docs/METHOD-v2.md`, `docs/HOW-WE-BUILD.md`, `docs/STATE.md`, `docs/DECISIONS.md`, `.claude/`, `scripts/` in this working copy.
- The audit papers: `docs/questions/conflicts-2026-12-09/` (README.md = the decision sheet; "Owner's answers" starts at line 110) and `docs/questions/HANDOFF-conflicts-audit.md`.
- Matt's and pstack's installed skills, the two thermo agents, V3 and the combined workflow are NOT in the working copy. Read them from the local ref `refs/audit/claude/handoff-split-s05-s12-fquvve`:
  `git show refs/audit/claude/handoff-split-s05-s12-fquvve:.claude/skills/<name>/SKILL.md`
  V3 = `docs/tools/matt-pocock-skills/merge/v3-source/` there ("V3/04" = file 04-...). pstack local changes = `docs/tools/pstack/LOCAL-CHANGES.md` there.
- The owner's 9 Dec answers: `git show refs/audit/claude/pocock-handoff-questions-s578bn:docs/questions/clash-answers-2026-12-09.md`.
- pstack's ORIGINAL files (upstream). Some are already saved in `/tmp/claude-0/s/538009321948/scratchpad/pstack/` (file name = path with `/` turned into `_`). Any other: `curl -sS https://raw.githubusercontent.com/michael-denyer/pstack-claude/main/plugins/pstack/<path>` (api.github.com is refused). A pstack skill file in OUR copy may carry a "local line" we added: before you say "pstack says X", check the upstream file.
- GitHub's main lock: `gh api repos/priyanahubadhana/learning-notes/rulesets/29131157`.
- Anthropic web pages: you cannot read them here. A claim that rests only on an Anthropic page is NOT CHECKABLE (say which page it names).
- What the owner said in chat: not recorded anywhere you can read. A claim "owner said ..." is NOT CHECKABLE unless a file quotes it.

## What to write

At the top of OUT: the slice name, then two numbers: "claims listed: N" and "rows written: N". They must be equal.

First list every claim in your input, in order, numbered. A claim is one sentence or clause that states a fact that could be false: what a file says, a line number, a count, a name, a date, what a skill does, what was changed, what an answer is. Split a sentence that holds two facts. Skip nothing because it looks obvious.

Then one table row per claim:

| id | where (file:line) | the claim, 15 words or fewer | verdict | evidence (the exact words you read, with file:line) | note |

Verdicts, exactly one:

- OK: the source says this, word for word or in plain meaning.
- WRONG: the source says something else. Evidence = what it really says.
- LINE MOVED: right words, wrong line or wrong file. Evidence = the right place.
- NOT FOUND: you opened the cited place and searched, and the words are not there (say where you searched).
- LOCAL LINE: the quote is a line our project added to someone else's skill, shown as the author's view.
- STALE: true when written, no longer true now (say what changed).
- NOT CHECKABLE: no source you may open (owner's chat, a web page, an opinion or a pick). Do not judge picks.

Rules for verdicts: never write OK without a quote you read in this window. Never guess a line number. If one part of a claim is false, the row is WRONG. If you are not sure, say so in the note; do not round up to OK.

After the table, three short lists:

- PROBLEMS: every row that is not OK or NOT CHECKABLE, one line each, with the decision it touches (R1 to R3, D1 to D24, Tickets, Part 3) and how much it matters (changes an answer / changes what gets built / wording only).
- GAPS: things you saw in the sources you opened that clash with the input or that the input leaves out (both sides quoted, file:line). Do not go looking beyond the files you opened.
- NOT DONE: anything in your slice you could not finish, and why.

Last, recount: `grep -c '^| [A-Z0-9]' OUT` style check that rows written = claims listed; fix it if not.

Reply to the manager with five lines only: rows; the count of each verdict; the three worst problems in one line each; number of GAPS; the path of OUT.
