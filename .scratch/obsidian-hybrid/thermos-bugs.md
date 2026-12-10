# /thermos: bugs & security reviewer (Opus), whole night 6df8ab6...HEAD

Medium-high: **1. Side panel + status bar leak a locked page** (Outline lists its headings, word count shows) because they sit outside PageGate; the old outline hides them on purpose (LeftPanel.tsx:136 `!page.locked`).
Medium: 2. Ctrl/⌘+P no longer prints (global, no flag). 3. Board delete: one tap, no confirm/undo/Trash. 4. Graph layout O(n²)×200 on the main thread, re-run on every change: freezes with thousands of pages.
Low: 5. Plugin switch doesn't gate #/board, #/graph routes. 6. "Show tags" is a dead command when the new shell is off. 7. Only 2 of 9 Excalidraw font families self-hosted; CSP blocks the rest. 8. Board background/zoom-only changes never saved; no save on tab hidden. 9. All plugins on by default for every user, also in the old frame (confirm intended).
Checked clean: DB v25 + restore + update level, backups include boards, boards local-only, Graphite boot, no XSS sinks, CSP ok for Excalidraw, scene goes through restore(), settingsMirror race fix correct.
