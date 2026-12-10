# Audit run D, slice 9: the sweep

- Expected (sources listed): **119** = 91 skill folders under `.claude/skills/` on branch `claude/handoff-split-s05-s12-fquvve` (FETCH_HEAD 9520316; `git ls-tree --name-only FETCH_HEAD .claude/skills/ | wc -l` = 91; the 9 Spec Kit skills are among them and are not counted twice) + 10 files in `rules/` + CLAUDE.md + docs/METHOD-v2.md + 16 V3 files (`docs/tools/matt-pocock-skills/merge/v3-source/01..16`, each counted on its own; SHA256SUMS left out).
- Rows in the table: **119**. Match.
- Finding ids: the seven detail files have 229 `### ` headings (36+21+22+41+41+37+31; README says 229). Files 1-6 have no written ids, so ids are F<file>-<nn> in heading order; file 7 uses its own F7-00..F7-30.
- How "names it" was counted (a script, not by eye): a finding names a source if its text (heading to next heading, with the trailing "Checked:" lines cut out) matches `skills/<name>`, `/<name>`, `` `<name>` ``, or the plain name for distinctive names; principle skills also match without the `principle-` prefix; Spec Kit also matches `speckit <x>`; rule files match `<file>.md`; V3 files match `V3/NN` or the file name. Plain-word false hits were read and removed (noted in the row). A source named only in a "Checked:" line counts as NOT COVERED (it was read, but no finding names it).
- Limits: V3 files 08-12 and 15 are long (421 to 2704 lines); they were grep-scoped (theme, colour, font, icon, hover, 44 px, artifact, Claude Doc, model names, question-count words, test words), not read in full.

Verdicts: COVERED 107 · NOT COVERED 12. MISSED: 3.

