[[07-0001]]
# Design

[[07-0002]]
UI lessons for every app. They also go into the DESIGN.md that /design-check checks screens against.

[[07-0003]]
**Empty states tell the user what to do next.** An empty screen is the best moment to show the next step, so it is never a blank page. Example: when the review cards run out, show "No recall cards yet. Add one with + or press C", not "No cards".

[[07-0004]]
**Labels are short and in sentence case.**

[[07-0005]]
- Cut words that add nothing: "Add recall card", not "Add new recall card". "Save", not "Click here to save your changes".

[[07-0006]]
- Capitalise only the first word: "Add recall card", not "Add Recall Card". "Export video file", not "Export Video File".

[[07-0007]]
**Don't rely on browser pop-ups for confirmations.** Confirm inside the app's own UI, not with the browser's built-in pop-up. Browser pop-ups block the whole page, look different in every browser and don't follow the app's design. Use the app's own dialog, or let the action happen with an undo. Found by /code-review on the workflow-tracker test app. Used in: Final Audit Check (Polish), /design-check.

[[07-0008]]
**Design lives here, in full.** The Design sub-tabs 1 to 7 and Spec › App behaviour hold the whole Design Rulebook Version 2, word for word with every picture. This doc is the one source for how my apps look and behave, and for how we plan, build and check. The original rulebook tab is kept as a record only: new design rules go into the sub-tabs, never into the record. The Sketchbook Modular Architecture Specification is the plan to turn these Design tabs into design skills. /design-check becomes part of its last skill and checks the full 17-point checklist (in Design › 6. How we work on design). Until the merge is finished, use only these sources: this doc, the Design Rulebook Version 2 (the Claude Doc and its Word copy in Google Drive), and the Sketchbook Modular Architecture Specification, for how the design skills are split up. Once the merge is done and audited, this doc is the only source for design and workflow, and the Sketchbook spec is kept only as the skills plan. Every other design file is for reference only. Used in: Explore, Spec-first preparation, Validation, Final Audit Check (Polish), /design-check.

[[07-0009]]
The original Design Rulebook, kept as a record only, is the sub-tab under this one: Design Rulebook Version 2 (original, kept as record)
