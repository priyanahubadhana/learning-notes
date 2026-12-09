# Handoff: audit the pstack addition (written 9 Dec 2026; check the state before acting)

**Where things stand:** the owner asked to add the useful pstack skills (Lauren Tan, Claude Code port by Michael Denyer) and combine them into the combined workflow. That is done on branch `claude/handoff-split-s05-s12-fquvve`, commit 1e9321e2, NOT on the skills branch `claude/install-pocock-skills-df43x8` and not on main. The owner wants to audit it in a new chat first; only after that is it copied to the skills branch.

**The task: an audit, read only.** Change nothing until the owner says yes.
1. Read `docs/tools/pstack/LOCAL-CHANGES.md`: what was kept (42 skills, 2 agents), what was left out and why, the local edits, the watch-outs.
2. Check the choices: is anything kept that breaks CLAUDE.md, or anything left out that the owner would want?
3. Check the local edits in `.claude/skills/` (thermos, 8 "In this project" lines) and `.claude/agents/thermo-*`. Compare with github.com/michael-denyer/pstack-claude at 83e5ca3d.
4. Read the new combined-workflow sections S37 to S45 and the additions in S06 (/ketchup) and S25 (/bro); fit notes are in `docs/tools/matt-pocock-skills/merge/notes/P1.md`.
5. Run `cd docs/tools/matt-pocock-skills/merge && python3 -I tools/check.py` (expect PASS, skills 82).

**Must not change:** V3, the frozen V3 copy, CLAUDE.md, METHOD-v2, main.

**Reply to the owner:** plain words, a short list of findings, each with a pick; then ask whether to copy the work onto the skills branch.
