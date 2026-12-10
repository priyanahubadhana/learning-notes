# /thermos: code-quality reviewer (Opus), whole night 6df8ab6...HEAD

Verdict: **not approved** for a real release (fine for a sandbox).
1. The plugin registry is deep for buttons (commands, ribbon, panel, status, sidebar) but **shallow for screens**: Graph and Boards each needed 6 hand edits in App.tsx (now 2,309 lines, +67) plus router.ts. Fix: a `screen` contribution on PluginDefinition and one generic branch in App.tsx.
2. Spaghetti: openPageId ternary duplicates pageIdOfHash; a third copy of the keydown pattern for Ctrl+P (wants one keymap table); optional Shell props with silent no-ops; columns.ts repeats the width sum.
3. Duplicates: cameFrom.ts is a second history tracker next to navHistory; loose tab-id strings (wants `openSidePanelOn(pluginId)`); same `run` written twice per plugin; GraphScreen watches data-theme with a MutationObserver although ThemeContext exists.
4. Boundaries: `as never` ×3 in BoardCanvas; panels import the db singleton while screens take db as a prop.
5. Sizes OK except App.tsx; CODE-MAP.md lists none of the new folders.
6. Tests: railRibbon.test registers into the global registry (leaks between tests); builtins.test pins the exact id order (breaks on every plugin, catches no bug).
Suggested order: screen contribution → delete cameFrom → required Shell props + shared width → typed panel API → inject registry in tests.
