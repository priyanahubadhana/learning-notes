# S12 · Two-axis review: standards and spec

> **Matt's /mp-code-review:** Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them side by side. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\".  
> Skill file: [.claude/skills/mp-code-review/SKILL.md](../../.claude/skills/mp-code-review/SKILL.md)


## How our workflow fits here

- **Fit:** V3 Verification and the 10-check Final Audit are the review in a fresh chat; "Built" is set by a program, "Passes" by the owner.
- **Plain:** A fresh inspector checks the whole house, not the builder.
- **Also:** [01-0023](S12-mp-code-review/01-review-steps.md#b01-0023) (done when proven) and [16-0037](S12-mp-code-review/01-review-steps.md#b16-0037) (test steps for the owner) sit here.

<sub>Note from ticket T1.</sub>

- **Fit:** The design rulebook, the theme and the final palette (V3 and its V2 record) are the repo's documented design standards. /mp-code-review's Standards axis checks each changed screen against them: tokens, 44 pt targets, one Undo, contrast, i18n, one close button, one toast style, fixed sizes and layers, Day, Night and phone width, and "same product, new look keeps every feature" ([08-0143](S12-mp-code-review/02-design-principles.md#b08-0143)..[08-0162](S12-mp-code-review/02-design-principles.md#b08-0162)).
- **Plain:** A building code the inspector holds up against every new screen.
- **Also:** [09-0030](S12-mp-code-review/03-theme.md#b09-0030) (final palette), [09-0112](S12-mp-code-review/03-theme.md#b09-0112) (feelings become numbers) and [10-0451](S12-mp-code-review/04-screens-and-review-checklist.md#b10-0451) sit here; [08-0054](S04-domain-modeling.md#b08-0054) one name per thing (S04); [04-0019](S32-chief-of-staff.md#b04-0019) check against the approved picture (S32).

<sub>Note from ticket T3.</sub>

## Our workflow, word for word (V3) · 737 blocks

This section is long, so its V3 text is split into 7 parts by topic. Every block keeps its anchor (`#bNN-NNNN`); a link to a block goes to the part that holds it.

| Part | What it holds | V3 blocks |
| --- | --- | --- |
| [1. Review steps in the workflow](S12-mp-code-review/01-review-steps.md) | Spec-first preparation, verification, the final audit check, UI lessons, and the test steps. | 28 |
| [2. Design principles](S12-mp-code-review/02-design-principles.md) | The core principles a review checks: north star, simple but nothing lost, the Sketchbook way, not AI-made, real content. | 169 |
| [3. The theme](S12-mp-code-review/03-theme.md) | Colours, letters and fonts, icons, spacing, motion, component looks, density and how the theme works. | 89 |
| [4. Screens and the review checklist](S12-mp-code-review/04-screens-and-review-checklist.md) | Sheets, dialogs and menus, toasts, sizes, customising, touch and cards, and the checklist for every design and review. | 80 |
| [5. Design principles (V2 record)](S12-mp-code-review/05-record-principles.md) | The same principles as kept in the original Design Rulebook Version 2. | 169 |
| [6. The theme (V2 record)](S12-mp-code-review/06-record-theme.md) | The theme as kept in the original Design Rulebook Version 2. | 91 |
| [7. Screens and the review checklist (V2 record)](S12-mp-code-review/07-record-screens-and-review-checklist.md) | The screen rules, a few visual lines and the review checklist as kept in the original Design Rulebook Version 2. | 111 |
