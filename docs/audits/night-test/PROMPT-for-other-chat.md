# Paste this into a new chat (Claude Code, repo priyanahubadhana/learning-notes)

```
Run the night-test audit of 10 Dec 2026.

Read first, and only this: docs/audits/night-test/PROMPT.md on branch claude/lucid-lamport-ihxoy5 (git fetch origin claude/lucid-lamport-ihxoy5, then git show FETCH_HEAD:docs/audits/night-test/PROMPT.md). It is the full spec: sources, 4 slices, the helper brief, arm A (our skills) and arm B (no skills), the merge, and "done means".

Do it exactly as written:
- 8 Sonnet helpers (4 slices x 2 arms), one fresh window each, the brief copied word for word; arm A and arm B differ by that one line only. Then 1 Opus merger in a fresh window.
- This main chat reads no source file itself; it only starts helpers and reads their 5-line results and the table files.
- Read only. Never change main, sandbox/obsidian-hybrid-night-test, claude/handoff-split-s05-s12-fquvve, claude/install-pocock-skills-df43x8 or claude/handoff-conflicts-audit-mce4o7. Push only AUDIT.md (and the 8 table files under docs/audits/night-test/tables/) to your own working branch.
- Check these first and twice (owner's must-be-true list): (1) every fix the handoff says was made really exists in the copy; (2) main and the two skills branches were untouched by the night test; (3) the test numbers (4,765 / 4,850 unit, 240/241 and 241/241 key flows, 48/48 new, guards 16/36 -> 43/43, size 318,488 / 320,000 B) are real and measured what they say.
- "Missed" means both: work done but not reported, and anything the handoff's Purpose says was asked for but not delivered.
- If a usage limit or cut-off hits: each table is a file, so resume from the missing slices only.

Owner rules: start each message with Status / Time left / Needs you; plain words; one question at a time with your pick first and its one worry. Do not stop to ask during the run: take the safest option and note it in AUDIT.md.

At the end give me, in plain words: the Missing list, what changes for my 8 pending decisions, and the arm A vs arm B line with its case against. Then say "done" only with the link to AUDIT.md on the site or branch.
```