| source | finding ids that name it | verdict | note |
|---|---|---|---|
| .claude/skills/architect/ | F1-14 F1-15 F1-16 F6-22 | COVERED | 4 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/ask-matt/ | F4-22 F4-30 F4-32 F4-33 F4-34 | COVERED | 5 finding(s); also in "Checked:" of file(s) 4, 7 |
| .claude/skills/benchmark-checklist/ | F1-12 F1-13 F2-19 | COVERED | 3 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/blast-radius/ | F1-09 F1-10 F1-11 F1-33 F4-41 F6-25 F7-27 | COVERED | 7 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/bro/ | F1-07 F1-32 F1-33 F6-04 | COVERED | 4 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/chief-of-staff/ | F4-28 F4-34 F4-35 F4-36 F4-38 F6-30 F7-07 F7-20 | COVERED | 8 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/claude-handoff/ | F4-29 F4-31 F6-29 | COVERED | 3 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/codebase-design/ | F1-16 F2-02 F2-13 F4-01 F4-02 F4-18 F4-21 F4-28 | COVERED | 8 finding(s); also in "Checked:" of file(s) 4, 6 |
| .claude/skills/correct/ | F1-17 F1-18 F1-19 F1-20 F1-33 F2-09 F6-31 F6-32 F7-30 | COVERED | 9 finding(s); also in "Checked:" of file(s) 1, 6, 7; dropped false hits on the plain word: F3-15 F4-13 F5-05 F6-13 |
| .claude/skills/create-verification-skill/ | F1-04 F1-21 F1-22 F1-23 F1-24 | COVERED | 5 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/deslop/ | F1-01 F1-02 F1-03 F1-04 F1-05 F1-33 F1-35 F6-18 | COVERED | 8 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/diagnosing-bugs/ | F1-36 F2-15 F4-13 F4-14 F4-23 F7-05 F7-18 F7-27 | COVERED | 8 finding(s); also in "Checked:" of file(s) 4, 6 |
| .claude/skills/domain-modeling/ | F2-18 F4-22 F4-23 F4-24 F6-23 F6-24 F7-20 | COVERED | 7 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/git-guardrails-claude-code/ | F4-39 | COVERED | 1 finding(s); also in "Checked:" of file(s) 4, 7 |
| .claude/skills/grill-me/ | (none) | NOT COVERED | 0 finding(s); also in "Checked:" of file(s) 4, 6 |
| .claude/skills/grill-with-docs/ | F7-05 F7-28 | COVERED | 2 finding(s); also in "Checked:" of file(s) 4, 6 |
| .claude/skills/grilling/ | F4-22 F4-25 F4-26 F4-27 F4-28 F4-33 F4-34 F4-37 F4-38 F5-11 F6-01 F6-02 F7-09 | COVERED | 13 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/handoff/ | F4-29 F4-30 F6-29 F7-07 F7-12 F7-19 | COVERED | 6 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/how/ | F1-06 F1-07 F1-08 F3-22 F6-21 F6-34 F7-02 F7-27 | COVERED | 8 finding(s) |
| .claude/skills/implement-spec/ | F4-03 F4-05 F4-07 F4-08 F4-09 F4-10 F6-11 F6-17 F7-01 F7-06 | COVERED | 10 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/implement/ | F3-07 F4-03 F4-09 F4-11 F4-12 F4-34 F5-14 F5-19 F5-20 F5-41 F6-05 F7-06 F7-11 F7-15 | COVERED | 14 finding(s); also in "Checked:" of file(s) 4, 5, 6, 7; dropped false hits on the plain word: F6-09 |
| .claude/skills/improve-codebase-architecture/ | F1-16 F3-08 F4-01 F4-20 F4-21 F4-22 F4-23 F4-38 | COVERED | 8 finding(s); also in "Checked:" of file(s) 4, 6 |
| .claude/skills/in-your-own-words/ | F1-30 F1-31 F6-03 | COVERED | 3 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/ketchup/ | F1-27 F1-28 F1-29 F1-33 F4-38 F5-39 F6-26 F7-12 F7-21 | COVERED | 9 finding(s); also in "Checked:" of file(s) 1, 6, 7 |
| .claude/skills/loop-me/ | F4-25 F4-27 F4-37 | COVERED | 3 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/maintain-verification-skill/ | F1-21 F1-23 F1-25 F1-26 | COVERED | 4 finding(s); also in "Checked:" of file(s) 1, 6 |
| .claude/skills/migrate-to-shoehorn/ | F4-40 | COVERED | 1 finding(s); also in "Checked:" of file(s) 4 |
| .claude/skills/mp-code-review/ | F3-07 F3-08 F4-03 F4-04 F4-05 F4-06 F5-20 F6-11 F6-18 F7-03 F7-23 | COVERED | 11 finding(s); also in "Checked:" of file(s) 4, 6 |
| .claude/skills/perfect-docs/ | F4-19 | COVERED | 1 finding(s); also in "Checked:" of file(s) 4 |
| .claude/skills/pr/ | F4-41 F7-16 | COVERED | 2 finding(s) |
| .claude/skills/principle-attack-the-premise/ | F1-36 | COVERED | 1 finding(s); also in "Checked:" of file(s) 1 |
| .claude/skills/principle-boundary-discipline/ | F1-02 F1-35 F3-21 | COVERED | 3 finding(s); also in "Checked:" of file(s) 1 |
| .claude/skills/principle-build-the-lever/ | F1-34 | COVERED | 1 finding(s); also in "Checked:" of file(s) 1 |
| .claude/skills/principle-encode-lessons-in-structure/ | F1-20 F2-09 F2-10 F2-21 | COVERED | 4 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-exhaust-the-design-space/ | F2-01 F2-02 F2-10 F4-18 | COVERED | 4 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-experience-first/ | F2-03 | COVERED | 1 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-explain-the-number/ | F1-12 F1-13 F2-19 | COVERED | 3 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-fix-root-causes/ | F2-14 F2-15 | COVERED | 2 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-foundational-thinking/ | F2-16 F2-18 | COVERED | 2 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-guard-the-context-window/ | F2-10 F2-11 F2-12 F7-07 | COVERED | 4 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-laziness-protocol/ | F2-04 F2-05 F2-10 | COVERED | 3 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-make-operations-idempotent/ | (none) | NOT COVERED | 0 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-minimize-reader-load/ | F2-13 | COVERED | 1 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-model-the-domain/ | F2-18 F6-24 | COVERED | 2 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-never-block-on-the-human/ | F2-06 F2-07 F2-08 F7-10 | COVERED | 4 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-prove-it-works/ | F2-20 F2-21 F6-12 | COVERED | 3 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-redesign-from-first-principles/ | F2-05 F2-17 | COVERED | 2 finding(s); also in "Checked:" of file(s) 2 |
| .claude/skills/principle-separate-before-serializing-shared-state/ | F3-17 | COVERED | 1 finding(s); also in "Checked:" of file(s) 3 |
| .claude/skills/principle-sequence-verifiable-units/ | (none) | NOT COVERED | 0 finding(s); also in "Checked:" of file(s) 3 |
| .claude/skills/principle-subtract-before-you-add/ | F2-16 F3-13 F3-14 F3-15 | COVERED | 4 finding(s); also in "Checked:" of file(s) 3 |
| .claude/skills/principle-test-behavior-not-implementation/ | F3-16 F4-01 | COVERED | 2 finding(s); also in "Checked:" of file(s) 3 |
| .claude/skills/principle-type-system-discipline/ | F1-35 F2-18 F3-13 F3-21 | COVERED | 4 finding(s); also in "Checked:" of file(s) 3 |
| .claude/skills/prototype/ | F2-02 F4-15 F4-16 F4-17 F4-18 F6-22 F7-21 F7-24 F7-25 | COVERED | 9 finding(s); also in "Checked:" of file(s) 4, 6, 7 |
| .claude/skills/reframe/ | F3-19 F3-20 | COVERED | 2 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/research/ | F1-08 F5-31 F5-32 F7-02 | COVERED | 4 finding(s); also in "Checked:" of file(s) 5, 6; dropped false hits on the plain word: F5-15 |
| .claude/skills/retro/ | F1-19 F1-20 F3-04 F4-35 F5-24 F5-33 F6-28 F6-30 F6-31 F6-32 F6-36 | COVERED | 11 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/scaffold-exercises/ | F5-27 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/setup-matt-pocock-skills/ | F4-05 F5-19 F5-25 F5-26 F6-11 | COVERED | 5 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/setup-pre-commit/ | F5-23 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/setup-ts-deep-modules/ | F1-16 F5-21 F5-24 | COVERED | 3 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/sharpen/ | F3-20 F6-08 | COVERED | 2 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/software-factory/ | F5-29 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/speckit-analyze/ | F4-04 F5-12 F5-13 F5-19 F5-39 | COVERED | 5 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/speckit-checklist/ | F5-16 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/speckit-clarify/ | F4-25 F5-11 F5-18 F5-39 F6-01 F6-05 F7-09 | COVERED | 7 finding(s); also in "Checked:" of file(s) 5, 6, 7 |
| .claude/skills/speckit-constitution/ | F5-14 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/speckit-converge/ | F5-19 F5-41 | COVERED | 2 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/speckit-implement/ | F5-12 F5-19 | COVERED | 2 finding(s); also in "Checked:" of file(s) 5, 6, 7 |
| .claude/skills/speckit-plan/ | F1-16 F5-13 F5-15 F5-18 F6-08 | COVERED | 5 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/speckit-specify/ | F5-01 F5-08 F5-09 F5-10 F5-11 F5-16 F5-17 F5-18 F5-39 F6-01 F6-08 F6-09 | COVERED | 12 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/speckit-tasks/ | F5-03 F5-04 F5-06 F5-07 F5-12 F6-07 F6-10 | COVERED | 7 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/tdd/ | F4-01 F4-34 F5-05 F5-21 F5-22 F5-26 F6-12 F7-06 F7-11 | COVERED | 9 finding(s); also in "Checked:" of file(s) 5, 6, 7 |
| .claude/skills/teach/ | F3-20 F5-34 F6-25 F6-34 | COVERED | 4 finding(s); also in "Checked:" of file(s) 5, 6; dropped false hits on the plain word: F1-22 F2-07 F5-12 |
| .claude/skills/technical-writing/ | F3-09 F3-10 F3-11 F3-12 F3-20 F4-19 F4-41 F6-25 F6-26 F7-14 | COVERED | 10 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/thermo-nuclear-code-quality-review/ | F1-05 F3-03 F3-04 F3-05 F3-07 F3-08 F3-21 | COVERED | 7 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/thermo-nuclear-review/ | F3-06 F3-07 F3-08 F7-30 | COVERED | 4 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/thermos/ | F1-10 F3-01 F3-02 F3-07 F3-08 F4-04 F6-18 F7-03 F7-04 | COVERED | 9 finding(s); also in "Checked:" of file(s) 3, 6, 7 |
| .claude/skills/to-questionnaire/ | F5-35 F7-21 F7-26 | COVERED | 3 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/to-spec/ | F3-20 F4-34 F5-01 F5-02 F5-05 F5-17 F5-26 F5-40 F6-09 F7-05 F7-25 F7-26 | COVERED | 12 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/to-tickets/ | F4-34 F5-03 F5-04 F5-05 F5-07 F5-17 F5-26 F5-40 F6-10 F6-11 F7-17 | COVERED | 11 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/triage/ | F3-07 F3-20 F4-27 F5-01 F5-03 F5-04 F5-19 F5-26 F5-30 F6-09 F6-10 F6-11 F7-16 F7-18 | COVERED | 14 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/typescript-best-practices/ | F1-35 F3-13 F3-21 F3-22 | COVERED | 4 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/unslop/ | F3-09 F3-12 F6-25 F6-27 | COVERED | 4 finding(s); also in "Checked:" of file(s) 3, 6 |
| .claude/skills/wait-what/ | F1-32 F3-10 F5-26 F5-38 F6-04 | COVERED | 5 finding(s); also in "Checked:" of file(s) 5, 6, 7 |
| .claude/skills/wayfinder/ | F4-27 F5-26 F5-31 F6-10 F6-11 | COVERED | 5 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/why/ | F3-18 F3-20 F3-22 F6-34 F7-02 F7-27 | COVERED | 6 finding(s) |
| .claude/skills/wizard/ | F5-28 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/writing-beats/ | F5-37 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/writing-for-agents/ | F3-12 F5-17 F5-36 F6-28 F7-14 | COVERED | 5 finding(s); also in "Checked:" of file(s) 5, 6 |
| .claude/skills/writing-fragments/ | (none) | NOT COVERED | 0 finding(s); also in "Checked:" of file(s) 5 |
| .claude/skills/writing-shape/ | F5-37 | COVERED | 1 finding(s); also in "Checked:" of file(s) 5 |
| rules/architecture.md | F1-01 F1-02 F1-10 F2-04 F2-13 F3-14 F3-22 F4-21 F5-15 F5-24 F6-20 F7-24 | COVERED | 12 finding(s); also in "Checked:" of file(s) 7 |
| rules/building.md | F1-15 F1-26 F2-06 F2-16 F3-18 F6-19 F7-08 F7-10 F7-14 F7-18 | COVERED | 10 finding(s); also in "Checked:" of file(s) 7 |
| rules/global.md | F1-02 F1-35 | COVERED | 2 finding(s); also in "Checked:" of file(s) 7 |
| rules/phase-end.md | F1-19 F2-09 F3-15 F4-16 F4-35 F5-33 F5-34 F6-28 F6-30 F6-32 F6-34 F7-29 | COVERED | 12 finding(s); also in "Checked:" of file(s) 7 |
| rules/planning.md | F1-15 F2-01 F3-11 F3-14 F4-12 F4-15 F4-26 F4-33 F5-03 F5-31 F6-09 F6-10 F6-22 F7-05 F7-09 F7-21 F7-25 F7-28 | COVERED | 18 finding(s); also in "Checked:" of file(s) 7 |
| rules/quality.md | F1-11 F1-17 F1-34 F2-03 F2-16 F3-03 F3-04 F4-13 F4-15 F4-16 F4-17 F5-13 F5-29 F6-07 F6-12 F6-13 F6-18 F6-27 F6-33 F7-23 F7-24 | COVERED | 21 finding(s); also in "Checked:" of file(s) 7 |
| rules/scalability.md | F3-14 F6-20 | COVERED | 2 finding(s); also in "Checked:" of file(s) 7 |
| rules/security.md | F1-02 F1-23 F1-35 F3-08 F3-13 F4-04 F4-40 F5-28 | COVERED | 8 finding(s); also in "Checked:" of file(s) 7 |
| rules/sessions.md | F2-12 F3-05 F3-07 F3-17 F4-20 F4-29 F4-31 F4-32 F4-36 F5-31 F5-39 F6-16 F6-29 F7-07 F7-08 F7-13 F7-19 F7-23 | COVERED | 18 finding(s); also in "Checked:" of file(s) 7 |
| rules/testing.md | F1-11 F1-24 F1-29 F2-20 F3-01 F3-16 F4-11 F5-06 F6-07 F7-13 F7-15 F7-18 F7-24 | COVERED | 13 finding(s); also in "Checked:" of file(s) 7 |
| CLAUDE.md | F1-03 F1-06 F1-07 F1-08 F1-10 F1-11 F1-12 F1-14 F1-15 F1-17 F1-18 F1-19 F1-23 F1-24 F1-25 F1-26 F1-27 F1-28 F1-29 F1-30 F1-33 F1-34 F1-36 F2-01 F2-03 F2-04 F2-06 F2-07 F2-08 F2-09 F2-11 F2-12 F2-14 F2-16 F2-19 F2-20 F3-02 F3-04 F3-05 F3-07 F3-09 F3-10 F3-11 F3-12 F3-15 F3-16 F3-18 F3-19 F3-20 F3-21 F3-22 F4-01 F4-02 F4-03 F4-05 F4-06 F4-09 F4-10 F4-11 F4-12 F4-14 F4-15 F4-17 F4-19 F4-20 F4-22 F4-23 F4-25 F4-26 F4-27 F4-28 F4-29 F4-31 F4-32 F4-33 F4-34 F4-35 F4-37 F4-38 F4-39 F4-40 F5-01 F5-05 F5-06 F5-07 F5-10 F5-11 F5-12 F5-13 F5-14 F5-15 F5-17 F5-20 F5-24 F5-25 F5-27 F5-28 F5-29 F5-30 F5-31 F5-32 F5-33 F5-34 F5-36 F5-37 F5-38 F5-39 F5-40 F5-41 F6-01 F6-02 F6-03 F6-04 F6-07 F6-08 F6-09 F6-10 F6-11 F6-15 F6-16 F6-17 F6-18 F6-19 F6-21 F6-22 F6-25 F6-26 F6-28 F6-30 F6-31 F6-33 F6-35 F6-36 F7-00 F7-01 F7-02 F7-03 F7-04 F7-05 F7-07 F7-08 F7-09 F7-10 F7-12 F7-15 F7-16 F7-17 F7-19 F7-20 F7-21 F7-22 F7-23 F7-26 F7-27 F7-28 F7-29 | COVERED | 156 finding(s); also in "Checked:" of file(s) 7 |
| docs/METHOD-v2.md | F1-06 F1-10 F1-30 F2-06 F2-08 F2-09 F2-11 F2-14 F2-17 F3-09 F3-15 F3-17 F4-01 F4-04 F4-05 F4-07 F4-13 F4-17 F4-19 F4-23 F4-24 F4-27 F4-34 F5-01 F5-03 F5-04 F5-05 F5-06 F5-07 F5-08 F5-10 F5-11 F5-12 F5-16 F5-17 F5-18 F5-21 F5-25 F5-26 F5-28 F5-30 F5-35 F6-05 F6-08 F7-01 F7-06 F7-11 F7-12 F7-13 F7-14 F7-15 F7-16 F7-17 F7-18 F7-20 F7-26 F7-27 F7-29 | COVERED | 58 finding(s); also in "Checked:" of file(s) 7 |
| V3 01-workflow.md | F1-22 F1-31 F5-40 F7-01 F7-03 F7-11 F7-13 F7-14 F7-15 F7-26 F7-27 F7-29 F7-30 | COVERED | 13 finding(s); also in "Checked:" of file(s) 7 |
| V3 02-skills.md | F1-31 F5-40 | COVERED | 2 finding(s) |
| V3 03-principles.md | F2-15 | COVERED | 1 finding(s) |
| V3 04-principles-management.md | F1-08 F2-11 F2-12 F4-10 F4-28 F4-29 F4-30 F4-37 F5-40 F7-01 F7-02 F7-03 F7-05 F7-07 F7-08 F7-10 F7-11 F7-13 F7-14 F7-18 F7-19 F7-20 F7-25 F7-26 F7-27 F7-28 | COVERED | 26 finding(s) |
| V3 05-principles-spec.md | F5-22 F7-06 F7-11 F7-15 F7-16 F7-17 | COVERED | 6 finding(s) |
| V3 06-principles-spec-app-behaviour.md | (none) | NOT COVERED | 0 finding(s) |
| V3 07-principles-design.md | (none) | NOT COVERED | 0 finding(s) |
| V3 08-design-1-principles.md | (none) | NOT COVERED | 0 finding(s) |
| V3 09-design-2-theme.md | (none) | NOT COVERED | 0 finding(s) |
| V3 10-design-3-app-screens.md | (none) | NOT COVERED | 0 finding(s) |
| V3 11-design-4-visuals.md | (none) | NOT COVERED | 0 finding(s) |
| V3 12-design-5-versions-and-approved-mock-ups.md | (none) | NOT COVERED | 0 finding(s) |
| V3 13-design-6-how-we-work-on-design.md | F2-01 F7-00 F7-10 F7-21 F7-24 | COVERED | 5 finding(s) |
| V3 14-design-7-history-and-sources.md | F2-04 F2-17 | COVERED | 2 finding(s) |
| V3 15-design-rulebook-v2-record.md | (none) | NOT COVERED | 0 finding(s) |
| V3 16-principles-personal-preference.md | F3-10 F3-19 F4-25 F5-11 F6-01 F7-08 F7-09 F7-12 F7-13 F7-14 F7-17 | COVERED | 11 finding(s) |

