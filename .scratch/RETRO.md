# /retro of the night build (S14), worst first

Source: this session (13 tickets, 3 rounds, 4 review passes), SKILL-TEST-LOG.md, the builders' "Skill notes".

1. **Automated checks: turn the review's mechanical findings into lint rules (high).** Each round, reviewers re-found the same mechanical breaks. /retro says a mechanical rule gets a check, not more words. Candidates for the repo's own ESLint config (all fixed patterns):
   - no import of `core/db` from `*.tsx` (UI never touches the database);
   - no hex colours and no `[NNpx]` arbitrary values in `*.tsx` class names;
   - no `text-left` / `text-right` / `pl-` / `pr-` (RTL);
   - imports between feature folders only via core/app/i18n/help/settings (`import/no-restricted-paths`).
   The `noNativeTitle` and `nothingLost` tests already prove this style works here: both caught real mistakes tonight.
2. **Automated checks: run the tests a change can break, not only the ones it touched (high).** Twice a ticket broke tests in other folders that its builder never ran (DB table → 5 unit tests; Tags → 2 browser tests). A small script mapping changed paths to guarding test folders (src/core → core, share, history, sync; src/plugins → every plugin spec) would catch these before the gate.
3. **Coding standards: the reviewer needs the privacy lock and the Standards axis (high).** A real leak (locked page headings in the side panel) passed every per-part review and the two-axis review; only /thermos caught it. reviewer.md now (copy) checks locked pages for anything drawn outside the page.
4. **Tension found in the skills (medium):** /retro says "the review agent imposes standards, not the implementation agent", yet adding six concrete lines to builder.md in round 2 cut hard breaks from 5 to 1. Both are true: keep standards enforced at review, and give builders the short list of the ones that keep recurring (until item 1 turns them into lint).
5. **Tool economy (medium):** every Playwright run rebuilds the whole app (~2 min on this machine), and a killed run leaves `vite preview` holding the port. Add a local mode that reuses a running server (`reuseExistingServer` when `PW_REUSE=1`) and a `npm run e2e:clean` that frees the port.
6. **Information access (medium):** when the webServer build fails, Playwright prints "exit 2" and hides the compiler error. Print the build log on failure (a 3-line wrapper script).
7. **Navigation (medium):** three one-page guides would have saved most search time: "add a Settings section" (6 searches in ticket 02), "add a database table" (written tonight as a part card), "e2e may import src only with `.ts` extensions".
8. **Global CLAUDE.md (low):** 11 KB pushed into every agent's context; much of it is method history. Keep navigation pointers and the hard rules there; move the rest to docs (the one-rule-book work, R1).
