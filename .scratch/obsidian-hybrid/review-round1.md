# /mp-code-review of round 1 (6df8ab6..HEAD, src + e2e), two axes, Opus sub-agents

## Standards (summary of the sub-agent's report)
Hard: (1) GraphScreen reads db.pages/db.links directly in UI (architecture.md "all reads/writes go through services"). (2) New feature-to-feature imports (graph→search, plugins→boards/graph/links, shell/settings/Sidebar→plugins) against CODE-MAP "shared things only through core/app/i18n/help/settings". (3) Raw px/hex instead of tokens in shell.css, fileTreeGraphite.css, GraphScreen ('#888', '13px system-ui', min-h-[320px]). (4) New Sidebar rows: ✎ glyph not lucide, `text-left` not RTL-safe, 36 px not 44 px. (5) e2e helpers copied between specs instead of e2e/helpers.ts.
Judgement: duplicated hash builders (router.routeToHash exists); Shotgun Surgery (builtins says "one definition, nothing else changes", but Sidebar hard-codes each plugin); Data Clumps in Sidebar props; two hand-made pref stores; stale comments (db.ts "synced", builtins "ticket 08"); accent swatch ≠ token; ' · ' outside t().
Clean: no test weakened; DB v25 has update path; every new UI feature has an e2e spec.

## Spec
Missing/partial: Graphite not default (ticket 01); everything lives only behind `foundation.shell` (off on localhost) and "Toggle side panel" shows in the palette even when the shell is off (story 7); screenshots for home/page/file tree/graph missing from the sandbox folder; graph "current page" = last opened, read once.
Scope creep: Graph sidebar row; board delete; settingsMirror race fix (small, justified).
Wrong: db.ts comment vs boards 'local'; plugins.spec switches off a plugin with no button.