## NOT COVERED sources, opened

- **.claude/skills/grill-me**: In the "Checked:" lists of 4-matt-a and 6-skill-vs-skill only. Opened: 7 lines, `disable-model-invocation: true`, body is only "Call the Skill tool with \"grilling\"." (:7). No clash of its own; it inherits /grilling, whose clashes are covered (F4-25, F4-26, F6-01 and others). No clash, checked.
- **.claude/skills/principle-make-operations-idempotent**: In the "Checked:" list of 2-pstack-principles-a only. Opened: 15 lines. "Write to a temporary path and rename it into place." (:13). Fits rules on data safety; nothing in CLAUDE.md or rules/ says otherwise. No clash, checked.
- **.claude/skills/principle-sequence-verifiable-units**: In the "Checked:" list of 3-pstack-b only. Opened: 13 lines. ":9 do not advance until the current one is green" and ":13 the failing test first, then the fix" agree with CLAUDE.md "Stop the line" and "build, tests first". No clash, checked.
- **.claude/skills/writing-fragments**: In the "Checked:" list of 5-matt-b-speckit only. Opened: 79 lines. Two clashes, see MISSED M1 and the note under it.
- **V3/06-principles-spec-app-behaviour.md**: Opened in full (14 lines). ":3 Not part of the design rulebook. Extras ... kept here for when I build the app." No rule clash with CLAUDE.md or rules/. Possible product point: ":5 \"Liked doesn't make sense\" as a feature of its own" against CLAUDE.md "Never drop a feature"; whether Liked is a registered feature needs docs/FEATURES.md, outside my allowed sources (NOT CHECKABLE). No clash, checked.
- **V3/07-principles-design.md**: Opened in full (16 lines). One clash: MISSED M2.
- **V3/08-design-1-principles.md**: 421 lines; grep-scoped (theme, font, icon, hover, 44 px, artifact, model, question words), not read in full. :100 "Hover names are an extra, never the only way" and :165 "44 px tap area" agree with CLAUDE.md. :321 "Inter or Roboto everywhere." is in a "What to avoid" list (:318), not a rule. No clash found in the grep scope.
- **V3/09-design-2-theme.md**: 210 lines; grep-scoped. Clash present: ":3 two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins." and ":42 Two themes only: Day and Night. Sepia is removed" against `rules/architecture.md:38` "Glass is for the frame only", `:40` "Accent (violet) only for primary actions", `rules/quality.md:24` "light, dark and sepia themes", `rules/testing.md:7` "all three themes (Day, Night, Sepia)". The same clash is in F7-24, which cites V3/13:42,48-60 instead of this file. Covered in substance, not by name; not counted as MISSED.
- **V3/10-design-3-app-screens.md**: 984 lines; grep-scoped. :105, :220, :307, :359, :499 keep 44 px; :653 "never hover-only" agrees with CLAUDE.md:36. :624 "Comments work like Notion and Claude artifact comments" describes app behaviour, not the owner-reading rule at CLAUDE.md:63. No clash found in the grep scope.
- **V3/11-design-4-visuals.md**: 555 lines; grep-scoped. :302-308 approve "violet handwriting" for diagram boxes (Excalidraw drawings), which sits oddly with V3/09:3 "No violet", but that is V3 against V3 and about drawings, not the app; no clash with CLAUDE.md or rules/. No clash found in the grep scope.
- **V3/12-design-5-versions-and-approved-mock-ups.md**: 104 lines; grep-scoped plus :1-8 and :66-72 read. One clash: MISSED M3.
- **V3/15-design-rulebook-v2-record.md**: 2704 lines; grep-scoped. V3/07:14,16 make it "kept as a record only". It holds the same Sketchbook text as V3/09 (:425 "No violet, no glass", :464 "Sepia is removed", :476 "Accent: not ... violet"), so the clash with rules/ is the one under V3/09 / F7-24. Nothing new. No new clash.

