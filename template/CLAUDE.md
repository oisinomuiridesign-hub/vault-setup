# {{PROJECT}}

A second brain for one product design project, started on {{DATE}}. You (the agent) read it before every task and write back to it after every task. The folders follow the double diamond.

| Stage | Collect in `raw/` | Decide in `wiki/` | Make in `output/` |
|---|---|---|---|
| Discover | `brief/`, `research/` | `discover/Research plan.md` | — |
| Define | — | `define/`: themes, insights, opportunities, How Might We, four statements | — |
| Develop | `inspiration/`, `assets/` | `design-system/`, `concept/` | `directions/` |
| Deliver | test results in `research/` | `deliver/Test plan.md` | `prototype/`, `changelog.md` |

`raw/` holds what came in: read it, never change it. `wiki/` holds what we decided: short notes, one idea each. `output/` holds what we made.

## The four statements

Fill these at the end of Define, from `wiki/define/`. Judge every direction and every screen against them.

1. **Problem.** [not written yet]
2. **Hypothesis.** [not written yet]
3. **Value proposition.** [not written yet]
4. **Product goal.** [not written yet]

## Read first

1. This file, then `PROMPTS.md` to see which stage we are in.
2. The brief in `raw/brief/`.
3. The `wiki/` notes of the current stage and the stage before it.
4. For a build: `wiki/concept/`, then `wiki/design-system/`, then the screenshots in `raw/inspiration/`.

## How to work at each stage

1. **Discover.** Read the brief. Write `wiki/discover/Research plan.md`: the questions, the methods and why each one fits, who we can reach, what it costs. When research comes in, it goes in `raw/research/`, one note for each method.
2. **Define.** Fill the four Define notes in order, then the four statement notes, then the four statements above. Every insight cites at least two sources from `raw/research/`; mark an insight with one source as "weak".
3. **Develop.** Rebuild the product's design system from `raw/inspiration/` into `wiki/design-system/`: sample colours, measure sizes, round to the 4 pt grid, note the screenshot each component comes from. Make three directions in `output/directions/`, one HTML file each, same content, different idea. Write the chosen one in `wiki/concept/`.
4. **Deliver.** Build the chosen concept in `output/prototype/` (rules below). Write `wiki/deliver/Test plan.md`. Each change request: make it, run `node check.mjs`, add one line to `output/changelog.md`.

## Prototype rules

- Plain HTML, CSS and JavaScript. No build step, no framework, no npm. Classic `<script>` tags, so it opens with a double-click.
- Files: `index.html`, `components.html` (every component, every state), `css/tokens.css`, `css/base.css`, `css/components.css`, `js/icons.js`, `js/data.js`, `js/components.js`, `js/app.js`, `assets/`.
- Order: tokens, then components and their gallery, then screens made only of components.
- **Tokens only.** No raw hex values outside `tokens.css`.
- **4 pt grid.** Every size, gap, padding, line height and radius is a multiple of 4. Exceptions: 1 px hairlines and the 2 px focus ring.
- Platform from the brief: a 390 × 844 phone frame for an app, a 1440 × 900 frame for a web app.
- Real content from `wiki/concept/`. No lorem ipsum, no emoji.
- WCAG 2.2 AA contrast, 44 pt tap targets, labels on icon buttons, `prefers-reduced-motion`.
- Run `node check.mjs` before you stop. Fix every problem it lists.

## Rules

- Link notes with `[[note name]]`, so the graph shows how the brain grows. Every wiki note links to the raw notes it comes from.
- Never invent users, quotes or numbers. If a fact is missing, write "[unknown]" and add it to the open questions of the note.
- Respect the limits in the brief. If a request breaks one, say so and offer the nearest option.
- Keep every note short: people read it on a shared screen.

## Decisions

Add one line for each decision: date, decision, the note it comes from.

- {{DATE}}: project vault started.
