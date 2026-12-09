## 6. How we work

How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.

### Same product, new look

- A new look changes only the style; every feature stays.
- New screens show only what the app really has or plans to have.
- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.
- Before drawing a screen, take a picture of the real one and keep every part in the same spot.
- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".

### Old ideas, new touch

"Please do not lose the new feature you added. I loved them. They had a touch of Obsidian that I liked."

- The old app gives ideas, not a copy.
- When the old app and a newer design differ, which one wins is decided case by case: ask me each time it comes up.
- New features I liked are never lost when going back to old ideas.

### How design briefs are shown to me

- A design brief puts each picture right next to my note about it, grouped by screen, never "see Image 1"; a markdown-only brief was "too complicated".

### Adding new work to the doc

- Explain first, show the picture, then add it to the doc only after I confirm.

### How we decide

- Picker pages with ♡ for each choice; picks save to a file with my notes (for example colours, reading letters, mind map, side bar, graph background, moving banners).
- My notes on a heart matter more than the heart itself ("I liked only the night paper").
- Answers in feelings are turned into numbers and written back.

### Pages made for me

- Every page for me (a picture for a yes, a plan, a report) is a private Claude Artifact I can comment on.
- Copy the liked sample: the conclusion first ("In short" box); PC and phone side by side at the same scale; orange numbered rings on what is new, with one short note per ring; "real" and "sample" badges on numbers; before and after pairs with an Undo message; plain short words, no ids; my theme and Atkinson Hyperlegible, Day with a Night button; the picks at the end, grouped, each with options and "my pick".

### Which rule wins

- The new design (Sketchbook system, its tokens and the approved pictures) wins on a clash.
- Where the new design is silent, the old app rules apply (principles, quality standard, UI patterns, owner decisions, the old system table).
- My own newer word always wins over an older document.

### Clash log (which side won)

| # | Clash | Won |
| --- | --- | --- |
| 1 | violet accent and violet-tinted neutrals vs blue accent and warm paper | new |
| 2 | glass bars and a violet wash vs no glass, no glow, no AI gloss | new: solid parts |
| 3 | Night, Day, Sepia vs Day and Night | new; I removed Sepia |
| 4 | system font then Inter vs Atkinson Hyperlegible | new |
| 5 | handwritten titles vs clean headings, handwriting as accents | new |
| 6 | red for Delete vs one wine red with icon and word | new |
| 7 | old ease curve vs the new token curve | new |
| 8 | old radii vs the new radius table | new |
| 9 | toasts also for results not visible vs only Undo and problems | new |
| 10 | Lucide rail icons vs my own drawings | new |
| 11 | Dashboard tab first vs Summary first | new |
| 12 | Undo and Redo always at top left vs a setting hides it on the PC | new (adds the setting) |
| 13 | soft purple text selection vs quiet ink grey | new |
| 14 | same patterns on every device vs iPhone keeps Obsidian's toolbar | my newer rule |
| 15 | More at the front vs More last | old (the newer of the two); new design silent |
| 16 | icon stroke 1.6 vs 1.75 | old pick 1.75; new design silent |
| 17 | Level starter vs always Professional | dropped |
| 18 | never delete a look vs Sepia removed | my word |

**Universal decisions (confirmed 9 Dec 2026):** rows 2 (no glass, solid parts), 16 (icon stroke 1.75), 6 (Delete in wine red with icon and word; brick red only for Personal) and 15 (More last, with ▾) hold for every app built from this rulebook. They are not asked again per app.

**Toast rule (row 9, universal, confirmed 9 Dec 2026):** Toasts only for Undo and problems. Things that happen quietly, like saving, show no toast. This keeps the screen calm, so the toasts that matter get noticed. Same rule in every app.

### Recording

- Every decision goes into the design system with its status: settled (decided and locked; build it this way), liked (I liked it, but it is not locked and may still change) or open (not decided yet; needs my answer). My feedback is kept in my own words. Never lose a pick.

### Checklist for every design and review