## MISSED (clashes in the sources opened that no finding covers)

- **M1** `.claude/skills/writing-fragments/SKILL.md:75` "Before every write: re-read the file from disk." against `CLAUDE.md:49` "**Tokens:** short replies; briefs point to files and never paste them; no re-reading." Low: the skill gives a good reason ("The user may have edited ... between turns"), so this is an exception to write down, not a bug. Related, covered in substance: `writing-fragments/SKILL.md:9` "interviewing the user relentlessly" against `CLAUDE.md:45` "2 to 5 questions at once"; this is the /grilling clash (F4-25, F6-01, D1), so not counted again.
- **M2** `V3/07-principles-design.md:14` "This doc is the one source for how my apps look and behave ... Every other design file is for reference only." against `CLAUDE.md:9` "The bar: docs/design/quality-standard.md. Nothing is released below it." and `CLAUDE.md:55` "**Design:** docs/design/quality-standard.md, docs/design/owner-ui-patterns.md, docs/design/owner-decisions.md (approved mock-ups and their conditions)". F7-00 covers "which book wins" in general, but no finding says that V3 demotes the three design files CLAUDE.md names to "reference only".
- **M3** `V3/12-design-5-versions-and-approved-mock-ups.md:70` "Where a later rule in Parts 1 to 3 differs (for example where Undo and Redo sit, or glow), that later rule wins most of the time; the old approvals stay as a record." against `CLAUDE.md:39` "No new UI where an approved one exists." and `rules/quality.md:9` "the approved mock-ups and conditions in docs/design/owner-decisions.md". In V3 a later written rule can override an approved mock-up; in CLAUDE.md the approval binds. It also makes two registers of approved mock-ups (V3/12 5b and owner-decisions.md); F4 line 178 names owner-decisions.md but not this clash.

## Notes
- Sources covered only weakly (one finding names them): git-guardrails-claude-code, migrate-to-shoehorn, perfect-docs, principle-attack-the-premise, principle-build-the-lever, principle-experience-first, principle-minimize-reader-load, principle-separate-before-serializing-shared-state, scaffold-exercises, setup-pre-commit, software-factory, speckit-checklist, speckit-constitution, wizard, writing-beats, writing-shape, V3/03. COVERED by the rule of this slice; listed for the merger.
- rules/global.md and rules/scalability.md are named by two findings each; neither was opened here because they are COVERED.
