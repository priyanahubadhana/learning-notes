# 13: Release fixes from /thermos (round 3)

**What to build:** fix what the release review found, worst first. Source: .scratch/obsidian-hybrid/thermos-bugs.md.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] **(privacy, first)** While a locked page is not unlocked, the side panel and status bar show nothing from it (no headings, links, tags, counts): pass no page to them, the way LeftPanel checks `!page.locked`. Browser test: lock a page (find how existing lock e2e specs do it), open the side panel on Outline, see no heading text and no word count; unlock, see them.
- [ ] Ctrl/⌘+P opens the palette only when the new shell is on; with it off, the browser's print works as before (unit or e2e test).
- [ ] "Show tags" has the same `when` guard as "Toggle side panel" (no dead command in the old frame).
- [ ] Side panel tabs: with four tabs the labels have visible space between them and stay readable (no run-together text); picture before/after at 1400 and 820.
- [ ] Board delete asks first (the app's shared confirm dialog), and the boards list offers Undo right after (the app's undo/toast pattern) or the deleted board is restorable; test.
- [ ] Board saves also catch background/zoom/grid-only changes and save on `visibilitychange` to hidden (not only pagehide); fix the comment; test.
- [ ] `#/board…` and `#/graph` with their plugin switched off show a calm "This plugin is off · Turn on in Settings › Plugins" screen, not the feature; test.

Logged, not built (owner decisions / later): graph layout in a worker for thousands of pages (#4); self-host all 9 Excalidraw font families (+ licences) (#7); plugins on by default for everyone (#9).
