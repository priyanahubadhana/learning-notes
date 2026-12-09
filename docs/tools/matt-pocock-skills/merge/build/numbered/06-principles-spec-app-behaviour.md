[[06-0001]]
## App behaviour notes

[[06-0002]]
Not part of the design rulebook. Extras about how the app works, found while building this doc, kept here for when I build the app.

[[06-0003]]
- **Liked and folders:** "Liked doesn't make sense" as a feature of its own. Liked is just one page property, like tags and the other properties Obsidian and the Learning Notes app already have; it sorts and filters like any other property. A folder is where a page lives: "Move to…" changes its place, like a file manager on a computer.

[[06-0004]]
- **Mind maps:** one of my three daily tools. The layout is automatic, left to right; rearranging means dragging a branch onto another (it becomes the last child) or Alt + arrows; Escape keeps the typed text; "Save as picture" adds a picture below while the map stays editable.

[[06-0005]]
- **How the drawings are built (all free; nothing calls a paid service):**
  - Sketch look: a drawing is a Markdown file (Name.excalidraw.md) holding the scene as JSON; the Obsidian Excalidraw plugin opens and re-saves it. Two ways to make one: a Node script that writes the file (default; best for batches, Obsidian need not be open), or ExcalidrawAutomate scripts run inside Obsidian (for drawings edited in place). A custom font is set in the plugin. Verify the saved file format once with a hand-saved sample before generating in bulk; write minimal elements and let the plugin tidy them.
  - Mind map structure references: Excalidraw's mind-map guide (spider and tree maps), the Excalidraw Mindmap plugin (colour per branch, collapsible), sketchnote guides (borders, doodles, dividers).
  - Doodle sources: Excalidraw libraries (MIT): storytelling figures, stick figures, speech bubbles, post-its, software architecture, technology logos, lo-fi wireframing kit; a script can copy a library item into any drawing, keeping its group so it moves as one. SVG sets: Doodle Icons by Khushmeen (400+, CC0), Open Doodles by Pablo Stanley (people, CC0), Smashing's 100 doodle icons (credit requested). Keep our own doodle library and reuse it everywhere.
  - Clean look: Obsidian Canvas (JSON Canvas): text, file, link and group nodes; preset or hex colours; labelled groups; edges with sides, arrows and labels. Build the JSON properly, never by gluing strings, and check every edge points to a real node. Limits: no per-node fonts or shapes; slows above a few hundred nodes. For big sets, use a Bases table or cards view instead.
  - Dashboards in Obsidian: Dataview JS tiles in a grid, small inline SVG sparklines, bars and donuts, or a Charts plugin; give your own output a class so the styles reach it.
  - Study bases: each study page carries cover, subject, status, due and progress; a Bases cards view shows covers grouped by subject; a table view tracks with summaries. Covers are made locally, never from a paid image service.
  - Risks to remember: file formats can drift between plugin versions; text widths are estimates, so boxes may need padding; the first approved sample becomes the reference, since no ready warm-paper sketch gallery exists.
