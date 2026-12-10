# Command palette
## Sub-features
Open (Ctrl/Cmd+P, top-bar button "Command palette"), filter by words in any order, Up/Down, Enter runs, Esc closes and returns focus; lists only commands of plugins that are on.
## How to get to it (user POV)
Press Ctrl+P anywhere, or click the ⌘ button in the top bar (new shell only).
## Driving it with verify.mjs
`journey palette-graph`. By hand: `page.keyboard.press('Control+p')`, `getByRole('dialog', {name:'Command palette'})`, `getByRole('option', {name})`.
## Gotchas
The button lives only in the new shell (`foundation.shell`). Ctrl+P must not open the print dialog.
