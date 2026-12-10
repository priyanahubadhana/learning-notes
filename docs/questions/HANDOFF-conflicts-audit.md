# Handoff: conflicts audit of the skills merge (updated 10 Dec 2026, fifth chat, 11:55 UTC; check git log on this branch before acting)

**To start the new chat, the owner types:** "Read docs/questions/HANDOFF-conflicts-audit.md on branch claude/handoff-conflicts-audit-mce4o7 and continue."

## Goal
One best rule book and one best skill set, merged from the owner's method (CLAUDE.md, the 26 Nov answers, V3), Matt Pocock's skills, the pstack skills and Spec Kit. Inside a few hard walls Claude uses its judgment; Anthropic's guidance comes first. Decision sheet: `docs/questions/conflicts-2026-12-09/README.md` (section "Owner's answers" holds every answer with its case against).

## How the owner wants to be asked
- One question at a time. Status, Time left, Needs you first.
- A plain everyday picture (the café works well), then my pick marked "(my pick)", why, and the one worry. Options A / B / C.
- The owner usually asks "what do Matt, pstack and Anthropic say?" Check before answering: Matt's and pstack's skills are on branch `claude/handoff-split-s05-s12-fquvve` (`git fetch --depth=1 origin <branch>`, then `git show FETCH_HEAD:.claude/skills/<name>/SKILL.md`). Matt's own map of his flow is the `ask-matt` skill there. Quote Anthropic only from a page read in that chat.
- pstack skill files carry our own "local lines"; never present them as pstack's view (D10 lesson).
- The owner often talks by voice and steps away; keep messages short.

## Answered (all in the README)
- R1 one merged book. R2 all seven never-ever rules (rule 1 later loosened by D10). R3 C.
- Rule 5 lock: GitHub ruleset "Lock main" (id 29131157) now has deletion, non_fast_forward and pull_request (0 approvals, no bypass), set by the owner's clicks and checked. The session proxy refuses ruleset writes (403). Changes now reach main only by a pull request: `gh api repos/priyanahubadhana/learning-notes/pulls -f title=… -f head=<branch> -f base=main`.
- D5 (follows D6), D6 C, D7 C plus the owner's three-level Plan line (pstack top for big work, Matt's list middle, our checks below; big/small test in the README), D8 C, D9 C, D10 the pstack version (owner override, logged in docs/DECISIONS.md). D11 B widened (one merged build skill; builder limit starts at three and moves by measurement; see the README). D20 /to-spec half: A2 (read-back at the end of the questions replaces the separate confirm sheet; /triage half: B, Matt's way as it is (owner override, logged in docs/DECISIONS.md)) plus pstack's six root-cause steps. Tickets: tickets only, Matt's /to-tickets with pstack's extras, replacing part cards (see the README).
- Already answered on 9 Dec (do not ask again): D1, D2, D3, D4, D13, D14, D17, D22, D24 in part.

## Pending: 21 items, about 9 real decisions
1. **Order settled (fifth chat): owner chose C, the 8 open decisions (item 2) come first; D12 answered (Matt's way, override logged); D15 answered (A); D16 answered (C, scope line added to rules/architecture.md and quality-standard.md); D18 answered (approved parts run, unplanned large jobs ask, no 80% check, the owner watches usage); D19 answered (five always-ask items; no never-ask list; iPad tests and product decisions settled in planning); D21 answered (pstack version, owner override logged); asking D23 now.** Then the **D11 follow-up** (ask the yes on size again): an in-depth design of the merged build skill, shown to the owner before any edit. pstack's source for it: github.com/michael-denyer/pstack-claude (poteto-mode playbooks/feature.md, multi-phase-plan.md, swarm). D20 and the tickets question are now answered, so it can start on the owner's yes (about 70,000 to 90,000 tokens).
2. Then the open decisions, one at a time: D12 /prototype, D15 artifacts, D16 design system, D18 30K-token gate, D19 what needs the owner, D21 /chief-of-staff, D23 thermo agents, Part 3 (the name `verify`; add /explain). That is 8 decisions (D12, D15, D16, D18, D19, D21 done in the fifth chat).
3. Small yeses (2): the hook so builders can't edit Opus's tests (D4); the three extra push-guard blocks (D22).
4. Raise once, never re-argue (2): D14 lessons wiki vs one home; D17 CI on a public repo vs "once at the end".
5. Ask the owner to type `/model` and say whether Fable shows "Requires usage credits" (1).
6. Merge gaps, each a yes/no (6): bring the clash answers and pstack onto the skills branch; apply step 2b (`docs/rules-2b`); create `test-writer.md` and `part-manager.md`; run Matt's setup (it creates GitHub labels); add a Spec Kit section; check fix/flaky-g1, slice/g1-c25 and g1-c25b against main.
7. Last: write the one rule book (a rule change: phase end, owner's OK). It must carry the "later, on the owner's yes" items collected in the README: the rule 1 shell-delete hole, widened deny rules and cloud connector names (rules 3, 4), the approved-pictures folder and guard (6), the lock on guard files (7), skillOverrides and the work-skills menu (R3), the three-level Plan line and the big/small test (D7), the seam list and pointers (D9), the removed-tests list (D10), the merged build skill and the builder limit that moves by measurement (D11; changes "two lanes at most"), the read-back at the end of the questions in place of the confirm sheet (D20), bugs without the scenario-first step and with pstack's six root-cause steps (D20 and its addition; changes METHOD-v2 line 34 and M-N3; a costly test goes through the token gate, never a silent skip), tickets in place of part cards and tasks (changes CLAUDE.md sizes, rules/planning.md, METHOD-v2, docs/FEATURES.md mapping; where tickets are saved is still to settle). Then rewrite this handoff in place.

## Must not change without the owner's yes
CLAUDE.md, rules/, METHOD-v2, V3 and its frozen copy, `.claude/settings.json`, main (now PR-only anyway). Settings ideas in the research are proposals only.
