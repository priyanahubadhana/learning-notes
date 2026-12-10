---
name: add-plugin
description: Add an Obsidian-style built-in plugin to the Learning Notes hybrid (a command, ribbon button, side-panel view, status-bar item, sidebar row, or its own screen), switchable in Settings › Plugins. Use when asked to add a plugin, an add-on, a tool like Excalidraw, or anything "like Obsidian's plugins".
disable-model-invocation: true
---

# Add a plugin (sandbox recipe, written from the night build of 10 Dec 2026)

A plugin here is **one definition** in `src/plugins/builtins.ts`. The registry (`src/plugins/registry.ts`) feeds every place from it; a plugin that is switched off shows nothing anywhere. Seven exist and are the models to copy (Tags: panel without an open page, command opening its tab): Word count (status), Backlinks (panel + status), Outgoing links and Outline (panel), Excalidraw (command, ribbon, sidebar row, own screen + table), Graph (command, ribbon, sidebar row, own screen).

## 1. Decide what it offers (pick only what the ask needs)

| It offers | Field | Shown by |
|---|---|---|
| An action in Ctrl+P | `commands: [{ id, nameKey, run, key? }]` | CommandPalette |
| A rail button | `ribbon: { id, labelKey, icon, run }` (lucide icon) | Rail |
| A Quick-access row | `sidebar: { id, labelKey, icon, isActive(route), run }` | Sidebar |
| A side-panel tab | `panel: { id, titleKey, component: lazy(() => import(...)) }` | right side panel |
| A status-bar item | `status: { id, component }` | StatusBar |
| Its own screen | a route in `src/app/router.ts` + a lazy screen wired in `App.tsx` (copy Graph: `#/graph`) | router |

## 1b. Find what already exists (round-3 addition: the builder of the Tags plugin lost most time here)
- Search for the app's existing data and screen for the feature first (e.g. tags: `Page.tagIds`, `db.blockTags`, the Search route with a tag query). Reuse them; never build a second copy.
- To navigate, make `src/<plugin>/<plugin>Actions.ts` that sets `location.hash = routeToHash({...})` (copy `src/graph/graphActions.ts`); never type a hash by hand.
- To open the side panel on your tab from a command: `sidePanel.setTab('<panel id>')` then `sidePanel.setOpen(true)` (`src/plugins/sidePanel.ts`).
- `PanelList` shows "Open a page…" when no page is open. A panel that does not need an open page uses the `sp-list` / `sp-item` classes directly (see `src/plugins/panels/TagsPanel.tsx`).

## 2. Build it test-first (/tdd), one slice at a time
1. Add the definition **at the end** of `BUILTIN_PLUGINS` and extend (don't reorder) the order lists in `src/plugins/builtins.test.ts`. Assert the plugin is registered, on by default (or not), and offers exactly what step 1 chose. See it red, then add the definition.
2. Logic in its own folder (`src/<plugin>/`), pure functions tested (copy `src/graph/graphData.ts`). UI reads data through a service, **never `db` in a component**.
3. Big libraries (like Excalidraw, 523 KB) load **only** inside the lazy screen or panel: `npm run check:size` must stay ≤ 320,000 B. **It is 318,321 B after seven plugins: ~1.7 KB left.** Make the panel component `lazy(...)` and keep the definition tiny; if you go over, stop and report: the budget is the owner's call, never raise it yourself.
4. New text: `src/i18n/en/late/<plugin>.ts` **and** add it to `en/late/index.ts`; the same keys in `es/<plugin>.ts` and `hi/<plugin>.ts`, each added to `es/index.ts` / `hi/index.ts` (copy Graph). English copies are allowed in the sandbox; say so.
5. A database table? Follow `docs/features/parts/new-db-table.md` (8 places; it forces a must-have update).
6. Browser test in `e2e/<plugin>.spec.ts`: import `test`/`expect` from `./frameFixture.ts`; open the app with `/?flags=foundation.shell` (plugins live in the new shell); wait for the palette dialog before typing; `page.goto` of the same URL does not reload (use `page.reload()`); make tags through the sidebar Tags group's "+ Add tag". Use `palette`, `runCommand`, `readStores` from `e2e/helpers.ts`; switch the plugin off in Settings › Plugins and see each thing it offered go.

## 3. The rules reviews keep catching (check before you report)
Tokens only (no raw px/hex), lucide icons, `text-start` not `text-left`, 44 px targets on every pointer, nothing hover-only (keyboard path for canvases), no new feature-to-feature imports outside core/app/i18n/help/settings, no `title=` tooltips, grep a class name before using it.

## 4. Prove it
`node .claude/skills/verify/scripts/verify.mjs doctor`, then a screenshot of its screen under Graphite and Day (`verify.mjs shot '#/<route>' <name>`), then the full unit suite once (other folders guard the database).

## Watch-outs
- `builtins.ts` and its test are touched by every plugin: two plugin tickets in parallel = a merge conflict. Build plugins one after another.
- Plugins ship inside the app; nothing is downloaded from the internet (offline, safe). A plugin "store" is out of scope until the owner decides.
