# Grilling: the Obsidian hybrid (sandbox), round 1

Skill run: /grill-with-docs (= /grilling + /domain-modeling). 10 Dec 2026, 09:30 IST.
The owner is asleep and said "all decisions are up to you". So each question carries my pick, and the pick is taken as the answer. Each answer is open to the owner's change in the morning.

What I heard (owner's words, voice, 09:08 to 09:12):
1. "Make it look like the Obsidian project I was working on."
2. "The text box and the learning note feature can be prioritized … a hybrid of both."
3. "The pen and other feature of learning note plus the text box … the page kind of feature will be kept of the old project."
4. "The toolbar and other stuff too, like backlinking … should be like that."
5. "You can install Excalidraw and multiple other tools and plugins, like Obsidian does."
6. "Make a skill there too." "Do it in some other space … a folder called testing."

---

❓ **Q1 - Base**: Start from a copy of the Learning Notes app (main) and re-skin it, or start a new small app?

➡️ Copy of the app. The pen, text boxes and pages already exist and are tested (4,765 unit tests). A new app would rebuild them badly.

❓ **Q2 - What "look like Obsidian" means**: Which parts?

➡️ The dark graphite theme and purple accent; the thin ribbon of icons on the far left; the file tree; tabs over the note; a right side panel (Backlinks, Outgoing links, Outline); a status bar at the bottom (words, backlinks); a command palette (Ctrl+P); a graph of linked notes. Not copied: Obsidian's logo, its name or its exact icons (it's a real product; we take the pattern, not the brand).

❓ **Q3 - What stays from Learning Notes**: pen, text boxes, page view, notebooks, recall cards?

➡️ All of them stay. Nothing is dropped (owner rule "never drop a feature"). Obsidian's look sits on top.

❓ **Q4 - Plugins**: A real plugin system, or a fixed list of switches?

➡️ A small real plugin registry inside the app: each plugin has an id, a name, a description, commands, optional ribbon button, optional side-panel view and an on/off switch in Settings › Plugins. Plugins ship inside the app (no download from the internet: safe, offline, no store). First plugins: Excalidraw board, Graph view, Backlinks, Outline, Word count.

❓ **Q5 - Excalidraw**: Real Excalidraw or our own drawing board?

➡️ The real open-source Excalidraw component (MIT licence, free, from npm). It's loaded only when a board opens, so the app does not get slower. Boards are saved in the app's own database next to the pages.

❓ **Q6 - Theme default**: Obsidian dark on by default in the sandbox?

➡️ Yes, a new theme "Graphite" (Obsidian-style dark) is the default in the sandbox; Day/Night/Sepia stay in the list.

❓ **Q7 - Proof**: How do we know it works?

➡️ Each ticket gets tests first (/tdd), the full unit suite stays green, a browser walk-through with screenshots, and speed numbers before and after (/benchmark-checklist).

Frontier after round 1: empty for the sandbox build. Real-product questions (brand, store, sync of boards) wait for the owner.
