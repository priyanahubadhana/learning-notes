# Excalidraw boards
## Sub-features
New board (ribbon, palette, Boards screen), draw, debounced save (500 ms), rename title, list, delete (soft).
## How to get to it (user POV)
Ribbon shapes icon "New board", or Quick access › Boards.
## Driving it with verify.mjs
`journey board`. Click the canvas centre first, then press `r` and drag; clicking near the left edge hits the sidebar resizer.
## Gotchas
Excalidraw loads only on `#/board/…` (own 523 KB chunk). Fonts are self-hosted in public/excalidraw-assets.
