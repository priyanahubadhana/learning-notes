# 11: Polish under Graphite (round 2 fix list)

**What to build:** small fixes from the round-1 review and pictures.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] shell.css and fileTreeGraphite.css additions use spacing/radius/type tokens only (no raw 4px/6px/12.5px/28px); where no token exists, use the nearest token and list it
- [ ] Side panel tab titles are not clipped at the default width (picture before/after)
- [ ] "Toggle side panel" is not offered in the palette when the new shell is off (story 7: no dead commands)
- [ ] Theme swatch accent for Graphite equals the `--color-accent` token
- [ ] Word count separator ' · ' goes through t()