- [ ] Every colour, size, radius, layer and motion value comes from the tokens; nothing typed by hand.
- [ ] Every old function of this area has a place; none is dropped.
- [ ] The picture for this screen is approved before the build.
- [ ] The look matches the approved picture; where the picture is silent, the rules decide.
- [ ] Nothing hover-only.
- [ ] Every control is 44 pt or more and works by click, key, finger and Pencil (Scribble on).
- [ ] Danger uses the wine red with an icon and a word; the Personal red is not danger.
- [ ] Colour is never the only signal; every text pair passes WCAG AA.
- [ ] Control edges use the strong line colour.
- [ ] Motion uses the tokens; nothing animates while typing or drawing; reduced motion works.
- [ ] Each change has one Undo; toasts only for Undo and problems.
- [ ] Customising follows the one pattern: tap, ✎ or ⋯, a card beside it; one card at a time.
- [ ] Nothing covers the words or the fixed frame.
- [ ] Day and Night both checked; no glass, no pure black. Why: in the notes app's 80 tasks, the first review most often failed on the look, not the code; the repeat fault was dark-mode pictures that came out light. In plain words: the food was fine, but the plate went back to the kitchen. (Lesson added 9 Dec 2026.)
- [ ] Edge cases tested: fast taps, Pencil versus finger, offline, reload, small screen.
- [ ] Plain words, sentence case, one name per option.
- [ ] No glow, no neon, no sparkle icon, no "AI gloss".
- [ ] Accessible: keyboard path, labels, contrast, reduced motion. (Same rule as the Workflow tab's "Accessibility. Screen readers, larger text and good contrast.": one rule, not two.) (Contrast and reduced motion are also checked in the WCAG AA and Motion ticks above, on purpose: not a duplicate to fix.)
- [ ] Every text through i18n keys, in every language.
- [ ] Speed budget stated and tested. (Same rule as Principles › 8: "Each feature states its speed limit": one rule, not two.)
- [ ] Flexible: what is customisable, and where in Settings (simple default, advanced ▾).
- [ ] Also tested: app switch, a big notebook. No data loss. (From the notes app's quality standard, added 9 Dec 2026.)
- [ ] Switches for on/off. Segmented controls for choices, sliders for amounts, swatches for colours. (From the notes app's owner UI patterns, added 9 Dec 2026.)
- [ ] Live previews. Style, border, size and layout changes show immediately on the object. In plain words: like tasting a milkshake while you add sugar, you see each change at once, not after pressing Apply. (From the notes app's owner UI patterns, added 9 Dec 2026.)
- [ ] Long-hold (with feedback) for moves. Hold-to-unlock rings for locks. In plain words: to move something, press and hold until it looks picked up, like lifting a cup before you carry it; to unlock, hold while a ring fills, like holding a gas-stove knob in before it lights, so a quick tap never does it by accident. (From the notes app's owner UI patterns, added 9 Dec 2026.)

The checks from Accessible to Flexible come word for word from the learning-notes app's Design and quality check (spec template v2, owner, 22 Nov 2026). Added 9 Dec 2026.

### How design work is done

- Divide the work into smaller parts; several strong worker agents, then an advisor agent reviews, then it comes back to me, so no context is lost.
- Show only what changed, each with a fresh comment box.
- Pages for me are Artifacts, so I can comment on them.

### Finding my taste (never ask "do you like it?")

- Start from 3 to 5 target feeling words; show clearly different options; collect quick gut picks; check them against the words.
- Methods, best first: this-or-that picture pairs (change ONE thing, random sides); pick 1 of 3 style tiles; pick up to 3 words it should feel like and 1 it must never (about 25 shuffled words, about 40 % negative); sliders only to confirm; thumbs on things I already know; optional text last.
- Keep a round to 12 items or about 8 minutes. End with a "what we heard" summary to confirm.
- Each answer maps to a token: airy or packed to spacing; round or sharp to radius; soft or bold to colour strength; hand-made or clean to heading font and box style; light or dark to theme. A "never" word becomes a hard rule.
- Picks save to the PC by themselves; every picker page also has Save to PC and Copy buttons.

### Making and checking pictures

- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).
- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.
- Screenshot every screen and look at it before showing me.
- Ask with pictures, not words; show only what changed.
- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".
- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".
- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.
- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?

### Building the look into a product

- Tokens to Obsidian: a CSS snippet mapping tokens onto Obsidian's variables for light and dark, no !important, with Style Settings switches; the new look behind an on/off switch, the old look one tap away.
- Tokens to a web app: the same tokens file (or design-token JSON via Style Dictionary). Share tokens, not component code.
- Each task: a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the approved picture.
- One worker per place, one adviser per batch.

### Tools and cost

- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).
- Figma writing needs a paid seat: ask me before any account or money.

### Research behind the method

#### Design-system practice

- The working sequence loops: research, information architecture, wireframes, visual design, prototype, usability test, handoff, iteration. Each step has a known output (personas, journey maps, site maps, flowcharts, wireframes, prototypes, test reports).
- Tokens in three tiers: primitive values, semantic roles, component tokens. Components read only semantic or component tokens. The shared format is DTCG (stable version 2025.10).
- One visual language across apps: share tokens and principles, not component code; each platform builds its own components from the tokens. Themes are sets of values for the same token names (brand, mode, density). For a plugin inside another app, the host's theme variables drive the semantic tier.
- Fixed scales for spacing, type, radii and elevation; strong hierarchy through clear jumps in size and weight; WCAG 2.2 AA (text 4.5:1, large text and non-text 3:1; targets at least 24 px, 44 px at the stricter level we use).
- Governance: contribution backed by evidence; versions follow deprecate, migrate, remove.
- New components pass the GOV.UK gate: useful, unique, usable, consistent, versatile; plus Nielsen's ten and the WCAG checks.
- Why AI pages look generic: they drift to the average of their training. Fix: decide the specific look and the system (type, colour, spacing, radius) before generating anything, then use real content.

#### Finding taste (for a non-designer)

- Pin 3 to 5 target words first, then show concrete visual options and score reactions against the words. Image-based forced choices work best; open "what do you like?" questions and long rating grids work worst.
- Questionnaire order: context and goals, target words, visual reactions (pairs or tiles), anti-goals (what would be wrong), optional notes last. 15 questions or fewer, under 10 minutes (ideally 5 to 8 items).
- Narrow each word in context (what "bold" means here), turn it into settings for colour, type, spacing and density, shape and imagery, then check the first draft back against the words.
- Mood boards set the feeling before any mock-up; mark notes on them as keep (green) or avoid (red). Use one board per mood and never mix opposite moods (calm and serious with fun and cute). Boards are about visuals, not features.
- Style tiles sit between a mood board and a mock-up: fonts, colours and sample buttons and headings, with no layout. Several fully finished mock-ups can hurt, because people mix pieces into a "Frankencomp" and feel falsely finished.
- Pick words, then narrow them: metaphor questions ("if this app were a vehicle, which one?") and opposite pairs (modern or old-fashioned) bring out the words; each word is then narrowed in context ("premium" can mean refined, exclusive or simply minimal).
- Perception maps: place references on two axes (traditional to progressive, understated to bold); disagreements are the most useful result, and references guide the feeling, never final choices.
- Avoid near-identical options: they make people invent an answer (the "query effect"); never ask only "do you like it?", always "which, and why?" against the target words.

#### Tools an agent can use

- Penpot (open source, free): official MCP that can read and write components, styles, tokens and pages; the best free option.
- Figma: an agent can edit through the Figma MCP (beta), but it needs a paid plan and will become usage-based.
- Miro, Framer and Canva have official MCP servers; Excalidraw and tldraw mostly community ones.
- Anthropic design skills (frontend-design, theme-factory, canvas-design, brand-guidelines, web-artifacts-builder, webapp-testing) and the shadcn/ui MCP are free.
- Style Dictionary turns one DTCG tokens file into CSS for both the web app and Obsidian (Obsidian themes are CSS variables; Style Settings adds switches).
- Playwright MCP drives a real browser for screenshots and design review.

(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)
