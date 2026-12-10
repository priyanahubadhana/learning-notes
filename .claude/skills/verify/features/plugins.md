# Plugins
## Sub-features
Settings › Plugins lists Word count, Backlinks, Outgoing links, Outline, Excalidraw, Graph with 44 px switches; off = no commands, ribbon buttons, panels, status items or sidebar rows.
## How to get to it (user POV)
Settings (gear) › Plugins.
## Driving it with the e2e specs
`npx playwright test e2e/plugins.spec.ts e2e/railRibbon.spec.ts --project=chromium`.
## Gotchas
Switches are saved under `learning-notes:plugins.enabled`.
