# Audit, run S, slice 9: the sweep

- Expected sources: **104** = 91 skill folders under `.claude/skills/` on branch `claude/handoff-split-s05-s12-fquvve` (`git ls-tree --name-only FETCH_HEAD .claude/skills/ | wc -l` = 91; the 9 Spec Kit skills are among them and are the same 9 names as the working copy's `.claude/skills/`) + 10 files in `rules/` (`ls rules/`) + CLAUDE.md + docs/METHOD-v2.md + V3 (one row for the 16 files under `docs/tools/matt-pocock-skills/merge/v3-source/` on the branch).
- Rows written: **104**. Numbers match.
- Verdicts: COVERED 100, NOT COVERED 4 (grill-me, principle-make-operations-idempotent, principle-sequence-verifiable-units, writing-fragments). Of the 4: 3 "no clash, checked"; 1 (writing-fragments) has a clash with CLAUDE.md that no finding covers (MISSED 1, below).
- How the ids were counted (script, not by eye): each `### ` heading in the seven detail files is one finding. Ids: F1-NN to F5-NN in heading order (same as slices 1-5); F6 uses section letter + number (F6-A1 = slice 6's A1); F7 uses the file's own F7-NN ids. A source counts as named by a finding when its name appears in that finding's lines. Lines before the first `### ` (intros, the F6 family table) and the closing `Checked:` lines do **not** count: they list what was read, not a finding. Short skill names that are also common words (how, pr, why, bro, correct, research, teach, implement, handoff, retro, prototype, triage, wizard, architect, sharpen, reframe, tdd, perfect-docs, loop-me, thermos) count only as `/name`, `skills/name` or `` `name` ``; every name has `(?<![\w-])...(?![\w-])` so `implement` does not match `implement-spec` or `speckit-implement`. Spot check of ambiguous matches (pr, research, teach, wizard, sharpen, reframe, architect): all real skill references.
- Run S working rules: principle-prove-it-works (coverage is from a rerunnable script, script in the scratchpad, not committed; every NOT COVERED skill file was opened and quoted with file:line); principle-explain-the-number (the 104 and the 4 are counted by `ls-tree`/`ls`/grep, and the first run's count was not trusted: it counted `Checked:` lines and intros as coverage, which hid the 4 gaps; rerun with them excluded); principle-guard-the-context-window (only the 4 uncovered skill files were opened, each 7 to 79 lines; CLAUDE.md and rules/ opened by grep only). grill-with-docs only forwards to grilling and domain-modeling; no extra rule for an audit.
- Sources: CLAUDE.md, rules/ and docs/METHOD-v2.md are identical on the branch and the working copy (`git diff --quiet HEAD FETCH_HEAD -- CLAUDE.md rules/ docs/METHOD-v2.md`, exit 0).
- Limit: COVERED means "a finding names it", not "every clash in it is found". Only the 4 NOT COVERED sources were opened for clashes.

| source | finding ids that name it (count: ids) | verdict | note |
|---|---|---|---|
| .claude/skills/architect/ | 4: F1-14, F1-15, F1-16, F6-E1 | COVERED |  |
| .claude/skills/ask-matt/ | 6: F4-22, F4-30, F4-32, F4-33, F4-34, F7-30 | COVERED |  |
| .claude/skills/benchmark-checklist/ | 3: F1-12, F1-13, F2-19 | COVERED |  |
| .claude/skills/blast-radius/ | 7: F1-09, F1-10, F1-11, F1-33, F4-41, F6-F1, F7-27 | COVERED |  |
| .claude/skills/bro/ | 5: F1-07, F1-32, F1-33, F6-A4, F7-30 | COVERED |  |
| .claude/skills/chief-of-staff/ | 8: F4-28, F4-34, F4-35, F4-36, F4-38, F6-G2, F7-07, F7-20 | COVERED |  |
| .claude/skills/claude-handoff/ | 3: F4-29, F4-31, F6-G1 | COVERED |  |
| .claude/skills/codebase-design/ | 10: F1-16, F2-02, F2-13, F4-01, F4-02, F4-18, F4-21, F4-28, F6-D3, F6-E1 | COVERED |  |
| .claude/skills/correct/ | 9: F1-17, F1-18, F1-19, F1-20, F1-33, F2-09, F6-G3, F6-G4, F7-30 | COVERED |  |
| .claude/skills/create-verification-skill/ | 6: F1-04, F1-21, F1-22, F1-23, F1-24, F6-J1 | COVERED |  |
| .claude/skills/deslop/ | 8: F1-01, F1-02, F1-03, F1-04, F1-05, F1-33, F1-35, F6-D1 | COVERED |  |
| .claude/skills/diagnosing-bugs/ | 11: F1-36, F2-15, F4-13, F4-14, F4-23, F6-A2, F6-C2, F6-E2, F7-05, F7-18, F7-27 | COVERED |  |
| .claude/skills/domain-modeling/ | 7: F2-18, F4-22, F4-23, F4-24, F6-E2, F6-E3, F7-20 | COVERED |  |
| .claude/skills/git-guardrails-claude-code/ | 1: F4-39 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/grill-me/ | 0: (none) | NOT COVERED | NOT COVERED by a finding; listed only in 6-skill-vs-skill.md:9 (family table) and the Checked: line 6-skill-vs-skill.md:437 (and 4-matt-a.md:435). Opened FETCH_HEAD:.claude/skills/grill-me/SKILL.md:7 "Call the Skill tool with \"grilling\"." It has no rule of its own; its question-count clash is grilling's (grilling/SKILL.md:8 "Ask the whole frontier in one round" vs CLAUDE.md:45 "2 to 5 questions at once"), already covered by F6-A1 / D1. No clash of its own, checked. |
| .claude/skills/grill-with-docs/ | 2: F7-05, F7-28 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/grilling/ | 14: F4-22, F4-24, F4-25, F4-26, F4-27, F4-28, F4-33, F4-34, F4-37, F4-38, F5-11, F6-A1, F6-A2, F7-09 | COVERED |  |
| .claude/skills/handoff/ | 6: F4-29, F4-30, F6-G1, F7-07, F7-12, F7-19 | COVERED |  |
| .claude/skills/how/ | 9: F1-06, F1-07, F1-08, F1-33, F3-22, F6-D4, F6-I1, F7-02, F7-27 | COVERED |  |
| .claude/skills/implement-spec/ | 12: F4-03, F4-05, F4-07, F4-08, F4-09, F4-10, F4-34, F6-B7, F6-C6, F7-01, F7-06, F7-30 | COVERED |  |
| .claude/skills/implement/ | 10: F3-07, F4-03, F4-09, F4-11, F4-12, F5-20, F7-06, F7-11, F7-15, F7-30 | COVERED |  |
| .claude/skills/improve-codebase-architecture/ | 8: F1-16, F3-08, F4-01, F4-20, F4-21, F4-22, F4-23, F4-38 | COVERED |  |
| .claude/skills/in-your-own-words/ | 3: F1-30, F1-31, F6-A3 | COVERED |  |
| .claude/skills/ketchup/ | 10: F1-27, F1-28, F1-29, F1-33, F4-38, F5-39, F6-F2, F7-12, F7-21, F7-30 | COVERED |  |
| .claude/skills/loop-me/ | 2: F4-25, F4-37 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/maintain-verification-skill/ | 4: F1-21, F1-23, F1-25, F1-26 | COVERED |  |
| .claude/skills/migrate-to-shoehorn/ | 1: F4-40 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/mp-code-review/ | 12: F3-07, F3-08, F4-03, F4-04, F4-05, F4-06, F5-20, F6-B7, F6-D1, F6-D3, F7-03, F7-23 | COVERED |  |
| .claude/skills/perfect-docs/ | 1: F4-19 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/pr/ | 2: F4-41, F7-16 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-attack-the-premise/ | 1: F1-36 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-boundary-discipline/ | 3: F1-02, F1-35, F3-21 | COVERED |  |
| .claude/skills/principle-build-the-lever/ | 1: F1-34 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-encode-lessons-in-structure/ | 5: F1-20, F2-09, F2-10, F2-21, F6-G4 | COVERED |  |
| .claude/skills/principle-exhaust-the-design-space/ | 5: F2-01, F2-02, F2-10, F4-18, F6-E1 | COVERED |  |
| .claude/skills/principle-experience-first/ | 1: F2-03 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-explain-the-number/ | 3: F1-12, F1-13, F2-19 | COVERED |  |
| .claude/skills/principle-fix-root-causes/ | 2: F2-14, F2-15 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-foundational-thinking/ | 2: F2-16, F2-18 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-guard-the-context-window/ | 4: F2-10, F2-11, F2-12, F7-07 | COVERED |  |
| .claude/skills/principle-laziness-protocol/ | 4: F2-04, F2-05, F2-10, F6-D2 | COVERED |  |
| .claude/skills/principle-make-operations-idempotent/ | 0: (none) | NOT COVERED | NOT COVERED by a finding; named only in the Checked: line 2-pstack-principles-a.md:215. Opened SKILL.md:1-15 (whole file). :9 "converge to the correct state however many times it runs"; :13 "Write to a temporary path and rename it into place." grep of rules/*.md for idempot|retry|temporary|atomic|crash: no hits, so nothing to clash with. No clash, checked. |
| .claude/skills/principle-minimize-reader-load/ | 2: F2-13, F6-D3 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-model-the-domain/ | 2: F2-18, F6-E3 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-never-block-on-the-human/ | 5: F2-06, F2-07, F2-08, F6-A2, F7-10 | COVERED |  |
| .claude/skills/principle-prove-it-works/ | 3: F2-20, F2-21, F6-C1 | COVERED |  |
| .claude/skills/principle-redesign-from-first-principles/ | 3: F2-05, F2-17, F6-D2 | COVERED |  |
| .claude/skills/principle-separate-before-serializing-shared-state/ | 1: F3-17 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-sequence-verifiable-units/ | 0: (none) | NOT COVERED | NOT COVERED by a finding; only in 6-skill-vs-skill.md:13 (family table; written "principle-sequence-verifiable-units" in full there) and the Checked: line 3-pstack-b.md:226. Opened SKILL.md:1-13 (whole file). :9 "do not advance until the current one is green" agrees with CLAUDE.md:42 "a red test stops that task"; :13 "the failing test first, then the fix" agrees with CLAUDE.md:13 "build, tests first"; :13 "Each commit lands on its own" agrees with CLAUDE.md:50 "small commits pushed after each step". Soft point only: :3 "how you stack commits and PRs" assumes PRs, already covered by F4-41 (PRs not our merge path). No clash, checked. |
| .claude/skills/principle-subtract-before-you-add/ | 5: F2-16, F3-13, F3-14, F3-15, F6-D3 | COVERED |  |
| .claude/skills/principle-test-behavior-not-implementation/ | 2: F3-16, F4-01 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/principle-type-system-discipline/ | 4: F1-35, F2-18, F3-13, F3-21 | COVERED |  |
| .claude/skills/prototype/ | 9: F2-02, F4-15, F4-16, F4-17, F4-18, F6-E1, F7-21, F7-24, F7-25 | COVERED |  |
| .claude/skills/reframe/ | 2: F3-19, F3-20 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/research/ | 4: F1-08, F5-31, F5-32, F7-02 | COVERED |  |
| .claude/skills/retro/ | 6: F1-19, F1-20, F5-33, F6-F4, F6-G4, F6-I3 | COVERED |  |
| .claude/skills/scaffold-exercises/ | 1: F5-27 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/setup-matt-pocock-skills/ | 5: F4-05, F5-19, F5-25, F5-26, F6-B7 | COVERED |  |
| .claude/skills/setup-pre-commit/ | 1: F5-23 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/setup-ts-deep-modules/ | 3: F1-16, F5-21, F5-24 | COVERED |  |
| .claude/skills/sharpen/ | 1: F3-20 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/software-factory/ | 1: F5-29 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/speckit-analyze/ | 6: F4-04, F5-12, F5-13, F5-19, F5-39, F6-B1 | COVERED |  |
| .claude/skills/speckit-checklist/ | 1: F5-16 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/speckit-clarify/ | 9: F4-25, F5-11, F5-18, F5-39, F6-A1, F6-B1, F6-B2, F7-09, F7-30 | COVERED |  |
| .claude/skills/speckit-constitution/ | 1: F5-14 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/speckit-converge/ | 2: F5-19, F5-41 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/speckit-implement/ | 2: F5-12, F5-19 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/speckit-plan/ | 6: F1-16, F5-13, F5-15, F5-18, F6-B1, F6-B4 | COVERED |  |
| .claude/skills/speckit-specify/ | 13: F5-01, F5-08, F5-09, F5-10, F5-11, F5-16, F5-17, F5-18, F5-39, F6-A1, F6-B1, F6-B4, F6-B5 | COVERED |  |
| .claude/skills/speckit-tasks/ | 7: F5-03, F5-04, F5-06, F5-07, F5-12, F6-B3, F6-B6 | COVERED |  |
| .claude/skills/tdd/ | 7: F5-05, F5-21, F5-22, F5-26, F6-C1, F7-06, F7-11 | COVERED |  |
| .claude/skills/teach/ | 3: F3-20, F5-34, F6-I1 | COVERED |  |
| .claude/skills/technical-writing/ | 10: F3-09, F3-10, F3-11, F3-12, F3-20, F4-19, F4-41, F6-F1, F6-F2, F7-14 | COVERED |  |
| .claude/skills/thermo-nuclear-code-quality-review/ | 8: F1-05, F3-03, F3-04, F3-05, F3-07, F3-08, F3-21, F6-D2 | COVERED |  |
| .claude/skills/thermo-nuclear-review/ | 5: F3-06, F3-07, F3-08, F6-D1, F7-30 | COVERED |  |
| .claude/skills/thermos/ | 8: F3-01, F3-02, F3-07, F4-04, F6-D1, F7-03, F7-04, F7-30 | COVERED |  |
| .claude/skills/to-questionnaire/ | 3: F5-35, F7-21, F7-26 | COVERED |  |
| .claude/skills/to-spec/ | 14: F3-20, F4-34, F5-01, F5-02, F5-05, F5-17, F5-26, F5-40, F6-A2, F6-B5, F6-B7, F7-05, F7-25, F7-26 | COVERED |  |
| .claude/skills/to-tickets/ | 12: F4-34, F5-03, F5-04, F5-05, F5-07, F5-17, F5-26, F5-40, F6-A2, F6-B6, F6-B7, F7-17 | COVERED |  |
| .claude/skills/triage/ | 8: F3-07, F3-20, F5-04, F5-19, F5-26, F5-30, F7-16, F7-18 | COVERED |  |
| .claude/skills/typescript-best-practices/ | 4: F1-35, F3-13, F3-21, F3-22 | COVERED |  |
| .claude/skills/unslop/ | 4: F3-09, F3-12, F6-F1, F6-F3 | COVERED |  |
| .claude/skills/wait-what/ | 6: F1-32, F3-10, F5-26, F5-38, F6-A4, F6-E2 | COVERED |  |
| .claude/skills/wayfinder/ | 5: F4-27, F5-26, F5-31, F6-B6, F6-B7 | COVERED |  |
| .claude/skills/why/ | 6: F3-18, F3-20, F3-22, F6-I1, F7-02, F7-27 | COVERED |  |
| .claude/skills/wizard/ | 1: F5-28 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/writing-beats/ | 1: F5-37 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| .claude/skills/writing-for-agents/ | 5: F3-12, F5-17, F5-36, F6-F4, F7-14 | COVERED |  |
| .claude/skills/writing-fragments/ | 0: (none) | NOT COVERED | NOT COVERED by a finding; named only in the Checked: line 5-matt-b-speckit.md:429. Opened SKILL.md:1-79 (whole file). CLASH 1: :75 "Before every write: re-read the file from disk." vs CLAUDE.md:49 "Tokens: short replies; ... no re-reading." (small: it re-reads its own output file, which the owner may edit; same shape as the typescript-best-practices cost point in F3-22). CLASH 2 (inherited, covered): :9 "Run a grilling session ... interviewing the user relentlessly" vs CLAUDE.md:45 "2 to 5 questions at once" and CLAUDE.md:35 "Small questions only when the answer changes what is built" (the D1 clash, F6-A1). Mitigation: :4 "disable-model-invocation: true" (runs only when the owner types it). |
| .claude/skills/writing-shape/ | 1: F5-37 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| rules/architecture.md | 12: F1-01, F1-02, F1-10, F2-04, F2-13, F3-14, F3-22, F4-21, F5-15, F5-24, F6-D3, F7-24 | COVERED |  |
| rules/building.md | 10: F1-15, F1-26, F2-06, F2-16, F3-18, F6-D2, F7-08, F7-10, F7-14, F7-18 | COVERED |  |
| rules/global.md | 2: F1-02, F1-35 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| rules/phase-end.md | 12: F1-19, F2-09, F3-15, F4-16, F4-35, F5-33, F5-34, F6-F4, F6-G2, F6-G4, F6-I1, F7-29 | COVERED |  |
| rules/planning.md | 18: F1-15, F2-01, F3-11, F3-14, F4-12, F4-15, F4-26, F4-33, F5-03, F5-31, F6-B5, F6-B6, F6-E1, F7-05, F7-09, F7-21, F7-25, F7-28 | COVERED |  |
| rules/quality.md | 21: F1-11, F1-17, F1-34, F2-03, F2-16, F3-03, F3-04, F4-13, F4-15, F4-16, F4-17, F5-13, F5-29, F6-B3, F6-C1, F6-C2, F6-D1, F6-F3, F6-H1, F7-23, F7-24 | COVERED |  |
| rules/scalability.md | 2: F3-14, F6-D3 | COVERED | Thin coverage (1-2 findings); match read in grep output. |
| rules/security.md | 8: F1-02, F1-23, F1-35, F3-08, F3-13, F4-04, F4-40, F5-28 | COVERED |  |
| rules/sessions.md | 19: F2-12, F3-05, F3-07, F3-17, F4-20, F4-29, F4-31, F4-32, F4-36, F5-31, F5-39, F6-C5, F6-G1, F7-07, F7-08, F7-13, F7-19, F7-23, F7-30 | COVERED |  |
| rules/testing.md | 13: F1-11, F1-24, F1-29, F2-20, F3-01, F3-16, F4-11, F5-06, F6-B3, F7-13, F7-15, F7-18, F7-24 | COVERED |  |
| CLAUDE.md | 157: F1-03, F1-06, F1-07, F1-08, F1-10, F1-11, F1-12, F1-14, F1-15, F1-17, F1-18, F1-19, F1-23, F1-24, F1-25, F1-26, F1-27, F1-28, F1-29, F1-30, F1-33, F1-34, F1-36, F2-01, F2-03, F2-04, F2-06, F2-07, F2-08, F2-09, F2-11, F2-12, F2-14, F2-16, F2-19, F2-20, F3-02, F3-04, F3-05, F3-07, F3-09, F3-10, F3-11, F3-12, F3-15, F3-16, F3-18, F3-19, F3-20, F3-21, F3-22, F4-01, F4-02, F4-03, F4-05, F4-06, F4-09, F4-10, F4-11, F4-12, F4-14, F4-15, F4-17, F4-19, F4-20, F4-22, F4-23, F4-25, F4-26, F4-27, F4-28, F4-29, F4-31, F4-32, F4-33, F4-34, F4-35, F4-37, F4-38, F4-39, F4-40, F5-01, F5-05, F5-06, F5-07, F5-10, F5-11, F5-12, F5-13, F5-14, F5-15, F5-17, F5-20, F5-24, F5-25, F5-27, F5-28, F5-29, F5-30, F5-31, F5-32, F5-33, F5-34, F5-36, F5-37, F5-38, F5-39, F5-40, F5-41, F6-A1, F6-A2, F6-A3, F6-A4, F6-B3, F6-B4, F6-B5, F6-B6, F6-B7, F6-C4, F6-C5, F6-C6, F6-D1, F6-D2, F6-D4, F6-E1, F6-F1, F6-F2, F6-F4, F6-G2, F6-G3, F6-H1, F6-I2, F6-I3, F7-00, F7-01, F7-02, F7-03, F7-04, F7-05, F7-07, F7-08, F7-09, F7-10, F7-12, F7-15, F7-16, F7-17, F7-19, F7-20, F7-21, F7-22, F7-23, F7-26, F7-27, F7-28, F7-29, F7-30 | COVERED |  |
| METHOD-v2 | 59: F1-06, F1-10, F1-30, F2-06, F2-08, F2-09, F2-11, F2-14, F2-17, F3-09, F3-15, F3-17, F4-01, F4-04, F4-05, F4-07, F4-13, F4-17, F4-19, F4-23, F4-24, F4-27, F4-34, F5-01, F5-03, F5-04, F5-05, F5-06, F5-07, F5-08, F5-10, F5-11, F5-12, F5-16, F5-17, F5-18, F5-21, F5-25, F5-26, F5-28, F5-30, F5-35, F6-B1, F6-B4, F7-01, F7-06, F7-11, F7-12, F7-13, F7-14, F7-15, F7-16, F7-17, F7-18, F7-20, F7-26, F7-27, F7-29, F7-30 | COVERED |  |
| V3 | 59: F1-08, F1-21, F1-22, F1-30, F1-31, F1-32, F2-01, F2-04, F2-11, F2-12, F2-15, F2-17, F3-09, F3-10, F3-19, F4-10, F4-11, F4-25, F4-28, F4-29, F4-30, F4-37, F5-11, F5-22, F5-30, F5-40, F6-A1, F6-A4, F6-C3, F6-E2, F6-G1, F7-00, F7-01, F7-02, F7-03, F7-05, F7-06, F7-07, F7-08, F7-09, F7-10, F7-11, F7-12, F7-13, F7-14, F7-15, F7-16, F7-17, F7-18, F7-19, F7-20, F7-21, F7-24, F7-25, F7-26, F7-27, F7-28, F7-29, F7-30 | COVERED |  |

## MISSED

1. `.claude/skills/writing-fragments/SKILL.md:75` (branch FETCH_HEAD) "Before every write: re-read the file from disk." vs `CLAUDE.md:49` "**Tokens:** short replies; briefs point to files and never paste them; no re-reading." No finding names writing-fragments (only the `Checked:` line 5-matt-b-speckit.md:429). Severity low: the skill has `disable-model-invocation: true` (:4), and the re-read protects the owner's own edits (:75 "The user may have edited, reordered, or deleted fragments between turns"), which also serves CLAUDE.md's "never lose" spirit. Suggested handling for the owner (not a decision): a note that re-reading the one fragments file is allowed, or leave it.

Not counted as MISSED (already covered elsewhere): writing-fragments:9 "Run a grilling session ... interviewing the user relentlessly" vs CLAUDE.md:45 "2 to 5 questions at once" is the D1 clash (F6-A1); grill-me forwards to grilling (grill-me/SKILL.md:7) and inherits the same D1 clash.
