# Side panel and status bar
## Sub-features
Toggle (top-bar "Side panel", palette "Toggle side panel"); tabs Backlinks / Outgoing links / Outline; click opens the page or heading; open/closed and tab remembered. Status bar: words · characters, "N backlinks" opens the Backlinks tab.
## How to get to it (user POV)
Open a page, click the panel button at the top right.
## Driving it with the e2e specs
`npx playwright test e2e/sidePanel.spec.ts e2e/statusBar.spec.ts --project=chromium` (they make page A with a real `[[` link to B).
## Gotchas
The `[[` link picker needs a wait for the dialog and the right option before Enter. Tab titles clip at the default width (round-2 fix item).
