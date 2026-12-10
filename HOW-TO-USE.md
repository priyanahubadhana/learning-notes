# How to use and test this branch (night test, 10 Dec 2026)

**What this branch is:** a test copy. It holds your Learning Notes app plus an Obsidian-style layer, and a fixed copy of your merged skills (Matt Pocock + pstack + your method). It was built and tested overnight in 3 rounds. **It is not meant to be merged into main as it is.** Take the parts you want, one at a time, on your yes.

Picture version of the results: the "Night Test Report" page in your Claude chat.

---

## 1. Run the app on your PC (5 minutes)

1. Open a terminal in this folder (VS Code: Terminal › New Terminal).
2. `git fetch origin` then `git checkout sandbox/obsidian-hybrid-night-test`
3. `npm install` (first time only)
4. `npm run dev`
5. Open the address it prints, **adding this to the end** so the new look is switched on:
   `?flags=foundation.shell,toolbar.v8,toolbar.menu,settings.v3,notebooks.v2,search.v2,home.v2,page.menus,textbox.v2`
   Example: `https://localhost:5173/?flags=foundation.shell,toolbar.v8,...`
   (Your browser may warn about the certificate on localhost: choose "Advanced › Continue".)
6. In Settings, set the theme to **Graphite** for the Obsidian dark look (or use the command palette: "Switch theme").

## 2. What to try (a 10-minute test)

| Try this | You should see |
|---|---|
| Make a notebook and 3 pages; in one page type `[[` and pick another page | a note link |
| Open the linked page, click the ▯ side-panel button (top right) | Backlinks tab lists the first page |
| Press **Ctrl+P** | the command palette; type "graph", Enter |
| Graph view | dots for pages, lines for links; click a dot to open it |
| Rail icon "New board" (shapes icon) | an Excalidraw board; draw, reload, it's still there |
| Settings › Plugins | 7 switches; turn Graph off: its button and row disappear |
| Bottom of a page | words · characters · backlinks |
| Lock a page (privacy lock) and open the side panel | nothing from that page shows (the fixed leak) |
| Pen and text boxes on a page | work exactly as before |

If something looks wrong, write "saw → expected" in 2 lines and send it to Claude.

## 3. Run the automatic checks

| Check | Command | Last result |
|---|---|---|
| Small tests | `npm test` | 4,850 passed |
| Lint / build / size | `npm run lint`, `npm run build`, `npm run check:size` | clean; 318,488 of 320,000 B |
| New-feature browser tests | `npx playwright test e2e/plugins.spec.ts e2e/commandPalette.spec.ts e2e/sidePanel.spec.ts e2e/boards.spec.ts e2e/graph.spec.ts e2e/statusBar.spec.ts e2e/railRibbon.spec.ts e2e/tagPane.spec.ts e2e/lock.spec.ts --project=chromium` | 48 / 48 |
| Key flows | `npx playwright test --project=fast-chromium` | 241 / 241 |
| Safety-guard attack test | `node scripts/sandbox/attack-hooks.mjs` | 43 / 43 |
| Demo pictures | `npx playwright test e2e/demoShots.spec.ts --project=chromium` | pictures in `.scratch-out/demo/` |

## 4. Where to read what happened

- `SKILL-TEST-LOG.md`: every skill tried, what broke, what was fixed, round by round.
- `.scratch/DECISION-PICKS.md`: my pick for each open decision, with tonight's evidence.
- `.scratch/RETRO.md`: what to improve in the environment, worst first.
- `.scratch/PERFORMANCE.md`: the speed comparison. `.scratch/REAL-APP-RESULTS.md`: main's results.
- `.scratch/obsidian-hybrid/`: the spec, the 13 tickets, and all review reports.

## 5. Use the workflow in another project (for example your video editor)

The fixed skill set works in any repo. Copy these from this branch into the new project:

1. `.claude/skills/` (all skills), `.claude/agents/` (builder, reviewer, thermo reviewers), `.claude/hooks/` and `.claude/settings.json` (the guards).
2. `scripts/sandbox/attack-hooks.mjs`: run it once in the new project to prove the guards work there.
3. Change the project-specific bits:
   - `CLAUDE.md`: write the new project's goal and rules (keep the Agent skills block).
   - `.claude/agents/builder.md`: the "architecture lines" and test commands must match the new project.
   - `.claude/hooks/guard-tests.mjs`: the test-file pattern (`e2e/`, `.test.ts`) if the new project names tests differently.
   - `docs/design/approved-pictures.txt`: list the pictures you approve.
4. Run `/setup-matt-pocock-skills` once (it now takes the recommended answers if you say "you decide").
5. The flow: `/grill-with-docs` → `/to-spec` → `/to-tickets` → one builder per ticket (`/tdd`) → `/mp-code-review` each round → `/thermos` before a release → `/retro`.
6. Make a project-own `verify` skill with `/create-verification-skill` (this branch's `.claude/skills/verify/` is the example for a web app).
7. The plugin idea itself (one definition per add-on, switches in Settings) is described in `.claude/skills/add-plugin/SKILL.md` and `src/plugins/registry.ts`; a video editor's effects or panels could use the same shape.

**Watch-outs from tonight:** run only one build at a time on a small machine; stop leftover `vite preview` servers; a new database table forces a must-have update; the download limit is nearly full.
