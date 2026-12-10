# 10: Plugin sidebar rows through the registry; shared test helpers (round 2 fix list)

**What to build:** a plugin can add a Quick-access sidebar row through the registry (like ribbon/panel/status), so Sidebar.tsx no longer names Excalidraw or Graph; rows follow the rules; browser tests share helpers.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `PluginDefinition` gets an optional `sidebar` item (id, labelKey, lucide `icon`, `isActive(route)`, `run`) and `sidebarItems()`; Sidebar.tsx draws them generically; the Boards and Graph rows move to their plugin definitions (review Standards: Shotgun Surgery, Data Clumps)
- [ ] Rows use lucide icons (not ✎), RTL-safe classes (`text-start`, not `text-left`), and a 44 px target on every pointer (rules/architecture.md, CLAUDE.md)
- [ ] `palette()`/`runCommand()` and the IndexedDB reader move into e2e/helpers.ts; the specs import them (rules/testing.md)
- [ ] e2e/plugins.spec.ts also switches off a plugin **with a button** (Graph) in Settings › Plugins and sees its ribbon button and sidebar row go (spec Testing Decisions)
- [ ] Stale comments fixed: db.ts v25 ("synced" → local), builtins.ts ("ticket 08")
