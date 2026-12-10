# Graph view
## Sub-features
Dots = pages, lines = note links, trashed pages left out, current page in accent, click/Enter opens, Tab/arrows walk the dots.
## How to get to it (user POV)
Ribbon network icon, Quick access › Graph, or palette "Open graph view".
## Driving it with verify.mjs
`journey palette-graph`; dot positions are only on the canvas, so click by computing them as e2e/graph.spec.ts does.
## Gotchas
A fresh profile has 18 sample pages; tests that want "exactly 2 dots" trash the others first.
