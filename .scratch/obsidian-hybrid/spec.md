# Spec: Obsidian hybrid (sandbox)

Status: ready-for-agent · Made with /to-spec on 10 Dec 2026 from .scratch/obsidian-hybrid/grilling.md
Builds on: the Learning Notes app as on main (Phase 1A live). Specs it extends: docs/features/links (note links, Linked from), the shell (src/app/shell), themes. Sandbox only: nothing here goes to the real app without the owner's yes.

## Problem Statement

The owner uses Obsidian every day and likes how it looks and works: a calm dark look, a file tree, tabs, a side panel with backlinks and an outline, a command palette, a graph of linked notes, and plugins such as Excalidraw. The Learning Notes app has the things Obsidian lacks (the pen, free text boxes, the page view, recall cards), but it looks and feels different. The owner wants one app with both.

## Solution

Keep every Learning Notes feature, and add an Obsidian-style layer on top: a "Graphite" dark theme, a plugin system with Settings › Plugins, a command palette, a right side panel fed by plugins (Backlinks, Outgoing links, Outline), a status bar, a Graph view, and an Excalidraw board plugin.

## User Stories

1. As the owner, I want a Graphite theme that looks like Obsidian's default dark theme, so that the app feels familiar.
2. As the owner, I want Graphite in the theme list next to Day, Night and Sepia, so that I can switch back.
3. As the owner, I want the left ribbon of icons to stay thin and quiet, so that the note gets the space.
4. As the owner, I want my notebooks and pages in a file-tree style list, so that I find pages like in Obsidian.
5. As the owner, I want a Settings › Plugins page that lists every plugin with a name, a short description and an on/off switch, so that I choose what the app does.
6. As the owner, I want my plugin switches to be remembered, so that they are the same after a reload.
7. As the owner, I want a plugin that is off to leave no buttons, commands or panels behind, so that the app stays calm.
8. As the owner, I want a command palette on Ctrl+P (and Cmd+P on a Mac) that lists every command of every plugin that is on, so that I can do anything by keyboard.
9. As the owner, I want to type a few letters in the palette to filter commands, so that I find one fast.
10. As the owner, I want Enter to run the chosen command and Escape to close the palette, so that it feels like Obsidian.
11. As the owner, I want the palette to be reachable by a button too (44 px), so that it works without a keyboard on the iPad later.
12. As the owner, I want a right side panel that I can open and close, so that I see extra views next to my page.
13. As the owner, I want a Backlinks view in the side panel that lists the pages linking to this page, so that I see connections.
14. As the owner, I want an Outgoing links view listing the pages this page links to, so that I see where it leads.
15. As the owner, I want an Outline view listing the headings of this page, so that I jump inside long pages.
16. As the owner, I want to click an item in these views to open that page (or heading), so that I move fast.
17. As the owner, I want a status bar at the bottom with the word count and the backlink count, so that I see them at a glance.
18. As the owner, I want a Graph view that draws my pages as dots and my note links as lines, so that I see how my notes connect.
19. As the owner, I want to click a dot in the graph to open that page, so that the graph is a way to move around.
20. As the owner, I want the page I'm on to be marked in the graph, so that I know where I am.
21. As the owner, I want an Excalidraw plugin that gives me drawing boards, so that I can sketch diagrams like in Obsidian.
22. As the owner, I want a "New board" command and ribbon button, so that I start a board fast.
23. As the owner, I want my boards saved in the app and listed in Excalidraw's own place, so that I find them again.
24. As the owner, I want a board to load only when I open it, so that the app stays fast.
25. As the owner, I want my pen, text boxes and page view to work exactly as before, so that nothing I use is lost.
26. As the owner, I want everything to work by click, by key and with 44 px targets, so that it works on the iPad later.
27. As the owner, I want text in English through the app's text files (i18n keys), so that it can be translated later.

## Implementation Decisions

- **Plugin registry** (new deep module): one small interface: `registerPlugin(def)`, `isEnabled(id)`, `setEnabled(id, on)`, `commands()`, `ribbonItems()`, `panelViews()`, plus a subscribe for React. A plugin definition has: id, name key, description key, default on/off, commands (id, name key, optional key, run), optional ribbon item, optional panel view (id, title key, React component, lazy). Switch states are saved under one preferences key. The registry is the single source for the palette, the ribbon and the side panel.
- **Built-in plugins**: Backlinks, Outgoing links, Outline, Word count (status bar), Graph view, Excalidraw. All on by default except none; each can be switched off.
- **Theme**: a fourth theme `graphite` in the theme list (colours in the tokens file per `data-theme`); dark editor colour scheme. The theme-boot script learns the new value.
- **Command palette**: a dialog using the existing shared dialog; filter by words in the name; up/down/enter/escape; opened by Ctrl/Cmd+P and by a button in the top bar.
- **Side panel**: a right column inside the shell, toggled by a top-bar button and a command; shows the views of the plugins that are on, as tabs.
- **Status bar**: a thin bar at the bottom of the page view; plugins add items (word count, backlinks).
- **Graph**: reads pages and the links table; a simple force layout drawn on a canvas; lazy-loaded; route `#/graph`.
- **Excalidraw**: the `@excalidraw/excalidraw` package (MIT), loaded only on the board route `#/board/<id>`; boards saved in a new database table `boards` (id, title, scene JSON, updatedAt) through a board service; one database upgrade step.
- Pen, text boxes and the page view: unchanged.

## Testing Decisions

- Good tests check what the person sees or what the service returns, never inner details.
- Unit tests: plugin registry (enable, disable, persisted, commands of off plugins hidden); palette filter; graph data builder (nodes and edges from pages and links, trashed pages left out); board service (create, save, list).
- Browser tests (chromium): open the palette with Ctrl+P and run a command; switch a plugin off in Settings › Plugins and see its button go; backlinks panel lists a linking page; graph shows dots and opens a page on click; a board opens and keeps a drawing after reload.
- Prior art: src/settings tests, src/links/linkService tests, e2e/*.spec.ts in the same style.
- The full unit suite stays green.

## Out of Scope

- Downloading plugins from the internet, a plugin store, third-party plugin code.
- Obsidian's name, logo or icons.
- Sync of boards to the server; boards inside a page (a later "board block").
- iPad WebKit testing (WebKit is not available in this sandbox).

## Further Notes

Sandbox only. Each ticket is built test-first and reviewed once.
