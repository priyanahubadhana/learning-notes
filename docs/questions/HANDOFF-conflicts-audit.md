# Handoff: conflicts audit of the skills merge (updated 10 Dec 2026, fourth chat; check git log on the branch before acting)

**To start the new chat, the owner types:** "Read docs/questions/HANDOFF-conflicts-audit.md on branch claude/pensive-galileo-0d73fh and continue."

## Purpose (why this work exists)
The project now holds four sources of rules and skills: the owner's method (CLAUDE.md, the 26 Nov answers, METHOD-v2, V3), Matt Pocock's skills, the pstack skills (Lauren Tan, ported by Michael Denyer) and Spec Kit. They disagree in 229 places (33 high). The owner decides each real clash, one question at a time, so the build can go on with one set of rules nobody has to guess about.

## Vision (where it ends)
One best rule book and one best skill set, merged from all four. Inside a few hard walls (the seven never-ever rules of R2) Claude uses its judgment; Anthropic's guidance comes first. Every answer carries its case against. The rule book itself is written last and lands at a phase end with the owner's OK (a rule change).

## Location (where everything is)
- **Working branch:** `claude/pensive-galileo-0d73fh` (built on `claude/handoff-conflicts-audit-mce4o7`, which holds the first three chats). Main is PR-only (GitHub ruleset "Lock main", id 29131157); open a PR only when the owner asks: `gh api repos/priyanahubadhana/learning-notes/pulls -f title=… -f head=<branch> -f base=main`.
- **Decision sheet:** `docs/questions/conflicts-2026-12-09/README.md`. Section "Owner's answers" holds every answer with its case against; "After the research" holds the best answer per decision; research and merge check sit beside it (research-a, research-b, merge-check and 7 detail files).
- **Matt's and pstack's installed skills:** branch `claude/handoff-split-s05-s12-fquvve` (`git fetch --depth=1 origin <branch>`, then `git show FETCH_HEAD:.claude/skills/<name>/SKILL.md`). Matt's own map: the `ask-matt` skill. What we took from pstack and changed: `docs/tools/pstack/LOCAL-CHANGES.md` there.
- **pstack's full upstream** (for skills we left out, e.g. swarm, arena, poteto-mode): public repo michael-denyer/pstack-claude; `add_repo` read access, then `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/michael-denyer/pstack-claude /home/user/michael-denyer/pstack-claude`; skills under `plugins/pstack/skills/`. Note: upstream head is newer than our installed commit 83e5ca3.
- Owner overrides: `docs/DECISIONS.md`. Log of changes: `docs/CHANGELOG.md`.

## How the owner wants to be asked
- One question at a time. Status, Time left, Needs you first.
- A plain everyday picture (the café works well), then my pick marked "(my pick)", why, and the one worry. Options A / B / C.
- The owner often asks "what do Matt, pstack and Anthropic say?", or "explain it completely". Read the files before answering; quote Anthropic only from a page read in that chat.
- pstack skill files carry our own "local lines"; never present them as pstack's view (D10 lesson).
- The owner often talks by voice and steps away; keep messages short. A bare "yes" after a question with my pick means the pick; say so in the reply so they can correct it.

## Results so far (all in the README)
- R1 one merged book. R2 all seven never-ever rules (rule 1 later loosened by D10). R3 C.
- Rule 5 lock: "Lock main" has deletion, non_fast_forward and pull_request (0 approvals, no bypass), set by the owner's clicks and checked. The session proxy refuses ruleset writes (403).
- D5 (follows D6), D6 C, D7 C plus the three-level Plan line (pstack top for big work, Matt's list middle, our checks below; big/small test in the README), D8 C, D9 C, D10 the pstack version (owner override, logged in docs/DECISIONS.md).
- **D11 (fourth chat): A + C.** /implement-spec off; borrow "next task = first whose earlier tasks are finished". Taken from the owner's "yes"; confirm in one line at the start. The README line also holds a full summary of Matt's 9 steps and of how pstack orchestrates (poteto-mode Subagents, swarm, arena), so do not re-read them.
- Already answered on 9 Dec (do not ask again): D1, D2, D3, D4, D13, D14, D17, D22, D24 in part.

## Pending: 21 items, about 10 real decisions
1. **Next: D12 /prototype**, then one at a time: D15 artifacts, D16 design system, D18 30K-token gate, D19 what needs the owner, D20 /to-spec and /triage, D21 /chief-of-staff, D23 thermo agents, Part 3 (the name `verify`; add /explain). That is 9 decisions. Picks and the case against each are in the README (Part 2 and "After the research").
2. Small yeses (2): the hook so builders can't edit Opus's tests (D4); the three extra push-guard blocks (D22).
3. Raise once, never re-argue (2): D14 lessons wiki vs one home; D17 CI on a public repo vs "once at the end".
4. Ask the owner to type `/model` and say whether Fable shows "Requires usage credits" (1).
5. Merge gaps, each a yes/no (6): bring the clash answers and pstack onto the skills branch; apply step 2b (`docs/rules-2b`); create `test-writer.md` and `part-manager.md`; run Matt's setup (it creates GitHub labels); add a Spec Kit section; check fix/flaky-g1, slice/g1-c25 and g1-c25b against main.
6. Last: write the one rule book (a rule change: phase end, owner's OK). It must carry the "later, on the owner's yes" items collected in the README: the rule 1 shell-delete hole, widened deny rules and cloud connector names (rules 3, 4), the approved-pictures folder and guard (6), the lock on guard files (7), skillOverrides and the work-skills menu (R3), the three-level Plan line and the big/small test (D7), the seam list and pointers (D9), the removed-tests list (D10), the D11 ordering rule. Then rewrite this handoff in place.

## Must not change without the owner's yes
CLAUDE.md, rules/, METHOD-v2, V3 and its frozen copy, `.claude/settings.json`, main (PR-only anyway). Settings ideas in the research are proposals only.
