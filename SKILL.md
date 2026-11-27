---
name: vault-setup
description: Fill a product design project folder with a double-diamond vault template — raw/, wiki/, output/, a CLAUDE.md map, stage prompts, empty Discover/Define/Develop/Deliver notes and a 4 pt grid check. Use on "vault setup", "set up the project folder", "start a new project vault", "make the template folders". Not for building the prototype (use prototype-playground).
---

# Vault Setup

Fills a project folder with an empty vault template, so the agent and the designer work in the same structure from the first file: `raw/` holds what was collected, `wiki/` what was decided, `output/` what was made, and `CLAUDE.md` is the map. It does not write research, insights or designs; those come later, stage by stage, with the prompts in `PROMPTS.md`. It does not build prototypes (use `prototype-playground`).

## Hard rules

1. **Run `setup.sh`; never write the template files by hand.** The script copies `template/` exactly, so every vault is the same. A vault written by hand drifts from the template, and the prompts in `PROMPTS.md` then point to notes that do not exist.
2. **Never overwrite a file.** The script skips every file that exists and lists it as "kept". The folder can hold the user's own notes, and a template note has nothing worth more than those.
3. **Never fill a wiki note during setup.** The templates stay empty until their stage. A Define note written before there is research invents users and numbers, and the agent later reads them as facts.
4. **Put only what the user gives you in `raw/`.** A brief, a file, a link or pasted text from the request goes into `raw/brief/` as it is, with no summary and no edits. `raw/` is the evidence that everything in `wiki/` cites.

## Sequence

1. **Target folder.** The folder the user names. If they name none, use the current working folder. If the current folder is a home folder, `~/Documents` or `~/Desktop`, stop and ask for a project folder: a vault there mixes the project with every other file.
2. **Project name.** The name in the request. If there is none, the target folder's name. Do not ask.
3. **Run** `sh "<skill folder>/setup.sh" "<target>" "<Project name>"`. The skill folder is the folder of this SKILL.md, usually `~/.claude/skills/vault-setup`. The path changes with how the skill was installed, so never guess it.
4. **Brief.** If the request includes a brief, save it in `raw/brief/` (rule 4). A link: save the page's text as `raw/brief/<Company> brief.md` with the URL on line one. If you cannot read the link, write the URL alone in the file and say that.
5. **Report.** Show the tree (folders and files, without `.gitkeep`), list any "kept" files, and give the one next step from the table.

| Situation after setup | Next step to give |
|---|---|
| `raw/brief/` is empty | "Put your brief in `raw/brief/`, then send the first Discover prompt from `PROMPTS.md`." |
| A brief is in `raw/brief/` | "Send the first Discover prompt from `PROMPTS.md`." |

Also tell the user, in one line each:
- Open the folder as a vault in Obsidian: the graph colours each stage (`raw/` blue, `wiki/define/` violet, other `wiki/` orange, `output/` green).
- `node check.mjs` checks the prototype for the 4 pt grid and raw colours, once `output/prototype/` exists.

## What the template holds

| Path | Stage | Job |
|---|---|---|
| `CLAUDE.md` | all | The map: stage table, four statements (empty), read order, how to work at each stage, prototype rules, decisions log |
| `PROMPTS.md` | all | One prompt for each step, with what to add to `raw/` first |
| `check.mjs` | Deliver | Checks `output/prototype/` for off-grid px values and raw hex colours |
| `raw/brief/`, `raw/research/` | Discover | The brief; one note for each research method, and later the test results |
| `raw/inspiration/` | Develop | Product screenshots and `Inspiration index.md` |
| `raw/assets/` | Develop | Photos and logos for the prototype |
| `wiki/discover/Research plan.md` | Discover | Questions, methods and why, stakeholder claims to test |
| `wiki/define/` | Define | Define 1–4 (themes, insights, opportunities, How Might We), then the four statements |
| `wiki/design-system/` | Develop | Design system, Tokens, Components, Screen patterns, rebuilt from the screenshots |
| `wiki/concept/` | Develop | The chosen concept and its prototype content |
| `wiki/deliver/Test plan.md` | Deliver | Five-person test |
| `output/directions/`, `output/prototype/`, `output/changelog.md` | Develop, Deliver | What was made |
| `.obsidian/graph.json` | all | Graph colours for each stage |

To change the template for every future vault, edit the files in `template/`, not a vault made from it.

## Before you finish

- [ ] `setup.sh` ran and printed "Vault ready".
- [ ] No existing file changed; "kept" files are listed in the report.
- [ ] Every wiki note is still an empty template.
- [ ] The report gives exactly one next step.
