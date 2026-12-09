# S21 · Step-by-step wizards for things only a human can do

> **Matt's /wizard:** Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can perform itself.  
> Skill file: [.claude/skills/wizard/SKILL.md](../../.claude/skills/wizard/SKILL.md) · his guide: [wizard.md](../tools/matt-pocock-skills/docs/engineering/wizard.md)


## How our workflow fits here

- **Fit:** Use /wizard for steps only the owner can do by hand, such as logins, keys, dashboards or a real-device test. This matches V3 test steps (at most three short lines with a gesture icon) and the four things Claude asks about. Never put secrets in chat. The wizard writes them to .env or secrets. Keep the wizard short and say where to look in the app.
- **Plain:** Like a guided tour with arrows on the floor for the jobs only you can do.
- **Also:** [16-0036](S12-mp-code-review/01-review-steps.md#b16-0036), [04-0047](S01-ask-matt.md#b04-0047), [04-0044](S01-ask-matt.md#b04-0044), [16-0034](S26-writing-for-agents.md#b16-0034)

<sub>Note from ticket T9.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
