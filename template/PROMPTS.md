# Prompts, one for each stage

Start Claude Code in this folder. Send the prompt of the stage you are in.

| Stage | First do this | Prompt |
|---|---|---|
| Discover | Put the brief in `raw/brief/` | `Discover: read the brief and write the research plan.` |
| Discover | Put each research note in `raw/research/` | `Discover: the research is in. Tell me what surprised you, and which claim you do not trust.` |
| Define | — | `Define: fill the four Define notes, then the four statements in CLAUDE.md.` |
| Develop | Put screenshots of the product in `raw/inspiration/` | `Develop: reverse-engineer the design system from raw/inspiration into wiki/design-system.` |
| Develop | — | `Develop: make three directions in output/directions.` |
| Develop | Choose a direction | `Develop: we chose direction <A/B/C>. Write the concept and its content in wiki/concept.` |
| Deliver | — | `Now that we have everything in place, build the prototype. Follow CLAUDE.md: use the styles in wiki/design-system, build the components first and show them in components.html, then the screens. Stick to the 4 pt grid. Run node check.mjs before you stop.` |
| Deliver | — | `Deliver: write the test plan for one session with five people.` |
| Deliver | — | Paste each change request as it is. |
