# 12: Tag pane plugin (round 3: built from the add-plugin skill alone)

**What to build:** an Obsidian-style "Tags" plugin: a side-panel tab listing every tag with how many pages carry it (most used first); clicking a tag opens the app's existing tag view; a palette command "Show tags" opens the side panel on that tab. Switchable in Settings › Plugins, on by default.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Built by following .claude/skills/add-plugin/SKILL.md (report every place the skill was missing, wrong or unclear)
- [ ] Tag counts come from a tested pure function over the app's existing tag data (trashed pages left out), read through a service
- [ ] Switching the plugin off removes the tab and the command (browser test, through Settings › Plugins)
- [ ] Screenshots under Graphite and Day using the verify skill
