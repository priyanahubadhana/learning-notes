# Third-party licences (plugins)

| Package                | Version | Used for                           | Licence | Loaded                               |
| ---------------------- | ------- | ---------------------------------- | ------- | ------------------------------------ |
| @excalidraw/excalidraw | 0.18.0  | Excalidraw boards plugin (#/board) | MIT     | Only on the board route (lazy chunk) |

Excalidraw's own fonts that the boards use (Excalifont, Assistant) are copied to `public/excalidraw-assets/fonts/` so no CDN is called (the app's content security policy blocks one). Both fonts ship with the package under its licence terms (Excalifont and Assistant are SIL Open Font Licence 1.1 fonts; not re-verified against the font authors' sites in this sandbox).

Font licences of the app itself: see `LICENCES-FONTS.md`.
