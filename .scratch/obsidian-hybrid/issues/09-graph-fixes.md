# 09: Graph view follows the rules (round 2 fix list)

**What to build:** the graph reads through a service, uses the router for links, marks the page you came from correctly, and uses design tokens only.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] A graph service (e.g. `src/graph/graphService.ts`, or a function in an existing service) returns pages + links; GraphScreen no longer touches `db` (review-round1 Standards 1)
- [ ] Hashes come from `routeToHash()` in src/app/router.ts, not hand-built strings (graph and boards)
- [ ] "Current page" = the page the user came from when opening the graph (route history/navHistory), not "first recent page read once"; a test proves it
- [ ] No raw hex/px in GraphScreen: colours and font come from CSS variables (no '#888' fallbacks; if a variable is missing, fail visibly in dev), size via tokens/Tailwind scale
- [ ] The graph's import of `search/recentPages` is removed or moved behind core/app (CODE-MAP: no new feature-to-feature imports)
