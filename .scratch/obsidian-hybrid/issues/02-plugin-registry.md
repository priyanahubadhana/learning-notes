# 02: Plugin registry and Settings › Plugins

**What to build:** a small plugin registry (see spec "Implementation Decisions") and a Settings › Plugins page listing each built-in plugin with name, description and an on/off switch, remembered after reload. Ships with one trivial plugin ("Word count", status-bar item only, real item added in 05) so the slice is visible end to end.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Unit tests: register, enable/disable, persisted, commands/ribbon/panels of an off plugin are not returned
- [ ] Settings › Plugins lists plugins with working 44 px switches, keyboard reachable
- [ ] Text through i18n keys
- [ ] Browser test: switch off, reload, still off
