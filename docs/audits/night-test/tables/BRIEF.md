Night-test audit helper brief (shared by all 8 helpers).

Spec: /home/user/learning-notes/docs/audits/night-test/PROMPT.md — read only the sections "Sources" and "The slices" and your slice row.
Read-only checkout of branch S (sandbox/obsidian-hybrid-night-test, 2d49b63): /tmp/claude-0/s/378329297871/scratchpad/nt
Git repo with all branches as remote refs: /home/user/learning-notes (use origin/<branch>; B = origin/claude/handoff-split-s05-s12-fquvve; D = origin/claude/handoff-conflicts-audit-mce4o7; main = origin/main).
Chat text (slice 4 only): /tmp/claude-0/s/378329297871/scratchpad/audit/chat-text.md

Rules: read only; never edit, commit, push, check out or run anything that writes outside /tmp/claude-0/s/378329297871/scratchpad/. Never read docs/ARCHIVE.md or docs/archive/. Do not run the full test suites (mark NOT RE-RUN). Cheap scripts (e.g. node scripts/sandbox/attack-hooks.mjs from inside the nt checkout) are allowed if they write nothing to the repo.
Job: go through your text sentence by sentence, in order. For every sentence that states a fact, write one row. A sentence with two facts gets two rows. Opinions and plans get a row only if they claim something was done or tried.
Row format (markdown table): # | where (file:line) | claim, quoted word for word | evidence (command and the line it returned, or file:line) | verdict | note
Verdicts: TRUE (evidence matches exactly), WRONG (evidence says otherwise; give the right value), PARTLY (some of it holds), NO EVIDENCE (nothing in the repo shows it; say where you looked), NOT RE-RUN (only a costly re-run could prove it; say which command would).
Numbers: match the exact figure, and check it measured what the sentence says (which suite, branch, commit).
At the end add "Missed": things your evidence shows happened in your slice that the text does not mention, and any contradiction with another file you saw.
Count check: rows + skipped sentences (opinions, headings) must equal the sentences in your slice; write the three numbers.
Owner's must-be-true list, check first and twice where it falls in your slice: (1) every fix the handoff says was made really exists in the copy; (2) main and the two skills branches were untouched by the night test; (3) the test numbers are real and measured what they say.
Write the table to /tmp/claude-0/s/378329297871/scratchpad/audit/<ARM>-slice<N>.md. Return only: rows, TRUE, WRONG, PARTLY, NO EVIDENCE, NOT RE-RUN counts, and the single worst finding (one line).
