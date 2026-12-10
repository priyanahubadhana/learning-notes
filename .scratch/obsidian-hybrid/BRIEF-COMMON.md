# Common brief for every builder (sandbox)

You are the BUILDER of one ticket. Follow `.claude/agents/builder.md` in the repo with the sandbox changes below; where they differ, this file wins.

Sandbox changes:
- Work ONLY in the worktree path your brief gives (absolute). Never touch /home/claude/testing itself, /home/claude/app-main, /home/claude/skills-branch or /home/claude/priyanahubadhana.
- There is no remote. Never `git push`. Commit on your branch, small commits.
- WebKit/iPad is not installed here: run browser tests with `--project=chromium` only. Set `PW_PORT` to the port in your brief and always add `--global-timeout=1200000`. Long output to a file under your worktree's `.scratch-out/`, read the tail.
- The machine has 2 CPU cores and another job runs. Run only the test files you touch while building (`npx vitest run <files>`; `npx playwright test <file> --project=chromium`), plus `npx tsc -b --noEmit` or `npm run build` once at the end, `npm run lint` at the end. Do NOT run the full unit suite; the manager runs it.
- Skills: drive the build with `/tdd` (read `.claude/skills/tdd/SKILL.md`, `tests.md`). One test → code → next test (vertical). The seams are the ones in the ticket's acceptance list; they are agreed, do not ask.
- Read `GLOSSARY.md` and `.scratch/obsidian-hybrid/spec.md` and your ticket. Read only the code you need (search first).
- Pictures: for each screen you changed take PNG screenshots under `.scratch-out/shots/` in Graphite (if it exists yet) and Day, at 1400×900 and 820×1180 (iPad size). Use Playwright from Node (`require('playwright')` works; use the app's dev server or `npm run build && npx vite preview --port <PW_PORT+1>`; note: the preview serves HTTPS, use `ignoreHTTPSErrors: true`; set localStorage keys `learning-notes:devicePicker.done`, `learning-notes:onboarding.done`=`'true'`, `learning-notes:accountGate.off`=`'1'`, `learning-notes:firstUse.seen`=`'true'` before load so first-run screens are skipped).
- New user text through the i18n files (see src/i18n/README.md), English only is fine; other languages get the English text copied (note it).
- Never weaken, skip or delete a test. If an existing test breaks because of your change, fix your code, or stop and report the exact test and why.

Report (under 200 words) + the builder.md checklist with ✓/✗/n/a and proof. Also add a section "Skill notes": every place where builder.md, /tdd or another skill was unclear, contradictory, impossible here, or helped. Be specific; these notes are part of the test.

Added after round-1 tickets 01–02:
- Run `npm run build` ALONE and last (not together with tsc or lint): the machine has ~7 GB and ran out of memory once.
- If the ticket's look (a colour, a size) breaks an accessibility rule or a test, the rule wins; use the nearest value that passes and report it.
- `check:size` (first load ≤ 320,000 B gzipped) is at ~314,600 B already. Anything big must be lazy-loaded (`lazy(() => import(...))`) so the first load stays under the limit. Run `npm run check:size` after your build.
- Skip `check:dod` and `check:ratchet` unless your ticket says so; say "skipped" in the report.
- Graphite theme now exists: for screenshots set localStorage `learning-notes:theme` to `"graphite"` (JSON string) before load.
- The live app runs with the new shell and other parts ON (src/app/flags.ts: PREVIEW_DEFAULT_ON + the phase preset); on localhost every switch is OFF by default. Build the Obsidian parts for the NEW shell (`foundation.shell` ON, as live). In browser tests and screenshots force the live set, e.g. via the `?flags=` URL parameter or the localStorage key the existing e2e specs use (copy how e2e/commandPalette.spec.ts does it).
